import { describe, expect, it, vi } from 'vitest';
import { createTeamUpClient } from '@/integrations/teamup/teamup.client';
import { TeamUpError } from '@/integrations/teamup/teamup.errors';
import { createTeamUpService } from '@/integrations/teamup/teamup.service';
import { event, json, settings } from '../support/teamup';

function setup(...replies: Array<Response | Error>) {
  const fetchImpl = vi.fn<typeof fetch>(async () => {
    const reply = replies.shift();
    if (!reply) throw new Error('No more replies');
    if (reply instanceof Error) throw reply;
    return reply;
  });
  const sleep = vi.fn(async () => {});
  const client = createTeamUpClient({ baseUrl: settings.apiBaseUrl, providerId: '12345', fetchImpl, sleep });
  return { client, fetchImpl, sleep };
}

const headersOf = (init: RequestInit | undefined) => init?.headers as Record<string, string>;

describe('TeamUp HTTP client', () => {
  it('sends documented headers and no credential for public data', async () => {
    const { client, fetchImpl } = setup(json({ ok: true }));
    await client.request('/events', { query: { page: 1, skip: undefined } });
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe('https://goteamup.com/api/v2/events?page=1');
    expect(headersOf(init)).toMatchObject({ 'TeamUp-Provider-ID': '12345', 'TeamUp-Request-Mode': 'customer' });
    expect(headersOf(init).Authorization).toBeUndefined();
  });

  it('never caches requests made with a customer token', async () => {
    const { client, fetchImpl } = setup(json({}));
    await client.request('/events', { accessToken: 'test-token' });
    const init = fetchImpl.mock.calls[0]![1]!;
    expect(init.cache).toBe('no-store');
    expect(headersOf(init).Authorization).toBe('Bearer test-token');
  });

  it('backs off and retries when rate limited', async () => {
    const { client, sleep, fetchImpl } = setup(json({}, 429), json({}, 429), json({ done: true }));
    await expect(client.request('/events')).resolves.toEqual({ done: true });
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(sleep.mock.calls).toEqual([[500], [1000]]);
  });

  it('gives up with a rate limit error', async () => {
    const { client } = setup(json({}, 429), json({}, 429), json({}, 429));
    await expect(client.request('/events')).rejects.toMatchObject({ code: 'rate_limit', status: 429 });
  });

  it('reports network failure after retrying a read', async () => {
    const { client, fetchImpl } = setup(new Error('offline'), new Error('offline'), new Error('offline'));
    await expect(client.request('/events')).rejects.toMatchObject({ code: 'network' });
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it('never retries a booking request', async () => {
    for (const reply of [new Error('offline'), json({}, 429)]) {
      const { client, fetchImpl } = setup(reply);
      await expect(createTeamUpService(client).register(1, 2, 'test-token')).rejects.toBeInstanceOf(TeamUpError);
      expect(fetchImpl).toHaveBeenCalledTimes(1);
    }
  });

  it.each([
    [401, 'auth'],
    [403, 'permission'],
    [404, 'not_found'],
    [400, 'validation'],
    [500, 'server'],
  ])('maps HTTP %i to %s', async (status, code) => {
    const { client } = setup(json({}, status));
    await expect(client.request('/events')).rejects.toMatchObject({ code });
  });

  it('rejects a reply that is not JSON', async () => {
    const { client } = setup(new Response('<html>', { status: 200 }));
    await expect(client.request('/events')).rejects.toMatchObject({ code: 'invalid_response' });
  });

  it('sends booking, cancellation and waiting list calls to the documented paths', async () => {
    const { client, fetchImpl } = setup(json({}), json({}), json({}));
    const service = createTeamUpService(client);
    await service.register(7, 99, 'test-token');
    await service.unregister(7, 99, 'test-token');
    await service.joinWaitlist(7, 99, 'test-token');
    expect(fetchImpl.mock.calls.map(([url, init]) => [init?.method, String(url).replace(settings.apiBaseUrl, '')])).toEqual([
      ['POST', '/events/7/register'],
      ['POST', '/events/7/unregister'],
      ['POST', '/events/7/join_waitlist'],
    ]);
  });
});

describe('TeamUp pagination', () => {
  it('follows pages by number and stays on the configured host', async () => {
    const page = (id: number, next: string | null) => json({ count: 2, next, previous: null, results: [event({ id })] });
    const { client, fetchImpl } = setup(page(1, 'https://attacker.example/?page=2'), page(2, null));
    const events = await createTeamUpService(client).listEvents({ from: '2030-01-07', to: '2030-01-13' });
    expect(events.map((item) => item.id)).toEqual([1, 2]);
    expect(fetchImpl.mock.calls.every(([url]) => String(url).startsWith(settings.apiBaseUrl))).toBe(true);
  });

  it('rejects a reply without results', async () => {
    const { client } = setup(json({ count: 0 }));
    await expect(createTeamUpService(client).listInstructors()).rejects.toMatchObject({ code: 'invalid_response' });
  });
});
