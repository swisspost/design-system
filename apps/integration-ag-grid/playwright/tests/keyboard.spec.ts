import { test, expect, type Locator } from '@playwright/test';
import { cell, gotoGrid } from '../support/grid';

const borderColor = (locator: Locator) =>
  locator.evaluate(element => getComputedStyle(element).borderTopColor);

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

    await cell(page, 0, 'name').click();
    await page.keyboard.press('ArrowDown');

    const focused = cell(page, 1, 'name');
    await expect(focused).toBeFocused();

    const focusedBorder = await borderColor(focused);
    const unfocusedBorder = await borderColor(cell(page, 2, 'name'));
    expect(focusedBorder).not.toBe('rgba(0, 0, 0, 0)');
    expect(focusedBorder).not.toBe(unfocusedBorder);
  });
});
