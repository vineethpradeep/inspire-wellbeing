import type { SessionQuery } from '@/types/booking.types';
import { londonToIso } from '@/utils/date';
import type { TeamUpClient } from './teamup.client';
import { TEAMUP_API } from './teamup.config';
import { TeamUpError } from './teamup.errors';
import type {
  TeamUpEvent,
  TeamUpInstructor,
  TeamUpMembership,
  TeamUpPage,
  TeamUpWaitlistSpot,
} from './teamup.types';

const EVENT_EXPAND = 'venue,offering_type,instructors,active_registration_status';

export function createTeamUpService(client: TeamUpClient) {
  /** Pages by number rather than following `next` URLs, so requests stay on the configured host. */
  async function listAll<T>(path: string, query: Record<string, string | undefined> = {}): Promise<T[]> {
    const results: T[] = [];
    for (let page = 1; page <= TEAMUP_API.maxPages; page += 1) {
      const data = await client.request<TeamUpPage<T>>(path, {
        query: { ...query, page, page_size: TEAMUP_API.pageSize },
      });
      if (!Array.isArray(data?.results)) throw new TeamUpError('invalid_response', `Missing results from ${path}`);
      results.push(...data.results);
      if (!data.next) break;
    }
    return results;
  }

  return {
    listEvents: ({ from, to }: SessionQuery) =>
      listAll<TeamUpEvent>('/events', {
        starts_at_gte: londonToIso(from, '00:00'),
        starts_at_lte: londonToIso(to, '23:59'),
        sort: 'start',
        expand: EVENT_EXPAND,
      }),
    getEvent: (id: number) => client.request<TeamUpEvent>(`/events/${id}`, { query: { expand: EVENT_EXPAND } }),
    listInstructors: () => listAll<TeamUpInstructor>('/instructors'),
    listMemberships: () => listAll<TeamUpMembership>('/memberships'),

    /*
     * Customer actions. They require the customer's own OAuth token and are NOT
     * connected to any screen: until tested with an authorised account, customers
     * complete these steps on the official Customer Site.
     */
    register: (eventId: number, customer: number, accessToken: string, customerMembership?: number) =>
      client.request<{ attendance: number }>(`/events/${eventId}/register`, {
        method: 'POST',
        accessToken,
        body: { customer, customer_membership: customerMembership },
      }),
    unregister: (eventId: number, customer: number, accessToken: string) =>
      client.request<{ late: unknown }>(`/events/${eventId}/unregister`, {
        method: 'POST',
        accessToken,
        body: { customer },
      }),
    joinWaitlist: (eventId: number, customer: number, accessToken: string) =>
      client.request<TeamUpWaitlistSpot>(`/events/${eventId}/join_waitlist`, {
        method: 'POST',
        accessToken,
        body: { customer },
      }),
  };
}
