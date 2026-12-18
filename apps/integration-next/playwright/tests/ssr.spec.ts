import { expect, test } from '@playwright/test';
import { componentNames } from '@swisspost/design-system-components/dist/component-names.json';
import {
  setupComponentErrorCapture,
  assertNoComponentErrors,
} from '../support/component-error-filter';
import { findHydrationOffenders, loadAndCollectHydrationErrors } from '../support/hydration-errors';
import { KNOWN_HYDRATION_ERRORS } from '../support/known-hydration-errors';
import { reportKnownHydrationErrors } from '../support/report-hydration-errors';
import { blockKlpPlatform } from '../support/klp-platform';

// Every round leaves out the components named in the errors of the round before
const MAX_EXCLUDE_ROUNDS = 15;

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

  // NextJS typically only logs a single hydration error per page load, and the first error may hide the others.
  // So we find the components that cause them one by one: every component named in an error is
  // left out of the page (`?exclude=`), then the page is loaded again, until no error is left.
  test('should render without new hydration errors', async ({ browser, baseURL }) => {
    test.setTimeout(120_000);

    const excluded: string[] = [];
    let unresolvedErrors: string[] = [];

    for (let load = 0; load <= MAX_EXCLUDE_ROUNDS; load++) {
      const query = excluded.length > 0 ? `?exclude=${excluded.join(',')}` : '';
      const errors = await loadAndCollectHydrationErrors(browser, baseURL, `/ssr${query}`);
      if (errors.length === 0) {
        unresolvedErrors = [];
        break;
      }

      const offenders = errors.flatMap(error => {
        const { components, hasUnattributedChanges } = findHydrationOffenders(error);
        expect
          .soft(
            hasUnattributedChanges,
            `Hydration changes that no component could be found for:\n${error}`,
          )
          .toBe(false);
        return components;
      });
      const newOffenders = offenders.filter(offender => !excluded.includes(offender));
      excluded.push(...newOffenders);
      unresolvedErrors = errors;

      // No component to blame, or leaving out the ones named did not help
      if (newOffenders.length === 0) break;
    }

    const known = excluded.filter(component => component in KNOWN_HYDRATION_ERRORS);
    const unknown = excluded.filter(component => !(component in KNOWN_HYDRATION_ERRORS));
    const fixed = Object.keys(KNOWN_HYDRATION_ERRORS).filter(
      component => !excluded.includes(component),
    );

    reportKnownHydrationErrors(
      known.map(component => ({ component, issue: KNOWN_HYDRATION_ERRORS[component] })),
    );

    expect(
      unresolvedErrors,
      `Hydration errors that no component could be found for:\n${unresolvedErrors.join('\n---\n')}`,
    ).toEqual([]);
    expect(unknown, 'Components with new hydration errors').toEqual([]);
    expect(
      fixed,
      'Components in known-hydration-errors.ts that have no hydration error anymore, remove them',
    ).toEqual([]);
  });
});
