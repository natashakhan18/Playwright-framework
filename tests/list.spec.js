const {test,expect} = require('@playwright/test')
test('Lunch application', async({page}) =>{
    await page.goto('https://training.rcvacademy.com', {
  waitUntil: 'domcontentloaded'
});
    await expect(page.getByRole('listitem')).toHaveCount(29);


})