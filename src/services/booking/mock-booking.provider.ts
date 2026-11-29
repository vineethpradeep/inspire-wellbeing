import { mockAvailability } from '@/data/mock/booking/availability.data';
import { mockClasses } from '@/data/mock/booking/classes.data';
import { mockInstructors } from '@/data/mock/booking/instructors.data';
import { mockMemberships } from '@/data/mock/booking/memberships.data';
import { mockSchedule } from '@/data/mock/booking/schedules.data';
import type { BookingAction, BookingSession } from '@/types/booking.types';
import { addDays, isDateKey, londonToIso, startOfWeek } from '@/utils/date';
import type { BookingProvider } from './booking.interface';

const MAX_RANGE_DAYS = 62;

function demoAction(status: BookingSession['availability']['status']): BookingAction {
  if (status === 'cancelled') return { type: 'unavailable', label: 'Session cancelled' };
  if (status === 'full') return { type: 'unavailable', label: 'Fully booked' };
  if (status === 'closed') return { type: 'unavailable', label: 'Booking closed' };
  if (status === 'not_open') return { type: 'unavailable', label: 'Booking not yet open' };
  return { type: 'demo', label: status === 'waitlist' ? 'Preview waiting list' : 'Preview booking' };
}

/** Session ids are "<date>_<slot>", so any generated session can be looked up again. */
function buildSession(day: string, slotId: string, now: Date): BookingSession | null {
  const slot = mockSchedule.find((item) => item.id === slotId);
  if (!slot || addDays(startOfWeek(day), slot.weekday) !== day) return null;
  const item = mockClasses.find((entry) => entry.id === slot.classId);
  if (!item) return null;

  const startsAt = londonToIso(day, slot.time);
  const endsAt = new Date(Date.parse(startsAt) + item.durationMinutes * 60000).toISOString();
  const sample = mockAvailability[slot.id] ?? { status: 'available' as const, spacesLeft: null };
  // A session that has already started can no longer be booked.
  const availability =
    Date.parse(startsAt) <= now.getTime() && sample.status !== 'cancelled'
      ? { status: 'closed' as const, spacesLeft: null }
      : sample;

  return {
    id: `${day}_${slot.id}`,
    title: item.title,
    description: item.description,
    category: item.category,
    venue: 'Sample venue',
    startsAt,
    endsAt,
    instructors: mockInstructors.filter((person) => person.id === item.instructorId),
    availability,
    action: demoAction(availability.status),
  };
}

export function createMockBookingProvider(
  customerSiteUrl: string | null = null,
  clock: () => Date = () => new Date(),
): BookingProvider {
  return {
    mode: 'mock',
    isDemo: true,
    capabilities: { schedule: 'native', memberships: 'native' },
    customerSiteUrl,
    getWidget: () => null,
    async getSessions({ from, to }) {
      const sessions: BookingSession[] = [];
      for (let i = 0, day = from; day <= to && i < MAX_RANGE_DAYS; i += 1, day = addDays(from, i)) {
        for (const slot of mockSchedule) {
          const session = buildSession(day, slot.id, clock());
          if (session) sessions.push(session);
        }
      }
      return sessions.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    },
    async getSession(id) {
      const [day, slotId] = id.split('_');
      if (!slotId || !isDateKey(day)) return null;
      return buildSession(day, slotId, clock());
    },
    getInstructors: async () => mockInstructors,
    getMemberships: async () => mockMemberships,
  };
}
