import { expect, test } from '@playwright/test';
import { componentNames } from '@swisspost/design-system-components/dist/component-names.json';
import { blockKlpPlatform } from '../support/klp-platform';

test.describe('CSR compatibility', () => {
  test.beforeEach(async ({ page }) => {
    await blockKlpPlatform(page);
    await page.goto('/csr');
  });

  test('all components should be hydrated', async ({ page }) => {
    for (const componentName of componentNames) {
      const component = page.locator(`${componentName}[data-hydrated]`).first();
      await expect(component).toBeAttached();
    }
  });

  test('an error banner has the alert role after client-side rendering', async ({ page }) => {
    const banner = page.locator('post-banner[type="error"]');
    await expect(banner).toHaveAttribute('data-hydrated');
    await expect(banner).toHaveAttribute('role', 'alert');
  });

  // Hydration errors should, if at all, only occur on the /ssr route.
  // If a hydration error occurs here on the /csr route, something is wrongly implemented in general!
  test('should render without hydration errors', async ({ page }) => {
    const hydrationErrors: string[] = [];

    page.on('pageerror', error => {
      if (error.name === 'Error' && error.message.startsWith('Hydration failed')) {
        hydrationErrors.push(error.message);
      }
    });

    const hydratedComponents = await page.locator('[data-hydrated]').all();

    // wait for page hydration before checking for errors
    await Promise.all(
      hydratedComponents.map(component => component.waitFor({ state: 'attached' })),
    );
    await page.waitForLoadState('load');

    expect(hydrationErrors.length).toBe(0);
  });
});
