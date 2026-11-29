import type { TeamUpSettings } from '@/integrations/teamup/teamup.config';
import type { TeamUpEvent } from '@/integrations/teamup/teamup.types';

export const settings: TeamUpSettings = {
  customerSiteUrl: 'https://goteamup.com/p/12345-example/',
  providerId: '12345',
  apiBaseUrl: 'https://goteamup.com/api/v2',
  clientId: 'test-client',
  clientSecret: null,
  redirectUri: 'http://localhost:3210/auth/callback',
};

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** A synthetic event in the documented shape. Not real business data. */
export function event(overrides: Partial<TeamUpEvent> = {}): TeamUpEvent {
  return {
    id: 1,
    name: 'Test session',
    description: '<p>Plain&nbsp;<strong>text</strong></p>',
    starts_at: '2030-01-07T10:00:00Z',
    ends_at: '2030-01-07T11:00:00Z',
    status: 'active',
    max_occupancy: 10,
    attending_count: 2,
    is_full: false,
    ...overrides,
  } as TeamUpEvent;
}
