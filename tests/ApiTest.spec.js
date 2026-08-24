const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../utils/APiUtils');

const loginPayLoad = {
    userEmail: "karthiksiva@gmail.com",
    userPassword: "Wolverine01!"
};

const orderPayLoad = {
    orders: [
        {
            country: "India",
            productOrderedId: "67a8dde5c0d3e6622a297cc8"
        }
    ]
};

const fakePayLoadOrders = {
    data: [],
    message: "No Orders"
};

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);

    response = await apiUtils.createOrder(orderPayLoad);
});

// Create order is successful
test('@SP Place the order', async ({ page }) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {

           console.log(route.request().url());
           console.log(route.request().headers());
          
            const response = await page.request.fetch(route.request());

            //JSON.stringify() converts a JavaScript object into a JSON-formatted string.
            let body = JSON.stringify(fakePayLoadOrders);

            await route.fulfill({
                response,
                body,
            });

            // Intercepting response:
            // API Response -> Playwright Fake Response -> Browser -> Frontend
        }
    );

    await page.locator("button[routerlink*='myorders']").click();

    await page.waitForResponse(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
    );

    console.log(await page.locator(".mt-4").textContent());
});