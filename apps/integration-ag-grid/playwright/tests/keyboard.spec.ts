import { test, expect } from '@playwright/test';
import { cell, gotoGrid } from '../support/grid';

test.describe('keyboard navigation', () => {
  test('moves the focus between cells with the arrow keys', async ({ page }) => {
    await gotoGrid(page);

    await cell(page, 0, 'name').click();
    await expect(cell(page, 0, 'name')).toBeFocused();

    await page.keyboard.press('ArrowDown');
    await expect(cell(page, 1, 'name')).toBeFocused();

    await page.keyboard.press('ArrowRight');
    await expect(cell(page, 1, 'category')).toBeFocused();
  });

  test('shows a visible focus indicator on the focused cell', async ({ page }) => {
    await gotoGrid(page);
    const target = cell(page, 1, 'name');
    const unfocused = await target.screenshot();

    await cell(page, 0, 'name').click();
    await page.keyboard.press('ArrowDown');
    await expect(target).toBeFocused();

    // Compares pixels, because since v37 the focus border is drawn on top of the cell and not on the cell itself
    expect((await target.screenshot()).equals(unfocused)).toBe(false);
  });
});
