import { test } from '@playwright/test';

test('Type characters sequentially', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  await page
    .getByRole('textbox', { name: 'Search for Products, Brands' })
    .pressSequentially('macbook', { delay: 500 });
});