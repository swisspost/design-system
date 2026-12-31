import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright/tests',
  outputDir: './playwright/results',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Both servers share Angular's Vite cache, so prebundling can mix their chunks.
  webServer: [
    {
      command: 'ng serve --port 4200 --prebundle=false',
      url: 'http://localhost:4200',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
    {
      command: 'ng serve --configuration optimus --port 4201 --prebundle=false',
      url: 'http://localhost:4201',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
  ],
});
