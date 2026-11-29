import { describe, expect, it } from 'vitest';
import { mapAction, mapAvailability, mapEvent, mapMembership, toPlainText } from '@/integrations/teamup/teamup.mapper';
import { event, settings } from '../support/teamup';

const now = new Date('2030-01-01T00:00:00Z');

describe('TeamUp availability mapping', () => {
  it.each([
    ['available', {}, 8],
    ['limited', { attending_count: 8 }, 2],
    ['full', { attending_count: 10 }, 0],
    ['full', { is_full: true, attending_count: undefined }, 0],
    ['waitlist', { is_full: true, active_registration_status: { suggested_action: 'join_waitlist' as const } }, 0],
    ['cancelled', { status: 'cancelled' as const }, null],
    ['closed', { registrations_close_at: '2029-12-31T00:00:00Z' }, null],
    ['closed', { starts_at: '2029-12-31T00:00:00Z' }, null],
    ['not_open', { registrations_open_at: '2030-01-02T00:00:00Z' }, null],
  ])('reports %s', (status, overrides, spacesLeft) => {
    expect(mapAvailability(event(overrides), now)).toEqual({ status, spacesLeft });
  });

  it('treats zero capacity as unlimited and hidden attendance as unknown', () => {
    expect(mapAvailability(event({ max_occupancy: 0 }), now).spacesLeft).toBeNull();
    expect(mapAvailability(event({ attending_count: undefined }), now)).toEqual({ status: 'available', spacesLeft: null });
  });
});

describe('TeamUp booking actions', () => {
  it('sends bookable sessions to TeamUp and never completes them locally', () => {
    const session = mapEvent(event(), settings.customerSiteUrl, now);
    expect(session.action).toEqual({ type: 'external', href: settings.customerSiteUrl, label: 'Book on TeamUp' });
  });

  it('prefers the event link only when it is a TeamUp address', () => {
    const trusted = mapEvent(event({ customer_url: 'https://goteamup.com/p/12345-example/e/1/' }), null, now);
    expect(trusted.action).toMatchObject({ href: 'https://goteamup.com/p/12345-example/e/1/' });
    const untrusted = mapEvent(event({ customer_url: 'https://attacker.example/' }), null, now);
    expect(untrusted.action.type).toBe('unavailable');
  });

  it('disables booking for full, closed and cancelled sessions', () => {
    for (const status of ['full', 'closed', 'cancelled', 'not_open'] as const) {
      expect(mapAction({ status, spacesLeft: null }, 'https://goteamup.com/p/1/').type).toBe('unavailable');
    }
  });

  it('strips markup from provider text', () => {
    expect(toPlainText('<p>One</p><p>Two &amp; <img src=x onerror=alert(1)>three</p>')).toBe('One Two & three');
    expect(mapEvent(event(), null, now).description).toBe('Plain text');
  });

  it('does not invent a price', () => {
    const plan = mapMembership({ id: 2, name: 'Pass', type: 'pack' }, null);
    expect(plan.price).toBeNull();
    expect(plan.action.type).toBe('unavailable');
  });
});
