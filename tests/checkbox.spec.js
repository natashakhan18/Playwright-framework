const {test,expect} = require('@playwright/test')
test('CheckboxRadio button', async({page}) =>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_type_checkbox");
    { waitUntil: "domcontentloaded" }
    const frame = page.frameLocator('#iframeResult');
    await page.waitForTimeout(2000);
    await frame.locator('#vehicle1').click();
    await frame.locator("//input[@type='checkbox']").first().click();
    await frame.locator("//input[@type='checkbox']").last().click();
    await frame.locator("//input[@type='checkbox']").nth(1).click();

})
   