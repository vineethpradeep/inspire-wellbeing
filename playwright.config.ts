import { defineConfig } from '@playwright/test';

const PORT = 3211;

/** Runs against a production build using the locally installed Google Chrome. */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  timeout: 60_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    env: { BOOKING_MODE: 'mock' },
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
