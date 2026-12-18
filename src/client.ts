import { randomUUID } from 'node:crypto';
import {
  OPERATIONS,
  type OperationId,
  type OperationMeta,
  type OperationPaginatedItems,
  type OperationRequestBodies,
  type PaginatedOperationId,
} from './generated/operations.js';
import {
  RESOURCE_OPERATIONS,
  type ResourceName,
  type ResourceOperationId,
} from './generated/resources.js';
import {
  ZumpoConnectionError,
  ZumpoJobError,
  toApiError,
  type ZumpoApiError,
  type ZumpoJobSnapshot,
} from './errors.js';
import type { components } from './generated/types.js';
import {
  buildTrackRequest,
  type TrackOptions,
  type TrackResult,
} from './track.js';

// S10 Gorev 7 — ince runtime.
//
// Bu istemci IS MANTIGI TASIMAZ. Dogrulamayi tekrarlamaz (sunucu tek
// otoritedir ve istemci tarafi bir kopya kacinilmaz olarak suruklenir),
// cevaplari yeniden sekillendirmez. Yaptigi dort sey vardir: istegi kurmak,
// hatayi tiplemek, gecici hatalari yeniden denemek, sayfalari gezmek.

export type FetchLike = (
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    signal?: AbortSignal;
  },
) => Promise<Response>;

export interface ZumpoClientOptions {
  /** `sk_` onekli API anahtari. */
  apiKey?: string;
  /** `zs_` onekli panel oturum token'i. apiKey ile BIRLIKTE verilemez. */
  sessionToken?: string;
  baseUrl?: string;
  maxRetries?: number;
  timeoutMs?: number;
  fetch?: FetchLike;
  sleep?: (ms: number) => Promise<void>;
}

export interface RequestOptions<Body = unknown> {
  path?: Record<string, string | number>;
  query?: Record<string, string | number | boolean | undefined>;
  body?: Body;
  idempotencyKey?: string;
  signal?: AbortSignal;
}

type OperationMetaFor<Id extends OperationId> = (typeof OPERATIONS)[Id];

type OperationBodyOptions<Id extends OperationId> =
  OperationMetaFor<Id>['hasBody'] extends false
    ? { body?: never }
    : OperationMetaFor<Id>['bodyRequired'] extends true
      ? { body: OperationRequestBodies[Id] }
      : { body?: OperationRequestBodies[Id] };

/** Request options whose JSON body is selected by the operation id. */
export type OperationRequestOptions<Id extends OperationId> =
  Omit<RequestOptions, 'body'> & OperationBodyOptions<Id>;

export type ResourceMethod<Id extends OperationId> =
  OperationMetaFor<Id>['bodyRequired'] extends true
    ? <T = unknown>(options: OperationRequestOptions<Id>) => Promise<T>
    : <T = unknown>(options?: OperationRequestOptions<Id>) => Promise<T>;

export type ResourcePaginateMethod<Id extends PaginatedOperationId> =
  <T = OperationPaginatedItems[Id]>(
    options?: OperationRequestOptions<Id>,
  ) => AsyncGenerator<T, void, undefined>;

export type ZumpoResourceApi = {
  readonly [R in ResourceName]: {
    readonly [Id in ResourceOperationId<R>]: ResourceMethod<Id>;
  } & {
    readonly [Id in Extract<ResourceOperationId<R>, PaginatedOperationId> as `${Id}All`]:
      ResourcePaginateMethod<Id>;
  };
};

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export interface ZumpoClient extends ZumpoResourceApi {}

type RequestArguments = {
  [Id in OperationId]: OperationMetaFor<Id>['bodyTransport'] extends 'unsupported'
    ? never
    : OperationMetaFor<Id>['bodyRequired'] extends true
      ? [operationId: Id, options: OperationRequestOptions<Id>]
      : [operationId: Id, options?: OperationRequestOptions<Id>]
}[OperationId];

export interface Page<T> {
  data: T[];
  hasMore: boolean;
  nextCursor: string | null;
}

export interface DownloadResponse {
  readonly status: number;
  readonly headers: Headers;
  readonly body: ReadableStream<Uint8Array> | null;
  arrayBuffer(): Promise<ArrayBuffer>;
  bytes(): Promise<Uint8Array>;
}

export interface WaitForJobOptions {
  timeoutMs?: number;
  pollIntervalMs?: number;
  maxPollIntervalMs?: number;
  signal?: AbortSignal;
}

