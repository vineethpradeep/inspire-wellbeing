import { TEAMUP_API } from './teamup.config';
import { codeForStatus, TeamUpError } from './teamup.errors';
import type { TeamUpErrorBody } from './teamup.types';

type Query = Record<string, string | number | undefined>;

export interface TeamUpRequest {
  method?: 'GET' | 'POST';
  query?: Query;
  body?: unknown;
  /** A signed-in customer's OAuth access token. Omit for public data. */
  accessToken?: string;
}

export interface TeamUpClientOptions {
  baseUrl: string;
  providerId: string;
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

export type TeamUpClient = ReturnType<typeof createTeamUpClient>;

/** Server-side HTTP client for the official TeamUp API v2. Always acts in customer mode. */
export function createTeamUpClient({
  baseUrl,
  providerId,
  fetchImpl = fetch,
  sleep = (ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
}: TeamUpClientOptions) {
  async function request<T>(path: string, { method = 'GET', query, body, accessToken }: TeamUpRequest = {}): Promise<T> {
    const url = new URL(`${baseUrl}${path}`);
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
      'TeamUp-Provider-ID': providerId,
      'TeamUp-Request-Mode': 'customer',
    };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';

    // Writes are never retried automatically, to avoid duplicate bookings.
    const attempts = method === 'GET' ? TEAMUP_API.maxRetries + 1 : 1;

    for (let attempt = 1; ; attempt += 1) {
      const init: RequestInit & { next?: { revalidate: number } } = {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(TEAMUP_API.timeoutMs),
      };
      if (accessToken || method !== 'GET') init.cache = 'no-store';
      else init.next = { revalidate: TEAMUP_API.publicRevalidateSeconds };

      let response: Response;
      try {
        response = await fetchImpl(url.toString(), init);
      } catch (cause) {
        if (attempt < attempts) {
          await sleep(TEAMUP_API.retryBaseDelayMs * 2 ** (attempt - 1));
          continue;
        }
        throw new TeamUpError('network', cause instanceof Error ? cause.message : 'Network request failed');
      }

      if (response.ok) {
        try {
          return (await response.json()) as T;
        } catch {
          throw new TeamUpError('invalid_response', `Non-JSON reply from ${path}`, response.status);
        }
      }

      if (response.status === 429 && attempt < attempts) {
        await sleep(TEAMUP_API.retryBaseDelayMs * 2 ** (attempt - 1));
        continue;
      }

      const detail = (await response.json().catch(() => ({}))) as TeamUpErrorBody;
      throw new TeamUpError(
        codeForStatus(response.status),
        `${method} ${path} failed with ${response.status} ${detail.code ?? ''}`.trim(),
        response.status,
      );
    }
  }

  return { request };
}
