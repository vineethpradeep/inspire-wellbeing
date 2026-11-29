'use client';

import type { BookingResult, BookingSession, SessionQuery } from '@/types/booking.types';
import { useBooking } from './useBooking';

export const scheduleUrl = ({ from, to }: SessionQuery) => `/api/booking/sessions?from=${from}&to=${to}`;

/** Sessions between two dates, using server-rendered data while the range is unchanged. */
export function useSchedule(range: SessionQuery, initial?: { range: SessionQuery; result: BookingResult<BookingSession[]> }) {
  return useBooking<BookingSession[]>(
    scheduleUrl(range),
    initial ? { url: scheduleUrl(initial.range), result: initial.result } : undefined,
  );
}
