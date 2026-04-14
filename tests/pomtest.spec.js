import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test('test', async ({ page }) => {

    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('******','*******');

    


    //Home
    const home = new HomePage(page);
    await home.addProductToCart("Nexus 6");
    await home.gotoCart();


    //Cart

    const cart = new CartPage();
    const status = await cart.checkProductInCart('');
    expect(await status).toBe(true);
    

});