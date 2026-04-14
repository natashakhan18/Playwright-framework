const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('https://www.flipkart.com/');
    await page.locator("//span[text()='✕']").click();
    await page.locator("//span[text()='Login']").hover();
    await page.waitForTimeout(4000);
    await page

})