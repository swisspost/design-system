import { test, expect, type Page } from '@playwright/test';

type PostChangeWindow = Window & { postChangeCount: number };

test.describe('Language menu postChange cancellation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ssr');
    await page.waitForSelector('post-language-menu[data-hydrated]');
    await page.waitForLoadState('networkidle');

    // Open the dropdown so the language options are visible
    await page.locator('post-language-menu post-menu-trigger button').click();
  });

  async function listenToPostChange(page: Page, cancel: boolean) {
    await page.evaluate(shouldCancel => {
      const win = window as unknown as PostChangeWindow;
      win.postChangeCount = 0;
      document.querySelector('post-language-menu')!.addEventListener('postChange', event => {
        win.postChangeCount++;
        if (shouldCancel) event.preventDefault();
      });
    }, cancel);
  }

  const postChangeCount = (page: Page) =>
    page.evaluate(() => (window as unknown as PostChangeWindow).postChangeCount);

  test('navigates to the language url when postChange is not canceled', async ({ page }) => {
    await listenToPostChange(page, false);

    await page.locator('post-language-menu-item[code="de"]').click();

    await expect(page).toHaveURL(/\/ssr\?lang=de$/);
  });

  test('keeps the url and active language when postChange is canceled on click', async ({
    page,
  }) => {
    await listenToPostChange(page, true);

    await page.locator('post-language-menu-item[code="de"]').click();
    await page.waitForLoadState('networkidle');

    expect(await postChangeCount(page)).toBe(1);
    await expect(page).not.toHaveURL(/lang=/);
    await expect(page.locator('post-language-menu-item[code="en"]')).toHaveAttribute('active');
  });

  test('emits postChange once and keeps the url when canceled with Enter', async ({ page }) => {
    await listenToPostChange(page, true);

    await page.locator('post-language-menu-item[code="de"] a').focus();
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');

    expect(await postChangeCount(page)).toBe(1);
    await expect(page).not.toHaveURL(/lang=/);
  });
});
