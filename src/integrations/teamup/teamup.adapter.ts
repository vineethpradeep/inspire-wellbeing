import type { BookingProvider } from '@/services/booking/booking.interface';
import { createTeamUpClient, type TeamUpClientOptions } from './teamup.client';
import type { TeamUpSettings } from './teamup.config';
import { TeamUpError } from './teamup.errors';
import { mapEvent, mapInstructor, mapMembership } from './teamup.mapper';
import { createTeamUpService } from './teamup.service';

/** API mode: native screens fed by TeamUp public data; booking completes on the Customer Site. */
export function createTeamUpBookingProvider(
  settings: TeamUpSettings,
  clientOptions: Partial<TeamUpClientOptions> = {},
): BookingProvider {
  const service = () => {
    if (!settings.providerId) {
      throw new TeamUpError('not_configured', 'API mode needs a numeric TEAMUP_PROVIDER_ID.');
    }
    return createTeamUpService(
      createTeamUpClient({ ...clientOptions, baseUrl: settings.apiBaseUrl, providerId: settings.providerId }),
    );
  };
  const site = settings.customerSiteUrl;

  return {
    mode: 'api',
    isDemo: false,
    capabilities: { schedule: 'native', memberships: 'native' },
    customerSiteUrl: site,
    getWidget: () => null,
    async getSessions(query) {
      const events = await service().listEvents(query);
      return events.map((event) => mapEvent(event, site));
    },
    async getSession(id) {
      if (!/^\d+$/.test(id)) return null;
      try {
        return mapEvent(await service().getEvent(Number(id)), site);
      } catch (error) {
        if (error instanceof TeamUpError && error.code === 'not_found') return null;
        throw error;
      }
    },
    async getInstructors() {
      const people = await service().listInstructors();
      return people.filter((person) => person.is_active !== false).map(mapInstructor);
    },
    async getMemberships() {
      const plans = await service().listMemberships();
      return plans.map((plan) => mapMembership(plan, site));
    },
  };
}
