import { test, expect, chromium, Browser, Page } from '@playwright/test';

test('Focus Element Test', async () => {
    const browser: Browser = await chromium.launch({ headless: false, channel: 'chrome' });
    const page: Page = await browser.newPage();

    await page.goto('https://www.orangehrm.com/30-day-free-trial/');

    // Focus and dismiss cookie banner if present
    const acceptCookies = page.getByText('Accept Cookies');
    if (await acceptCookies.isVisible().catch(() => false)) {
        await acceptCookies.focus();
        await acceptCookies.click();
    }

    // Focus a locator directly before typing
    const fullName = page.locator('#Form_getForm_Name');
    await fullName.focus();
    await expect(fullName).toBeFocused();
    await fullName.fill('testing automation');

    await browser.close();
});