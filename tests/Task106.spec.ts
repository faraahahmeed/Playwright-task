import {test, expect} from '@playwright/test';

test('Task 106', async ({ page, context }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Elements' }).click();
    await page.getByText('Links', { exact: true }).click();

    //Click on the "Not Found" link and assert the message
    await page.locator('#not-found').click();
    await expect(page.locator('.nfound')).toContainText('Not Found');

    //Click on the "Home" link and navigate to new page for assertion
    const homePagePromise = context.waitForEvent('page');
    await page.getByText('Home', { exact: true }).click();
    const homePage = await homePagePromise;
    await expect(homePage.locator('.tp-login-btn')).toBeVisible();
});