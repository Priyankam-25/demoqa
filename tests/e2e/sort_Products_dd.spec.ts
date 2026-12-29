import {test,expect} from '@playwright/test';
import {LoginPage_SOLID} from '../../.github/workflows/pages/LoginPage_SOLID';
import {SortProductsPage} from '../../.github/workflows/pages/SortProductsddPage';
import {config} from '../../config/environment';

const TEST_USER_EMAIL = process.env.TEST_USER_EMAIL;
const TEST_USER_PASSWORD = process.env.TEST_USER_PASSWORD;

if (!TEST_USER_EMAIL || !TEST_USER_PASSWORD) {
    throw new Error(
        'Missing TEST_USER_EMAIL or TEST_USER_PASSWORD environment variable. ' +
        'Set these in your .env file or CI/CD secrets before running tests.'
    );
}

test.describe('Sauce demo login Test', () =>
{
    test('Valid user should login successfully', async({page}) =>
        {
            const loginPage = new LoginPage_SOLID(page);
            await loginPage.goto();
            await loginPage.isLoaded();
            // CHANGE: Now uses the validated TEST_USER_EMAIL / TEST_USER_PASSWORD
            // constants above instead of inline env reads with hardcoded
            // fallbacks.
            await loginPage.login(TEST_USER_EMAIL, TEST_USER_PASSWORD);
            await loginPage.verifyLoginSuccess();
            const sortProductsPage = new SortProductsPage(page);
            await sortProductsPage.goto();
            await sortProductsPage.isLoaded();
            await sortProductsPage.sortProductsDd.selectOption({
    label: 'Name (A to Z)'});
            await expect(sortProductsPage.sortProductsDd).toHaveValue('az');    
        })
});