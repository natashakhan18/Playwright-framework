test('Select Static Down option', async({page}) =>{
    TextEncoderStream.slow()
    await page.goto('https://www.yatra.com/ae');
    const departfrom = page.locator("//*[@id='BE_flight_origin_city']");
    await departfrom.clear({delay: 1000});
    await departfrom.presSequentially('New',{delay:1000});
    await 