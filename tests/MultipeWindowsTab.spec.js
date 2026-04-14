test('Fixture and context Demo page fixture', async ({page}) => {
    await page.goto("https://google.com");
    })

test.only('Handle multiple wndows or tab', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("");

    await promiseHooks.all([
        context.waitForEvent("page"),
        page.locator("()").click()
    ])

    const[newPage] = await promiseHooks.all([
        context.waitForEvent("page"),
        page.locator("()").click()
    ])
    await newPage.locator("").click()
    await page.waitForTimeout(2000)
    await newPage.locator("()").click()
    await page.close();
    await page.waitForTimeout(2000)
    await newPage.locator("()").fill("")

    await page.waitForTimeout(2000)
    await page.close();


})

