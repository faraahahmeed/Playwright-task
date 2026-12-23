import {test, expect} from "@playwright/test";

test('Task 104', async ({ page }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Elements' }).click();
    await page.getByText('Web Tables').click();

    //Open the form to add a new record
    await page.getByRole('button', { name: 'Add' }).click();

    //Fill the form with data
    const form = page.locator('#staticBackdropLive').locator('#RegisterForm');

    await expect(form).toBeVisible();

    await form.getByPlaceholder('First Name').fill('John');
    await form.getByPlaceholder('Last Name').fill('Doe');
    await form.getByPlaceholder('Email').fill('test@test.com');
    await form.getByPlaceholder('Age').fill('30');
    await form.getByPlaceholder('Salary').fill('50000');
    await form.getByPlaceholder('Department').fill('IT');


    //Take screenshot of the form data before Closing the form
    await page.screenshot({ path: 'test-results/form_data_before_closing.png' });

    //Close the form
    await page.locator('button.btn-close:visible').click();

    //Deleting table data
    let count = await page.getByTitle("delete").count();
    for (let i = 0; i < count; i++) {
        await page.getByTitle("delete").first().click();
    }
    
    await expect(page.locator("//tbody/tr")).toHaveCount(0);
});