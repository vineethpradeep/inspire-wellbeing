/**
 * OAuth 2.0 authorisation-code flow with PKCE, as documented by TeamUp.
 * Server-side only. Prepared for native sign-in; no route uses it yet.
 * The website never sees or stores a customer's password.
 */
import { TEAMUP_API, type TeamUpSettings } from './teamup.config';
import { codeForStatus, TeamUpError } from './teamup.errors';
import type { TeamUpTokens } from './teamup.types';

const base64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export const randomString = (size = 48) => base64Url(crypto.getRandomValues(new Uint8Array(size)));

export async function createPkcePair(verifier = randomString()) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return { verifier, challenge: base64Url(new Uint8Array(digest)) };
}

function requireOAuth(settings: TeamUpSettings) {
  const { clientId, redirectUri, providerId } = settings;
  if (!clientId || !redirectUri || !providerId) {
    throw new TeamUpError('not_configured', 'Sign-in needs TEAMUP_CLIENT_ID, TEAMUP_REDIRECT_URI and TEAMUP_PROVIDER_ID.');
  }
  return { clientId, redirectUri, providerId };
}

export function buildAuthorizeUrl(settings: TeamUpSettings, state: string, codeChallenge: string): string {
  const { clientId, redirectUri, providerId } = requireOAuth(settings);
  const url = new URL(TEAMUP_API.oauthAuthorizeUrl);
  url.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: `read_write provider:${providerId}`,
    state,
    code_challenge: codeChallenge,
  }).toString();
  return url.toString();
}

async function readTokens(response: Response): Promise<TeamUpTokens> {
  if (!response.ok) {
    throw new TeamUpError(
      response.status === 400 ? 'auth' : codeForStatus(response.status),
      `Token request failed with ${response.status}`,
      response.status,
    );
  }
  const tokens = (await response.json()) as TeamUpTokens;
  if (!tokens.access_token || !tokens.refresh_token) {
    throw new TeamUpError('invalid_response', 'Token reply was incomplete');
  }
  return tokens;
}

export async function exchangeCode(
  settings: TeamUpSettings,
  code: string,
  verifier: string,
  fetchImpl: typeof fetch = fetch,
): Promise<TeamUpTokens> {
  const { clientId, redirectUri } = requireOAuth(settings);
  const body = new URLSearchParams({
    client_id: clientId,
    code,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
    code_verifier: verifier,
  });
  if (settings.clientSecret) body.set('client_secret', settings.clientSecret);
  return readTokens(await fetchImpl(TEAMUP_API.oauthTokenUrl, { method: 'POST', body, cache: 'no-store' }));
}

/** Each refresh token works once; the caller must store the new one that is returned. */
export async function refreshTokens(
  settings: TeamUpSettings,
  refreshToken: string,
  fetchImpl: typeof fetch = fetch,
): Promise<TeamUpTokens> {
  return readTokens(
    await fetchImpl(`${settings.apiBaseUrl}${TEAMUP_API.refreshPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: 'no-store',
    }),
  );
}
