const{test,expect} = require('@playwright/test');

//test.describe.configure({mode:"parallel", retries:1})
test('@Smoke Login page', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('input#userEmail');
    const password = page.locator('input#userPassword');
    //const submitbutton = page.locator("input[type='submit']");
    
    const submitbutton = page.locator('input#login');
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await username.fill('karthiksiva@gmail.com');
    await password.fill('Wolverine01!');
    await submitbutton.click();

    console.log(await page.title());
    //await page.locator(".card-body b").waitFor();
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    //page.screenshot

})


test('@Smoke Login page Practice', async({browser})=>{
test.info().annotations.push({type:'tag',description:'@Smoke'});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const dropdown = page.locator("select.form-control");
    const terms = page.locator("#terms");
    const blinkingText = page.locator(".href*=documents-request");
    await page.locator("#username").fill("karthiksiva@gmail.com");
    await page.locator("[type='password']").fill("Wolverine01!");
    await page.locator(".radiotextsty").last().click();
    
    
    console.log(await page.locator(".radiotextsty").last().isChecked()); //true
    console.log(await expect(page.locator(".radiotextsty").last()).toBeChecked()); // true 
    console.log (expect( await page.locator(".radiotextsty").first().isChecked()).toBeFalsy()); //true
     console.log(await page.locator(".radiotextsty").first().isChecked()); //false
     await page.locator("#okayBtn").click();
     await dropdown.selectText("Teacher");
     //await expect(dropdown).toHaveValue("Teacher");
     console.log(await dropdown.inputValue());
     await terms.click();


     const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("[href*='documents']").click(),
        //page.locator("href*=documents-request").click(),
        
     ]);
       // console.log(await newpage.url());
        const message = await newpage.locator("[class='im-para red']").textContent();
        console.log(await message);

        //await message.split("@").slice(1).split(" ").slice(0).toString().trim();
        console.log( await message.split("@").slice(1).toString().trim().split(" ").slice(0).toString().trim());
})

test('@Regression Login page Practice duplicate', async({browser})=>{
    test.info().annotations.push({type:'tag',description:'@Regression'})

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const dropdown = page.locator("select.form-control");
    const terms = page.locator("#terms");
    const blinkingText = page.locator(".href*=documents-request");
    await page.locator("#username").fill("karthiksiva@gmail.com");
    await page.locator("[type='password']").fill("Wolverine01!");
    await page.locator(".radiotextsty").last().click();
    
    
    console.log(await page.locator(".radiotextsty").last().isChecked()); //true
    console.log(await expect(page.locator(".radiotextsty").last()).toBeChecked()); // true 
    console.log (expect( await page.locator(".radiotextsty").first().isChecked()).toBeFalsy()); //true
     console.log(await page.locator(".radiotextsty").first().isChecked()); //false
     await page.locator("#okayBtn").click();
     await dropdown.selectText("Teacher");
     //await expect(dropdown).toHaveValue("Teacher");
     console.log(await dropdown.inputValue());
     await terms.click();


     const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("[href*='documents']").click(),
        //page.locator("href*=documents-request").click(),
        
     ]);
       // console.log(await newpage.url());
        const message = await newpage.locator("[class='im-para red']").textContent();
        console.log(await message);

        //await message.split("@").slice(1).split(" ").slice(0).toString().trim();
        console.log( await message.split("@").slice(1).toString().trim().split(" ").slice(0).toString().trim());
})