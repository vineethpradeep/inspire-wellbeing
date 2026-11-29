import { TeamUpError } from '@/integrations/teamup/teamup.errors';
import type { BookingProvider } from './booking.interface';

/** Widget mode: the official TeamUp Customer Site handles every booking screen. */
export function createWidgetBookingProvider(customerSiteUrl: string | null): BookingProvider {
  const requireUrl = () => {
    if (!customerSiteUrl) {
      throw new TeamUpError('not_configured', 'Widget mode needs TEAMUP_CUSTOMER_SITE_URL.');
    }
    return customerSiteUrl;
  };
  return {
    mode: 'widget',
    isDemo: false,
    capabilities: { schedule: 'widget', memberships: 'widget' },
    customerSiteUrl,
    getWidget: () => ({ src: requireUrl(), title: 'Inspire Wellbeing booking on TeamUp' }),
    getSessions: async () => [],
    getSession: async () => null,
    getInstructors: async () => [],
    getMemberships: async () => [],
  };
}
