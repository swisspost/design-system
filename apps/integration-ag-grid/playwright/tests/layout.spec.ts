import { test, expect } from '@playwright/test';
import { cell, gotoGrid } from '../support/grid';

test.describe('layout', () => {
  test('keeps pinned columns in place while scrolling horizontally', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 900 });
    await gotoGrid(page);

    const id = cell(page, 0, 'id');
    const status = cell(page, 0, 'status');
    const idBefore = await id.boundingBox();
    const statusBefore = await status.boundingBox();

    await page.evaluate(() => window.gridApi?.ensureColumnVisible('deliveryDate'));
    await expect(cell(page, 0, 'deliveryDate')).toBeInViewport();

    expect(await id.boundingBox()).toEqual(idBefore);
    expect(await status.boundingBox()).toEqual(statusBefore);
  });

  test('keeps the header visible while scrolling vertically', async ({ page }) => {
    await gotoGrid(page);
    await page.evaluate(() => window.gridApi?.setGridOption('paginationPageSize', 50));

    await page.evaluate(() => window.gridApi?.ensureIndexVisible(44, 'bottom'));
    await expect(cell(page, 44, 'name')).toBeInViewport();

    await expect(page.locator('[role="columnheader"][col-id="name"]')).toBeInViewport();
  });

  test('renders right to left', async ({ page }) => {
    await gotoGrid(page, '?rtl');

    // Since v36 the RTL class is set on a parent of the grid wrapper, so it is looked up anywhere on the page
    await expect(page.locator('.ag-rtl')).toHaveCount(1);

    // Columns are laid out from right to left
    const nameBox = await cell(page, 0, 'name').boundingBox();
    const categoryBox = await cell(page, 0, 'category').boundingBox();
    expect(nameBox!.x).toBeGreaterThan(categoryBox!.x);
  });
});