// Asagidaki istemci sabitleri `export` edilir ama paket girisi (`index.ts`)
// onlari YENIDEN DISA VERMEZ: tek tuketicileri Python SDK ureteci
// (`scripts/python-sdk.ts`). Python istemcisi ayni varsayilanlari ve sinirlari
// buradan URETILMIS olarak alir; elle yazilmis ikinci bir kopya suruklenirdi.
export const DEFAULT_BASE_URL = 'https://api.zumpo.io/v1';
export const DEFAULT_MAX_RETRIES = 2;
export const DEFAULT_TIMEOUT_MS = 30_000;
export const BASE_BACKOFF_MS = 250;
export const MAXIMUM_BACKOFF_MS = 20_000;

// Yapilandirma sinirlari. Bunlar bir URUN karari degil KABIN KENDI SINIRIDIR:
// istemci tarafinda anlamsiz bir degeri kurulumda reddetmek, onu bir istek
// harcatarak ya da hic donmeyerek kesfetmekten iyidir. Ayni kalibi bu dosya
// apiKey/sessionToken cakismasi icin zaten kuruyor.
//
// `MAXIMUM_MAX_RETRIES`: yeniden deneme sayisi ustel geri cekilmeyle carpiliyor;
// 10 deneme MAXIMUM_BACKOFF_MS tavaninda bile dakikalar suren bir cagri demek.
// `MINIMUM_TIMEOUT_MS` / `MAXIMUM_TIMEOUT_MS`: 1 sn'nin altinda hicbir gercek
// API cagrisi tamamlanmaz (yani kurulum hatasidir), 10 dk ustu ise zaman
// asiminin var olma sebebini ortadan kaldirir.
export const MAXIMUM_MAX_RETRIES = 10;
export const MINIMUM_TIMEOUT_MS = 1_000;
export const MAXIMUM_TIMEOUT_MS = 600_000;

/**
 * Maximum single response body size buffered into memory (10 MiB).
 *
 * Fail-closed rather than truncating so a truncated payload is never silently
 * returned as malformed JSON.
 */
export const RESPONSE_READ_MAX_BYTES = 10 * 1024 * 1024;

// Hard upper bound against infinite cursor loops if a server repeats a cursor.
export const MAXIMUM_PAGES = 10_000;

export const IDEMPOTENCY_KEY_HEADER = 'idempotency-key';

const DEFAULT_JOB_WAIT_TIMEOUT_MS = 120_000;
const DEFAULT_JOB_POLL_INTERVAL_MS = 1_000;
const DEFAULT_JOB_MAX_POLL_INTERVAL_MS = 5_000;
const JOB_POLL_BACKOFF_FACTOR = 1.5;

function resolveJobInput(
  jobOrId: string | { id?: string; jobId?: string; status?: string; [key: string]: unknown },
): { jobId: string; initial?: ZumpoJobSnapshot<unknown> } {
  if (typeof jobOrId === 'string') {
    const jobId = jobOrId.trim();
    if (!jobId) {
      throw new TypeError('waitForJob requires a non-empty job id.');
    }
    return { jobId };
  }
  if (jobOrId !== null && typeof jobOrId === 'object') {
    const rawId =
      typeof jobOrId.id === 'string'
        ? jobOrId.id
        : typeof jobOrId.jobId === 'string'
          ? jobOrId.jobId
          : '';
    const jobId = rawId.trim();
    if (!jobId) {
      throw new TypeError('waitForJob requires an object with a non-empty id or jobId.');
    }
    if (
      jobOrId.status === 'queued' ||
      jobOrId.status === 'running' ||
      jobOrId.status === 'succeeded' ||
      jobOrId.status === 'failed'
    ) {
      return {
        jobId,
        initial: { ...jobOrId, id: jobId, status: jobOrId.status } as ZumpoJobSnapshot<unknown>,
      };
    }
    return { jobId };
  }
  throw new TypeError('waitForJob requires a job id string or job object.');
}

function formatJobFailureMessage(jobId: string, job: ZumpoJobSnapshot<unknown>): string {
  const err = job.error;
  if (err && typeof err === 'object') {
    if (typeof err.message === 'string' && err.message.trim() !== '') {
      return `Async job '${jobId}' failed: ${err.message}`;
    }
    if (typeof err.code === 'string' && err.code.trim() !== '') {
      return `Async job '${jobId}' failed (${err.code}).`;
    }
  }
  return `Async job '${jobId}' failed.`;
}

