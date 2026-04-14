import { test, expect, chromium } from '@playwright/test';

test('Handle multiple windows', async () => {

  const browser = await chromium.launch();
  const context = await browser.newContext();

  const page1 = await context.newPage();
  const page2 = await context.newPage();

  await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await expect(page1).toHaveTitle("OrangeHRM");

  await page2.goto("https://www.flipkart.com/");
  await expect(page2).toHaveTitle("Flipkart");

  await browser.close();
});

test.only('Handle Multiple Pages/Windows', async() => {

    const browser = await chromium.launch()
    const context = await browser.newContext()

    const page3 = await context.newPage()
    await page3.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page3).toHaveTitle("OrangeHRM");
    
    const page4 = await context.newPage()
    await page4.goto("https://www.flipkart.com/");
    await expect(page4).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");


})