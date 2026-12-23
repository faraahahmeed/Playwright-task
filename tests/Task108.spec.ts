import{test, expect} from '@playwright/test';

test('Task 108', async ({ page }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Elements' }).click();
    await page.getByRole('link', { name: 'Dynamic Properties' }).click();

    await page.locator('#colorChange').click();

    let visibleAfterBtn = page.locator('#visibleAfter');
    await visibleAfterBtn.waitFor({ state: 'visible', timeout: 10_000 });

    await expect(visibleAfterBtn).toBeVisible();
});
