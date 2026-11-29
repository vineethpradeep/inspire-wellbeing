import { describe, expect, it, vi } from 'vitest';
import { GET as getSessions } from '@/app/api/booking/sessions/route';
import { readIntegrationsConfig } from '@/config/integrations.config';
import { createTeamUpBookingProvider } from '@/integrations/teamup/teamup.adapter';
import { createBookingProvider } from '@/services/booking/booking.provider';
import { queryBooking } from '@/services/booking/booking.queries';
import { createMockBookingProvider } from '@/services/booking/mock-booking.provider';
import { createWidgetBookingProvider } from '@/services/booking/widget-booking.provider';
import { NextRequest } from 'next/server';
import { event, json, settings } from '../support/teamup';

const clock = () => new Date('2030-01-01T00:00:00Z');
const week = { from: '2030-01-07', to: '2030-01-13' };

describe('demonstration provider', () => {
  const provider = createMockBookingProvider(null, clock);

  it('is clearly marked as demonstration data with no live actions', async () => {
    expect(provider.isDemo).toBe(true);
    const sessions = await provider.getSessions(week);
    expect(sessions).toHaveLength(6);
    expect(sessions.every((session) => session.action.type !== 'external')).toBe(true);
    expect((await provider.getMemberships()).every((plan) => plan.action.type !== 'external')).toBe(true);
  });

  it('covers full, waiting list and cancelled states', async () => {
    const states = (await provider.getSessions(week)).map((session) => session.availability.status);
    expect(states).toEqual(expect.arrayContaining(['available', 'limited', 'full', 'waitlist', 'cancelled']));
  });

  it('looks up a generated session by ID and rejects anything else', async () => {
    const [first] = await provider.getSessions(week);
    await expect(provider.getSession(first!.id)).resolves.toMatchObject({ id: first!.id });
    for (const id of ['nope', '2030-01-08_mon-am', '2030-13-40_mon-am']) {
      await expect(provider.getSession(id)).resolves.toBeNull();
    }
  });

  it('closes sessions that have already started', async () => {
    const later = createMockBookingProvider(null, () => new Date('2030-02-01T00:00:00Z'));
    const sessions = await later.getSessions(week);
    expect(sessions.every((s) => s.action.type === 'unavailable')).toBe(true);
  });
});

describe('switching between mock, widget and API modes', () => {
  const config = (BOOKING_MODE: string, extra: Record<string, string> = {}) =>
    readIntegrationsConfig({ BOOKING_MODE, ...extra });

  it('selects the configured provider', () => {
    for (const mode of ['mock', 'widget', 'api']) {
      expect(createBookingProvider(config(mode)).mode).toBe(mode);
    }
  });

  it('never falls back to sample data when live configuration is missing', async () => {
    await expect(createBookingProvider(config('api')).getSessions(week)).rejects.toMatchObject({ code: 'not_configured' });
    expect(() => createBookingProvider(config('widget')).getWidget()).toThrow(/TEAMUP_CUSTOMER_SITE_URL/);
  });

  it('gives the widget the official address', () => {
    expect(createWidgetBookingProvider(settings.customerSiteUrl).getWidget()?.src).toBe(settings.customerSiteUrl);
  });

  it('maps live API data into the same shape as the demonstration data', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async () => json({ count: 1, next: null, previous: null, results: [event()] }));
    const live = createTeamUpBookingProvider(settings, { fetchImpl });
    const [session] = await live.getSessions(week);
    const [sample] = await createMockBookingProvider(null, clock).getSessions(week);
    expect(live.isDemo).toBe(false);
    expect(Object.keys(session!).sort()).toEqual(Object.keys(sample!).sort());
  });

  it('returns null for a missing live session and does not call TeamUp for a bad ID', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async () => json({}, 404));
    const live = createTeamUpBookingProvider(settings, { fetchImpl });
    await expect(live.getSession('abc')).resolves.toBeNull();
    expect(fetchImpl).not.toHaveBeenCalled();
    await expect(live.getSession('5')).resolves.toBeNull();
  });
});

describe('booking server layer', () => {
  const call = (query: string) => getSessions(new NextRequest(`http://localhost/api/booking/sessions${query}`));

  it('hides technical detail from visitors', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubEnv('BOOKING_MODE', 'api');
    vi.stubEnv('TEAMUP_PROVIDER_ID', '');
    vi.stubEnv('TEAMUP_CUSTOMER_SITE_URL', settings.customerSiteUrl!);
    const result = await queryBooking((provider) => provider.getSessions(week));
    expect(result).toEqual({
      ok: false,
      error: { code: 'not_configured', message: 'Live booking has not been set up yet.', fallbackUrl: settings.customerSiteUrl },
    });
    expect((await call('?from=2030-01-07&to=2030-01-13')).status).toBe(503);
  });

  it('serves demonstration sessions uncached', async () => {
    vi.stubEnv('BOOKING_MODE', 'mock');
    const response = await call('?from=2030-01-07&to=2030-01-13');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toMatchObject({ ok: true, demo: true });
  });

  it.each(['', '?from=2030-01-07', '?from=bad&to=2030-01-13', '?from=2030-01-13&to=2030-01-07', '?from=2030-01-01&to=2030-03-01'])(
    'rejects the range %s',
    async (query) => {
      expect((await call(query)).status).toBe(400);
    },
  );
});
