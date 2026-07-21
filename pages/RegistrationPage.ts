import {Page,Locator} from '@playwright/test';

export class RegistrationPage
{
   private readonly page:Page;
    private readonly txtFirstname: Locator;
    private readonly txtLastname: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkdPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly msgConfirmation: Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.txtFirstname=this.page.getByRole('textbox', { name: '* First Name' });
        this.txtLastname=this.page.getByRole('textbox', { name: '* Last Name' });
        this.txtEmail=this.page.getByRole('textbox', { name: '* E-Mail' });
        this.txtTelephone=this.page.getByRole('textbox', { name: '* Telephone' });
        this.txtPassword=this.page.getByRole('textbox', { name: '* Password', exact: true });
        this.txtConfirmPassword=this.page.getByRole('textbox', { name: '* Password Confirm' });
        this.chkdPolicy=this.page.getByRole('checkbox');
        this.btnContinue=this.page.getByRole('button', { name: 'Continue' });
        this.msgConfirmation=this.page.getByRole('heading', { name: 'Your Account Has Been Created!' })
    }



    async setFirstName(fName:string)
    {
        await this.txtFirstname.fill(fName);
    }

    async setLastName(lName:string)
    {
        await this.txtLastname.fill(lName);
    }

    async setEmail(email:string)
    {
        await this.txtEmail.fill(email)
    }

    async setPhone(phone:string)
    {
        await this.txtTelephone.fill(phone)
    }

    async setPassword(password:string)
    {
        await this.txtPassword.fill(password)
    }

    async setConfirmPassword(password:string)
    {
        await this.txtConfirmPassword.fill(password)
    }
    async clickPolicyCheckbox()
    {
        await this.chkdPolicy.click()
    }
    async clickContinueButton()
    {
        await this.btnContinue.click();
    }


    async getConfrimationMsg():Promise<string|undefined>
    {
       return (await this.msgConfirmation.textContent())?.trim();
    }

    async completeRegistration(userData:{
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
     })
     {
        await this.setFirstName(userData.firstName)
       await this.setLastName(userData.lastName)
       await this.setEmail(userData.email)
       await this.setPhone(userData.telephone)
       await this.setPassword(userData.password)
       await this.setConfirmPassword(userData.password)
       await this.clickPolicyCheckbox();
       await this.clickContinueButton();

     }

}