import { test, expect } from '@playwright/test';
import { cell, gotoGrid, pagingSummary } from '../support/grid';

test.describe('pagination', () => {
  test('navigates between pages', async ({ page }) => {
    await gotoGrid(page);
    await expect(pagingSummary(page)).toHaveText('1 to 10 of 45');

    await page.getByRole('button', { name: 'Next Page' }).click();
    await expect(pagingSummary(page)).toHaveText('11 to 20 of 45');
    await expect(cell(page, 10, 'id')).toHaveText('11');

    await page.getByRole('button', { name: 'Last Page' }).click();
    await expect(pagingSummary(page)).toHaveText('41 to 45 of 45');

    await page.getByRole('button', { name: 'First Page' }).click();
    await expect(pagingSummary(page)).toHaveText('1 to 10 of 45');
  });

  test('changes the page size', async ({ page }) => {
    await gotoGrid(page);

    await page.getByRole('combobox', { name: 'Page Size' }).click();
    await page.getByRole('option', { name: '20' }).click();

    await expect(pagingSummary(page)).toHaveText('1 to 20 of 45');
  });
});
