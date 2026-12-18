import { afterEach, describe, expect, it, vi } from 'vitest';

import { ZumpoClient, ZumpoConnectionError, type FetchLike } from '../src/index.js';

afterEach(() => vi.useRealTimers());

function client(fetch: FetchLike) {
  return new ZumpoClient({ apiKey: 'synthetic-key', fetch, timeoutMs: 1_000, maxRetries: 2 });
}

function abortableBody(signal: AbortSignal, onAbort: (reason: unknown) => void) {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"accountId":'));
      signal.addEventListener('abort', () => {
        onAbort(signal.reason);
        controller.error(signal.reason);
      }, { once: true });
    },
  });
}

describe('response transport failures after headers', () => {
  it.each([200, 502])('normalizes an HTTP %s body disconnect without replaying the request', async (status) => {
    const cause = new TypeError('synthetic body connection terminated');
    const fetch = vi.fn<FetchLike>(async () => new Response(new ReadableStream({
      pull(controller) { controller.error(cause); },
    }), { status }));
    const sdk = client(fetch);
    const failure = await sdk.request('completeConnect', { body: { state: 'synthetic-state', code: 'synthetic-code' } })
      .catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(ZumpoConnectionError);
    expect(failure).toMatchObject({ cause });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('keeps the timeout active while reading a body and returns a typed connection error', async () => {
    vi.useFakeTimers();
    const stopped = vi.fn();
    const fetch = vi.fn<FetchLike>(async (_url, init) => new Response(abortableBody(init!.signal!, stopped)));
    const sdk = client(fetch);
    const pending = sdk.request('completeConnect', { body: { state: 'synthetic-state', code: 'synthetic-code' } })
      .catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(await pending).toMatchObject({
      name: 'ZumpoConnectionError', cause: { name: 'TimeoutError' },
    });
    expect(stopped).toHaveBeenCalledWith(expect.objectContaining({ name: 'TimeoutError' }));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('preserves caller cancellation and its reason while reading a body', async () => {
    vi.useFakeTimers();
    const caller = new AbortController();
    const cause = new Error('synthetic caller cancellation');
    const fetch = vi.fn<FetchLike>(async (_url, init) => new Response(abortableBody(init!.signal!, () => undefined)));
    const sdk = client(fetch);
    const pending = sdk.request('completeConnect', {
      body: { state: 'synthetic-state', code: 'synthetic-code' }, signal: caller.signal,
    }).catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(0);
    caller.abort(cause);
    expect(await pending).toMatchObject({
      name: 'ZumpoConnectionError', message: 'The request was cancelled.', cause,
    });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});
