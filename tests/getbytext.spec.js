const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('https://login.salesforce.com/');
    await page.getByText('Forgot Your Password?').click();
    //await page.getByLabel('Remember me').click();

})