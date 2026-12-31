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

test('selected rows preserve their colors in striped and unstriped tables', async ({ page }) => {
  await blockKlpPlatform(page);
  await page.goto('http://localhost:4201/optimus');

  const expectedColors = await page.locator('body').evaluate(() => {
    const resolve = (property: 'backgroundColor' | 'color', token: string) => {
      const probe = document.createElement('span');
      probe.style[property] = `var(${token})`;
      document.body.append(probe);
      const value = getComputedStyle(probe)[property];
      probe.remove();
      return value;
    };
    return {
      background: resolve('backgroundColor', '--post-scheme-color-interactive-primary-enabled-fg1'),
      color: resolve('color', '--post-scheme-color-palette-bg-1'),
      stripe: resolve('backgroundColor', '--post-scheme-color-palette-bg-2'),
    };
  });
  expect(expectedColors.background).not.toBe(expectedColors.color);

  const unstripedTable = page
    .locator('p-table')
    .filter({ hasText: 'Multiple Selection with MetaKey' });
  const unstripedRow = unstripedTable.locator('tbody > tr').first();
  await unstripedRow.click();
  await expect(unstripedRow).toHaveClass(/p-datatable-row-selected/);
  await expect(unstripedTable.getByText(/Selected:/)).toContainText('bamboo watch');
  await expect(unstripedRow).toHaveCSS('background-color', expectedColors.background);
  await expect(unstripedRow).toHaveCSS('color', expectedColors.color);

  const stripedTable = page.locator('p-table').filter({ has: page.locator('p-columnFilter') });
  const stripedRows = stripedTable.locator('tbody > tr');
  const stripedSelectedRow = stripedRows.first();
  await stripedSelectedRow.click();
  await expect(stripedSelectedRow).toHaveClass(/p-datatable-row-selected/);
  await expect(stripedSelectedRow).toHaveCSS('background-color', expectedColors.background);
  await expect(stripedSelectedRow).toHaveCSS('color', expectedColors.color);
  await expect(stripedRows.nth(2)).toHaveCSS('background-color', expectedColors.stripe);
});

test('keyboard focus outlines use the emitted focus tokens', async ({ page }) => {
  await blockKlpPlatform(page);
  await page.goto('http://localhost:4201/optimus');

  const checkbox = page.locator('p-checkbox input').first();
  const indicator = checkbox.locator('xpath=ancestor::p-checkbox[1]').locator('.p-checkbox-box');
  await checkbox.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(checkbox).toBeFocused();
  await expect(indicator).not.toHaveCSS('outline-color', 'rgba(0, 0, 0, 0)');

  const focusStyles = await indicator.evaluate(element => {
    const styles = getComputedStyle(element);
    const focusRingColor = styles.getPropertyValue('--p-focus-ring-color').trim();
    const root = getComputedStyle(document.documentElement);
    return {
      focusVisible: element
        .closest('p-checkbox')
        ?.querySelector('input')
        ?.matches(':focus-visible'),
      outlineStyle: styles.outlineStyle,
      outlineWidth: styles.outlineWidth,
      outlineColor: styles.outlineColor,
      outlineOffset: styles.outlineOffset,
      emittedWidth: root.getPropertyValue('--post-device-border-width-focus').trim(),
      emittedStyle: root.getPropertyValue('--post-core-border-style-solid').trim(),
      emittedOffset: root.getPropertyValue('--post-device-spacing-padding-2').trim(),
      focusRingColor,
      focusToken: root.getPropertyValue('--post-scheme-color-interactive-focus-stroke').trim(),
    };
  });
  expect(focusStyles.focusVisible).toBe(true);
  expect(focusStyles.outlineStyle).toBe(focusStyles.emittedStyle);
  expect(focusStyles.outlineWidth).toBe(focusStyles.emittedWidth);
  expect(focusStyles.outlineOffset).toBe(focusStyles.emittedOffset);
  expect(focusStyles.focusRingColor).toBe(focusStyles.focusToken);
});
