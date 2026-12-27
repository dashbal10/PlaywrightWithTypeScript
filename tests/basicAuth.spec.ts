
import { test, expect, BrowserContext, Page } from '@playwright/test';

test('auth test', async ({ browser }) => {

    // Create a browser context with Basic Authentication credentials
    const context: BrowserContext = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });

    // Open a new browser page
    const page: Page = await context.newPage();

    // Navigate to Basic Authentication website
    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    // Verify successful authentication
    await expect(page.locator('h3')).toHaveText('Basic Auth');

    // Verify success message
    await expect(page.locator('p'))
        .toContainText('Congratulations! You must have the proper credentials.');

    console.log('Basic Authentication successful!');

    // Close browser context
    await context.close();

});
