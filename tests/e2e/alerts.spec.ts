import { test,expect } from '@playwright/test';

test('Handle alerts', async({page}) =>
{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    //listen for alert
    page.on('dialog', async(dialog) =>
    {
        console.log(dialog.message());
        await dialog.dismiss();
    })

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    //Verify the result

     await expect(page.locator('#result'))
        .toHaveText('You clicked: Cancel');

})