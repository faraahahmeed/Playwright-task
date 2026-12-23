import {test, expect} from '@playwright/test';

test('Task 103', async ({ page }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Elements' }).click();
    await page.getByText('Radio Button').click();
    
    await page.locator("//input[@value='igotthree']").check();
    await expect(page.locator("#check1")).toHaveText('You have checked Impressive');
});


