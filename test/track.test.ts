import { describe, expect, it, vi } from 'vitest';

import { RESPONSE_READ_MAX_BYTES } from '../src/client.js';
import {
  ZumpoApiError,
  ZumpoClient,
  ZumpoConnectionError,
  type FetchLike,
  type TrackOptions,
  type TrackResult,
  type TrackUser,
} from '../src/index.js';

interface RecordedCall {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | undefined;
}

function makeClient(
  handler: (
    call: RecordedCall,
    attemptIndex: number,
    signal?: AbortSignal,
  ) => Response | Promise<Response>,
  options: Partial<ConstructorParameters<typeof ZumpoClient>[0]> = {},
): { sdk: ZumpoClient; calls: RecordedCall[] } {
  const calls: RecordedCall[] = [];
  const fetch: FetchLike = async (url, init) => {
    const headers: Record<string, string> = {};
    for (const [k, v] of Object.entries(init?.headers ?? {})) {
      headers[k.toLowerCase()] = v;
    }
    const call: RecordedCall = {
      url: String(url),
      method: init?.method ?? 'GET',
      headers,
      body: typeof init?.body === 'string' ? init.body : undefined,
    };
    calls.push(call);
    return handler(call, calls.length - 1, init?.signal);
  };
  const sdk = new ZumpoClient({
    apiKey: 'sk_test_' + 'a'.repeat(64),
    baseUrl: 'https://api.example.test/v1',
    fetch,
    sleep: async () => undefined,
    ...options,
  });
  return { sdk, calls };
}

const SAMPLE_SEND_EVENTS_RESPONSE = {
  destinations: [],
  eventsReceived: 1,
  queuedDestinations: 1,
  stored: true,
  testCode: null,
};

