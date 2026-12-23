import {test, expect} from '@playwright/test';

test('Task 109', async ({ page }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Forms' }).click();
    await page.getByRole('link', { name: 'Practice Form' }).click();


    await page.locator('#name').fill('John Doe');
    await page.locator('#email').fill('john.doe@example.com');
    await page.locator('#gender').check();
    await page.locator('#mobile').fill('1234567890');
    await page.locator('#dob').fill('1995-08-23');
    await page.locator('#subjects').fill('Subject 1');

    let chechBox =  page.getByRole('checkbox');
    for (let i = 0; i < await chechBox.count(); i++) {
        await chechBox.nth(i).check();
    }

    await page.locator("//input[@id='picture']").setInputFiles('test-data/jpg test.jpg');
    await page.locator("//textarea[@id='picture']").fill('123 Street, Town, Country');
    await page.selectOption('#state', { label: 'NCR' });
    await page.selectOption('#city', { label: 'Agra' });

    await page.locator("//input[@value='Login']").click();

    await page.screenshot({ path: 'test-results/form_submission.png' });
});