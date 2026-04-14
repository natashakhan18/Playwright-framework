import { test, expect } from '@playwright/test'

test('Nested Frame', async ({page}) =>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_iframe")
    const frame = await page.frame({url: 'https://www.w3schools.com'})
    await page.waitForTimeout(5000);
    await page.getByTitle("HTML Tutorial").click();
})