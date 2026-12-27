import { test, expect } from '@playwright/test';

test('Mouse hover menu and submenu (deterministic)', async ({ page }) => {
    await page.setContent(`
        <nav>
            <button id="menu">Add-ons</button>
            <div id="submenu" style="display:none;">
                <a href="#visa">Visa Services</a>
            </div>
        </nav>
        <script>
            const menu = document.getElementById('menu');
            const sub = document.getElementById('submenu');
            menu.addEventListener('mouseenter', () => { sub.style.display = 'block'; });
        </script>
    `);

    await page.getByRole('button', { name: 'Add-ons' }).hover();
    const visaLink = page.getByRole('link', { name: 'Visa Services' });
    await expect(visaLink).toBeVisible();
    await visaLink.click();
    await expect(page).toHaveURL(/#visa$/);
});