function waitForJobPoll(
  ms: number,
  signal: AbortSignal | undefined,
  sleep: ZumpoClientOptions['sleep'],
  jobId: string,
  lastJob: ZumpoJobSnapshot<unknown> | undefined,
): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(
      new ZumpoJobError('aborted', jobId, `Waiting for job '${jobId}' was aborted.`, lastJob),
    );
  }
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cleanup = () => {
      if (timer !== undefined) clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    };
    const abort = () => {
      cleanup();
      reject(
        new ZumpoJobError('aborted', jobId, `Waiting for job '${jobId}' was aborted.`, lastJob),
      );
    };
    const done = () => {
      cleanup();
      resolve();
    };
    signal?.addEventListener('abort', abort, { once: true });
    if (sleep) {
      Promise.resolve()
        .then(() => {
          if (signal?.aborted) {
            throw new ZumpoJobError(
              'aborted',
              jobId,
              `Waiting for job '${jobId}' was aborted.`,
              lastJob,
            );
          }
          return sleep(ms);
        })
        .then(done, (error: unknown) => {
          cleanup();
          reject(error);
        });
    } else {
      timer = setTimeout(done, ms);
    }
  });
}

function throwIfCancelled(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new ZumpoConnectionError('The request was cancelled.', signal.reason);
  }
}

function waitForRetry(
  ms: number,
  signal: AbortSignal | undefined,
  sleep: ZumpoClientOptions['sleep'],
): Promise<void> {
  throwIfCancelled(signal);
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cleanup = () => {
      if (timer !== undefined) clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    };
    const abort = () => {
      cleanup();
      reject(new ZumpoConnectionError('The request was cancelled.', signal?.reason));
    };
    const done = () => { cleanup(); resolve(); };
    signal?.addEventListener('abort', abort, { once: true });
    // Enjekte edilen sleep sinyal bilmeyebilir; SDK yine hemen reddeder ve
    // gec gelen sonuc/hata tuketilir. Varsayilan timer ise iptalde temizlenir.
    if (sleep) {
      Promise.resolve().then(() => {
        throwIfCancelled(signal);
        return sleep(ms);
      }).then(done, (error: unknown) => {
        cleanup();
        reject(error);
      });
    } else {
      timer = setTimeout(done, ms);
    }
  });
}

/**
 * Bir denemenin iptal sinyali ve onu birakma kolu.
 *
 * `release()` denemenin HER cikis dalinda cagrilmak zorundadir: cagrilmazsa
 * hizli bir yanittan sonra zamanlayici ayakta kalir ve kisa omurlu bir surec
 * (CLI, lambda) `timeoutMs` kadar bosuna beklemeye devam eder.
 */
interface AttemptBudget {
  readonly signal: AbortSignal;
  release(): void;
}

/*
 * ZAMAN ASIMI ILE IPTAL DIK KAVRAMLAR: biri sure, oteki cagiranin karari.
 * Ikisini birlestiren yer burasi.
 *
 * --- IKI KEZ YANLIS YAZILDI, IKINCISI DAHA SESSIZDI ---
 *
 * 1. HAL: `options.signal ?? AbortSignal.timeout(...)`. Cagiran kendi sinyalini
 *    verdigi anda zaman asimi TAMAMEN kalkiyordu; asili bir sunucu istegi
 *    suresiz beklerdi.
 * 2. HAL: `AbortSignal.any([options.signal, AbortSignal.timeout(...)])`.
 *    Ilan olarak dogru, DAVRANIS OLARAK AYNI KUSUR -- ve bu kez rastgele
 *    ateslenen bir bicimde.
 *
 * IKINCININ MEKANIZMASI OLCULDU (2026-09-01, Node v22.11.0, FinalizationRegistry
 * ile): `AbortSignal.any` kaynak sinyalleri ZAYIF tutar, ve Node'un
 * `AbortSignal.timeout` zamanlayicisi da kendi sinyaline ZAYIF baglanir. Arguman
 * olarak yazilan gecici `AbortSignal.timeout(...)` degerini hicbir sey GUCLU
 * tutmadigi icin ilk major GC onu toplar ve zaman asimi BIR DAHA HIC ATESLENMEZ.
 * Olcum: composite hayattayken kaynak sinyal "COLLECTED" raporlandi. Depodaki
 * gozlem de bunu dogruluyor -- kapi dosyasi TEK BASINA kosunca yesildi (1019 ms),
 * paket suiti icinde (komsu dosyalar bellek baskisi uretirken) zaman asimi hic
 * ateslenmedi ve 10 sn'de dustu. Olay dongusunun ac kalmadigi ayrica olculdu:
 * ref'li bir 500 ms sayac 9,5 sn boyunca SAPMADAN tikladi.
 *
 * --- BU YUZDEN ZAYIF MAKINE HIC KULLANILMIYOR ---
 *
 * `AbortSignal.timeout` ve `AbortSignal.any` yerine SAHIPLENILEN bir
 * `AbortController` + SAHIPLENILEN bir zamanlayici. Bekleyen ref'li bir
 * zamanlayiciyi Node guclu tutar, zamanlayicinin kapanisi da `controller`i
 * guclu tutar: zincirin hicbir halkasi GC'ye acik degil. "Referansi canli
 * tutmak icin degiskeni sonradan da oku" bicimi bilerek SECILMEDI -- V8'in
 * canlilik analizine bagli olurdu ve o satiri silen bir sonraki duzenleme
 * kusuru SESSIZCE geri getirirdi (bu deponun adiyla yazdigi kopukluk sinifi).
 */
