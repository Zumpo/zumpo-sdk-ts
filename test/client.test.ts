import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';

import { describe, expect, it, vi } from 'vitest';

import { RESPONSE_READ_MAX_BYTES } from '../src/client.js';
import {
  ZumpoClient,
  ZumpoApiError,
  ZumpoConnectionError,
  ZumpoError,
  ZumpoJobError,
  type FetchLike,
} from '../src/index.js';

// S10 Gorev 7 — ince runtime.
//
// Ic mantik YOKTUR: istemci istegi kurar, hatayi tipler, sayfalari gezer ve
// gecici hatalari yeniden dener. Dogrulamayi tekrarlamaz — sunucu tek
// otoritedir ve istemci tarafi bir kopya kacinilmaz olarak suruklenirdi.

interface Recorded {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | undefined;
}

function stubFetch(
  responses: Array<{ status: number; body?: unknown; headers?: Record<string, string> }>,
): { fetch: FetchLike; calls: Recorded[] } {
  const calls: Recorded[] = [];
  let index = 0;
  const fetch: FetchLike = async (url, init) => {
    const headers: Record<string, string> = {};
    for (const [k, v] of Object.entries((init?.headers ?? {}) as Record<string, string>)) {
      headers[k.toLowerCase()] = v;
    }
    calls.push({
      url: String(url),
      method: init?.method ?? 'GET',
      headers,
      body: typeof init?.body === 'string' ? init.body : undefined,
    });
    const spec = responses[Math.min(index, responses.length - 1)]!;
    index += 1;
    return new Response(spec.body === undefined ? null : JSON.stringify(spec.body), {
      status: spec.status,
      headers: { 'content-type': 'application/json', ...spec.headers },
    });
  };
  return { fetch, calls };
}

function client(
  responses: Parameters<typeof stubFetch>[0],
  options: Partial<ConstructorParameters<typeof ZumpoClient>[0]> = {},
): { sdk: ZumpoClient; calls: Recorded[] } {
  const { fetch, calls } = stubFetch(responses);
  const sdk = new ZumpoClient({
    apiKey: 'sk_test_' + 'a'.repeat(64),
    baseUrl: 'https://api.example.test/v1',
    fetch,
    // Testte bekleme yok: gecikmeyi enjekte ediyoruz.
    sleep: async () => undefined,
    ...options,
  });
  return { sdk, calls };
}

