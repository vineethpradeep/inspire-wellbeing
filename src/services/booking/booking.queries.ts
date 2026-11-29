import 'server-only';

import { readIntegrationsConfig } from '@/config/integrations.config';
import { toTeamUpError } from '@/integrations/teamup/teamup.errors';
import type { BookingResult } from '@/types/booking.types';
import type { BookingProvider } from './booking.interface';
import { createBookingProvider } from './booking.provider';

/** Runs a provider query and converts failures into a safe, serializable result. */
export async function queryBooking<T>(run: (provider: BookingProvider) => Promise<T>): Promise<BookingResult<T>> {
  let fallbackUrl: string | null = null;
  try {
    const config = readIntegrationsConfig();
    fallbackUrl = config.teamup.customerSiteUrl;
    const provider = createBookingProvider(config);
    const data = await run(provider);
    return { ok: true, data, demo: provider.isDemo };
  } catch (cause) {
    const error = toTeamUpError(cause);
    // Details stay in the server log; visitors receive a general message.
    console.error(`[booking] ${error.code}: ${error.message}`);
    return { ok: false, error: { code: error.code, message: error.publicMessage, fallbackUrl } };
  }
}