function createAttemptSignal(
  timeoutMs: number,
  callerSignal: AbortSignal | undefined,
): AttemptBudget {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    // `AbortSignal.timeout`in urettigi sebeple ayni ad: cagiran `TimeoutError`
    // ayirt etmeye devam edebilsin.
    controller.abort(
      new DOMException(
        `The request timed out after ${timeoutMs} ms.`,
        'TimeoutError',
      ),
    );
  }, timeoutMs);

  if (!callerSignal) {
    return { signal: controller.signal, release: () => clearTimeout(timer) };
  }

  // Cagiranin iptali YUTULMAZ, koprulenir; sebep de OLDUGU GIBI tasinir.
  const bridge = (): void => controller.abort(callerSignal.reason);
  if (callerSignal.aborted) bridge();
  else callerSignal.addEventListener('abort', bridge, { once: true });

  return {
    signal: controller.signal,
    release: () => {
      clearTimeout(timer);
      // Dinleyici birakilmazsa yeniden denemeler onu cagiranin sinyali uzerinde
      // BIRIKTIRIR (maxRetries tavani 10, yani 11 denemede 11 dinleyici).
      callerSignal.removeEventListener('abort', bridge);
    },
  };
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class ZumpoClient {
  private readonly authorization: string;
  private readonly baseUrl: string;
  private readonly maxRetries: number;
  private readonly timeoutMs: number;
  private readonly fetchImpl: FetchLike;
  private readonly sleep: ZumpoClientOptions['sleep'];
  private readonly resourceCache = new Map<string, Record<string, unknown>>();

  constructor(options: ZumpoClientOptions = {}) {
    // Iki kimligi birden gondermek sunucuda 400 ambiguous_credentials uretir.
    // Bunu KURULUMDA yakalamak, cagirana bir istek harcatmadan ve uzak bir
    // hata mesajini cozmesine gerek birakmadan soyler.
    if (options.apiKey && options.sessionToken) {
      throw new TypeError(
        'Provide exactly one credential: apiKey or sessionToken, not both.',
      );
    }
    const envApiKey =
      options.apiKey === undefined &&
      options.sessionToken === undefined &&
      typeof process !== 'undefined' &&
      process.env
        ? process.env.ZUMPO_API_KEY?.trim() || undefined
        : undefined;
    const credential = options.apiKey ?? options.sessionToken ?? envApiKey;
    if (!credential) {
      throw new TypeError(
        'A credential is required: pass apiKey or sessionToken (or set ZUMPO_API_KEY).',
      );
    }
    this.authorization = `Bearer ${credential}`;
    // Sondaki egik cizgiyi kirpiyoruz ki yol birlestirmesi cift `//` uretmesin.
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
    // `maxRetries: -1` dongunun govdesini HIC kosturmazdi ve fonksiyon
    // `throw lastError ?? new ZumpoConnectionError('Request failed.')` ile
    // HIC YAPILMAMIS bir istegi "baglanti hatasi" diye raporlardi -- cagiran
    // olmayan bir agi ayiklamaya calisirdi. `Infinity` ise sonsuz yeniden
    // deneme uretirdi.
    if (
      !Number.isInteger(this.maxRetries) ||
      this.maxRetries < 0 ||
      this.maxRetries > MAXIMUM_MAX_RETRIES
    ) {
      throw new TypeError(
        `maxRetries must be an integer between 0 and ${MAXIMUM_MAX_RETRIES}.`,
      );
    }
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    if (
      !Number.isInteger(this.timeoutMs) ||
      this.timeoutMs < MINIMUM_TIMEOUT_MS ||
      this.timeoutMs > MAXIMUM_TIMEOUT_MS
    ) {
      throw new TypeError(
        `timeoutMs must be an integer between ${MINIMUM_TIMEOUT_MS} and ${MAXIMUM_TIMEOUT_MS}.`,
      );
    }
    this.fetchImpl = options.fetch ?? ((url, init) => fetch(url, init));
    this.sleep = options.sleep;

    for (const resource of Object.keys(RESOURCE_OPERATIONS) as ResourceName[]) {
      Object.defineProperty(this, resource, {
        enumerable: false,
        configurable: false,
        get: () => this.resourceNamespace(resource),
      });
    }
  }

  private resourceNamespace(resource: ResourceName): Record<string, unknown> {
    const cached = this.resourceCache.get(resource);
    if (cached !== undefined) return cached;
    const namespace: Record<string, unknown> = {};
    for (const opId of RESOURCE_OPERATIONS[resource]) {
      namespace[opId] = (options?: RequestOptions) => this.executeRequest(opId, options ?? {});
      const op = OPERATIONS[opId];
      if (
        op.method === 'GET' &&
        op.bodyTransport === 'none' &&
        (op.queryParams as readonly string[]).includes('cursor')
      ) {
        namespace[`${opId}All`] = (
          options?: OperationRequestOptions<PaginatedOperationId>,
        ) => this.paginate(opId as PaginatedOperationId, options ?? {});
      }
    }
    this.resourceCache.set(resource, namespace);
    return namespace;
  }

  async request<T = unknown>(...args: RequestArguments): Promise<T> {
    const [operationId, options] = args as [OperationId, RequestOptions | undefined];
    return this.executeRequest<T>(operationId, options ?? {});
  }

  async download(...args: RequestArguments): Promise<DownloadResponse> {
    const [operationId, options] = args as [OperationId, RequestOptions | undefined];
    return this.executeDownload(operationId, options ?? {});
  }

  async track(eventName: string, options: TrackOptions): Promise<TrackResult> {
    const { eventId, body, idempotencyKey, signal } = buildTrackRequest(
      eventName,
      options,
    );
    const response = await this.events.sendEvents<
      components['schemas']['SendEventsResponseDto']
    >({
      body,
      ...(idempotencyKey !== undefined ? { idempotencyKey } : {}),
      ...(signal !== undefined ? { signal } : {}),
    });
    return { eventId, response };
  }

  async waitForJob<T = Record<string, unknown>>(
    jobOrId:
      | string
      | { id?: string; jobId?: string; status?: string; [key: string]: unknown },
    options: WaitForJobOptions = {},
  ): Promise<ZumpoJobSnapshot<T>> {
    const { jobId, initial } = resolveJobInput(jobOrId);
    const timeoutMs = options.timeoutMs ?? DEFAULT_JOB_WAIT_TIMEOUT_MS;
    if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
      throw new TypeError('timeoutMs must be a positive finite number.');
    }
    const pollIntervalMs = options.pollIntervalMs ?? DEFAULT_JOB_POLL_INTERVAL_MS;
    if (!Number.isFinite(pollIntervalMs) || pollIntervalMs < 0) {
      throw new TypeError('pollIntervalMs must be a non-negative finite number.');
    }
    const maxPollIntervalMs =
      options.maxPollIntervalMs ?? Math.max(pollIntervalMs, DEFAULT_JOB_MAX_POLL_INTERVAL_MS);
    if (!Number.isFinite(maxPollIntervalMs) || maxPollIntervalMs < pollIntervalMs) {
      throw new TypeError(
        'maxPollIntervalMs must be a finite number greater than or equal to pollIntervalMs.',
      );
    }

    if (initial?.status === 'succeeded') {
      return initial as ZumpoJobSnapshot<T>;
    }
    if (initial?.status === 'failed') {
      throw new ZumpoJobError(
        'failed',
        jobId,
        formatJobFailureMessage(jobId, initial),
        initial,
      );
    }

    const signal = options.signal;
    if (signal?.aborted) {
      throw new ZumpoJobError(
        'aborted',
        jobId,
        `Waiting for job '${jobId}' was aborted.`,
        initial,
      );
    }

    const url = this.buildUrl('/v1/jobs/{jobId}', { jobId }, undefined);
    const headers: Record<string, string> = {
      authorization: this.authorization,
      accept: 'application/json',
    };

    const deadline = Date.now() + timeoutMs;
    let delayMs = pollIntervalMs;
    let lastJob: ZumpoJobSnapshot<unknown> | undefined = initial;

    for (;;) {
      if (signal?.aborted) {
        throw new ZumpoJobError(
          'aborted',
          jobId,
          `Waiting for job '${jobId}' was aborted.`,
          lastJob,
        );
      }

      let snapshot: ZumpoJobSnapshot<T>;
      try {
        snapshot = await this.sendJson<ZumpoJobSnapshot<T>>(
          'GET',
          url,
          headers,
          undefined,
          signal,
        );
      } catch (cause) {
        if (signal?.aborted) {
          throw new ZumpoJobError(
            'aborted',
            jobId,
            `Waiting for job '${jobId}' was aborted.`,
            lastJob,
          );
        }
        throw cause;
      }

      lastJob = snapshot;
      if (snapshot.status === 'succeeded') {
        return snapshot;
      }
      if (snapshot.status === 'failed') {
        throw new ZumpoJobError(
          'failed',
          jobId,
          formatJobFailureMessage(jobId, snapshot),
          snapshot,
        );
      }

      const remainingMs = deadline - Date.now();
      if (remainingMs <= 0) {
        throw new ZumpoJobError(
          'timeout',
          jobId,
          `Timed out after ${timeoutMs} ms waiting for job '${jobId}'.`,
          snapshot,
        );
      }

      const waitMs = Math.min(delayMs, remainingMs);
      await waitForJobPoll(waitMs, signal, this.sleep, jobId, snapshot);

      if (signal?.aborted) {
        throw new ZumpoJobError(
          'aborted',
          jobId,
          `Waiting for job '${jobId}' was aborted.`,
          snapshot,
        );
      }
      if (Date.now() >= deadline) {
        throw new ZumpoJobError(
          'timeout',
          jobId,
          `Timed out after ${timeoutMs} ms waiting for job '${jobId}'.`,
          snapshot,
        );
      }

      if (delayMs > 0) {
        delayMs = Math.min(Math.round(delayMs * JOB_POLL_BACKOFF_FACTOR), maxPollIntervalMs);
      }
    }
  }

  private prepareRequest(
    operationId: OperationId,
    options: RequestOptions,
    accept: string,
    methodName: 'request' | 'download',
  ): {
    method: string;
    url: string;
    headers: Record<string, string>;
    requestBody: string | undefined;
  } {
    const operation = OPERATIONS[operationId];
    if (operation.bodyTransport === 'unsupported') {
      throw new TypeError(
        `Operation '${operationId}' uses a non-JSON request body and is not supported by ZumpoClient.${methodName}.`,
      );
    }
    const url = this.buildUrl(operation.path, options.path, options.query);

    const headers: Record<string, string> = {
      authorization: this.authorization,
      accept,
    };

    const hasBody = options.body !== undefined;
    if (hasBody) headers['content-type'] = 'application/json';
    // A retry sends the same logical request and idempotency key, so its JSON
    // bytes are immutable too. Serialize once instead of rebuilding a large
    // batch payload on every transient 429/5xx/network attempt.
    const requestBody = hasBody ? JSON.stringify(options.body) : undefined;

    // Idempotency anahtari BIR KEZ, dongunun DISINDA uretilir. Her denemede
    // yenisi uretilseydi sunucu yeniden denemeyi yeni bir istek sayar ve
    // ornegin bir gonderi iki kez olusabilirdi -- yeniden denemeyi guvenli
    // kilan sey tam olarak anahtarin sabit kalmasidir.
    if (operation.method !== 'GET') {
      headers[IDEMPOTENCY_KEY_HEADER] = options.idempotencyKey ?? randomUUID();
    }

    return { method: operation.method, url, headers, requestBody };
  }

  private async executeRequest<T = unknown>(
    operationId: OperationId,
    options: RequestOptions = {},
  ): Promise<T> {
    const { method, url, headers, requestBody } = this.prepareRequest(
      operationId,
      options,
      'application/json',
      'request',
    );
    return this.sendJson<T>(method, url, headers, requestBody, options.signal);
  }

  private async sendJson<T = unknown>(
    method: string,
    url: string,
    headers: Record<string, string>,
    requestBody: string | undefined,
    signal: AbortSignal | undefined,
  ): Promise<T> {
    let lastError: ZumpoApiError | ZumpoConnectionError | undefined;
    for (let attempt = 0; attempt <= this.maxRetries; attempt += 1) {
      throwIfCancelled(signal);
      if (attempt > 0) {
        await waitForRetry(backoffMs(attempt, lastError), signal, this.sleep);
      }
      throwIfCancelled(signal);

      // Butce HER DENEME ICIN yeniden kurulur: yeniden deneme yeni bir istektir
      // ve onceki denemede harcanan sure yenisinin hakki degildir.
      const budget = createAttemptSignal(this.timeoutMs, signal);
      try {
        let response: Response;
        try {
          response = await this.fetchImpl(url, {
            method,
            headers,
            body: requestBody,
            signal: budget.signal,
          });
        } catch (cause) {
          // Kullanici iptali gecici ag hatasi degildir. Yeniden deneme ayni
          // iptal edilmis sinyalle calisarak yalnizca bekleme ve yuk uretirdi.
          throwIfCancelled(signal);
          lastError = new ZumpoConnectionError(
            `Could not reach the zumpo API at ${this.baseUrl}.`,
            cause,
          );
          continue;
        }

        let responseBody: unknown;
        try {
          responseBody = await readJson(response);
        } catch (cause) {
          // Fetch resolves at the headers. A subsequent body disconnect or
          // timeout must reach callers through the same typed transport
          // boundary, so OAuth callers can read their durable result. Keep
          // the existing no-replay behavior after a partial response.
          throwIfCancelled(signal);
          if (cause instanceof ZumpoConnectionError) throw cause;
          throw new ZumpoConnectionError(
            `Could not read the zumpo API response (HTTP ${response.status}).`,
            cause,
          );
        }
        if (response.ok) return responseBody as T;

        const error = toApiError(response.status, responseBody);
        // 4xx tekrarlandiginda ayni sonucu verir; yeniden denemek yalniz
        // gecikme ve yuk ekler. 429 ve 5xx gecicidir.
        if (!error.retryable) throw error;
        error.retryAfterMs = retryAfterMs(response);
        lastError = error;
      } finally {
        // `finally` GOVDEYI DE KAPSIYOR ve bu bilincli: `fetch` basliklar
        // geldiginde cozulur, govde ondan SONRA okunur. Butceyi baslik aninda
        // birakmak, `readJson` asili bir govdede beklerken zaman asimini
        // kaldirirdi. `return`, `throw` ve `continue` dallarinin ucu de
        // buradan gecer.
        budget.release();
      }
    }

    throw lastError ?? new ZumpoConnectionError('Request failed.', undefined);
  }

  private async executeDownload(
    operationId: OperationId,
    options: RequestOptions = {},
  ): Promise<DownloadResponse> {
    const { method, url, headers, requestBody } = this.prepareRequest(
      operationId,
      options,
      '*/*',
      'download',
    );

    let lastError: ZumpoApiError | ZumpoConnectionError | undefined;
    for (let attempt = 0; attempt <= this.maxRetries; attempt += 1) {
      throwIfCancelled(options.signal);
      if (attempt > 0) {
        await waitForRetry(backoffMs(attempt, lastError), options.signal, this.sleep);
      }
      throwIfCancelled(options.signal);

      const budget = createAttemptSignal(this.timeoutMs, options.signal);
      try {
        let response: Response;
        try {
          response = await this.fetchImpl(url, {
            method,
            headers,
            body: requestBody,
            signal: budget.signal,
          });
        } catch (cause) {
          throwIfCancelled(options.signal);
          lastError = new ZumpoConnectionError(
            `Could not reach the zumpo API at ${this.baseUrl}.`,
            cause,
          );
          continue;
        }

        if (response.ok) {
          // Do not buffer 2xx binary payloads through readBoundedText; callers
          // stream arbitrarily large files directly via body/arrayBuffer/bytes.
          return {
            status: response.status,
            headers: response.headers,
            body: response.body,
            arrayBuffer: () => response.arrayBuffer(),
            bytes: async () => new Uint8Array(await response.arrayBuffer()),
          };
        }

        let responseBody: unknown;
        try {
          responseBody = await readJson(response);
        } catch (cause) {
          throwIfCancelled(options.signal);
          if (cause instanceof ZumpoConnectionError) throw cause;
          throw new ZumpoConnectionError(
            `Could not read the zumpo API response (HTTP ${response.status}).`,
            cause,
          );
        }

        const error = toApiError(response.status, responseBody);
        if (!error.retryable) throw error;
        error.retryAfterMs = retryAfterMs(response);
        lastError = error;
      } finally {
        budget.release();
      }
    }

    throw lastError ?? new ZumpoConnectionError('Request failed.', undefined);
  }

  // Cursor'u izleyerek butun sayfalari gezer ve satirlari tek tek verir.
  async *paginate<T>(
    operationId: PaginatedOperationId,
    options: OperationRequestOptions<PaginatedOperationId> = {},
  ): AsyncGenerator<T, void, undefined> {
    const operation = (OPERATIONS as Record<string, OperationMeta | undefined>)[
      operationId
    ];
    if (
      operation?.method !== 'GET' ||
      operation.bodyTransport !== 'none' ||
      !operation.queryParams.includes('cursor')
    ) {
      throw new TypeError(
        `Operation '${String(operationId)}' is not a paginated GET operation and is not supported by ZumpoClient.paginate.`,
      );
    }

    let cursor: string | null | undefined;
    for (let page = 0; page < MAXIMUM_PAGES; page += 1) {
      const result = await this.executeRequest<Page<T>>(operationId, {
        ...options,
        query: { ...options.query, ...(cursor ? { cursor } : {}) },
      });
      for (const row of result.data ?? []) yield row;

      // `hasMore: true` ama cursor yoksa DURURUZ. Devam etmek ayni sayfayi
      // sonsuza kadar cekmek olurdu; kismi bir sonuc, sonsuz bir donguden
      // her zaman iyidir.
      if (!result.hasMore || !result.nextCursor) return;
      cursor = result.nextCursor;
    }
  }

  private buildUrl(
    template: string,
    pathParams: Record<string, string | number> | undefined,
    query: Record<string, string | number | boolean | undefined> | undefined,
  ): string {
    const path = template.replace(/\{([^}]+)\}/g, (_match, name: string) => {
      const value = pathParams?.[name];
      if (value === undefined) {
        throw new TypeError(`Missing path parameter '${name}'.`);
      }
      // Kacis SART: kapsam disi bir deger yol ayirici uretip istegi baska bir
      // uca yonlendirebilirdi.
      return encodeURIComponent(String(value));
    });

    // Belge yollari zaten /v1 onekini tasir; baseUrl da tasiyorsa tekrarini
    // kirpiyoruz.
    const base = this.baseUrl.endsWith('/v1') ? this.baseUrl.slice(0, -3) : this.baseUrl;
    const url = new URL(base + path);
    for (const [key, value] of Object.entries(query ?? {})) {
      // undefined ATLANIR: `?cursor=undefined` gondermek sunucuda gecersiz
      // cursor hatasi uretirdi.
      if (value === undefined) continue;
      url.searchParams.set(key, String(value));
    }
    return url.toString();
  }
}

