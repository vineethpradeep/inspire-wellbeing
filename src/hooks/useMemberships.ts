'use client';

import type { BookingResult, MembershipPlan } from '@/types/booking.types';
import { useBooking } from './useBooking';

const URL = '/api/booking/memberships';

export function useMemberships(initial?: BookingResult<MembershipPlan[]>) {
  return useBooking<MembershipPlan[]>(URL, initial ? { url: URL, result: initial } : undefined);
}
