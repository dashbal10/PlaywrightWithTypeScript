import { test, expect } from '@playwright/test';

test('Mouse click actions from Playwright docs', async ({ page }) => {
    await page.setContent(`
        <button id="btn">Submit</button>
        <div id="item" style="padding: 12px; border: 1px solid #ccc;">Item</div>
        <script>
            const item = document.getElementById('item');
            item.addEventListener('dblclick', () => item.dataset.action = 'dblclick');
            item.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                item.dataset.action = 'rightclick';
            });
            item.addEventListener('click', (e) => {
                if (e.shiftKey) item.dataset.action = 'shiftclick';
            });
        </script>
    `);

    // Generic / normal click
    await page.getByRole('button').click();

    // Double click
    await page.getByText('Item').dblclick();

    // Right click
    await page.getByText('Item').click({ button: 'right' }); //left and middle clicks

    // Shift + click
    await page.getByText('Item').click({ modifiers: ['Shift'] });

    // Hover over element
    await page.getByText('Item').hover();

    // Click the top-left corner
    await page.getByText('Item').click({ position: { x: 0, y: 0 } });

    await expect(page.getByText('Item')).toHaveAttribute('data-action', 'shiftclick');
});