/**
 * Yanit govdesini SINIRLI okur.
 *
 * `response.text()` govdeyi ne olursa olsun tamamen bellege alir; `slice(0, 500)`
 * kirpmasi PARSE BASARISIZ OLDUKTAN SONRA uygulandigi icin bellegi korumaz.
 * Yanlis yapilandirilmis bir proxy'nin devasa HTML hata sayfasi, SDK kullanicisi
 * olan surecte tam boyutuyla ayrilirdi -- ve o surec musterinin kendi sunucusu.
 *
 * Akistan okuyup tavanda DURUYORUZ: `reader.cancel()` alttaki baglantiyi
 * birakir, yani kalan baytlar hic indirilmez.
 */
async function readBoundedText(response: Response): Promise<string> {
  const body = response.body;
  // Govdesiz yanit (204/205, ya da `new Response(null)`): okunacak akis yok ve
  // `text()` bos dize doner -- tanimi geregi sinirli.
  if (!body) return await response.text();

  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8');
  let received = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > RESPONSE_READ_MAX_BYTES) {
      await reader.cancel();
      // KIRPMIYORUZ, REDDEDIYORUZ. Kirpilmis bir govde ya gecerli gorunen bozuk
      // bir JSON parcasi uretir ya da sessizce eksik veri dondurur; ikisi de
      // acik bir hatadan kotudur. Durum kodu mesaja giriyor ki cagiran neyi
      // reddettigimizi gorsun.
      throw new ZumpoConnectionError(
        `The zumpo API response (HTTP ${response.status}) exceeded ` +
          `${RESPONSE_READ_MAX_BYTES} bytes and was not read.`,
        undefined,
      );
    }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

