
const { test, expect } = require('@playwright/test');

test('Add Todo Item Validation', async ({ page }) => {

    // Open TodoMVC application
    await page.goto('https://demo.playwright.dev/todomvc/');

    // Locate todo input
    const todoInput = page.getByPlaceholder('What needs to be done?');

    // Add a new task
    await todoInput.fill('Learn Playwright Automation');

    // Press Enter
    await todoInput.press('Enter');

    // Verify task is displayed
    await expect(
        page.getByText('Learn Playwright Automation')
    ).toBeVisible();

});