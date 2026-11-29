import type { Availability } from '@/types/booking.types';

export function availabilityLabel({ status, spacesLeft }: Availability): string {
  switch (status) {
    case 'available':
      return spacesLeft === null ? 'Spaces available' : `${spacesLeft} spaces`;
    case 'limited':
      return spacesLeft === 1 ? 'Last space' : `Only ${spacesLeft} spaces`;
    case 'full':
      return 'Fully booked';
    case 'waitlist':
      return 'Waiting list';
    case 'not_open':
      return 'Opens later';
    case 'closed':
      return 'Booking closed';
    case 'cancelled':
      return 'Cancelled';
  }
}
