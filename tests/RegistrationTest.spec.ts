import {test,expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { RandomTestDataGenerator } from '../utils/randonTestDataGenerator';
import { DataProvider } from '../utils/dataProvider';
import { TestConfig } from '../test.config';


let homePage:HomePage;
let registrationPage:RegistrationPage;
let config:TestConfig;

test.beforeEach('Pre-setting',async({page})=>
{
    config=new TestConfig();
    await page.goto(config.appUrl) // navigate to application url
    homePage= new HomePage(page);
    registrationPage= new RegistrationPage(page);   
})

test.afterEach('after test case execution',async({page})=>
{
    await page.waitForTimeout(3000); // this just to obserse what is happening in browser, not recommeded, comment it once debug is done.
    await page.close();
})

test('verify User Registration',async()=>{

    // Goto my account and click Register link
    await homePage.clickMyAccountLink();
    await homePage.clickRegisterLink();

    // Fill in registration form

    await registrationPage.setFirstName(RandomTestDataGenerator.getFirstname());
    await registrationPage.setLastName(RandomTestDataGenerator.getLastName());
    await registrationPage.setEmail(RandomTestDataGenerator.getEMailId());
    await registrationPage.setPhone(RandomTestDataGenerator.getphoneNumber())
    const password=RandomTestDataGenerator.getPassword();
    await registrationPage.setPassword(password);
    await registrationPage.setConfirmPassword(password);
    await registrationPage.clickPolicyCheckbox();
    await registrationPage.clickContinueButton();

    const confirmationMsg=await registrationPage.getConfrimationMsg();
    expect(confirmationMsg).toBe('Your Account Has Been Created!');
    

})