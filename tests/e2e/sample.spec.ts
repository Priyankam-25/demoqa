import { test,expect} from '@playwright/test';

test('verify sauce labs login screen',async({page}) =>{
    //Naviagte to URL
    await page.goto("https://www.saucedemo.com/");

    await page.getByRole('textbox', {name : 'Username'}).fill('standard_user');
    await page.getByRole('textbox', {name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login'}).click();
    //Verify if login was successful
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toBeVisible();

})
