import {test,expect} from '@playwright/test';
import { LoginPage } from '../../.github/workflows/pages/LoginPage';

test.describe('Kapruka Login Test', () =>
{
    test('Valid user login', async({page})   =>
    {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.isLoaded();
        await loginPage.login(process.env.TEST_EMAIL || 'demowpo.1989@gmail.com',process.env.TEST_PASSWORD || 'Qwerty@2026');
        await loginPage.verifyLoginSuccess();

    })
    
})
