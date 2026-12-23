import { test, expect } from '@playwright/test';

test('Login page practice', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.getByLabel('Username').fill('rahulshettyacademy');
    await page.getByLabel('Password').fill('Learning@830$3mK2');

   
    await page.getByRole('radio', { name: 'User' }).check();

    await page.locator('select.form-control').selectOption({ label: 'Student' });
    await page.locator('#terms').check();


    await page.getByRole('button', { name: 'Sign In' }).click();


    await expect(page).toHaveURL(/shop/i);
});
