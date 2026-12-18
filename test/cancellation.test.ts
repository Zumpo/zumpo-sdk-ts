import { afterEach, describe, expect, it, vi } from 'vitest';

import { ZumpoClient, ZumpoConnectionError } from '../src/index.js';

afterEach(() => vi.useRealTimers());

describe('caller cancellation with retries enabled', () => {
  it('does not send a pre-aborted request', async () => {
    const caller = new AbortController();
    caller.abort(new Error('cancelled'));
    const fetch = vi.fn();
    const sdk = new ZumpoClient({ apiKey: 'test', fetch });
    await expect(sdk.request('listProfiles', { signal: caller.signal })).rejects.toBeInstanceOf(ZumpoConnectionError);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('does not retry a fetch cancelled by the caller', async () => {
    const caller = new AbortController();
    const fetch = vi.fn(async () => {
      caller.abort(new Error('cancelled'));
      throw caller.signal.reason;
    });
    const sleep = vi.fn(async () => undefined);
    const sdk = new ZumpoClient({ apiKey: 'test', fetch, sleep });
    await expect(sdk.request('listProfiles', { signal: caller.signal })).rejects.toBeInstanceOf(ZumpoConnectionError);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(sleep).not.toHaveBeenCalled();
  });

  it('cancels Retry-After immediately and clears the default timer', async () => {
    vi.useFakeTimers();
    const caller = new AbortController();
    const fetch = vi.fn(async () => new Response(JSON.stringify({ error: { type: 'rate_limit_error', message: 'Wait' } }), {
      status: 429, headers: { 'retry-after': '20' },
    }));
    const sdk = new ZumpoClient({ apiKey: 'test', fetch });
    const pending = sdk.request('listProfiles', { signal: caller.signal });
    const rejected = expect(pending).rejects.toBeInstanceOf(ZumpoConnectionError);
    await vi.advanceTimersByTimeAsync(0);
    expect(vi.getTimerCount()).toBe(1);
    caller.abort();
    await rejected;
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('cancels an injected sleep that ignores the signal', async () => {
    const caller = new AbortController();
    const fetch = vi.fn(async () => { throw new Error('offline'); });
    let sleepStarted!: () => void;
    const started = new Promise<void>((resolve) => { sleepStarted = resolve; });
    let finishSleep!: () => void;
    const sleep = () => { sleepStarted(); return new Promise<void>((resolve) => { finishSleep = resolve; }); };
    const sdk = new ZumpoClient({ apiKey: 'test', fetch, sleep });
    const pending = sdk.request('listProfiles', { signal: caller.signal });
    const rejected = expect(pending).rejects.toBeInstanceOf(ZumpoConnectionError);
    await started;
    caller.abort();
    await rejected;
    finishSleep();
    await Promise.resolve();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