describe('ZumpoClient.track', () => {
  it('splits flat TrackUser fields, maps ip -> ipAddress, merges clickIds, and maps properties -> platformData', async () => {
    const { sdk, calls } = makeClient(
      () =>
        new Response(JSON.stringify(SAMPLE_SEND_EVENTS_RESPONSE), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const sendEventsSpy = vi.spyOn(sdk.events, 'sendEvents');
    const user: TrackUser = {
      email: 'buyer@example.test',
      phone: '+14155550199',
      firstName: 'Ada',
      lastName: 'Lovelace',
      city: 'London',
      country: 'GB',
      externalId: 'cust_42',
      ip: '203.0.113.10',
      userAgent: 'ZumpoTest/1.0',
      fbc: 'fb.1.1700000000.AbCdEf',
      fbp: 'fb.1.1700000000.123456789',
      gclid: 'CjwKCAiA_flat',
      clickIds: {
        ttclid: 'tt_nested_123',
      },
    };
    const options: TrackOptions = {
      profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      eventId: 'evt_explicit_1',
      eventTime: 1_700_000_000,
      value: 99.5,
      currency: 'USD',
      user,
      items: [{ id: 'sku_1', name: 'Pro Plan', price: 99.5, quantity: 1 }],
      sourceUrl: 'https://shop.example.test/checkout',
      campaign: { id: 'cmp_1', name: 'Launch' },
      actionSource: 'web',
      consent: { adUserData: 'GRANTED', adPersonalization: 'GRANTED' },
      destinations: [
        {
          accountId: 'b1b2c3d4e5f6a7b8c9d0e1f2',
          destinationId: 'pixel_123',
        },
      ],
      properties: { coupon: 'WELCOME10', plan: 'pro' },
      idempotencyKey: 'idem-track-1',
    };

    const result: TrackResult = await sdk.track('Purchase', options);

    expect(sendEventsSpy).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      eventId: 'evt_explicit_1',
      response: SAMPLE_SEND_EVENTS_RESPONSE,
    });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.method).toBe('POST');
    expect(calls[0]!.url).toBe('https://api.example.test/v1/events');
    expect(calls[0]!.headers['idempotency-key']).toBe('idem-track-1');

    const sent = JSON.parse(calls[0]!.body ?? '');
    expect(sent).toEqual({
      profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      destinations: [
        {
          accountId: 'b1b2c3d4e5f6a7b8c9d0e1f2',
          destinationId: 'pixel_123',
        },
      ],
      events: [
        {
          eventName: 'Purchase',
          eventId: 'evt_explicit_1',
          eventTime: 1_700_000_000,
          value: 99.5,
          currency: 'USD',
          items: [{ id: 'sku_1', name: 'Pro Plan', price: 99.5, quantity: 1 }],
          sourceUrl: 'https://shop.example.test/checkout',
          campaign: { id: 'cmp_1', name: 'Launch' },
          actionSource: 'web',
          consent: { adUserData: 'GRANTED', adPersonalization: 'GRANTED' },
          platformData: { coupon: 'WELCOME10', plan: 'pro' },
          user: {
            email: 'buyer@example.test',
            phone: '+14155550199',
            firstName: 'Ada',
            lastName: 'Lovelace',
            city: 'London',
            country: 'GB',
            externalId: 'cust_42',
            ipAddress: '203.0.113.10',
            userAgent: 'ZumpoTest/1.0',
            clickIds: {
              fbc: 'fb.1.1700000000.AbCdEf',
              fbp: 'fb.1.1700000000.123456789',
              gclid: 'CjwKCAiA_flat',
              ttclid: 'tt_nested_123',
            },
          },
        },
      ],
    });
    expect(sent.events[0].user.ip).toBeUndefined();
    expect(sent.events[0].user.fbc).toBeUndefined();
  });

  it('falls back from eventId to orderId and then to a random UUID', async () => {
    const { sdk, calls } = makeClient(
      () =>
        new Response(JSON.stringify(SAMPLE_SEND_EVENTS_RESPONSE), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const fromOrder = await sdk.track('Purchase', {
      profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
      orderId: 'order_98765',
      eventTime: new Date('2026-06-15T12:00:00.999Z'),
    });
    expect(fromOrder.eventId).toBe('order_98765');
    const firstPayload = JSON.parse(calls[0]!.body ?? '');
    expect(firstPayload.events[0].eventId).toBe('order_98765');
    expect(firstPayload.events[0].eventTime).toBe(
      Math.floor(Date.parse('2026-06-15T12:00:00.999Z') / 1000),
    );
    expect(firstPayload.events[0].user).toEqual({});

    const generated = await sdk.track('Lead', {
      profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
    });
    expect(generated.eventId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
    const secondPayload = JSON.parse(calls[1]!.body ?? '');
    expect(secondPayload.events[0].eventId).toBe(generated.eventId);
  });

  it('rejects blank eventName or blank profileId before making a network call', async () => {
    const { sdk, calls } = makeClient(() => new Response('{}', { status: 200 }));

    await expect(
      sdk.track('   ', { profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2' }),
    ).rejects.toThrow(TypeError);
    await expect(sdk.track('Purchase', { profileId: '   ' })).rejects.toThrow(
      TypeError,
    );
    expect(calls).toHaveLength(0);
  });

  it('rejects 64-char SHA-256 hex strings in user.email or user.phone before network', async () => {
    const { sdk, calls } = makeClient(() => new Response('{}', { status: 200 }));
    const shaLower = 'a'.repeat(64);
    const shaUpper = '0123456789ABCDEF'.repeat(4);

    await expect(
      sdk.track('Purchase', {
        profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
        user: { email: shaLower },
      }),
    ).rejects.toThrow(/SHA-256.*normalizes and hashes/i);

    await expect(
      sdk.track('Purchase', {
        profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
        user: { phone: shaUpper },
      }),
    ).rejects.toThrow(/SHA-256.*normalizes and hashes/i);

    expect(calls).toHaveLength(0);
  });

  it('rejects millisecond numeric eventTime (> 1e11) before network', async () => {
    const { sdk, calls } = makeClient(() => new Response('{}', { status: 200 }));

    await expect(
      sdk.track('Purchase', {
        profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
        eventTime: Date.now(),
      }),
    ).rejects.toThrow(TypeError);
    await expect(
      sdk.track('Purchase', {
        profileId: 'a1b2c3d4e5f6a7b8c9d0e1f2',
        eventTime: new Date('not-a-date'),
      }),
    ).rejects.toThrow(TypeError);
    expect(calls).toHaveLength(0);
  });
});

describe('ZumpoClient.download', () => {
  it('streams binary payloads via body, arrayBuffer, and bytes without hitting the 10 MiB JSON cap', async () => {
    const chunkA = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    const chunkB = new Uint8Array([0x0d, 0x0a, 0x1a, 0x0a]);
    const { sdk, calls } = makeClient(
      () =>
        new Response(
          new ReadableStream<Uint8Array>({
            start(controller) {
              controller.enqueue(chunkA);
              controller.enqueue(chunkB);
              controller.close();
            },
          }),
          {
            status: 200,
            headers: {
              'content-type': 'image/png',
              'content-disposition': 'attachment; filename="card.png"',
            },
          },
        ),
    );

    const res = await sdk.download('downloadFile', {
      path: { fileId: 'file/1' },
      query: { accountId: 'acc_1' },
    });

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('image/png');
    expect(res.body).not.toBeNull();
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe(
      'https://api.example.test/v1/files/file%2F1/download?accountId=acc_1',
    );
    expect(calls[0]!.headers.authorization).toBe('Bearer sk_test_' + 'a'.repeat(64));
    expect(calls[0]!.headers['x-zumpo-mode']).toBeUndefined();
    expect(calls[0]!.headers.accept).toBe('*/*');

    const received = await res.bytes();
    expect(Array.from(received)).toEqual([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);

    // Stream a binary response strictly larger than RESPONSE_READ_MAX_BYTES (10 MiB).
    const overCapSize = RESPONSE_READ_MAX_BYTES + 4096;
    const largeChunkSize = 1024 * 1024;
    const { sdk: largeSdk } = makeClient(
      () =>
        new Response(
          new ReadableStream<Uint8Array>({
            start(controller) {
              let remaining = overCapSize;
              while (remaining > 0) {
                const size = Math.min(remaining, largeChunkSize);
                controller.enqueue(new Uint8Array(size).fill(0x2a));
                remaining -= size;
              }
              controller.close();
            },
          }),
          {
            status: 200,
            headers: { 'content-type': 'application/octet-stream' },
          },
        ),
    );

    const largeRes = await largeSdk.download('downloadFile', {
      path: { fileId: 'big-video' },
    });
    const buf = await largeRes.arrayBuffer();
    expect(buf.byteLength).toBe(overCapSize);

    // Existing 10 MiB cap remains enforced on JSON request() calls.
    const { sdk: jsonSdk } = makeClient(
      () =>
        new Response(
          new ReadableStream<Uint8Array>({
            start(controller) {
              let remaining = overCapSize;
              while (remaining > 0) {
                const size = Math.min(remaining, largeChunkSize);
                controller.enqueue(new Uint8Array(size).fill(0x61));
                remaining -= size;
              }
              controller.close();
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
    );
    await expect(jsonSdk.request('listProfiles')).rejects.toThrow(
      ZumpoConnectionError,
    );
  });

  it('retries transient 429/5xx and network errors, and throws ZumpoApiError on non-retryable 4xx', async () => {
    const { sdk, calls } = makeClient((_call, attempt) => {
      if (attempt === 0) {
        throw new TypeError('transient socket reset');
      }
      if (attempt === 1) {
        return new Response(
          JSON.stringify({
            type: 'rate_limit_error',
            code: 'rate_limited',
            error: 'Slow down',
          }),
          {
            status: 429,
            headers: {
              'content-type': 'application/json',
              'retry-after': '0',
            },
          },
        );
      }
      return new Response(new Uint8Array([1, 2, 3]), {
        status: 200,
        headers: { 'content-type': 'application/octet-stream' },
      });
    });

    const ok = await sdk.download('downloadFile', { path: { fileId: 'f1' } });
    expect(calls).toHaveLength(3);
    expect(Array.from(await ok.bytes())).toEqual([1, 2, 3]);

    const { sdk: failSdk, calls: failCalls } = makeClient(
      () =>
        new Response(
          JSON.stringify({
            type: 'invalid_request_error',
            code: 'not_found',
            error: 'File does not exist',
          }),
          { status: 404, headers: { 'content-type': 'application/json' } },
        ),
    );

    const err = await failSdk
      .download('downloadFile', { path: { fileId: 'missing' } })
      .catch((cause: unknown) => cause);
    expect(err).toBeInstanceOf(ZumpoApiError);
    expect(err).toMatchObject({
      status: 404,
      code: 'not_found',
      message: 'File does not exist',
    });
    expect(failCalls).toHaveLength(1);
  });

  it('respects caller cancellation before fetch', async () => {
    const { sdk, calls } = makeClient(() => new Response('ok', { status: 200 }));
    const controller = new AbortController();
    controller.abort(new Error('cancelled by user'));

    const err = await sdk
      .download('downloadFile', {
        path: { fileId: 'f1' },
        signal: controller.signal,
      })
      .catch((cause: unknown) => cause);
    expect(err).toBeInstanceOf(ZumpoConnectionError);
    expect(calls).toHaveLength(0);
  });
});
