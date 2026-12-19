import { test, expect } from '@playwright/test';

test('login test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  const username = page.locator("input[name='username']");
  const password = page.locator("input[name='password']");
  const loginButton = page.getByRole('button', { name: 'Login' });

  await username.fill('Admin');
  await password.fill('admin123');
  await loginButton.click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});