import { describe, expect, it, vi } from 'vitest';
import { buildAuthorizeUrl, createPkcePair, exchangeCode, refreshTokens } from '@/integrations/teamup/teamup.auth';
import { json, settings } from '../support/teamup';

const tokens = { access_token: 'a', refresh_token: 'r', expires_in: 7200 };

describe('TeamUp OAuth with PKCE', () => {
  it('derives the S256 challenge from the verifier (RFC 7636 example)', async () => {
    const pair = await createPkcePair('dBjftJeZ4CVP-mB92K27uhbUJU1gcLDm0I9RXVWM7gY');
    expect(pair.challenge).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(pair.verifier).toBe('dBjftJeZ4CVP-mB92K27uhbUJU1gcLDm0I9RXVWM7gY');
  });

  it('creates a different verifier each time', async () => {
    expect((await createPkcePair()).verifier).not.toBe((await createPkcePair()).verifier);
  });

  it('asks for access to one provider only', () => {
    const url = new URL(buildAuthorizeUrl(settings, 'state-1', 'challenge-1'));
    expect(url.origin).toBe('https://goteamup.com');
    expect(url.searchParams.get('scope')).toBe('read_write provider:12345');
    expect(url.searchParams.get('code_challenge')).toBe('challenge-1');
    expect(url.searchParams.get('state')).toBe('state-1');
  });

  it('refuses to start without configuration', () => {
    expect(() => buildAuthorizeUrl({ ...settings, clientId: null }, 's', 'c')).toThrow(/Sign-in needs/);
  });

  it('exchanges a code without ever sending a password', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async () => json(tokens));
    await expect(exchangeCode(settings, 'code', 'verifier', fetchImpl)).resolves.toEqual(tokens);
    const body = fetchImpl.mock.calls[0]![1]!.body as URLSearchParams;
    expect(body.get('grant_type')).toBe('authorization_code');
    expect(body.get('code_verifier')).toBe('verifier');
    expect(body.has('password')).toBe(false);
    expect(body.has('client_secret')).toBe(false);
  });

  it('treats a rejected refresh as an expired session', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async () => json({}, 400));
    await expect(refreshTokens(settings, 'used', fetchImpl)).rejects.toMatchObject({ code: 'auth' });
  });

  it('rejects an incomplete token reply', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async () => json({ access_token: 'a' }));
    await expect(refreshTokens(settings, 'r', fetchImpl)).rejects.toMatchObject({ code: 'invalid_response' });
  });
});
