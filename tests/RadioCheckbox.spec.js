const {test,expect} = require('@playwright/test')
test('CheckboxRadio button', async({page}) =>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_type_radio");
    { waitUntil: "domcontentloaded" }
    const frame = page.frameLocator('#iframeResult');
    await page.waitForTimeout(2000);
    await frame.locator('#css').click();
    await frame.locator("//input[@type='radio']").first().click();
    await frame.locator("//input[@type='radio']").last().click();
    await frame.locator("//input[@type='radio']").nth(2).click();

})
   