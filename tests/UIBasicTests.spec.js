const {test, expect} = require('@playwright/test');

test('Browser context PlayWright Test', async({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

})

test('Page context PlayWright Test', async({page})=>
{


    await page.goto("https://www.facebook.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Facebook");

})