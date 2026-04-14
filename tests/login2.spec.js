import {test, expect} from "@playwright/test"
import { BASE_URL, PASSWORD, USERNAME } from "../utils/envconfig";

test('login to the sauceDemo application with valid credentials', async({pagr})=>
{

    const login2Page = new login2Page(page)
await page.goto(BASE_URL);
await login2Page.login2(USERNAME,PASSWORD);
await page.locator("#login-button").click();
await expect(page).toHave
})