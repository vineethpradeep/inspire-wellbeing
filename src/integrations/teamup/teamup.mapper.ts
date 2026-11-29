import { toTeamUpUrl } from '@/config/integrations.config';
import type { Availability, BookingAction, BookingSession, Instructor, MembershipPlan } from '@/types/booking.types';
import { TEAMUP_API } from './teamup.config';
import type { TeamUpEvent, TeamUpInstructor, TeamUpMembership, TeamUpNamed } from './teamup.types';

/** TeamUp descriptions may contain markup; only plain text is ever displayed. */
export function toPlainText(value: string | undefined): string {
  return (value ?? '')
    .replace(/<(br|\/p|\/li)[^>]*>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const nameOf = (value: TeamUpNamed | number | null | undefined) =>
  value && typeof value === 'object' ? value.name : null;

export function mapInstructor(source: TeamUpInstructor): Instructor {
  return { id: String(source.id), name: source.name, bio: toPlainText(source.description) };
}

export function mapAvailability(event: TeamUpEvent, now: Date): Availability {
  const time = now.getTime();
  const before = (value: string | null | undefined) => Boolean(value) && Date.parse(value as string) <= time;

  if (event.status === 'cancelled') return { status: 'cancelled', spacesLeft: null };
  if (before(event.starts_at) || before(event.registrations_close_at)) return { status: 'closed', spacesLeft: null };
  if (event.registrations_open_at && Date.parse(event.registrations_open_at) > time) {
    return { status: 'not_open', spacesLeft: null };
  }

  // A max_occupancy of null or 0 means unlimited.
  const spacesLeft =
    event.max_occupancy && typeof event.attending_count === 'number'
      ? Math.max(0, event.max_occupancy - event.attending_count)
      : null;

  if (event.active_registration_status?.suggested_action === 'join_waitlist') {
    return { status: 'waitlist', spacesLeft: 0 };
  }
  if (event.is_full || spacesLeft === 0) return { status: 'full', spacesLeft: 0 };
  if (spacesLeft !== null && spacesLeft <= TEAMUP_API.limitedThreshold) return { status: 'limited', spacesLeft };
  return { status: 'available', spacesLeft };
}

export function mapAction(availability: Availability, href: string | null): BookingAction {
  switch (availability.status) {
    case 'cancelled':
      return { type: 'unavailable', label: 'Session cancelled' };
    case 'closed':
      return { type: 'unavailable', label: 'Booking closed' };
    case 'full':
      return { type: 'unavailable', label: 'Fully booked' };
    case 'not_open':
      return { type: 'unavailable', label: 'Booking not yet open' };
    default:
      if (!href) return { type: 'unavailable', label: 'Online booking unavailable' };
      return {
        type: 'external',
        href,
        label: availability.status === 'waitlist' ? 'Join waiting list on TeamUp' : 'Book on TeamUp',
      };
  }
}

export function mapEvent(event: TeamUpEvent, customerSiteUrl: string | null, now: Date = new Date()): BookingSession {
  const availability = mapAvailability(event, now);
  const href = toTeamUpUrl(event.customer_url) ?? customerSiteUrl;
  const instructors = Array.isArray(event.instructors)
    ? event.instructors.filter((item): item is TeamUpInstructor => typeof item === 'object').map(mapInstructor)
    : [];

  return {
    id: String(event.id),
    title: event.name,
    description: toPlainText(event.description),
    startsAt: event.starts_at,
    endsAt: event.ends_at,
    venue: nameOf(event.venue),
    category: nameOf(event.offering_type),
    instructors,
    availability,
    action: mapAction(availability, href),
  };
}

export function mapMembership(source: TeamUpMembership, customerSiteUrl: string | null): MembershipPlan {
  return {
    id: String(source.id),
    name: source.name,
    description: toPlainText(source.description),
    type: source.type,
    price: source.price?.string ?? null,
    action: customerSiteUrl
      ? { type: 'external', href: customerSiteUrl, label: 'View on TeamUp' }
      : { type: 'unavailable', label: 'Online purchase unavailable' },
  };
}
