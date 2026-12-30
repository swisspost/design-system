import { test, expect, type Locator } from '@playwright/test';
import { AllCommunityModule } from 'ag-grid-community';
import { cell, gotoGrid, header } from '../support/grid';

/** Background colour seen behind an element, taken from the closest parent that has one */
const visibleBackground = (locator: Locator) =>
  locator.evaluate(element => {
    for (let current: Element | null = element; current; current = current.parentElement) {
      const { backgroundColor } = getComputedStyle(current);
      if (backgroundColor !== 'rgba(0, 0, 0, 0)') return backgroundColor;
    }
    return null;
  });

test.describe('setup', () => {
  // Fails when an old dev server is still running after the AG Grid version was changed
  test('runs the installed AG Grid version', async ({ page }) => {
    await gotoGrid(page);
    await expect(page.locator('#ag-grid-version')).toHaveText(AllCommunityModule.version);
  });

  test('applies the Swiss Post theme', async ({ page }) => {
    await gotoGrid(page);

    const nameHeader = header(page, 'name');
    await expect(nameHeader).toHaveCSS('font-size', '14px');
    await expect(nameHeader).toHaveCSS('font-weight', '700');
    expect(await visibleBackground(nameHeader)).toBe('rgb(244, 243, 241)');

    const pageFont = await page.locator('body').evaluate(body => getComputedStyle(body).fontFamily);
    await expect(cell(page, 0, 'name')).toHaveCSS('font-family', pageFont);
    expect(await visibleBackground(cell(page, 0, 'name'))).toBe('rgb(255, 255, 255)');
    expect(await visibleBackground(cell(page, 1, 'name'))).toBe('rgb(244, 243, 241)');

    const wrapper = page.locator('.ag-root-wrapper');
    await expect(wrapper).toHaveCSS('border-top-width', '0px');
    await expect(wrapper).toHaveCSS('border-top-left-radius', '0px');
  });

  test('applies the Swiss Post theme to checkboxes', async ({ page }) => {
    await gotoGrid(page);

    const checkbox = page.locator('[role="row"][row-index="0"]').getByRole('checkbox');
    // The box users see is the element around the input
    const box = checkbox.locator('..');
    await expect(box).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(box).toHaveCSS('border-top-color', 'rgb(51, 51, 51)');
    await expect(box).toHaveCSS('border-top-left-radius', '0px');

    await checkbox.check();
    await expect(box).toHaveCSS('background-color', 'rgb(51, 51, 51)');
  });

  test('logs no AG Grid warnings or errors', async ({ page }) => {
    const messages: string[] = [];
    page.on('console', message => {
      if (['warning', 'error'].includes(message.type()) && message.text().includes('AG Grid')) {
        messages.push(message.text());
      }
    });

    await gotoGrid(page);

    expect(messages).toEqual([]);
  });
});
