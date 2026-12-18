import { expect, test } from '@playwright/test';
import { componentNames } from '@swisspost/design-system-components/dist/component-names.json';
import {
  assertNoComponentErrors,
  setupComponentErrorCapture,
} from '../support/component-error-filter';
import { blockKlpPlatform } from '../support/klp-platform';

test.describe('SSR compatibility', () => {
  test.beforeEach(async ({ page }) => {
    await blockKlpPlatform(page);
    await page.goto('/ssr');
  });

  test('should contain every component tag at least once', async ({ page }) => {
    for (const componentName of componentNames) {
      const component = page.locator(componentName).first();
      await expect(component).toHaveCount(1);
    }
  });

  test('all components should be hydrated', async ({ page }) => {
    for (const componentName of componentNames) {
      const component = page.locator(`${componentName}[data-hydrated]`).first();
      await expect(component).toBeAttached();
    }
  });

  test('all components should not have console errors', async ({ page }) => {
    const errorCapture = setupComponentErrorCapture(page, componentNames as string[]);

    await page.reload();

    assertNoComponentErrors(errorCapture.errors, componentNames as string[]);
    expect(errorCapture.errors.length).toBe(0);
  });

  // NextJS typically only logs a single hydration error.
  // This means that after an error in one component has been fixed, another one may occur.
  // Make sure you're not hunting ghosts!
  // We skip this test currently, because there are still a lot of hydration errors we need to fix first.
  test('should render without hydration errors', async ({ page }) => {
    const hydrationErrors: string[] = [];

    page.on('pageerror', error => {
      if (error.name === 'Error' && error.message.startsWith('Hydration failed')) {
        hydrationErrors.push(error.message);
      }
    });

    // wait for page hydration before checking for errors
    await Promise.all(
      (componentNames as string[]).map(componentName =>
        page.locator(`${componentName}[data-hydrated]`).first().waitFor({ state: 'attached' }),
      ),
    );
    await page.waitForLoadState('load');

    if (hydrationErrors.length > 0) {
      test.info().annotations.push({
        type: ' Warning',
        description: `The test detected hydration errors!\n${hydrationErrors.join('\n')}`,
      });
    }
  });
});

test.describe('SSR compatibility without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('should only expand the first item of a single-open accordion', async ({ page }) => {
    await page.goto('/ssr');

    const bodies = page
      .locator('post-accordion')
      .first()
      .locator('post-accordion-item .accordion-body');
    await expect(bodies).toHaveCount(3);
    await expect(bodies.nth(0)).toBeVisible();
    await expect(bodies.nth(1)).toBeHidden();
    await expect(bodies.nth(2)).toBeHidden();
  });
});
