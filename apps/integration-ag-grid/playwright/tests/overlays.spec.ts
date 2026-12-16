import { test, expect, type Locator } from '@playwright/test';
import { gotoGrid } from '../support/grid';

async function expectInside(inner: Locator, outer: Locator) {
  const innerBox = (await inner.boundingBox())!;
  const outerBox = (await outer.boundingBox())!;
  expect(innerBox.x).toBeGreaterThanOrEqual(outerBox.x);
  expect(innerBox.y).toBeGreaterThanOrEqual(outerBox.y);
  expect(innerBox.x + innerBox.width).toBeLessThanOrEqual(outerBox.x + outerBox.width);
  expect(innerBox.y + innerBox.height).toBeLessThanOrEqual(outerBox.y + outerBox.height);
}

test.describe('overlays', () => {
  test('shows the loading overlay inside the grid', async ({ page }) => {
    const grid = await gotoGrid(page, '?overlay=loading');

    const loading = page
      .getByText(/loading/i)
      .filter({ visible: true })
      .first();
    await expect(loading).toBeVisible();
    await expectInside(loading, grid);
  });

  test('shows the no-rows overlay inside the grid', async ({ page }) => {
    const grid = await gotoGrid(page, '?overlay=no-rows');

    // Since v36 the text is also announced in an aria-live region, so that element is excluded
    const noRows = page.getByText('No Rows To Show').and(page.locator(':not([aria-live])'));
    await expect(noRows).toBeVisible();
    await expectInside(noRows, grid);
  });
});
