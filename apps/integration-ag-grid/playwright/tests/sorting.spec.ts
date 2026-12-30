import { test, expect } from '@playwright/test';
import { cell, gotoGrid, header } from '../support/grid';

test.describe('sorting', () => {
  test('sorts a column by clicking its header', async ({ page }) => {
    await gotoGrid(page);
    const price = header(page, 'price');

    await price.getByText('Price').click();
    await expect(price).toHaveAttribute('aria-sort', 'ascending');
    await expect(cell(page, 0, 'price')).toHaveText('CHF 0.50');

    await price.getByText('Price').click();
    await expect(price).toHaveAttribute('aria-sort', 'descending');
    await expect(cell(page, 0, 'price')).toHaveText('CHF 199.50');
  });

  test('sorts a column with the keyboard', async ({ page }) => {
    await gotoGrid(page);
    const quantity = header(page, 'quantity');

    await quantity.focus();
    await page.keyboard.press('Enter');

    await expect(quantity).toHaveAttribute('aria-sort', 'ascending');
    // The second row, because the first one is already the lowest before sorting
    await expect(cell(page, 1, 'quantity')).toHaveText('3');
  });
});
