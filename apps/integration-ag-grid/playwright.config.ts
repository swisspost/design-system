import { readFileSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

/**
 * Every test runs twice: once against the newest and once against the oldest AG Grid major
 * supported by `@swisspost/design-system-theme-ag-grid`. Each project has its own dev server
 * (see `vite.config.ts`). The majors are read from the installed packages, so only
 * `package.json` changes when the supported range changes.
 */
function installedMajor(packageName: string): number {
  const packageJson = new URL(`./node_modules/${packageName}/package.json`, import.meta.url);
  const { version } = JSON.parse(readFileSync(packageJson, 'utf-8')) as { version: string };
  return Number(version.split('.')[0]);
}

const versions = [
  { major: installedMajor('ag-grid-community'), port: 9230, script: 'start' },
  { major: installedMajor('ag-grid-community-oldest'), port: 9231, script: 'start:oldest' },
];

export default defineConfig({
  testDir: './playwright/tests',
  outputDir: './playwright/results',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    trace: 'on-first-retry',
  },
  projects: versions.map(({ major, port }) => ({
    name: `ag-grid-v${major}`,
    metadata: { agGridMajor: major },
    use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${port}` },
  })),
  webServer: versions.map(({ port, script }) => ({
    command: `pnpm ${script}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  })),
});
