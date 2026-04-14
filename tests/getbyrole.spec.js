const {test, expect} = require('@playwright/test')

test('Lunch application', async({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');
    await page.getByRole("link",{name:"Forgot login info?"}).click();
})