import {test, expect} from '@playwright/test';

test('Task 110', async ({ page, context }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Alerts, Frames & Windows' }).click();
    await page.getByRole('link', { name: 'Browser Windows' }).click();

    //Click on the "New Tab" link and navigate to new page for assertion
    const homePagePromise = context.waitForEvent('page');
    await page.getByTitle('New Tab').click();
    const homePage = await homePagePromise;
    await expect(homePage.getByText('New Tab', { exact: true })).toBeVisible();
    });