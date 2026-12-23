import {test, expect} from '@playwright/test';

test('Task 107', async ({ page }) => {
    await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
    await page.getByRole('button', { name: 'Elements' }).click();
    await page.getByRole('link', { name: 'Upload and Download' }).click();

    await page.locator('#uploadFile').setInputFiles('test-data/sample-pdf-file.pdf');

    await page.screenshot({ path: 'test-results/upload_file_proof.png' });
});