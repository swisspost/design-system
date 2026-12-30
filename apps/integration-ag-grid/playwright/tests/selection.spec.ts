import { test, expect, type Page } from '@playwright/test';
import { gotoGrid } from '../support/grid';

const selectedCount = (page: Page) => page.evaluate(() => window.gridApi?.getSelectedRows().length);

test.describe('row selection', () => {
  test('selects a row with its checkbox', async ({ page }) => {
    await gotoGrid(page);

    const firstRowCheckbox = page.locator('[role="row"][row-index="0"]').getByRole('checkbox');
    await firstRowCheckbox.check();

    await expect(firstRowCheckbox).toBeChecked();
    await expect(
      page.locator('[role="row"][row-index="0"][aria-selected="true"]').first(),
    ).toBeVisible();
    expect(await selectedCount(page)).toBe(1);
  });

  test('selects all rows with the header checkbox', async ({ page }) => {
    await gotoGrid(page);

    await page.locator('[role="columnheader"]').getByRole('checkbox').check();

    expect(await selectedCount(page)).toBe(45);
  });
});
