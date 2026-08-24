const { test, expect } = require('@playwright/test');
const { networkInterfaces } = require('node:os');

let webContext;

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("karthiksiva@gmail.com");
    await page.locator("[type='password']").fill("Wolverine01!");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});



})


test('End to End Automation', async ({}) => {

    const page = await webContext.newPage();
    const ProductName = "iphone 13 pro";
    const cvv = await page.locator("input.input.txt").nth(1);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    console.log(await page.title());
    await page.waitForLoadState('networkidle');
    //const products = await page.locator(".card-body b").allTextContents();
    const products = await page.locator("h5[style*='text-transform']").allTextContents();
    console.log(products);

    let i = 0;
    for (const prod of products) {
        //console.log(prod);

        console.log(i)
        if (prod == ProductName) {

            await page.locator("div:has(h5[style*='text-transform']) >> text=Add to Cart").nth(i).click();
            //console.log(await prod);

        }
        await i++;


    }

    await page.locator("[routerlink*='cart']").click();
    console.log(await page.locator(".cartSection h3").textContent());

    await expect(page.locator(".cartSection h3")).toHaveText("iphone 13 pro");
    await page.locator("[type='button']").getByText("Checkout").click();
    await page.locator(".payment__types").getByText("Credit Card").click();

    await expect(page.locator(".item__quantity")).toHaveText("Quantity: 1");
    console.log(
        await expect(page.locator(".item__quantity")).toHaveText("Quantity: 1"));

    await page.locator("select.input.ddl").nth(0).selectOption("10");
    await page.locator("select.input.ddl").nth(1).selectOption("30");
    await cvv.fill("052");
    console.log(await cvv.inputValue());
    await page.locator("input.input.txt").nth(2).fill("Karthik SIvashankar");
    await page.locator("input.input.txt").nth(3).fill("rahulshettyacademy");
    await page.locator("button.btn.btn-primary.mt-1").getByText("Apply Coupon").click();
    await expect(page.locator("p.mt-1.ng-star-inserted")).toContainText("* Coupon Applied");
    console.log(await page.locator("input.input.txt.text-validated").nth(1).inputValue());
    await expect(page.locator("input.input.txt.text-validated").nth(1)).toHaveValue("karthiksiva@gmail.com");
    await page.getByPlaceholder("Select Country").pressSequentially("INDI", { delay: 150 });
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    await dropdown.locator('button').getByText("India", { exact: true }).click();


    //await page.locator("i.fa.fa-search").nth(2).click();
    console.log(await page.locator("input.input.txt.text-validated").nth(2).inputValue());
    await page.locator("[class*='btnn action__submit ng-star-inserted']").click();
    page.waitForLoadState("networkidle");

    console.log(await page.locator(".hero-primary").textContent());
    await expect(page.locator(".hero-primary")).toContainText("Thankyou for the order.");

    const text = await page.locator(".em-spacer-1").nth(3).textContent();
    const orderID = await text.replace(/[|\s]/g, "");
    console.log(orderID);
    await page.screenshot({ path: 'Screenshot.png' });
    await page.locator("[routerlink*='/dashboard/myorders']").getByText("Orders History Page").click();

    const OrderIDs = await page.locator(".table.table-bordered.table-hover.ng-star-inserted tbody tr th").allTextContents();

    for (const ID of OrderIDs) {
        console.log(ID);
        if (ID == orderID) {
            console.log("Order ID is Present")
            expect(ID).toBe(orderID);

            break;
        }

    }



})

test('Browser Test 2', async({})=>{

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    console.log(await page.title());
    const products = await page.locator("h5[style*='text-trans']").allTextContents();
                    // await page.locator("h5[style*='text-transform']")
    console.log(products);
})