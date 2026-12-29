import { expect, test, type Page } from '@playwright/test';
import { componentNames } from '@swisspost/design-system-components/dist/component-names.json';
import {
  assertNoComponentErrors,
  setupComponentErrorCapture,
} from '../support/component-error-filter';
import { findHydrationOffenders, loadAndCollectHydrationErrors } from '../support/hydration-errors';
import { KNOWN_HYDRATION_ERRORS } from '../support/known-hydration-errors';
import { reportKnownHydrationErrors } from '../support/report-hydration-errors';
import { blockKlpPlatform } from '../support/klp-platform';

// Every round leaves out the components named in the errors of the round before
const MAX_EXCLUDE_ROUNDS = 15;

// Stencil hydration ids (`s-id`, `c-id` and comment markers) come from a counter of the hydrate runner,
// which is not reset between renders, and the Next.js flight data changes on every request,
// so they are excluded from the comparison.
const normalizeHtml = (html: string) =>
  html
    .replaceAll(/\b(s-id|c-id)="[^"]*"/g, '$1')
    .replaceAll(/<!--([rtcos])\.[\d.]+-->/g, '<!--$1-->')
    .replaceAll(/\\"(s-id|c-id)\\":\\"[^"\\]*\\"/g, '\\"$1\\":\\"\\"')
    .replaceAll(/<script>self\.__next_f[^<]*<\/script>/g, '')
    .replaceAll(/<script id="_R_">[^<]*<\/script>/g, '');

// Removes the (declarative) shadow roots, so only the light DOM is left.
// Ids and references inside a shadow root are not visible from the light DOM.
const withoutShadowRoots = (html: string) => {
  const shadowRoot =
    /<template\b[^>]*\bshadowrootmode=[^>]*>(?:(?!<template\b)[\s\S])*?<\/template>/g;
  let previous: string;
  do {
    previous = html;
    html = html.replaceAll(shadowRoot, '');
  } while (html !== previous);
  return html;
};

test.describe('SSR determinism', () => {
  test('should render the same html on every request', async ({ request }) => {
    const fetchHtml = async () => normalizeHtml(await (await request.get('/ssr')).text());

    const first = await fetchHtml();
    const second = await fetchHtml();

    expect(second).toBe(first);
  });

  test('should not render empty or dangling aria references', async ({ request }) => {
    const html = withoutShadowRoots(await (await request.get('/ssr')).text());
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
    const problems: string[] = [];
    let referenceCount = 0;

    for (const [, tag, attributes] of html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/g)) {
      for (const [, attribute, value] of attributes.matchAll(
        /\s(aria-controls|aria-labelledby)="([^"]*)"/g,
      )) {
        referenceCount++;
        const tokens = value.split(/\s+/).filter(Boolean);
        if (tokens.length === 0) problems.push(`<${tag}> has an empty ${attribute}`);
        for (const token of tokens) {
          if (!ids.has(token))
            problems.push(`<${tag}> ${attribute} references missing id "${token}"`);
        }
      }
    }

    // without any reference, the checks above would pass without testing anything
    expect(referenceCount).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });
});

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

  // The server renders every component on its own, so post-tabs can only link its tabs and panels in the browser.
  test('should link tabs and panels with ids derived from the id of post-tabs', async ({
    page,
  }) => {
    const tabs = page.locator('#tabs-with-id');

    for (const name of ['one', 'two']) {
      const tabId = `tabs-with-id-tab-${name}`;
      const panelId = `tabs-with-id-panel-${name}`;
      const tab = tabs.locator(`post-tab-item[name="${name}"]`);
      const panel = tabs.locator(`post-tab-panel[for="${name}"]`);

      await expect(tab).toHaveAttribute('id', tabId);
      await expect(tab).toHaveAttribute('aria-controls', panelId);
      await expect(panel).toHaveAttribute('id', panelId);
      await expect(panel).toHaveAttribute('aria-labelledby', tabId);
    }
  });

  // The server renders a skeleton for the inline calendar, which must take as much space as the real calendar.
  test('should not shift the layout when the inline date picker gets hydrated', async ({
    page,
    browser,
    baseURL,
  }) => {
    const selector = '#inline-date-picker-six-rows';
    const getHeight = (p: Page) =>
      p.locator(selector).evaluate(el => el.getBoundingClientRect().height);

    const serverContext = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const serverPage = await serverContext.newPage();
    await serverPage.goto('/ssr');
    const serverHeight = await getHeight(serverPage);
    await serverContext.close();

    await expect(page.locator(`${selector}[data-hydrated]`)).toBeAttached();
    await expect(page.locator(`${selector} .datepicker-skeleton`)).toHaveCount(0);
    await expect.poll(() => getHeight(page)).toBeCloseTo(serverHeight, 0);
  });

  test('all components should be hydrated', async ({ page }) => {
    for (const componentName of componentNames) {
      const component = page.locator(`${componentName}[data-hydrated]`).first();
      await expect(component).toBeAttached();
    }
  });

  test('an error banner has the alert role after hydration', async ({ page }) => {
    const banner = page.locator('post-banner[type="error"]');
    await expect(banner).toHaveAttribute('data-hydrated');
    await expect(banner).toHaveAttribute('role', 'alert');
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
