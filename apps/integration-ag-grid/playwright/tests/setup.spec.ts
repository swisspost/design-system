import { test, expect } from '@playwright/test';
import { expectedMajor, gotoGrid } from '../support/grid';

test.describe('setup', () => {
  test('renders the grid with the expected AG Grid major', async ({ page }, testInfo) => {
    await gotoGrid(page);

    const version = await page.locator('body').getAttribute('data-ag-grid-version');
    expect(version?.split('.')[0]).toBe(String(expectedMajor(testInfo)));
  });

  test('applies the Swiss Post theme', async ({ page }) => {
    await gotoGrid(page);

    // header background and odd row background come from swissPostTheme
    const nameHeader = page.locator('[role="columnheader"][col-id="name"]');
    await expect(nameHeader).toHaveCSS('font-weight', '700');
    const oddRowBackgrounds = await page
      .locator('[role="row"][row-index="1"]')
      .evaluateAll(rows => rows.map(row => getComputedStyle(row).backgroundColor));
    expect(oddRowBackgrounds).toContain('rgb(244, 243, 241)');
  });

  test('logs no AG Grid warnings or errors', async ({ page }) => {
    const messages: string[] = [];
    page.on('console', message => {
      if (['warning', 'error'].includes(message.type()) && message.text().includes('AG Grid')) {
        messages.push(message.text());
      }
    });

    await gotoGrid(page);

    expect(messages).toEqual([]);
  });
});
