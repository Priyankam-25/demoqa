import { test, expect } from '@playwright/test';

 

test('Verify Swag Labs login', async ({ page }) => {

 

    // Navigate to application

    await page.goto('https://www.saucedemo.com/');

 

    // Enter username

    await page.locator('#user-name').fill('standard_user');

 

    // Enter password

    await page.locator('#password').fill('secret_sauce');

 

    // Click login

    await page.locator('#login-button').click();

 

    // Verify successful login

    await expect(page).toHaveURL(/inventory.html/);

 

    // Verify products page

    await expect(

        page.locator('.title')

    ).toHaveText('Products');

 

});