const {test,expect} = require('@playwright/test')
test('iFrame', async({page}) =>{
    await page.goto("https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick");

    const frame = page.frameLocator('#iframeResult');
    await page.waitForTimeout(3000);
    await frame.locator("//button[@onclick='myFunction()']").click();

})
   