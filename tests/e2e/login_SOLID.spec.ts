
import{test, expect} from '@playwright/test';
import { LoginPage_SOLID } from '../../.github/workflows/pages/LoginPage_SOLID';


// CHANGE: Read credentials from environment variables ONLY - no hardcoded
// fallback values.
// BEFORE:
//   await loginPage.login(process.env.TEST_USERNAME || 'user2402@gmail.com',
//                          process.env.TEST_PASSWORD || 'Admin@123');
// WHY THIS WAS CHANGED (security fix, not just style):
// Hardcoding a real-looking username/password directly in source code means
// those credentials get committed to git history permanently - even if
// removed later, they remain recoverable from old commits. If this repo is
// ever made public, forked, or shared, that's a leaked credential incident.
// Test credentials should live ONLY in .env files (which are .gitignored)
// or in your CI/CD pipeline's secret manager - never as a fallback literal
// in code.
//
// Instead, we now FAIL FAST with a clear error if the env vars are missing,
// rather than silently falling back to a hardcoded value. This surfaces
// misconfiguration immediately instead of masking it.

//MASKED *****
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
            //await page.pause();
            await loginPage.verifyLoginSuccess();


        })
});
//LOCAL MACHINE - .env files
//CI CD - vault - credentials are masked - not displayed in plain english language
