import { Badge } from '@/components/ui/Badge';
import type { Availability } from '@/types/booking.types';
import { availabilityLabel } from './availability';

/** State is always written out in words, never shown by colour alone. */
export function AvailabilityBadge({ availability }: { availability: Availability }) {
  const variant =
    availability.status === 'available' ? 'soft' : availability.status === 'limited' || availability.status === 'waitlist' ? 'solid' : 'outline';
  return <Badge variant={variant}>{availabilityLabel(availability)}</Badge>;
}
