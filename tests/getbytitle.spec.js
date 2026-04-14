const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.getByTitle('ParaBank').click();


})