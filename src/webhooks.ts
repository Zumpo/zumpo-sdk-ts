import { createHmac, timingSafeEqual } from 'node:crypto';
import { ZumpoSignatureError } from './errors.js';

// Webhook signature verification:
// HMAC-SHA256(timestamp + "." + rawBody) in lowercase hex, using unix seconds.

export const WEBHOOK_SIGNATURE_HEADER = 'x-zumpo-signature';
export const WEBHOOK_TIMESTAMP_HEADER = 'x-zumpo-timestamp';
export const WEBHOOK_EVENT_ID_HEADER = 'x-zumpo-event-id';

// Replay penceresi. Bir saldirgan yakaladigi bir istegi bu suredan sonra
// yeniden oynatamaz.
export const DEFAULT_TOLERANCE_SECONDS = 5 * 60;

export interface ZumpoWebhookEvent<T = unknown> {
  id: string;
  type: string;
  createdAt: string;
  data: T;
}

export function verifyWebhookSignature(input: {
  secret: string;
  timestampSeconds: number;
  rawBody: string;
  signature: string;
}): boolean {
  // Once BICIM: timingSafeEqual farkli uzunluklarda FIRLATIR, dolayisiyla
  // uzunlugu dogrulamadan cagirmak bir DoS yuzeyi olurdu.
  if (!/^[0-9a-f]{64}$/.test(input.signature)) return false;
  const expected = Buffer.from(
    createHmac('sha256', input.secret)
      .update(`${input.timestampSeconds}.${input.rawBody}`, 'utf8')
      .digest('hex'),
    'hex',
  );
  const given = Buffer.from(input.signature, 'hex');
  if (expected.length !== given.length) return false;
  return timingSafeEqual(expected, given);
}

function header(headers: Record<string, string | string[] | undefined>, name: string): string {
  // Baslik adlari HTTP'de buyuk/kucuk harf duyarsizdir ve her cerceve onlari
  // kucuk harfe indirmez.
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() !== name) continue;
    const single = Array.isArray(value) ? value[0] : value;
    if (typeof single === 'string' && single !== '') return single;
  }
  throw new ZumpoSignatureError(`Missing ${name} header.`);
}

// Ham govdeyi dogrular ve ayristirir.
//
// `rawBody` GERCEKTEN ham olmalidir. Ayristirilip yeniden serilestirilmis bir
// govde anahtar sirasini ya da bosluklari degistirebilir ve imza tutmaz —
// bu, dogru imzali istekleri reddeden en yaygin entegrasyon hatasidir.
export function constructWebhookEvent<T = unknown>(input: {
  rawBody: string;
  headers: Record<string, string | string[] | undefined>;
  secret: string;
  now?: Date;
  toleranceSeconds?: number;
}): ZumpoWebhookEvent<T> {
  const signature = header(input.headers, WEBHOOK_SIGNATURE_HEADER);
  const rawTimestamp = header(input.headers, WEBHOOK_TIMESTAMP_HEADER);

  const timestampSeconds = Number(rawTimestamp);
  if (!Number.isFinite(timestampSeconds) || !Number.isInteger(timestampSeconds)) {
    throw new ZumpoSignatureError('The webhook timestamp header is malformed.');
  }

  const tolerance = input.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;
  const nowSeconds = Math.floor((input.now?.getTime() ?? Date.now()) / 1000);
  // MUTLAK fark: tek yonlu bir kontrol, saatini ileri alan bir gonderenin
  // imzayi sinirsiz sure gecerli kilmasina izin verirdi.
  if (Math.abs(nowSeconds - timestampSeconds) > tolerance) {
    throw new ZumpoSignatureError(
      'The webhook timestamp is outside the tolerance window.',
    );
  }

  if (
    !verifyWebhookSignature({
      secret: input.secret,
      timestampSeconds,
      rawBody: input.rawBody,
      signature,
    })
  ) {
    throw new ZumpoSignatureError('The webhook signature does not match.');
  }

  // Ayristirma imza DOGRULANDIKTAN sonra yapilir: dogrulanmamis bir govdeyi
  // ayristirmak, gonderen kim olursa olsun ayristiriciyi ona acmak olurdu.
  try {
    return JSON.parse(input.rawBody) as ZumpoWebhookEvent<T>;
  } catch {
    throw new ZumpoSignatureError('The webhook body is not valid JSON.');
  }
}
