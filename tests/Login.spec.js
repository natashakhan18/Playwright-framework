import {test, expect} from '@playwright/test'
test('Login page' , async({page}) => {

    await page.goto("https://www.google.com")
    await page.pause()
    await page.locator("").fill("");
    await page.locator("").fill("");
    
    await page.waitForSelector('', {timeout:5000})
    await page.locator("").click();

})