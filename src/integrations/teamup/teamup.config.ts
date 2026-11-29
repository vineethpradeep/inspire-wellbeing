import type { IntegrationsConfig } from '@/config/integrations.config';

/** Values taken from the official documentation at docs.goteamup.com (checked November 2026). */
export const TEAMUP_API = {
  oauthAuthorizeUrl: 'https://goteamup.com/api/v2/auth/oauth/authorize',
  oauthTokenUrl: 'https://goteamup.com/api/v2/auth/oauth/token',
  refreshPath: '/auth/refresh_access_token',
  pageSize: 100,
  maxPages: 5,
  rateLimitPerMinute: 250,
  timeoutMs: 8000,
  maxRetries: 2,
  retryBaseDelayMs: 500,
  /** Seconds that anonymous schedule data may be reused, to stay well within the rate limit. */
  publicRevalidateSeconds: 60,
  limitedThreshold: 3,
} as const;

export type TeamUpSettings = IntegrationsConfig['teamup'];
