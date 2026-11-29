import type { Availability } from '@/types/booking.types';

/** Sample availability per schedule slot, chosen so every interface state can be reviewed. */
export const mockAvailability: Record<string, Availability> = {
  'mon-am': { status: 'available', spacesLeft: 8 },
  'tue-pm': { status: 'limited', spacesLeft: 2 },
  'wed-am': { status: 'full', spacesLeft: 0 },
  'thu-pm': { status: 'waitlist', spacesLeft: 0 },
  'fri-am': { status: 'available', spacesLeft: null },
  'fri-pm': { status: 'cancelled', spacesLeft: null },
};
