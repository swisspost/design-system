import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright/tests',
  outputDir: './playwright/results',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:9230',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm start',
    url: 'http://localhost:9230',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
    // Lets Vite remove its lock when it stops, otherwise running the tests twice in a row fails
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
});
