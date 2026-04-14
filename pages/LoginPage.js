exports.LoginPage = 
class LoginPage {

    constructor(page){
        this.page = page;
        this.loginLink="#login2"
        this.uernameInput = "#loginusername"
        this.passeordInput = "#loginpassword"
        this.loginButton = "//button[contains(text(), 'Log in')]"   
    }

    async gotoLoginPage(){
        await this.page.goto("https://demoblaze.com/")
    }

    async login(username,password){
        await this.page.locator(this.loginLink).click();
        await this.page.locator(this.uernameInput).fill("");
        await this.page.locator(this.passeordInput).fill("");
        await this.page.locator(this.loginButton).click();
    }
}