describe('ZumpoClient — istek kurulumu', () => {
  it('API anahtarini Bearer olarak gonderir', async () => {
    const { sdk, calls } = client([{ status: 200, body: { data: [], hasMore: false, nextCursor: null } }]);
    await sdk.request('listProfiles', {});
    expect(calls[0]!.headers.authorization).toBe('Bearer sk_test_' + 'a'.repeat(64));
  });

  it('panel oturumu ile Bearer zs_ gonderir', async () => {
    const { sdk, calls } = client([{ status: 200, body: {} }], {
      apiKey: undefined,
      sessionToken: 'zs_' + 'b'.repeat(43),
    });
    await sdk.request('getCurrentSession', {});
    expect(calls[0]!.headers.authorization).toBe('Bearer zs_' + 'b'.repeat(43));
  });

  it('iki kimlik birden verilirse KURULUMDA hata verir', () => {
    // Sunucu bunu 400 ambiguous_credentials ile reddeder; istemcinin bir
    // istek harcamasina gerek yok.
    expect(
      () =>
        new ZumpoClient({
          apiKey: 'sk_' + 'a'.repeat(64),
          sessionToken: 'zs_' + 'b'.repeat(43),
          baseUrl: 'https://api.example.test/v1',
        }),
    ).toThrow(/one credential/i);
  });

  it('hicbir kimlik verilmezse hata verir', () => {
    expect(() => new ZumpoClient({ baseUrl: 'https://api.example.test/v1' })).toThrow();
  });

  it('yol parametrelerini kacisli yerlestirir', async () => {
    const { sdk, calls } = client([{ status: 200, body: {} }]);
    await sdk.request('getProfile', { path: { profileId: 'a b/c' } });
    expect(calls[0]!.url).toBe('https://api.example.test/v1/profiles/a%20b%2Fc');
  });

  it('sorgu parametrelerini ekler ve undefined olanlari ATLAR', async () => {
    const { sdk, calls } = client([{ status: 200, body: {} }]);
    await sdk.request('listProfiles', { query: { limit: 10, cursor: undefined, sort: 'name' } });
    const url = new URL(calls[0]!.url);
    expect(url.searchParams.get('limit')).toBe('10');
    expect(url.searchParams.get('sort')).toBe('name');
    expect(url.searchParams.has('cursor')).toBe(false);
  });

  // `mode` secenegi 2026-12-17'de kaldirildi ("Gizle" karari, gerekce
  // `src/client.ts` `IDEMPOTENCY_KEY_HEADER` ustundeki not): SDK basligi HIC
  // gondermez. Uretimde API oturumun test istegini reddeder.
  it('X-Zumpo-Mode hic gonderilmez', async () => {
    const plain = client([{ status: 200, body: {} }]);
    await plain.sdk.request('listProfiles', {});
    expect(plain.calls[0]!.headers['x-zumpo-mode']).toBeUndefined();
  });

  it('yazma isteklerine idempotency anahtari URETIR', async () => {
    const { sdk, calls } = client([{ status: 201, body: {} }]);
    await sdk.request('createProfile', { body: { name: 'A', timezone: 'UTC' } });
    expect(calls[0]!.headers['idempotency-key']).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('verilen idempotency anahtarini KORUR', async () => {
    const { sdk, calls } = client([{ status: 201, body: {} }]);
    await sdk.request('createProfile', {
      body: { name: 'A', timezone: 'UTC' },
      idempotencyKey: 'my-key',
    });
    expect(calls[0]!.headers['idempotency-key']).toBe('my-key');
  });

  it('GET isteklerine idempotency anahtari EKLEMEZ', async () => {
    const { sdk, calls } = client([{ status: 200, body: {} }]);
    await sdk.request('listProfiles', {});
    expect(calls[0]!.headers['idempotency-key']).toBeUndefined();
  });

  it('operationId JSON body tipini call-site a tasir ve explicit response genericini korur', async () => {
    const { sdk, calls } = client([{ status: 202, body: { accepted: true } }]);
    const response = await sdk.request<{ accepted: boolean }>('createPost', {
      body: {
        content: 'Typed Pinterest Pin',
        publishNow: true,
        platforms: [
          {
            platform: 'pinterest',
            accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
            options: { boardId: '200000000000000001' },
          },
        ],
      },
    });

    expect(response.accepted).toBe(true);
    expect(JSON.parse(calls[0]!.body ?? '')).toMatchObject({
      platforms: [
        {
          platform: 'pinterest',
          options: { boardId: '200000000000000001' },
        },
      ],
    });

    if (false) {
      const missingPinterestBoard = {
        content: 'Invalid Pin',
        publishNow: true,
        platforms: [
          {
            platform: 'pinterest',
            accountId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
            options: { title: 'No board id' },
          },
        ],
      } as const;
      // @ts-expect-error Pinterest createPost bodies require options.boardId.
      void sdk.request('createPost', { body: missingPinterestBoard });
      // @ts-expect-error createProfile has a required JSON request body.
      void sdk.request('createProfile', {});
      // @ts-expect-error listProfiles is bodyless.
      void sdk.request('listProfiles', { body: {} });
      // @ts-expect-error raw media needs a transport-specific SDK surface.
      void sdk.request('uploadMedia', { body: new Uint8Array([1, 2, 3]) });
      // @ts-expect-error multipart bulk upload is not supported by generic request.
      void sdk.request('createPostsBulk', { body: new FormData() });
      // The one optional JSON request body remains optional in both forms.
      void sdk.request('retryPost', { path: { id: 'a'.repeat(24) } });
      void sdk.request('retryPost', {
        path: { id: 'a'.repeat(24) },
        body: { targetIds: ['b'.repeat(24)] },
      });
      // @ts-expect-error paginate accepts only cursor-paginated GET operations.
      void sdk.paginate('createPost');
      // @ts-expect-error single-resource GET operations are not paginated.
      void sdk.paginate('getProfile', { path: { id: 'a'.repeat(24) } });
      // @ts-expect-error paginated GET operations are bodyless.
      void sdk.paginate('listProfiles', { body: {} });
      void sdk.paginate('listProfiles');
    }
  });

  it('bodyless operations keep the options argument optional', async () => {
    const { sdk, calls } = client([{ status: 200, body: { data: [] } }]);
    await sdk.request('listProfiles');
    expect(calls).toHaveLength(1);
    expect(calls[0]!.body).toBeUndefined();
  });

  it.each(['uploadMedia', 'createPostsBulk'])(
    'dynamic unsupported transport bypassini fetch oncesi fail-closed reddeder: %s',
    async (operationId) => {
      const { sdk, calls } = client([{ status: 200, body: {} }]);
      const bypass = sdk.request.bind(sdk) as unknown as (
        operationId: string,
        options: { body: unknown },
      ) => Promise<unknown>;

      const error = await bypass(operationId, {
        body: new Uint8Array([1, 2, 3]),
      }).catch((cause: unknown) => cause);
      expect(error).toBeInstanceOf(TypeError);
      expect((error as Error).message).toMatch(/non-JSON request body.*not supported/u);
      expect(calls).toHaveLength(0);
    },
  );

  it.each(['createPost', 'getProfile'])(
    'dynamic paginate bypassini fetch oncesi fail-closed reddeder: %s',
    async (operationId) => {
      const { sdk, calls } = client([{ status: 200, body: {} }]);
      const bypass = sdk.paginate.bind(sdk) as unknown as (
        operationId: string,
        options?: Record<string, unknown>,
      ) => AsyncGenerator<unknown, void, undefined>;

      const error = await bypass(operationId).next().catch((cause: unknown) => cause);
      expect(error).toBeInstanceOf(TypeError);
      expect((error as Error).message).toMatch(/not a paginated GET operation/u);
      expect(calls).toHaveLength(0);
    },
  );
});

describe('ZumpoClient — hata tipleme', () => {
  it('hata zarfini ZumpoApiError e cevirir', async () => {
    const { sdk } = client([
      {
        status: 403,
        body: {
          error: 'nope',
          type: 'permission_error',
          code: 'permission_denied',
          requestId: 'req_0123456789abcdef',
          details: { missingPermission: 'profiles:read' },
        },
      },
    ]);
    const error = await sdk.request('listProfiles', {}).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ZumpoApiError);
    const typed = error as ZumpoApiError;
    expect(typed.status).toBe(403);
    expect(typed.type).toBe('permission_error');
    expect(typed.code).toBe('permission_denied');
    expect(typed.requestId).toBe('req_0123456789abcdef');
    // `details` TEL uzerinden gecer: govde okuma -> toApiError -> cagiran.
    // Esleme iddialarinin tamami test/errors.test.ts icinde; buradaki tek
    // soru alanin istemci yolunda dusup dusmedigi.
    expect(typed.details).toEqual({ missingPermission: 'profiles:read' });
  });

  it('zarfsiz bir govde de ZumpoApiError uretir', async () => {
    // Bir proxy 502'yi HTML ile donebilir; istemci yine de tipli hata vermeli.
    const { sdk } = client([{ status: 502 }]);
    const error = (await sdk.request('listProfiles', {}).catch((e: unknown) => e)) as ZumpoApiError;
    expect(error).toBeInstanceOf(ZumpoApiError);
    expect(error.status).toBe(502);
    expect(error.code).toBe('unknown_error');
  });

  it('ag hatasi ZumpoConnectionError olur', async () => {
    const sdk = new ZumpoClient({
      apiKey: 'sk_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      sleep: async () => undefined,
      maxRetries: 0,
      fetch: async () => {
        throw new TypeError('network down');
      },
    });
    await expect(sdk.request('listProfiles', {})).rejects.toBeInstanceOf(ZumpoConnectionError);
  });
});

describe('ZumpoClient — yeniden deneme', () => {
  it('429 u yeniden dener ve sonunda basarili olur', async () => {
    const { sdk, calls } = client([
      { status: 429, body: { code: 'rate_limited' } },
      { status: 200, body: { ok: true } },
    ]);
    await sdk.request('listProfiles', {});
    expect(calls).toHaveLength(2);
  });

  it('5xx i yeniden dener', async () => {
    const { sdk, calls } = client([{ status: 503 }, { status: 200, body: {} }]);
    await sdk.request('listProfiles', {});
    expect(calls).toHaveLength(2);
  });

  it('4xx i yeniden DENEMEZ', async () => {
    // Istemci hatasi tekrarlandiginda ayni sonucu verir; yeniden denemek
    // yalniz gecikme ve yuk ekler.
    const { sdk, calls } = client([{ status: 400, body: { code: 'invalid_request' } }]);
    await sdk.request('listProfiles', {}).catch(() => undefined);
    expect(calls).toHaveLength(1);
  });

  it('yeniden denenen yazmada AYNI idempotency anahtari kullanilir', async () => {
    // Farkli bir anahtar gonderilseydi, sunucu ikinci denemeyi YENI bir istek
    // sayar ve gonderi iki kez olusabilirdi.
    const { sdk, calls } = client([{ status: 503 }, { status: 201, body: {} }]);
    await sdk.request('createProfile', { body: { name: 'A', timezone: 'UTC' } });
    expect(calls).toHaveLength(2);
    expect(calls[0]!.headers['idempotency-key']).toBe(calls[1]!.headers['idempotency-key']);
  });

  it('deneme tavani asilinca son hatayi firlatir', async () => {
    const { sdk, calls } = client([{ status: 503 }], { maxRetries: 2 });
    await expect(sdk.request('listProfiles', {})).rejects.toBeInstanceOf(ZumpoApiError);
    expect(calls).toHaveLength(3); // ilk + iki yeniden deneme
  });

  it('Retry-After basligina uyar', async () => {
    const sleep = vi.fn(async () => undefined);
    const { fetch } = stubFetch([
      { status: 429, headers: { 'retry-after': '2' } },
      { status: 200, body: {} },
    ]);
    const sdk = new ZumpoClient({
      apiKey: 'sk_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      fetch,
      sleep,
    });
    await sdk.request('listProfiles', {});
    expect(sleep).toHaveBeenCalledWith(2000);
  });

  it('geri cekilme ustel artar', async () => {
    const delays: number[] = [];
    const { fetch } = stubFetch([{ status: 503 }, { status: 503 }, { status: 200, body: {} }]);
    const sdk = new ZumpoClient({
      apiKey: 'sk_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      fetch,
      sleep: async (ms) => {
        delays.push(ms);
      },
    });
    await sdk.request('listProfiles', {});
    expect(delays).toHaveLength(2);
    expect(delays[1]!).toBeGreaterThan(delays[0]!);
  });
});

describe('ZumpoClient — sayfalama', () => {
  it('cursor u izleyerek butun sayfalari gezer', async () => {
    const { sdk, calls } = client([
      { status: 200, body: { data: [{ id: '1' }, { id: '2' }], hasMore: true, nextCursor: 'c1' } },
      { status: 200, body: { data: [{ id: '3' }], hasMore: false, nextCursor: null } },
    ]);
    const seen: string[] = [];
    for await (const row of sdk.paginate<{ id: string }>('listProfiles', {})) {
      seen.push(row.id);
    }
    expect(seen).toEqual(['1', '2', '3']);
    expect(new URL(calls[1]!.url).searchParams.get('cursor')).toBe('c1');
  });

  it('hasMore true ama cursor null ise DURUR (sonsuz dongu koruyucusu)', async () => {
    const { sdk, calls } = client([
      { status: 200, body: { data: [{ id: '1' }], hasMore: true, nextCursor: null } },
    ]);
    const seen: string[] = [];
    for await (const row of sdk.paginate<{ id: string }>('listProfiles', {})) {
      seen.push(row.id);
    }
    expect(seen).toEqual(['1']);
    expect(calls).toHaveLength(1);
  });

  it('bos ilk sayfa hicbir sey vermez', async () => {
    const { sdk } = client([{ status: 200, body: { data: [], hasMore: false, nextCursor: null } }]);
    const seen: unknown[] = [];
    for await (const row of sdk.paginate('listProfiles', {})) seen.push(row);
    expect(seen).toEqual([]);
  });
});

describe('ZumpoClient — kabin kendi sinirlari', () => {
  const invalidOptions: Array<
    [string, Partial<ConstructorParameters<typeof ZumpoClient>[0]>]
  > = [
    ['maxRetries', { maxRetries: -1 }],
    ['maxRetries', { maxRetries: 1.5 }],
    ['maxRetries', { maxRetries: Number.POSITIVE_INFINITY }],
    ['maxRetries', { maxRetries: 11 }],
    ['timeoutMs', { timeoutMs: 0 }],
    ['timeoutMs', { timeoutMs: 999 }],
    ['timeoutMs', { timeoutMs: 600_001 }],
    ['timeoutMs', { timeoutMs: Number.NaN }],
  ];

  it.each(invalidOptions)('gecersiz %s degerini KURULUMDA reddeder', (name, options) => {
    // `maxRetries: -1` dongunun govdesini hic kosturmuyordu ve hic yapilmamis
    // bir istek "baglanti hatasi" diye raporlaniyordu -- cagiran olmayan bir
    // agi ayiklardi. Kurulumda reddetmek ayni kalibi apiKey/sessionToken
    // cakismasindan devraliyor.
    expect(() => client([{ status: 200 }], options).sdk).toThrow(name);
  });

  it('sinirlarin ucundaki gecerli degerleri KABUL eder', () => {
    // POZITIF KONTROL: dogrulama cok dar olsaydi yukaridaki kol yine yesil
    // kalirdi. Bu kol izin verilen araligin gercekten acik oldugunu olcer.
    expect(() => client([{ status: 200 }], { maxRetries: 0 }).sdk).not.toThrow();
    expect(() => client([{ status: 200 }], { maxRetries: 10 }).sdk).not.toThrow();
    expect(() => client([{ status: 200 }], { timeoutMs: 1_000 }).sdk).not.toThrow();
    expect(() => client([{ status: 200 }], { timeoutMs: 600_000 }).sdk).not.toThrow();
  });

  it('cagiranin signal degeri zaman asimini KALDIRMAZ', async () => {
    // Onceki hal `options.signal ?? AbortSignal.timeout(...)` yaziyordu: cagiran
    // kendi sinyalini verdigi anda zaman asimi tamamen devre disi kaliyordu.
    // Burada cagiranin sinyali HIC ateslenmiyor; zaman asimi yine de dusmeli.
    const seen: Array<AbortSignal | undefined> = [];
    // Ayni yanlis-yesil sekli bu kolda da vardi: keep-alive'in hatasi da
    // `ZumpoConnectionError`a sarilir, yani tip iddiasi tek basina zaman
    // asiminin ateslendigini KANITLAMAZ. Bitiren dal acikca pinleniyor.
    let finishedBy: 'abort' | 'keep-alive' | undefined;
    const sdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      timeoutMs: 1_000,
      maxRetries: 0,
      sleep: async () => undefined,
      fetch: async (_url, init) => {
        seen.push(init?.signal);
        // Sunucu asili kaldi: istegi ancak bir iptal sinyali bitirebilir.
        return await new Promise<Response>((_resolve, reject) => {
          // KEEP-ALIVE BIR ARIZA CITIDIR, olay dongusu destegi DEGIL.
          //
          // DUZELTME (2026-09-01): burada onceden "`AbortSignal.timeout`
          // UNREF'lidir, dongu bosalir" yaziyordu ve bu TESHIS OLCULUP
          // CURUTULDU. Bu kol paket suiti icinde dustugunde ref'li bir 500 ms
          // sayac 9,5 sn boyunca SAPMADAN tikladi -- yani dongu ac degildi,
          // zaman asimi HIC ateslenmedi. Gercek sebep GC'ydi (bkz. asagidaki
          // "ZORLANMIS GC" kolu ve `client.ts` `createAttemptSignal` basligi).
          // Bugun butcenin zamanlayicisi bize ait ve REF'li; keep-alive yalnizca
          // bir kirilmada 10 sn'lik vitest zaman asimi yerine ADI OLAN bir hata
          // uretmek icin duruyor.
          const keepAlive = setTimeout(() => {
            finishedBy = 'keep-alive';
            reject(new Error('keep-alive expired before the client timeout'));
          }, 30_000);
          init?.signal?.addEventListener('abort', () => {
            finishedBy = 'abort';
            clearTimeout(keepAlive);
            reject(new Error('aborted'));
          });
        });
      },
    });

    const caller = new AbortController();
    await expect(
      sdk.request('listProfiles', { signal: caller.signal }),
    ).rejects.toBeInstanceOf(ZumpoConnectionError);

    expect(seen).toHaveLength(1);
    expect(finishedBy).toBe('abort');
    // Cagiranin sinyali ateslenmedi; dusuren sey zaman asimi oldu.
    expect(caller.signal.aborted).toBe(false);
    expect(seen[0]).not.toBe(caller.signal);
  }, 10_000);

  it('cagiranin iptali de calismaya devam eder', async () => {
    // Ikinci yon: birlesik sinyal zaman asimini korurken cagiranin iptalini
    // yutmamali.
    const sdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      timeoutMs: 600_000,
      maxRetries: 0,
      sleep: async () => undefined,
      fetch: async (_url, init) =>
        await new Promise<Response>((_resolve, reject) => {
          const keepAlive = setTimeout(() => {
            reject(new Error('keep-alive expired before the caller cancelled'));
          }, 30_000);
          init?.signal?.addEventListener('abort', () => {
            clearTimeout(keepAlive);
            reject(new Error('aborted'));
          });
        }),
    });

    const caller = new AbortController();
    const pending = sdk.request('listProfiles', { signal: caller.signal });
    caller.abort();

    await expect(pending).rejects.toBeInstanceOf(ZumpoConnectionError);
  });

  /*
   * ZORLANMIS GC KAPISI -- bu dosyadaki en degerli kol, cunku olctugu kusur
   * SESSIZ ve RASTGELE ateslenen bir kusurdu.
   *
   * OLCULEN KUSUR (2026-09-01, Node v22.11.0): uretim
   * `AbortSignal.any([caller, AbortSignal.timeout(ms)])` yaziyordu. Ilan olarak
   * dogru, davranis olarak kirik: `AbortSignal.any` kaynak sinyalleri ZAYIF
   * tutar ve Node'un `AbortSignal.timeout` zamanlayicisi da kendi sinyaline
   * ZAYIF baglanir. Arguman olarak yazilan gecici sinyali hicbir sey GUCLU
   * tutmadigi icin ilk major GC onu topluyor ve zaman asimi BIR DAHA HIC
   * ateslenmiyordu. Yukaridaki kol bunu ancak TESADUFEN yakaliyordu: dosya tek
   * basina kosarken 1 sn'de yesildi, paket suiti icinde (komsu dosyalar bellek
   * baskisi uretirken) 10 sn'de dustu.
   *
   * BU KOL TESADUFU KALDIRIR: GC ZORLANIR. Kapinin kendi olcum aleti de
   * dogrulanir -- kurbanlik bir nesnenin gercekten toplandigi pinlenir, yoksa
   * `gc()` sessizce calismaz hale geldiginde bu kol "GC hic kosmadigi icin"
   * yesil kalirdi; deponun adiyla yazdigi "0 olculdu, hepsi yesil" kabulunun
   * buradaki bicimi.
   */
  function acquireForcedGc(): () => void {
    setFlagsFromString('--expose-gc');
    const exposed: unknown = runInNewContext('gc');
    // Bayrak izolasyon geneli; acik birakmak diger kollarin davranisini
    // degistirebilirdi.
    setFlagsFromString('--no-expose-gc');
    if (typeof exposed !== 'function') {
      throw new TypeError('zorlanmis GC alinamadi: runInNewContext("gc") fonksiyon dondurmedi');
    }
    return exposed as () => void;
  }

  it('cagiranin signal i varken zaman asimi ZORLANMIS GC den sonra da ateslenir', async () => {
    const gc = acquireForcedGc();
    // Kurbanlik nesne YALNIZ bu WeakRef uzerinden erisilebilir; `deref()`
    // undefined donmesi major bir GC'nin gercekten kostugunun kanitidir.
    let gcProof: WeakRef<object> | undefined;
    /*
     * ISTEGI KIMIN BITIRDIGI AYRICA PINLENIR -- ve bu satir OLCULMUS bir
     * yanlis-yesili kapatiyor. Ilk halinde bu kol yalnizca
     * `rejects.toBeInstanceOf(ZumpoConnectionError)` diyordu; keep-alive'in
     * firlattigi hata da istemci tarafindan AYNI tipe sarilarak yeniden
     * firlatiliyor, yani kol zaman asimi HIC ateslenmeden de yesil kaliyordu.
     * Uretim kasitli olarak bozuldugunda (eski `AbortSignal.any` bicimi geri
     * kondu) tam olarak boyle davrandi: 8 sn keep-alive dolduktan sonra YESIL.
     */
    let finishedBy: 'abort' | 'keep-alive' | undefined;

    const sdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      timeoutMs: 1_000,
      maxRetries: 0,
      sleep: async () => undefined,
      fetch: async (_url, init) =>
        await new Promise<Response>((_resolve, reject) => {
          const keepAlive = setTimeout(() => {
            finishedBy = 'keep-alive';
            reject(new Error('timeout never fired after a forced GC'));
          }, 8_000);
          init?.signal?.addEventListener('abort', () => {
            finishedBy = 'abort';
            clearTimeout(keepAlive);
            reject(new Error('aborted'));
          });
          // GC istek UCUSTAYKEN ve AYRI BIR JOB'da kosar: bir WeakRef'in hedefi
          // olusturuldugu job boyunca canli tutulur (KeepDuringJob), yani ayni
          // turda toplanamazdi.
          setTimeout(() => {
            gcProof = new WeakRef({ sacrificial: true });
            setTimeout(() => {
              gc();
              gc();
            }, 0);
          }, 50);
        }),
    });

    const caller = new AbortController();
    await expect(
      sdk.request('listProfiles', { signal: caller.signal }),
    ).rejects.toBeInstanceOf(ZumpoConnectionError);

    // ASIL IDDIA: istegi BITIREN sey zaman asimiydi, keep-alive citi degil.
    expect(finishedBy).toBe('abort');
    // OLCUM ALETININ KENDI DOGRULAMASI: GC gercekten kostu.
    expect(gcProof).toBeDefined();
    expect(gcProof!.deref()).toBeUndefined();
    // Dusuren sey zaman asimi oldu, cagiranin iptali degil.
    expect(caller.signal.aborted).toBe(false);
  }, 15_000);

  it('tavani asan bir yanit govdesini bellege ALMADAN reddeder', async () => {
    const oversized = 'x'.repeat(RESPONSE_READ_MAX_BYTES + 1);
    const sdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      maxRetries: 0,
      sleep: async () => undefined,
      fetch: async () =>
        new Response(oversized, {
          status: 502,
          headers: { 'content-type': 'text/html' },
        }),
    });

    await expect(sdk.request('listProfiles', {})).rejects.toMatchObject({
      name: 'ZumpoConnectionError',
      message: expect.stringContaining(String(RESPONSE_READ_MAX_BYTES)),
    });
  });

  it('tavanin ALTINDAKI bir govdeyi normal okur', async () => {
    // POZITIF KONTROL: sinirli okuma her govdeyi reddetseydi yukaridaki kol
    // yine yesil kalirdi. Bu kol coklu parcali akisin dogru birlestigini de
    // olcer (TextDecoder `stream: true`).
    const { sdk } = client([
      { status: 200, body: { data: [{ id: 'x'.repeat(4_096) }], hasMore: false, nextCursor: null } },
    ]);

    await expect(
      sdk.request<{ data: Array<{ id: string }> }>('listProfiles', {}),
    ).resolves.toMatchObject({ data: [{ id: 'x'.repeat(4_096) }] });
  });
});

