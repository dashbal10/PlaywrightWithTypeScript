import { test, expect } from '@playwright/test';

test('Drag and drop inside an iframe', async ({ page }) => {
    await page.goto('https://jqueryui.com/droppable/');

    const frame = page.frameLocator('.demo-frame');
    const source = frame.locator('#draggable');
    const target = frame.locator('#droppable');

    // Option A: Built-in dragTo (works for many HTML5 / pointer-based widgets)
    // await source.dragTo(target);

    // Option B: Manual mouse actions using bounding boxes (reliable for jQuery UI)
    const sourceBox = await source.boundingBox();
    const targetBox = await target.boundingBox();
    if (!sourceBox || !targetBox) throw new Error('Elements not visible');

    await page.mouse.move(
        sourceBox.x + sourceBox.width / 2,
        sourceBox.y + sourceBox.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
        targetBox.x + targetBox.width / 2,
        targetBox.y + targetBox.height / 2,
        { steps: 10 }
    );
    await page.mouse.up();

    await expect(target).toContainText('Dropped!');
});