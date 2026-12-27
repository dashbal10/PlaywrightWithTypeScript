import { test, expect } from '@playwright/test';

test('Multi-file upload: select, replace, and deselect', async ({ page }) => {
    await page.setContent(`
        <form>
            <input id="files" type="file" multiple />
            <ul id="file-list"></ul>
        </form>
        <script>
            const input = document.getElementById('files');
            const list = document.getElementById('file-list');
            input.addEventListener('change', () => {
                list.innerHTML = Array.from(input.files)
                    .map((f) => '<li>' + f.name + '</li>')
                    .join('');
            });
        </script>
    `);

    const fileInput = page.locator('#files');

    // 1. Select multiple files at once
    await fileInput.setInputFiles([
        { name: 'report.pdf', mimeType: 'application/pdf', buffer: Buffer.from('pdf-data') },
        { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('notes-data') },
        { name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from('png-data') },
    ]);
    await expect(page.locator('#file-list li')).toHaveCount(3);

    // 2. Deselect / remove one file by re-setting only the remaining files
    await fileInput.setInputFiles([
        { name: 'report.pdf', mimeType: 'application/pdf', buffer: Buffer.from('pdf-data') },
        { name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from('png-data') },
    ]);
    await expect(page.locator('#file-list li')).toHaveText(['report.pdf', 'photo.png']);

    // 3. Deselect / clear all selected files
    await fileInput.setInputFiles([]);
    await expect(page.locator('#file-list li')).toHaveCount(0);
});