describe('ZumpoClient — ZUMPO_API_KEY ve kaynak ad alanlari', () => {
  it('ZUMPO_API_KEY ortam degiskeninden anahtari okur', async () => {
    const previous = process.env.ZUMPO_API_KEY;
    const envKey = 'sk_test_' + 'e'.repeat(64);
    process.env.ZUMPO_API_KEY = envKey;
    try {
      const { fetch, calls } = stubFetch([{ status: 200, body: { data: [] } }]);
      const sdk = new ZumpoClient({ baseUrl: 'https://api.example.test/v1', fetch });
      await sdk.profiles.listProfiles();
      expect(calls[0]!.headers.authorization).toBe(`Bearer ${envKey}`);
      expect(calls[0]!.url).toBe('https://api.example.test/v1/profiles');
    } finally {
      if (previous === undefined) delete process.env.ZUMPO_API_KEY;
      else process.env.ZUMPO_API_KEY = previous;
    }
  });

  it('kaynak ad alanlari ayni request omurgasina delegasyon yapar', async () => {
    const { sdk, calls } = client([
      { status: 200, body: { data: [], hasMore: false, nextCursor: null } },
      { status: 200, body: { id: 'p1' } },
    ]);
    await sdk.profiles.listProfiles({ query: { limit: 10 } });
    await sdk.posts.getPost({ path: { postId: 'p1' } });
    expect(calls[0]!.method).toBe('GET');
    expect(calls[0]!.url).toBe('https://api.example.test/v1/profiles?limit=10');
    expect(calls[1]!.method).toBe('GET');
    expect(calls[1]!.url).toBe('https://api.example.test/v1/posts/p1');
    // Ayni namespace ikinci erisimde onbellekten gelir.
    expect(sdk.profiles).toBe(sdk.profiles);
  });

  it('kaynak ad alanlarindaki ...All() yontemleri coklu sayfa cursor iterasyonu yapar', async () => {
    const { sdk, calls } = client([
      {
        status: 200,
        body: {
          data: [
            { id: 'p1', name: 'One', timezone: 'UTC' },
            { id: 'p2', name: 'Two', timezone: 'UTC' },
          ],
          hasMore: true,
          nextCursor: 'cur_2',
        },
      },
      {
        status: 200,
        body: {
          data: [{ id: 'p3', name: 'Three', timezone: 'UTC' }],
          hasMore: false,
          nextCursor: null,
        },
      },
    ]);

    const ids: string[] = [];
    for await (const profile of sdk.profiles.listProfilesAll({ query: { limit: 2 } })) {
      // Type inference check: `profile` is inferred as ProfileDto (has `.id` and `.name`).
      ids.push(`${profile.id}:${profile.name}`);
    }
    expect(ids).toEqual(['p1:One', 'p2:Two', 'p3:Three']);
    expect(calls).toHaveLength(2);
    expect(new URL(calls[0]!.url).searchParams.get('limit')).toBe('2');
    expect(new URL(calls[0]!.url).searchParams.has('cursor')).toBe(false);
    expect(new URL(calls[1]!.url).searchParams.get('limit')).toBe('2');
    expect(new URL(calls[1]!.url).searchParams.get('cursor')).toBe('cur_2');

    // Non-paginated methods do not expose *All helpers at runtime or compile time.
    expect('getProfileAll' in sdk.profiles).toBe(false);
    expect('createProfileAll' in sdk.profiles).toBe(false);
    if (false) {
      // @ts-expect-error getProfile is not a cursor-paginated operation.
      void sdk.profiles.getProfileAll;
      // @ts-expect-error createPost is not a cursor-paginated operation.
      void sdk.posts.createPostAll;
    }
  });

  it('...All() path parametrelerini korur ve nextCursor null ise durur', async () => {
    const { sdk, calls } = client([
      {
        status: 200,
        body: {
          data: [{ id: 'sec_1', name: 'Launches', boardId: 'b_1' }],
          hasMore: true,
          nextCursor: null,
        },
      },
    ]);

    const seen: string[] = [];
    for await (const section of sdk.accounts.listPinterestBoardSectionsAll({
      path: { accountId: 'acc_42' },
      query: { limit: 10 },
    })) {
      seen.push(section.id);
    }
    expect(seen).toEqual(['sec_1']);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe(
      'https://api.example.test/v1/accounts/acc_42/pinterest-board-sections?limit=10',
    );
  });
});

