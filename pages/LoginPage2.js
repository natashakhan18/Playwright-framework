import {Loginlactors} from "../locators/Loginlactors"
import {page} from "playwright/test";

export class LoginPage2
{
    LoginPage2(page){

        async LoginPage2("username", "password"){
            await this.page.fill(loginocators.usernameInput);
            await this.page.fill(loginocators.password);
            await this.page(loginlocator.loginbutton);

        }

    }
}