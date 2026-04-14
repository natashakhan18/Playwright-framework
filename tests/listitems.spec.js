const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('https://training.rcvacademy.com', {
  waitUntil: 'domcontentloaded'});
    const listsection = page.locator("(//div[@class='dynamic-text'])[1]");


    await expect(listsection.getByRole('listitem')).toHaveCount(3);


})