import { test, expect } from '@playwright/test';
import path from 'path'

test('Demo QA registeration form', async({ page}) =>
{
    await page.goto('https://demoqa.com/automation-practice-form');

    await expect(page.getByRole('heading', { name : 'Practice Form'})).toBeVisible();
    console.log('Demo QA Registration Form is loaded successfully');

    await page.getByRole('heading', { name : 'Student Registration Form'}).isVisible();
    
    await page.getByRole('textbox', { name : 'First Name'}).fill('priyanka');
    await page.getByRole('textbox', { name : 'Last Name'}).fill('Test');
    console.log('First Name and Last Name is filled successfully');

    await page.getByRole('textbox', { name: 'name@example.com'}).fill('testuser123@gmail.com');
    console.log('Email is filled successfully');

    await page.locator('.form-check-input').first().check();
    console.log('Male Gender is selected successfully');

    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('123456789');
    await expect(page.getByRole('textbox', { name: 'Mobile Number' })).toHaveValue('123456789');
    console.log('Mobile Number is filled successfully');

    await page.locator('#dateOfBirthInput').click();
    await expect(page.locator('.react-datepicker__year-select')).toBeVisible();
    console.log('Date of Birth input is visible');

    await page.locator('.react-datepicker__year-select').selectOption('1985');
    await page.locator('.react-datepicker__month-select').selectOption('5');
    await page.getByRole('gridcell', { name : 'Choose Saturday, June 1st, 1985'}).click();
    console.log('Date of Birth is selected successfully');
    await expect(page.locator('#dateOfBirthInput')).toHaveValue('01 Jun 1985');

    const fileChoosepromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Choose File' }).click();
    const fileChooser = await fileChoosepromise;
    await fileChooser.setFiles('C:\\Playwright Projects\\SAUCEDEMO-PLAYWRIGHTFRAMEWORK\\tests\\test-data\\images.jpeg'); 
    await expect(page.getByRole('button', { name: 'Choose File' })).toHaveValue('images.jpeg');
    console.log('File is uploaded successfully');


}) 