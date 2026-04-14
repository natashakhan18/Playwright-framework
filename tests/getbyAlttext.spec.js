const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('https://playwright.dev/');
    await page.getByAltText('Playwright logo').click();

})