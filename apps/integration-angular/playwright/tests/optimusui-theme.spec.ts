import { test, expect } from '@playwright/test';
import { blockKlpPlatform } from '../support/klp-platform';

test('Optimus UI table uses the Swiss Post theme and sorts rows', async ({ page }) => {
  await blockKlpPlatform(page);
  await page.goto('http://localhost:4201/optimus');
  await expect(
    page.getByRole('heading', { name: 'Optimus UI data table showcase' }),
  ).toBeAttached();

  const table = page.locator('p-table').first();
  const codeHeader = table.getByRole('columnheader', { name: 'Code' });
  const firstCode = table.locator('tbody tr').first().locator('td').first();

  const colors = await codeHeader.evaluate(element => {
    const styles = getComputedStyle(element);
    const background = styles.backgroundColor;
    element.style.backgroundColor = 'var(--post-scheme-color-palette-bg-2)';
    const colors = {
      theme: styles.getPropertyValue('--p-datatable-header-cell-background').trim(),
      post: styles.getPropertyValue('--post-scheme-color-palette-bg-2').trim(),
      background,
      expectedBackground: getComputedStyle(element).backgroundColor,
    };
    element.style.removeProperty('background-color');
    return colors;
  });
  expect(colors.post).not.toBe('');
  expect(colors.theme).toBe(colors.post);
  expect(colors.background).toBe(colors.expectedBackground);

  await expect(firstCode).toHaveText('f230fh0g3');
  await codeHeader.click();
  await codeHeader.click();
  await expect(firstCode).toHaveText('zz21cz3c1');
});
