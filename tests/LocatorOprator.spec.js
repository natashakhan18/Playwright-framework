const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('http://www.saucedemo.com');
    await page.getByRole("textbox").and(page.getByPlaceholder('Username')).fill('standard_user');
    await page.getByRole("TEXTBOX").and(page.getByPlaceholder('Password')).fill('secret_sauce');
    await page.getByRole('button').click();
    const productItems = page.locator("xpath=(//*[@class='inventory_item'])")
    await expect(productItems).toHaveCount(6);
})