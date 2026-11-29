import type { BookingResult } from '@/types/booking.types';

export function statusFor(result: BookingResult<unknown>): number {
  if (result.ok) return 200;
  if (result.error.code === 'rate_limit') return 429;
  if (result.error.code === 'not_found') return 404;
  if (result.error.code === 'not_configured') return 503;
  return 502;
}
