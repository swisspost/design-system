import { expect, Locator, Page } from '@playwright/test';

export const WAIT_TIMES = {
  component: 1200,
  interaction: 300,
  animation: 600,
  megadropdown: 600,
} as const;

export async function waitForHeaderReady(page: Page): Promise<void> {
  await page.waitForLoadState('load');
  await page.waitForTimeout(WAIT_TIMES.component);
}

export async function openMegadropdown(page: Page, dropdownId: string): Promise<void> {
  const trigger = page.locator(`post-megadropdown-trigger[for="${dropdownId}"]`);
  await trigger.click();
  await page.waitForTimeout(WAIT_TIMES.megadropdown);
}

export async function closeMegadropdown(page: Page, dropdownId: string): Promise<void> {
  const megadropdown = page.locator(`post-megadropdown#${dropdownId}`);

  const closeButton = megadropdown.locator('post-closebutton').first();
  const closeButtonVisible = await closeButton.isVisible().catch(() => false);

  if (closeButtonVisible) {
    await closeButton.click();
  } else {
    const backButton = megadropdown.locator('button.back-button').first();
    await backButton.click();
  }

  await page.waitForTimeout(WAIT_TIMES.megadropdown);
}

export async function openLanguageMenu(page: Page): Promise<void> {
  const languageMenu = page.locator('post-language-menu').first();

  const variant = await languageMenu.getAttribute('variant');

  if (variant === 'list') {
    return;
  }

  const trigger = page.locator('post-menu-trigger button.post-language-menu-trigger').first();
  await trigger.click();
  await page.waitForTimeout(WAIT_TIMES.animation);
}

export async function openUserMenu(page: Page): Promise<void> {
  const trigger = page.locator('post-menu-trigger[for="user-menu"] button').first();
  const exists = (await trigger.count()) > 0;

  if (exists) {
    await trigger.click();
    await page.waitForTimeout(WAIT_TIMES.animation);
  }
}

export async function scrollPageDown(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForTimeout(WAIT_TIMES.interaction);
}

export async function openBurgerMenu(page: Page): Promise<void> {
  const header = page.locator('post-header');
  const burgerButton = header.locator('post-togglebutton').last();
  await burgerButton.click();
  await page.waitForTimeout(WAIT_TIMES.animation);
}

/**
 * Moves the focus to the given element with the keyboard so that it matches `:focus-visible`.
 * A programmatic `.focus()` after a pointer interaction (e.g. clicking a trigger) does not show the focus ring.
 */
async function focusWithKeyboard(page: Page, target: Locator): Promise<void> {
  await target.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(target).toBeFocused();
  await page.waitForTimeout(WAIT_TIMES.interaction);
}

export async function scrollMainNavToEnd(page: Page): Promise<void> {
  const nav = page.locator('post-mainnavigation').first();
  const hasOverflow = await nav.evaluate(el => {
    const scroller = el.shadowRoot?.querySelector<HTMLElement>('nav');
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return false;

    scroller.scrollLeft = scroller.scrollWidth;
    scroller.dispatchEvent(new Event('scrollend'));
    return true;
  });

  if (!hasOverflow) {
    throw new Error('The main navigation does not overflow, so there is nothing to scroll.');
  }

  await page.waitForTimeout(WAIT_TIMES.interaction);
}

export async function hoverMegadropdownTitleLink(page: Page, dropdownId: string): Promise<void> {
  const link = page
    .locator(`post-megadropdown#${dropdownId} a.post-megadropdown-list-title`)
    .first();
  await link.hover();
  await page.waitForTimeout(WAIT_TIMES.interaction);
}

export async function focusMegadropdownLink(page: Page, dropdownId: string): Promise<void> {
  const link = page.locator(`post-megadropdown#${dropdownId} .post-megadropdown-list a`).first();
  await focusWithKeyboard(page, link);
}

export async function scrollMegadropdownInner(page: Page, dropdownId: string): Promise<void> {
  const megadropdown = page.locator(`post-megadropdown#${dropdownId}`);
  const hasOverflow = await megadropdown.evaluate(el => {
    const panel = el.shadowRoot?.querySelector<HTMLElement>('.megadropdown');
    if (!panel || panel.scrollHeight <= panel.clientHeight) return false;

    panel.scrollTop = panel.scrollHeight;
    return true;
  });

  if (!hasOverflow) {
    throw new Error(
      `The megadropdown "${dropdownId}" does not overflow, so there is nothing to scroll.`,
    );
  }

  await page.waitForTimeout(WAIT_TIMES.interaction);
}

/**
 * The language menu items render their button (or link) in the light DOM.
 * The list variant is only used inside the burger menu, so the burger menu must be open.
 */
export async function focusLanguageListItem(page: Page): Promise<void> {
  const item = page
    .locator('post-language-menu[variant="list"] post-language-menu-item:not([active="true"])')
    .first()
    .locator('button, a')
    .first();
  await focusWithKeyboard(page, item);
}

export async function openSideNav(page: Page): Promise<void> {
  const trigger = page.locator('post-side-navigation-trigger button').first();
  await trigger.click();
  await page.waitForTimeout(WAIT_TIMES.animation);
}
