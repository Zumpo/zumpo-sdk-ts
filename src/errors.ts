// S10 Gorev 7 — SDK hata tipleri.
//
// Uc ayri sinif var cunku cagiranin uclerine verecegi tepki farklidir:
//   * ZumpoApiError    — sunucu konustu, istek reddedildi. Koda gore dallanilir.
//   * ZumpoConnectionError — sunucuya hic ulasilamadi. Yeniden denenebilir.
//   * ZumpoSignatureError  — webhook dogrulanamadi. ISTEK REDDEDILMELIDIR.
//
// Hepsi tek bir taban sinifi paylasir ki `catch (e) { if (e instanceof
// ZumpoError) }` tek kontrolle calissin.

import type { components } from './generated/types.js';

export class ZumpoError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

// Yayinlanan zarfin `details` alaninin sekli, URETILMIS semadan TUREVI --
// yerel bir kopya degil. Sunucu semayi daraltirsa (or. `Record<string, string>`)
// ya da alani kaldirirsa burasi `tsc --noEmit` altinda kirmizi olur; elle
// yazilmis bir `Record<string, unknown>` ise sessizce bayatlardi. Kopukluk
// ayrica `test/errors.test.ts` icindeki iki kapiyla da olculur.
//
// Alanin NE TASIYAMAYACAGI (saglayici metni, ham upstream govde, kimlik
// bilgisi, son kullanici PII'si) `@zumpo/core` icindeki `ZumpoErrorInit.details`
// uzerinde yazili ve burada TEKRARLANMIYOR: sinir kaynakta uygulanir, SDK
// yalnizca sunucunun yayinladigini tasir. Paylasilan bir kuralin yerel kopyasi
// bu deponun baskin kusur sinifi.
type ZumpoErrorDetails = components['schemas']['ZumpoErrorDto']['details'];
// Saglayici kaynakli hata (karar defteri "ZNP-2026-12-02c" madde 3). `details`
// ile ayni kural: sekil URETILMIS semadan turer, sinir (temizleme) sunucuda.
type ZumpoErrorPlatform = components['schemas']['ZumpoErrorDto']['platform'];
type ZumpoErrorPlatformError = components['schemas']['ZumpoErrorDto']['platformError'];

export interface ZumpoApiErrorFields {
  status: number;
  type: string;
  code: string;
  message: string;
  param?: string;
  requestId?: string;
  docUrl?: string;
  details?: ZumpoErrorDetails;
  platform?: ZumpoErrorPlatform;
  platformError?: ZumpoErrorPlatformError;
}

export class ZumpoApiError extends ZumpoError {
  readonly status: number;
  readonly type: string;
  readonly code: string;
  readonly param: string | undefined;
  readonly requestId: string | undefined;
  readonly docUrl: string | undefined;
  // `param`in kalibi: readonly, her zaman VAR olan ozellik, degeri opsiyonel.
  readonly details: ZumpoErrorDetails;
  // Platformun adi ve kendi (sunucuda temizlenmis) hata nesnesi; yalniz
  // saglayici kaynakli hatalarda dolu. Dallanma yine `code` uzerinden yapilir.
  readonly platform: ZumpoErrorPlatform;
  readonly platformError: ZumpoErrorPlatformError;
  // Sunucunun Retry-After basligindan cozulur; geri cekilme hesabinda bizim
  // ustel tahminimizin YERINE gecer.
  retryAfterMs: number | undefined;

  constructor(fields: ZumpoApiErrorFields) {
    super(fields.message);
    this.status = fields.status;
    this.type = fields.type;
    this.code = fields.code;
    this.param = fields.param;
    this.requestId = fields.requestId;
    this.docUrl = fields.docUrl;
    this.details = fields.details;
    this.platform = fields.platform;
    this.platformError = fields.platformError;
    this.retryAfterMs = undefined;
  }

  // Gecici mi? Sunucu tarafi tekrar denendiginde farkli cevap verebilir mi.
  get retryable(): boolean {
    return this.status === 429 || this.status >= 500;
  }
}

export class ZumpoConnectionError extends ZumpoError {
  constructor(
    message: string,
    readonly cause: unknown,
  ) {
    super(message);
  }
}

export class ZumpoSignatureError extends ZumpoError {}

export type ZumpoJobErrorReason = 'failed' | 'timeout' | 'aborted';

export type ZumpoJobStatus = 'queued' | 'running' | 'succeeded' | 'failed';

export interface ZumpoJobSnapshot<T = Record<string, unknown>> {
  readonly id: string;
  readonly kind?: string;
  readonly status: ZumpoJobStatus;
  readonly progress?: number;
  readonly resourceType?: string | null;
  readonly resourceId?: string | null;
  readonly result?: T | null;
  readonly error?: Record<string, unknown> | null;
  readonly startedAt?: string | null;
  readonly finishedAt?: string | null;
  readonly expiresAt?: string | null;
  readonly createdAt?: string;
  readonly updatedAt?: string;
}

export class ZumpoJobError extends ZumpoError {
  readonly reason: ZumpoJobErrorReason;
  readonly jobId: string;
  readonly job: ZumpoJobSnapshot<unknown> | undefined;

  constructor(
    reason: ZumpoJobErrorReason,
    jobId: string,
    message: string,
    job?: ZumpoJobSnapshot<unknown>,
  ) {
    super(message);
    this.reason = reason;
    this.jobId = jobId;
    this.job = job;
  }
}

interface ErrorEnvelope {
  error?: unknown;
  type?: unknown;
  code?: unknown;
  param?: unknown;
  requestId?: unknown;
  docUrl?: unknown;
  details?: unknown;
  platform?: unknown;
  platformError?: unknown;
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '' ? value : undefined;
}

// `text`in nesne karsiligi. Sema `type: object` diyor, ama govdenin sozlesmeye
// uydugu GARANTI DEGIL (dosya basindaki `toApiError` notu), o yuzden dizi,
// `null` ve ilkel degerler `undefined`a duser -- cagiran `e.details`i gordugunde
// anahtar okuyabilecegine guvenebilmelidir.
//
// BOS NESNE KABUL EDILIR: `text` bos DIZEYI eliyor cunku '' bir mesaj degildir;
// `{}` icin ayni gerekce yok ve sunucu zaten alani yoksa hic yazmiyor. Var
// olmayan bir emptiness kurali icat etmek, tel uzerindeki davranisi degistirirdi.
function record(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

// Bir cevabi ZumpoApiError'a cevirir.
//
// Govde SOZLESMEYE UYMAYABILIR: araya giren bir proxy 502'yi HTML ile
// donebilir, bir yuk dengeleyici bos govde gonderebilir. Bu durumda da tipli
// bir hata uretiyoruz — cagiran `e.status`a her zaman guvenebilmelidir.
export function toApiError(status: number, body: unknown): ZumpoApiError {
  const envelope = (typeof body === 'object' && body !== null ? body : {}) as ErrorEnvelope;
  return new ZumpoApiError({
    status,
    type: text(envelope.type) ?? 'api_error',
    code: text(envelope.code) ?? 'unknown_error',
    message: text(envelope.error) ?? `Request failed with status ${status}`,
    param: text(envelope.param),
    requestId: text(envelope.requestId),
    docUrl: text(envelope.docUrl),
    details: record(envelope.details),
    // `platform` sunucuda kapali bir enum; burada yalniz dize olup olmadigi
    // sinanir, cunku SDK'nin yeni bir degeri reddetmesi musteriye hatanin
    // kendisini kaybettirirdi.
    platform: text(envelope.platform) as ZumpoErrorPlatform,
    platformError: record(envelope.platformError),
  });
}
