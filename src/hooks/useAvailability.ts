'use client';

import type { BookingResult, BookingSession } from '@/types/booking.types';
import { useBooking } from './useBooking';

/** Re-checks one session, so availability is current when the customer is about to book. */
export function useAvailability(id: string, initial?: BookingResult<BookingSession>) {
  const url = `/api/booking/sessions/${encodeURIComponent(id)}`;
  return useBooking<BookingSession>(url, initial ? { url, result: initial } : undefined);
}
