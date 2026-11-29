import type { BookingErrorCode } from '@/types/booking.types';

const PUBLIC_MESSAGES: Record<BookingErrorCode, string> = {
  not_configured: 'Live booking has not been set up yet.',
  auth: 'Your booking session has expired. Please sign in again.',
  permission: 'This booking information is not publicly available.',
  not_found: 'That session could not be found. It may have been removed.',
  rate_limit: 'The booking service is busy. Please try again in a minute.',
  network: 'We could not reach the booking service. Check your connection and try again.',
  server: 'The booking service is having a problem. Please try again shortly.',
  invalid_response: 'The booking service sent an unexpected reply. Please try again shortly.',
  validation: 'The booking service could not accept that request.',
};

export class TeamUpError extends Error {
  readonly code: BookingErrorCode;
  readonly status: number | null;

  constructor(code: BookingErrorCode, message: string, status: number | null = null) {
    super(message);
    this.name = 'TeamUpError';
    this.code = code;
    this.status = status;
  }

  get publicMessage(): string {
    return PUBLIC_MESSAGES[this.code];
  }
}

export function codeForStatus(status: number): BookingErrorCode {
  if (status === 401) return 'auth';
  if (status === 403) return 'permission';
  if (status === 404) return 'not_found';
  if (status === 429) return 'rate_limit';
  if (status >= 500) return 'server';
  return 'validation';
}

export function toTeamUpError(cause: unknown): TeamUpError {
  if (cause instanceof TeamUpError) return cause;
  const message = cause instanceof Error ? cause.message : 'Unknown booking error';
  return new TeamUpError('server', message);
}
