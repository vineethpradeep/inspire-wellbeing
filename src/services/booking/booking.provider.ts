import 'server-only';

import { readIntegrationsConfig, type IntegrationsConfig } from '@/config/integrations.config';
import { createTeamUpBookingProvider } from '@/integrations/teamup/teamup.adapter';
import type { BookingProvider } from './booking.interface';
import { createMockBookingProvider } from './mock-booking.provider';
import { createWidgetBookingProvider } from './widget-booking.provider';

/**
 * Selects the provider from configuration. A misconfigured live mode raises an
 * error; it never falls back to sample data, which would look like real availability.
 */
export function createBookingProvider(config: IntegrationsConfig = readIntegrationsConfig()): BookingProvider {
  switch (config.mode) {
    case 'api':
      return createTeamUpBookingProvider(config.teamup);
    case 'widget':
      return createWidgetBookingProvider(config.teamup.customerSiteUrl);
    case 'mock':
      return createMockBookingProvider(config.teamup.customerSiteUrl);
  }
}
