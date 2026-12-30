import { expect, test } from '@playwright/test';

for (const { width, height, modal } of [
  { width: 779, height: 900, modal: true },
  { width: 1000, height: 599, modal: true },
  { width: 780, height: 600, modal: false },
  { width: 320, height: 300, modal: true },
]) {
  test(`calendar overlay at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#datepicker-modal-exploration');
    const picker = page.locator('#responsive-date-picker');
    const toggle = picker.getByRole('button', { name: 'Open calendar' });
    const dialog = picker.locator('dialog');
    await toggle.click();

    await expect(dialog).toHaveJSProperty('open', modal);
    if (modal) {
      await expect(dialog).toHaveJSProperty('open', true);
      expect(await dialog.evaluate(element => element.matches(':modal'))).toBe(true);
      const bounds = await dialog.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
      const closeBounds = await picker
        .getByRole('button', { name: 'Close calendar' })
        .boundingBox();
      expect(closeBounds!.y).toBeLessThan(bounds!.y);
      expect(closeBounds!.y + closeBounds!.height).toBeGreaterThan(bounds!.y);
      if (height <= 300) {
        expect(closeBounds!.y).toBeGreaterThanOrEqual(0);
        expect(closeBounds!.y + closeBounds!.height).toBeLessThanOrEqual(height);
        await picker.getByRole('button', { name: 'Close calendar' }).focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        const focusRing = await picker
          .getByRole('button', { name: 'Close calendar' })
          .evaluate(button => {
            const style = getComputedStyle(button);
            return {
              top:
                button.getBoundingClientRect().top -
                Number.parseFloat(style.outlineOffset) -
                Number.parseFloat(style.outlineWidth),
              left:
                button.getBoundingClientRect().left -
                Number.parseFloat(style.outlineOffset) -
                Number.parseFloat(style.outlineWidth),
              bottom:
                button.getBoundingClientRect().bottom +
                Number.parseFloat(style.outlineOffset) +
                Number.parseFloat(style.outlineWidth),
              right:
                button.getBoundingClientRect().right +
                Number.parseFloat(style.outlineOffset) +
                Number.parseFloat(style.outlineWidth),
              outlineStyle: style.outlineStyle,
              outlineWidth: Number.parseFloat(style.outlineWidth),
            };
          });
        expect(focusRing.outlineStyle).not.toBe('none');
        expect(focusRing.outlineWidth).toBeGreaterThan(0);
        expect(focusRing.top).toBeGreaterThanOrEqual(0);
        expect(focusRing.left).toBeGreaterThanOrEqual(0);
        expect(focusRing.bottom).toBeLessThanOrEqual(height);
        expect(focusRing.right).toBeLessThanOrEqual(width);
      }
      expect(closeBounds!.x).toBeLessThan(bounds!.x + bounds!.width);
      expect(closeBounds!.x + closeBounds!.width).toBeGreaterThan(bounds!.x + bounds!.width);
      expect(closeBounds!.x + closeBounds!.width).toBeLessThanOrEqual(width);
      for (let index = 0; index < 6; index++) {
        await page.keyboard.press('Tab');
        expect(
          await dialog.evaluate(
            element => !element.ownerDocument.hasFocus() || element.matches(':focus-within'),
          ),
        ).toBe(true);
      }
      await picker.getByRole('button', { name: 'Close calendar' }).click();
      await expect(dialog).not.toBeVisible();
      await expect(toggle).toBeFocused();
      await toggle.click();
    } else {
      await expect(picker.locator('post-popovercontainer')).toBeVisible();
    }

    const date = picker.locator('.air-datepicker-cell.-day-:not(.-other-month-)').first();
    const isoDate = await date.getAttribute('data-iso-date');
    await date.click();
    await expect
      .poll(() => picker.locator('input').evaluate((input: HTMLInputElement) => input.value))
      .toBe(isoDate);
    await expect(date).not.toBeVisible();
    await expect(toggle).toBeFocused();

    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(date).not.toBeVisible();
  });
}

test('preserves the calendar when switching overlays and completing a range', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.goto('/#datepicker-modal-exploration');
  const picker = page.locator('#responsive-date-picker');
  const toggle = picker.getByRole('button', { name: 'Open calendar' });
  await toggle.click();
  const calendar = await picker.locator('.datepicker-container').elementHandle();
  await page.keyboard.press('Escape');

  await picker.evaluate((element: HTMLPostDatePickerElement) => {
    element.range = true;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await toggle.click();
  await expect(picker.locator('dialog')).toBeVisible();
  expect(await calendar!.evaluate(element => !!element.closest('dialog'))).toBe(true);
  const dates = picker.locator('.air-datepicker-cell.-day-:not(.-other-month-)');
  const expectedDates = [
    await dates.nth(1).getAttribute('data-iso-date'),
    await dates.nth(3).getAttribute('data-iso-date'),
  ];
  await dates.nth(1).click();
  await expect(picker.locator('dialog')).toBeVisible();
  await dates.nth(3).click();
  await expect(picker.locator('dialog')).not.toBeVisible();
  await expect
    .poll(() => picker.locator('input').evaluate((input: HTMLInputElement) => input.value))
    .toEqual(expectedDates);

  await page.setViewportSize({ width: 1000, height: 800 });
  await toggle.click();
  expect(await calendar!.evaluate(element => !!element.closest('post-popovercontainer'))).toBe(
    true,
  );
  await expect(picker.locator('.datepicker-container')).toHaveCount(1);
});

test('uses localized close labels and supports an override', async ({ page }) => {
  const validationErrors: string[] = [];
  page.on('console', message => {
    if (message.type() === 'error' && message.text().includes('Property "textClose"')) {
      validationErrors.push(message.text());
    }
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#datepicker-modal-exploration');
  const picker = page.locator('#responsive-date-picker');
  await picker.getByRole('button', { name: 'Open calendar' }).click();
  expect(validationErrors).toEqual([]);

  for (const [locale, label] of [
    ['de-CH', 'Kalender schliessen'],
    ['fr-CH', 'Fermer le calendrier'],
    ['it-CH', 'Chiudi calendario'],
    ['en-GB', 'Close calendar'],
    ['es', 'Close calendar'],
    ['DE-ch', 'Kalender schliessen'],
  ]) {
    await picker.evaluate(
      (element: HTMLPostDatePickerElement, value) => (element.locale = value),
      locale,
    );
    await expect(picker.getByRole('button', { name: label, exact: true })).toBeVisible();
  }

  await picker.evaluate((element: HTMLPostDatePickerElement) => (element.textClose = 'Dismiss'));
  await expect(picker.getByRole('button', { name: 'Dismiss', exact: true })).toBeVisible();
  await picker.evaluate((element: HTMLPostDatePickerElement) => (element.textClose = '  '));
  await expect(
    picker.getByRole('button', { name: 'Kalender schliessen', exact: true }),
  ).toBeVisible();
});

test('keeps the active overlay mode when show is called after resizing', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.goto('/#datepicker-modal-exploration');
  const picker = page.locator('#responsive-date-picker');
  const toggle = picker.getByRole('button', { name: 'Open calendar' });
  const dialog = picker.locator('dialog');
  const popover = picker.locator('post-popovercontainer');

  await toggle.click();
  await page.setViewportSize({ width: 390, height: 844 });
  await picker.evaluate((element: HTMLPostDatePickerElement) => element.show());
  await expect(popover).toBeVisible();
  await expect(dialog).not.toBeVisible();

  await picker.evaluate((element: HTMLPostDatePickerElement) => element.hide());
  await toggle.click();
  await page.setViewportSize({ width: 1000, height: 800 });
  await picker.evaluate((element: HTMLPostDatePickerElement) => element.show());
  await expect(dialog).toBeVisible();
  await expect(popover).not.toBeVisible();
});
