import { test, expect } from '@playwright/test';

test('Chaining selectors with >>', async ({ page }) => {
  await page.goto('https://www.orangehrm.com/30-day-free-trial/');

  const form = page.locator('form#Form_getForm');
  const nameInput = form.locator('#Form_getForm_Name');

  await expect(nameInput).toBeVisible();
  await nameInput.fill('Naveen');

  const submitButton = form.getByRole('button', {
    name: 'Start My Free Trial',
  });
  await expect(submitButton).toBeVisible();
  await submitButton.click();
});