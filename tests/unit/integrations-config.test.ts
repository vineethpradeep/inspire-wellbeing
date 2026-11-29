import { describe, expect, it } from 'vitest';
import { DEFAULT_TEAMUP_API_BASE_URL, readIntegrationsConfig, toTeamUpUrl } from '@/config/integrations.config';

describe('integration configuration', () => {
  it('defaults to demonstration mode', () => {
    const config = readIntegrationsConfig({});
    expect(config.mode).toBe('mock');
    expect(config.teamup.apiBaseUrl).toBe(DEFAULT_TEAMUP_API_BASE_URL);
    expect(config.teamup.providerId).toBeNull();
  });

  it('rejects unknown modes and providers instead of guessing', () => {
    expect(() => readIntegrationsConfig({ BOOKING_MODE: 'live' })).toThrow(/BOOKING_MODE/);
    expect(() => readIntegrationsConfig({ BOOKING_PROVIDER: 'other' })).toThrow(/not supported/);
  });

  it('accepts only a numeric provider ID', () => {
    expect(readIntegrationsConfig({ TEAMUP_PROVIDER_ID: ' 12345 ' }).teamup.providerId).toBe('12345');
    expect(readIntegrationsConfig({ TEAMUP_PROVIDER_ID: '12345-name' }).teamup.providerId).toBeNull();
  });

  it.each([
    'http://goteamup.com/p/1/',
    'https://goteamup.com.example.com/p/1/',
    'https://evilgoteamup.com/',
    'https://user:pass@goteamup.com/',
    'javascript:alert(1)',
    'not a url',
  ])('rejects untrusted address %s', (value) => {
    expect(toTeamUpUrl(value)).toBeNull();
  });

  it('keeps the base address on TeamUp even if misconfigured', () => {
    const config = readIntegrationsConfig({ TEAMUP_API_BASE_URL: 'https://attacker.example/api' });
    expect(config.teamup.apiBaseUrl).toBe(DEFAULT_TEAMUP_API_BASE_URL);
  });
});
