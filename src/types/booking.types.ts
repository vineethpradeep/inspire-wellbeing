export type BookingMode = 'mock' | 'widget' | 'api';

export type AvailabilityStatus =
  | 'available'
  | 'limited'
  | 'full'
  | 'waitlist'
  | 'not_open'
  | 'closed'
  | 'cancelled';

export interface Availability {
  status: AvailabilityStatus;
  /** null when unlimited or when the business hides attendee numbers. */
  spacesLeft: number | null;
}

/** What happens when the customer presses the booking button. A live booking is never simulated. */
export type BookingAction =
  | { type: 'demo'; label: string }
  | { type: 'external'; label: string; href: string }
  | { type: 'unavailable'; label: string };

export interface Instructor {
  id: string;
  name: string;
  bio: string;
}

export interface BookingSession {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  venue: string | null;
  category: string | null;
  instructors: Instructor[];
  availability: Availability;
  action: BookingAction;
}

export interface MembershipPlan {
  id: string;
  name: string;
  description: string;
  type: 'pack' | 'recurring_plan' | 'prepaid_plan';
  /** Formatted price from the provider. null when not known. */
  price: string | null;
  action: BookingAction;
}

export interface SessionQuery {
  from: string;
  to: string;
}

export interface BookingCapabilities {
  schedule: 'native' | 'widget';
  memberships: 'native' | 'widget';
}

export interface WidgetConfig {
  src: string;
  title: string;
}

export type BookingErrorCode =
  | 'not_configured'
  | 'auth'
  | 'permission'
  | 'not_found'
  | 'rate_limit'
  | 'network'
  | 'server'
  | 'invalid_response'
  | 'validation';

/** Serializable result passed from server to client. */
export type BookingResult<T> =
  | { ok: true; data: T; demo: boolean }
  | { ok: false; error: { code: BookingErrorCode; message: string; fallbackUrl: string | null } };
