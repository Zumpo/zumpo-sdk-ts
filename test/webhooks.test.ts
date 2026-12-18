import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';

import {
  WEBHOOK_EVENT_ID_HEADER,
  WEBHOOK_SIGNATURE_HEADER,
  WEBHOOK_TIMESTAMP_HEADER,
  ZumpoSignatureError,
  constructWebhookEvent,
  verifyWebhookSignature,
} from '../src/index.js';

// S10 Gorev 7 — webhook dogrulama.
//
// Bu SDK'nin sunucu tarafinin AYNASIDIR ve sozlesmesi PRD §8.4'te kilitlidir:
// HMAC-SHA256(timestamp + "." + rawBody), kucuk harf hex, unix SANIYE.
// Asagidaki testler beklenen imzayi SDK kodunu cagirmadan, elle uretir —
// boylece SDK kendi hatasini dogrulayamaz.

const SECRET = 'whsec_test_secret';

function sign(timestamp: number, body: string, secret = SECRET): string {
  return createHmac('sha256', secret).update(`${timestamp}.${body}`, 'utf8').digest('hex');
}

const NOW_SECONDS = 1_785_600_000;
const RAW_BODY = JSON.stringify({
  id: 'evt_1',
  type: 'post.published',
  createdAt: '2026-07-31T12:00:00.000Z',
  data: { postId: 'p1' },
});

describe('verifyWebhookSignature', () => {
  it('dogru imzayi kabul eder', () => {
    expect(
      verifyWebhookSignature({
        secret: SECRET,
        timestampSeconds: NOW_SECONDS,
        rawBody: RAW_BODY,
        signature: sign(NOW_SECONDS, RAW_BODY),
      }),
    ).toBe(true);
  });

  it('yanlis gizi reddeder', () => {
    expect(
      verifyWebhookSignature({
        secret: SECRET,
        timestampSeconds: NOW_SECONDS,
        rawBody: RAW_BODY,
        signature: sign(NOW_SECONDS, RAW_BODY, 'whsec_other'),
      }),
    ).toBe(false);
  });

  it('degistirilmis govdeyi reddeder', () => {
    expect(
      verifyWebhookSignature({
        secret: SECRET,
        timestampSeconds: NOW_SECONDS,
        rawBody: `${RAW_BODY} `,
        signature: sign(NOW_SECONDS, RAW_BODY),
      }),
    ).toBe(false);
  });

  it('baska bir timestamp ile uretilmis imzayi reddeder', () => {
    // timestamp imzaya DAHILDIR; olmasaydi eski bir govde yeni bir zamanla
    // yeniden oynatilabilirdi.
    expect(
      verifyWebhookSignature({
        secret: SECRET,
        timestampSeconds: NOW_SECONDS,
        rawBody: RAW_BODY,
        signature: sign(NOW_SECONDS + 1, RAW_BODY),
      }),
    ).toBe(false);
  });

  it('hex olmayan imzayi FIRLATMADAN reddeder', () => {
    for (const signature of ['', 'nope', 'A'.repeat(64), 'ab', 'x'.repeat(64)]) {
      expect(
        verifyWebhookSignature({
          secret: SECRET,
          timestampSeconds: NOW_SECONDS,
          rawBody: RAW_BODY,
          signature,
        }),
      ).toBe(false);
    }
  });
});

describe('constructWebhookEvent', () => {
  function headers(overrides: Record<string, string> = {}): Record<string, string> {
    return {
      [WEBHOOK_SIGNATURE_HEADER]: sign(NOW_SECONDS, RAW_BODY),
      [WEBHOOK_TIMESTAMP_HEADER]: String(NOW_SECONDS),
      [WEBHOOK_EVENT_ID_HEADER]: 'evt_1',
      ...overrides,
    };
  }

  it('gecerli istegi ayristirilmis olaya cevirir', () => {
    const event = constructWebhookEvent({
      rawBody: RAW_BODY,
      headers: headers(),
      secret: SECRET,
      now: new Date(NOW_SECONDS * 1000),
    });
    expect(event.id).toBe('evt_1');
    expect(event.type).toBe('post.published');
  });

  it('gecersiz imzada firlatir', () => {
    expect(() =>
      constructWebhookEvent({
        rawBody: RAW_BODY,
        headers: headers({ [WEBHOOK_SIGNATURE_HEADER]: 'a'.repeat(64) }),
        secret: SECRET,
        now: new Date(NOW_SECONDS * 1000),
      }),
    ).toThrow(ZumpoSignatureError);
  });

  it('tolerans disindaki timestamp i reddeder (replay koruyucusu)', () => {
    const stale = new Date((NOW_SECONDS + 10 * 60) * 1000);
    expect(() =>
      constructWebhookEvent({
        rawBody: RAW_BODY,
        headers: headers(),
        secret: SECRET,
        now: stale,
      }),
    ).toThrow(ZumpoSignatureError);
  });

  it('GELECEKTEKI bir timestamp i de reddeder', () => {
    // Tek yonlu kontrol, saati ileri alan bir saldirganin imzayi sinirsiz
    // sure gecerli kilmasina izin verirdi.
    const early = new Date((NOW_SECONDS - 10 * 60) * 1000);
    expect(() =>
      constructWebhookEvent({
        rawBody: RAW_BODY,
        headers: headers(),
        secret: SECRET,
        now: early,
      }),
    ).toThrow(ZumpoSignatureError);
  });

  it('eksik basliklari reddeder', () => {
    for (const missing of [
      WEBHOOK_SIGNATURE_HEADER,
      WEBHOOK_TIMESTAMP_HEADER,
    ]) {
      const incomplete = headers();
      delete incomplete[missing];
      expect(() =>
        constructWebhookEvent({
          rawBody: RAW_BODY,
          headers: incomplete,
          secret: SECRET,
          now: new Date(NOW_SECONDS * 1000),
        }),
      ).toThrow(ZumpoSignatureError);
    }
  });

  it('baslik adlarinda buyuk/kucuk harf farkini tolere eder', () => {
    // Node'un http sunucusu basliklari kucuk harfe indirir ama her cerceve
    // indirmez; SDK'nin bu yuzden kirilmamasi gerekir.
    const upper: Record<string, string> = {};
    for (const [k, v] of Object.entries(headers())) upper[k.toUpperCase()] = v;
    expect(() =>
      constructWebhookEvent({
        rawBody: RAW_BODY,
        headers: upper,
        secret: SECRET,
        now: new Date(NOW_SECONDS * 1000),
      }),
    ).not.toThrow();
  });

  it('imza gecerli ama govde bozuk JSON ise firlatir', () => {
    const body = '{not json';
    expect(() =>
      constructWebhookEvent({
        rawBody: body,
        headers: headers({ [WEBHOOK_SIGNATURE_HEADER]: sign(NOW_SECONDS, body) }),
        secret: SECRET,
        now: new Date(NOW_SECONDS * 1000),
      }),
    ).toThrow(ZumpoSignatureError);
  });
});
