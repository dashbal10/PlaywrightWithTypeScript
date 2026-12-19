// @ts-check

import { test, expect } from '@playwright/test';

test('HomePage', async ({ page }) => {

await page.goto('https://www.demoblaze.com/index.html');

const title = await page.title();
console.log('Page title is:', title);

// Expect a title "to contain" a substring.
await expect(page).toHaveTitle('STORE');

const currentURL = page.url();
console.log('Page URL is:', currentURL);

await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

})