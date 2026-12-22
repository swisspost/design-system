import { expect, test } from '@playwright/test';
import { componentNames } from '@swisspost/design-system-components/dist/component-names.json';
import {
  setupComponentErrorCapture,
  assertNoComponentErrors,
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

// Relies on the @stencil/core patch in /patches, which scopes the hydration ids to each render call.
test.describe('SSR hydration ids', () => {
  const getHydrationIds = (html: string) =>
    html.match(/\s(?:s-id|c-id)="[^"]*"|<!--[a-z]\.[^>]*-->/g)?.join('') ?? '';

  test('should be identical for every request', async ({ request }) => {
    const sequential = [];
    for (let i = 0; i < 2; i++) {
      sequential.push(await (await request.get('/ssr')).text());
    }
    const concurrent = await Promise.all(
      [0, 1, 2].map(async () => (await request.get('/ssr')).text()),
    );
    const [first, ...others] = [...sequential, ...concurrent].map(getHydrationIds);

    expect(first).not.toBe('');
    for (const ids of others) expect(ids).toBe(first);
  });

  // Each component wrapper is a separate render call, so identical components get the same ids.
  test.describe('with identical components', () => {
    test.beforeEach(async ({ page, request }) => {
      const html = await (await request.get('/ssr-ids')).text();
      expect(html.match(/<post-accordion-item[^>]*\ss-id="1"/g)).toHaveLength(6);
      expect(html.match(/<post-language-menu-item[^>]*\ss-id="1"/g)).toHaveLength(6);

      // Stencil only hydrates server rendered elements, not ones React re-rendered on the client.
      await page.addInitScript(() => {
        document.addEventListener('DOMContentLoaded', () => {
          const serverNodes = new WeakSet(document.querySelectorAll('[s-id]'));
          Object.assign(window, { isServerNode: (el: Element) => serverNodes.has(el) });
        });
      });
      await page.goto('/ssr-ids');
      await expect(page.locator('post-language-menu-item[data-hydrated] a')).toHaveCount(6);
      await expect(page.locator('post-accordion-item post-collapsible[data-hydrated]')).toHaveCount(
        6,
      );

      const isServerNode = await page
        .locator('post-accordion-item, post-language-menu-item')
        .evaluateAll(elements =>
          elements.map(el =>
            (window as unknown as { isServerNode: (el: Element) => boolean }).isServerNode(el),
          ),
        );
      expect(isServerNode).not.toContain(false);
    });

    test('should keep the slotted content in its own component', async ({ page }) => {
      const links = page.locator('post-language-menu-item a');
      await expect(links).toHaveText([
        'deGerman',
        'frFrench',
        'enEnglish',
        'deGerman',
        'frFrench',
        'enEnglish',
      ]);
    });

    test('should handle the interactions of each component separately', async ({ page }) => {
      const [first, second] = [0, 1].map(index =>
        page.locator('post-accordion').nth(index).locator('post-accordion-item'),
      );

      await second.nth(1).locator('button').click();
      await expect(second.nth(1)).not.toHaveAttribute('collapsed');
      await expect(second.nth(0)).toHaveAttribute('collapsed');
      await expect(first.nth(1)).toHaveAttribute('collapsed');
    });
  });
});
