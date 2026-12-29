import {test,expect} from '@playwright/test';
import path from 'path';

test('Take a basic screenshot', async({page}) =>
{
    await page.goto("https://playwright.dev");

    //capture screenshot
    await page.screenshot({path:'screenshots/transparent.png',omitBackground:true, fullPage:true});

    await expect(page).toHaveTitle(/Playwright/);

})