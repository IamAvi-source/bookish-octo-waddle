import { Page, Locator } from "@playwright/test";

export class HomePage {
    private readonly page: Page;
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly txtSearchbox: Locator;
    private readonly btnSearch: Locator;


    constructor(page: Page) {
        this.page = page;
        this.lnkMyAccount = this.page.getByRole('link', { name: ' My Account' });
        this.lnkRegister = this.page.getByRole('link', { name: 'Register' });
        this.linkLogin = this.page.getByRole('link', { name: 'Login' });
        this.txtSearchbox = this.page.getByRole('textbox', { name: 'Search' });
        this.btnSearch = this.page.getByRole('button').filter({ hasText: /^$/ });


    }

    async clickMyAccountLink() {
        await this.lnkMyAccount.click();
    }

    async clickRegisterLink() {
        await this.lnkRegister.click();
    }

    async clickLoginLink() {
        await this.linkLogin.click();
    }

    async searchItem(item: string) {
        await this.txtSearchbox.fill(item)
    }

    async clickSearchButton(){
        await this.btnSearch.click();
    }



}