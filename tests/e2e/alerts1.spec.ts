import { test, expect } from '@playwright/test';

test('Handle alert for input text & click on OK', async({ page }) =>
{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    //listens to alert
    page.on('dialog', async(dialog) =>
    {
        console.log(dialog.message());
        await dialog.accept('Test');
    })

    await page.getByRole('button', { name : 'Click for JS Prompt'}).click();
    await expect(page.locator("#result")).toHaveText('You entered: Test');

})