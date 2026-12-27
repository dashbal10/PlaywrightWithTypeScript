
import { test, expect, Browser, Page, BrowserContext } from '@playwright/test';

test('Basic Authentication using btoa', async ({ browser }) => {

    // Create a new browser context
    const context: BrowserContext = await browser.newContext();

    // Create a new page
    const page: Page = await context.newPage();

    // Declare username and password
    const username = 'admin';
    const password = 'admin';

    // Combine username and password
    const credentials = username + ':' + password;

    // Encode credentials into Base64
    const encodedCredentials = btoa(credentials);

    // Create Basic Authorization header
    const authHeader = 'Basic ' + encodedCredentials;

    // Set Authorization header
    await page.setExtraHTTPHeaders({
        'Authorization': authHeader
    });

    // Navigate to Basic Authentication website
    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    // Verify page title
    await expect(page.locator('h3')).toHaveText('Basic Auth');

    // Verify successful authentication message
    await expect(page.locator('p'))
        .toContainText('Congratulations! You must have the proper credentials.');

    console.log('Authentication successful!');

    // Close browser context
    await context.close();

});