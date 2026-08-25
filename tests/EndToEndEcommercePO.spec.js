const{test, expect} = require('@playwright/test');
const { networkInterfaces } = require('node:os');
const {customtest} = require('../Utils/BaseTestwithTestData')
const { POManager } = require('../pageObjects/POManager');
const dataSet = JSON.parse(JSON.stringify(require('../Utils/EcommerceTestData.json')));

for(const data of dataSet)
{
test(`End to End Automation of Product ${data.ProductName}`, async({ page })=>{

    //const context = await browser.newContext();
    // page is already provided as a parameter
    //const ProductName = "";
    

    //const loginpage = new LoginPage(page);
    //const dashboardpage = new DashBoardPage(page);
    //const paymentPages = new PaymentPages(page);
    const poManager = new POManager(page);
    await poManager.getLoginpage().login();
    await poManager.getLoginpage().Loginactions(data.userEmail, data.Password);
    await poManager.getDashBoardPage().DashBoardActions(data.ProductName);
    await poManager.getDashBoardPage().checkout(data.ProductName);
    await poManager.getpaymentPages().payments();
    
    //const products = await page.locator(".card-body b").allTextContents();


        
    //console.log(await page.locator("input.input.txt.text-validated").nth(1).inputValue());
    await expect(page.locator("input.input.txt.text-validated").nth(1)).toHaveValue("karthiksiva@gmail.com");
    await page.getByPlaceholder("Select Country").pressSequentially("INDI" , {delay : 150});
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
    await page.screenshot({path : 'Screenshot.png'});
    await page.locator("[routerlink*='/dashboard/myorders']").getByText("Orders History Page").click();

    const OrderIDs = await page.locator(".table.table-bordered.table-hover.ng-star-inserted tbody tr th").allTextContents();
    
    for(const ID of OrderIDs){
        console.log(ID);
        if(ID == orderID){
            console.log("Order ID is Present")
            expect(ID).toBe(orderID);
            
            break;
        }

    }



    }    );
}

customtest.only(`End to End Automation of Product`, async({ page, testDataforOrder  })=>{

    //const context = await browser.newContext();
    // page is already provided as a parameter
    //const ProductName = "";
    

    //const loginpage = new LoginPage(page);
    //const dashboardpage = new DashBoardPage(page);
    //const paymentPages = new PaymentPages(page);
    console.log("Testing QAOPS pull request");
    const poManager = new POManager(page);
    await poManager.getLoginpage().login();
    await poManager.getLoginpage().Loginactions(testDataforOrder.userEmail, testDataforOrder.Password);
    await poManager.getDashBoardPage().DashBoardActions(testDataforOrder.ProductName);
    await poManager.getDashBoardPage().checkout(testDataforOrder.ProductName);
    await poManager.getpaymentPages().payments();
    
    //const products = await page.locator(".card-body b").allTextContents();


        
    //console.log(await page.locator("input.input.txt.text-validated").nth(1).inputValue());
    await expect(page.locator("input.input.txt.text-validated").nth(1)).toHaveValue("karthiksiva@gmail.com");
    await page.getByPlaceholder("Select Country").pressSequentially("INDI" , {delay : 150});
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
    await page.screenshot({path : 'Screenshot.png'});
    await page.locator("[routerlink*='/dashboard/myorders']").getByText("Orders History Page").click();

    const OrderIDs = await page.locator(".table.table-bordered.table-hover.ng-star-inserted tbody tr th").allTextContents();
    
    for(const ID of OrderIDs){
        console.log(ID);
        if(ID == orderID){
            console.log("Order ID is Present")
            expect(ID).toBe(orderID);
            
            break;
        }

    }



    }    );