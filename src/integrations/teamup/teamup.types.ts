/**
 * Subset of TeamUp API v2 response fields used by this website. Names follow the
 * official API reference. Everything not strictly needed is optional.
 */
export interface TeamUpPage<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface TeamUpInstructor {
  id: number;
  name: string;
  description?: string;
  is_active?: boolean;
}

export interface TeamUpNamed {
  id: number;
  name: string;
}

export interface TeamUpRegistrationStatus {
  suggested_action: 'register' | 'join_waitlist' | 'sign_in' | null;
  current_status?: 'spot_reserved' | 'on_waitlist' | 'registered' | 'not_registered' | null;
  restriction_codes?: Array<string | null>;
}

export interface TeamUpEvent {
  id: number;
  name: string;
  starts_at: string;
  ends_at: string;
  status: 'active' | 'cancelled';
  description?: string;
  max_occupancy?: number | null;
  /** Omitted in customer mode when the business hides attendee numbers. */
  attending_count?: number;
  is_full?: boolean;
  registrations_open_at?: string | null;
  registrations_close_at?: string | null;
  customer_url?: string;
  venue?: TeamUpNamed | number | null;
  offering_type?: TeamUpNamed | number | null;
  instructors?: Array<TeamUpInstructor | number> | string;
  active_registration_status?: TeamUpRegistrationStatus | null;
}

export interface TeamUpPrice {
  string?: string;
}

export interface TeamUpMembership {
  id: number;
  name: string;
  type: 'pack' | 'recurring_plan' | 'prepaid_plan';
  description?: string;
  price?: TeamUpPrice | null;
}

export interface TeamUpTokens {
  access_token: string;
  refresh_token: string;
  expires_in?: number;
}

export interface TeamUpErrorBody {
  code?: string;
  message?: string;
}

export interface TeamUpWaitlistSpot {
  id: number;
  status: 'on_waitlist' | 'spot_reserved' | 'expired' | 'rejected';
}
