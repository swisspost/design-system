import { test, expect } from '@playwright/test';
import { cell, gotoGrid, pagingSummary } from '../support/grid';

test.describe('filtering', () => {
  test('filters rows with a floating filter', async ({ page }) => {
    await gotoGrid(page);

    await page.getByRole('textbox', { name: 'Category Filter Input' }).fill('Stamps');

    await expect(pagingSummary(page)).toHaveText('1 to 9 of 9');
    await expect(cell(page, 0, 'category')).toHaveText('Stamps');
  });

  test('filters rows with the filter menu', async ({ page }) => {
    await gotoGrid(page);

    const quantityFloatingFilter = page.locator('[role="gridcell"]', {
      has: page.getByRole('spinbutton', { name: 'Quantity Filter Input' }),
    });
    // Since v37 the label also contains the column name
    await quantityFloatingFilter
      .getByRole('button', { name: /^Open (Quantity )?Filter Menu$/ })
      .click();

    await expect(page.getByRole('combobox', { name: 'Filtering operator' }).first()).toBeVisible();
    await page.getByRole('spinbutton', { name: 'Filter Value' }).first().fill('13');

    await expect(pagingSummary(page)).toHaveText('1 to 1 of 1');
    await expect(cell(page, 0, 'quantity')).toHaveText('13');
  });

  // Since v36 the date filter only stores the date without a time
  test('filters rows with a date filter', async ({ page }) => {
    await gotoGrid(page);

    await page.getByLabel('Delivery date Filter Input').fill('2026-03-03');

    await expect(pagingSummary(page)).toHaveText('1 to 1 of 1');
    await expect(cell(page, 0, 'deliveryDate')).toHaveText('2026-03-03');
  });
});
