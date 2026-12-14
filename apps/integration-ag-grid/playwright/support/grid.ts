import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';

/**
 * Helpers that only rely on ARIA roles, labels and AG Grid's `col-id` / `row-index` attributes,
 * so the same tests run against every supported AG Grid major (the DOM classes changed in v36).
 */

export async function gotoGrid(page: Page, query = ''): Promise<Locator> {
  await page.goto(`/${query}`);
  const grid = page.getByRole('grid');
  await expect(grid).toBeVisible();
  return grid;
}

export function expectedMajor(testInfo: TestInfo): number {
  return testInfo.project.metadata.agGridMajor as number;
}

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
