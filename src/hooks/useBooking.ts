'use client';

import { useCallback, useEffect, useState } from 'react';
import type { BookingResult } from '@/types/booking.types';

export type BookingState<T> =
  | { status: 'loading' }
  | { status: 'ready'; data: T; demo: boolean }
  | { status: 'error'; message: string; fallbackUrl: string | null };

const OFFLINE_MESSAGE = 'We could not reach the booking service. Check your connection and try again.';

/**
 * Reads one booking endpoint from this website's server layer.
 * `initial` is server-rendered data for the same URL, used until it changes.
 */
export function useBooking<T>(url: string, initial?: { url: string; result: BookingResult<T> }) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<{ key: string; result: BookingResult<T> } | null>(null);
  const key = `${url}#${attempt}`;
  const useInitial = attempt === 0 && initial?.url === url;

  useEffect(() => {
    if (useInitial) return;
    const controller = new AbortController();
    fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((response) => response.json() as Promise<BookingResult<T>>)
      .then((result) => setLoaded({ key, result }))
      .catch(() => {
        if (controller.signal.aborted) return;
        setLoaded({ key, result: { ok: false, error: { code: 'network', message: OFFLINE_MESSAGE, fallbackUrl: null } } });
      });
    return () => controller.abort();
  }, [url, key, useInitial]);

  const result = useInitial ? initial?.result : loaded?.key === key ? loaded.result : undefined;
  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  const state: BookingState<T> = !result
    ? { status: 'loading' }
    : result.ok
      ? { status: 'ready', data: result.data, demo: result.demo }
      : { status: 'error', message: result.error.message, fallbackUrl: result.error.fallbackUrl };

  return { state, retry };
}
