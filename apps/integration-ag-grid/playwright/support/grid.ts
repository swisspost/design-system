import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Helpers based on ARIA roles, labels and AG Grid's `col-id` and `row-index` attributes instead of CSS classes.
 * AG Grid renamed many classes in v36, so this keeps the tests working with older versions too.
 */

/** Opens the test page and waits until the grid is visible */
export async function gotoGrid(page: Page, query = ''): Promise<Locator> {
  await page.goto(`/${query}`);
  const grid = page.getByRole('grid');
  await expect(grid).toBeVisible();
  return grid;
}

/** Header cell of the given column */
export function header(page: Page, colId: string): Locator {
  return page.locator(`[role="columnheader"][col-id="${colId}"]`);
}

/** Cell of the n-th displayed row (0-based) in the given column */
export function cell(page: Page, rowIndex: number, colId: string): Locator {
  return page.locator(`[role="row"][row-index="${rowIndex}"] [role="gridcell"][col-id="${colId}"]`);
}

/** The "1 to 10 of 45" summary in the pagination panel */
export function pagingSummary(page: Page): Locator {
  return page.locator('.ag-paging-row-summary-panel');
}
