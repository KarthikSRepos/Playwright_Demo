const {test,expect} = require('@playwright/test');

test('Screenshot Test', async({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.calculator.net/");
//await page.screenshot({path : 'screenshot.png'});
await expect(page).toHaveScreenshot('ExpectedScreenshot.png');
const element =  page.locator('[name="calcSearchForm"]');

//await element.screenshot({path : 'ElementScreenshot.png'});

await expect(element).toHaveScreenshot('ExpectedElementScreenshot.png');
})