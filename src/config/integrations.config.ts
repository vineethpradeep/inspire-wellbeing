import type { BookingMode } from '@/types/booking.types';

/** Server-side configuration. None of these values use the NEXT_PUBLIC_ prefix. */
export interface IntegrationsConfig {
  provider: 'teamup';
  mode: BookingMode;
  teamup: {
    customerSiteUrl: string | null;
    providerId: string | null;
    apiBaseUrl: string;
    clientId: string | null;
    clientSecret: string | null;
    redirectUri: string | null;
  };
}

export const DEFAULT_TEAMUP_API_BASE_URL = 'https://goteamup.com/api/v2';
const MODES: BookingMode[] = ['mock', 'widget', 'api'];

const clean = (value: string | undefined) => value?.trim() || null;

/** Accepts only https URLs on goteamup.com, so tokens and iframes cannot be pointed elsewhere. */
export function toTeamUpUrl(value: string | undefined): string | null {
  const raw = clean(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const trusted = url.hostname === 'goteamup.com' || url.hostname.endsWith('.goteamup.com');
    return url.protocol === 'https:' && trusted && !url.username && !url.password ? url.toString() : null;
  } catch {
    return null;
  }
}

export function readIntegrationsConfig(env: Record<string, string | undefined> = process.env): IntegrationsConfig {
  const requested = clean(env.BOOKING_MODE)?.toLowerCase() ?? 'mock';
  if (!MODES.includes(requested as BookingMode)) {
    throw new Error(`BOOKING_MODE must be one of ${MODES.join(', ')}. Received "${requested}".`);
  }
  const provider = clean(env.BOOKING_PROVIDER)?.toLowerCase() ?? 'teamup';
  if (provider !== 'teamup') {
    throw new Error(`BOOKING_PROVIDER "${provider}" is not supported. Use "teamup".`);
  }
  const providerId = clean(env.TEAMUP_PROVIDER_ID);
  return {
    provider,
    mode: requested as BookingMode,
    teamup: {
      customerSiteUrl: toTeamUpUrl(env.TEAMUP_CUSTOMER_SITE_URL),
      providerId: providerId && /^\d+$/.test(providerId) ? providerId : null,
      apiBaseUrl: (toTeamUpUrl(env.TEAMUP_API_BASE_URL) ?? DEFAULT_TEAMUP_API_BASE_URL).replace(/\/$/, ''),
      clientId: clean(env.TEAMUP_CLIENT_ID),
      clientSecret: clean(env.TEAMUP_CLIENT_SECRET),
      redirectUri: clean(env.TEAMUP_REDIRECT_URI),
    },
  };
}
