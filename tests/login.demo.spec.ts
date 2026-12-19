import { test, expect, Locator } from '@playwright/test';    /// Import library

test ('Login test', async ({ page }) => {               // async to pause for page to load
    await page.goto('https://www.saucedemo.com/');        // await until stpe is completed

    const username: Locator  = page.locator('#user-name');
    const password: Locator = page.locator('#password');   //# is added for ID
    const loginbutton: Locator = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveTitle('Swag Labs');

});