import { test, expect } from '@playwright/test';
import { blockKlpPlatform } from '../support/klp-platform';

test('Optimus UI table uses the Swiss Post theme and sorts rows', async ({ page }) => {
  await blockKlpPlatform(page);
  await page.goto('/primeng');

  const table = page.locator('p-table').first();
  const codeHeader = table.getByRole('columnheader', { name: 'Code' });
  const firstCode = table.locator('tbody tr').first().locator('td').first();

  await expect(firstCode).toHaveText('f230fh0g3');
  await codeHeader.click();
  await codeHeader.click();
  await expect(firstCode).toHaveText('zz21cz3c1');

  const colors = await codeHeader.evaluate(element => {
    const styles = getComputedStyle(element);
    return {
      theme: styles.getPropertyValue('--p-datatable-header-cell-background').trim(),
      post: styles.getPropertyValue('--post-scheme-color-palette-bg-2').trim(),
    };
  });
  expect(colors.post).not.toBe('');
  expect(colors.theme).toBe(colors.post);
});