async function readJson(response: Response): Promise<unknown> {
  const text = await readBoundedText(response);
  if (text === '') return undefined;
  try {
    return JSON.parse(text);
  } catch {
    // 204 ya da bir proxy'nin HTML hata sayfasi. Cagirana ham metni veriyoruz
    // ki hata mesaji tamamen bos kalmasin.
    return { error: text.slice(0, 500) };
  }
}

function retryAfterMs(response: Response): number | undefined {
  const raw = response.headers.get('retry-after');
  if (raw === null) return undefined;
  const seconds = Number(raw);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
  const date = Date.parse(raw);
  return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

function backoffMs(attempt: number, previous: unknown): number {
  // Sunucunun soyledigi sure her zaman ustundur: rate limit penceresini bizim
  // tahminimizden iyi bilir.
  const advertised = (previous as { retryAfterMs?: number } | undefined)?.retryAfterMs;
  if (advertised !== undefined) return Math.min(advertised, MAXIMUM_BACKOFF_MS);
  const exponential = BASE_BACKOFF_MS * 2 ** (attempt - 1);
  // Jitter, ayni anda hata alan istemcilerin ayni anda geri donmesini
  // (thundering herd) engeller.
  const jitter = exponential * 0.25 * Math.random();
  return Math.min(exponential + jitter, MAXIMUM_BACKOFF_MS);
}
