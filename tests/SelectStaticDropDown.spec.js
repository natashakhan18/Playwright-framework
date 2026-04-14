//SelectStaticDropDown.spec.js
const {test,expect} = require('@playwright/test')
test('Select Static Down option', async({page}) =>{
    await page.goto('https://www.salesforce.com/form/signup/elf-v2-login/?d=70130000000Enus&noskip=true');
    await page.waitForTimeout(5000);
    await page.locator("//*[@name='CompanyCountry']").selectOption({value:'FR'});
    await page.locator("//*[@name='CompanyCountry']").selectOption({label: "Albania"});
    await page.locator("//*[@name='CompanyCountry']").selectOption({index: 1});
    await page.waitForTimeout(5000);

})