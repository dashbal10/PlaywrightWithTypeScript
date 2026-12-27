import { test, expect, Page, BrowserContext } from '@playwright/test';
import { chromium } from 'playwright';

test('No Incognito test', async () => {
    const browser: BrowserContext =
        await chromium.launchPersistentContext('./browser-profile', {
            headless: false,
        });

    const page: Page = browser.pages()[0]!;

    await page.goto(
        'https://naveenautomationlabs.com/opencart/index.php?route=account/register'
    );

    await page.locator('#input-firstname').fill('naveen');
    await page.locator('#input-lastname').fill('Automation Labs');

    await expect(page.locator('#input-firstname')).toHaveValue('naveen');

    await browser.close();
});