describe('ZumpoClient — waitForJob', () => {
  it('polls queued -> running -> succeeded with gentle exponential backoff', async () => {
    const delays: number[] = [];
    const { sdk, calls } = client(
      [
        { status: 200, body: { id: 'job_1/a', status: 'queued', progress: 0 } },
        { status: 200, body: { id: 'job_1/a', status: 'running', progress: 50 } },
        {
          status: 200,
          body: {
            id: 'job_1/a',
            status: 'succeeded',
            progress: 100,
            result: { exported: 42 },
          },
        },
      ],
      {
        sleep: async (ms) => {
          delays.push(ms);
        },
      },
    );

    const completed = await sdk.waitForJob<{ exported: number }>('job_1/a', {
      pollIntervalMs: 1_000,
      maxPollIntervalMs: 5_000,
      timeoutMs: 30_000,
    });

    expect(completed.status).toBe('succeeded');
    expect(completed.result).toEqual({ exported: 42 });
    expect(calls).toHaveLength(3);
    expect(calls[0]!.method).toBe('GET');
    expect(calls[0]!.url).toBe('https://api.example.test/v1/jobs/job_1%2Fa');
    expect(delays).toEqual([1_000, 1_500]);
  });

  it('resolves immediately for already-succeeded input and accepts { jobId } objects', async () => {
    const { sdk, calls } = client([
      { status: 200, body: { id: 'a1b2c3d4e5f6a7b8c9d0e1f2', status: 'succeeded', result: { ok: true } } },
    ]);

    const immediate = await sdk.waitForJob<{ count: number }>({
      id: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      status: 'succeeded',
      result: { count: 7 },
    });
    expect(immediate.result).toEqual({ count: 7 });
    expect(calls).toHaveLength(0);

    const viaJobId = await sdk.waitForJob<{ ok: boolean }>({
      jobId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
    });
    expect(viaJobId.result).toEqual({ ok: true });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe('https://api.example.test/v1/jobs/a1b2c3d4e5f6a7b8c9d0e1f2');
  });

  it('throws ZumpoJobError (reason: failed) when the job fails', async () => {
    const jobId = 'b1b2c3d4e5f6a7b8c9d0e1f2';
    const { sdk, calls } = client([
      { status: 200, body: { id: jobId, status: 'running', progress: 25 } },
      {
        status: 200,
        body: {
          id: jobId,
          status: 'failed',
          progress: 25,
          error: { code: 'upstream_rejected', message: 'Remote rejected export' },
        },
      },
    ]);

    const error = await sdk
      .waitForJob(jobId, { pollIntervalMs: 10, maxPollIntervalMs: 20 })
      .catch((cause: unknown) => cause);

    expect(error).toBeInstanceOf(ZumpoJobError);
    expect(error).toBeInstanceOf(ZumpoError);
    const typed = error as ZumpoJobError;
    expect(typed.reason).toBe('failed');
    expect(typed.jobId).toBe(jobId);
    expect(typed.job?.status).toBe('failed');
    expect(typed.job?.error).toEqual({
      code: 'upstream_rejected',
      message: 'Remote rejected export',
    });
    expect(typed.message).toContain('Remote rejected export');
    expect(calls).toHaveLength(2);
  });

  it('throws ZumpoJobError (reason: timeout) when timeoutMs elapses', async () => {
    const jobId = 'c1b2c3d4e5f6a7b8c9d0e1f2';
    const { fetch } = stubFetch([
      { status: 200, body: { id: jobId, status: 'running', progress: 10 } },
    ]);
    const sdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      fetch,
    });

    const error = await sdk
      .waitForJob(jobId, { timeoutMs: 45, pollIntervalMs: 15, maxPollIntervalMs: 20 })
      .catch((cause: unknown) => cause);

    expect(error).toBeInstanceOf(ZumpoJobError);
    const typed = error as ZumpoJobError;
    expect(typed.reason).toBe('timeout');
    expect(typed.jobId).toBe(jobId);
    expect(typed.job?.status).toBe('running');
  });

  it('throws ZumpoJobError (reason: aborted) when AbortSignal triggers', async () => {
    const jobId = 'd1b2c3d4e5f6a7b8c9d0e1f2';
    const preAborted = new AbortController();
    preAborted.abort();

    const { sdk: preSdk, calls: preCalls } = client([
      { status: 200, body: { id: jobId, status: 'queued', progress: 0 } },
    ]);
    const preError = await preSdk
      .waitForJob(jobId, { signal: preAborted.signal })
      .catch((cause: unknown) => cause);
    expect(preError).toBeInstanceOf(ZumpoJobError);
    expect((preError as ZumpoJobError).reason).toBe('aborted');
    expect((preError as ZumpoJobError).jobId).toBe(jobId);
    expect(preCalls).toHaveLength(0);

    // Abort mid-poll while sleeping between attempts.
    const { fetch } = stubFetch([
      { status: 200, body: { id: jobId, status: 'queued', progress: 0 } },
    ]);
    const liveSdk = new ZumpoClient({
      apiKey: 'sk_test_' + 'a'.repeat(64),
      baseUrl: 'https://api.example.test/v1',
      fetch,
    });
    const controller = new AbortController();
    const pending = liveSdk.waitForJob(jobId, {
      timeoutMs: 30_000,
      pollIntervalMs: 5_000,
      maxPollIntervalMs: 5_000,
      signal: controller.signal,
    });
    setTimeout(() => controller.abort(), 20);

    const midError = await pending.catch((cause: unknown) => cause);
    expect(midError).toBeInstanceOf(ZumpoJobError);
    expect((midError as ZumpoJobError).reason).toBe('aborted');
    expect((midError as ZumpoJobError).jobId).toBe(jobId);
    expect((midError as ZumpoJobError).job?.status).toBe('queued');
  });
});
