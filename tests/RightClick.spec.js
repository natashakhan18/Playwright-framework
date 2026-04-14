const {test,expect} = require('@playwright/test')
test('RightClick', async({page}) =>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/");
    const button = await page.getByAltText("context menu rendered by $.contextMenu")
    await button.click({button: 'right'});
})