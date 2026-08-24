const{expect} = require('@playwright/test');

class DashBoardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator("h5[style*='text-transform']");
        this.addToCart = page.locator("div:has(h5[style*='text-transform']) >> text=Add to Cart");
        this.cart = page.locator("[routerlink*='cart']");
        this.cartProduct = page.locator(".cartSection h3");
        this.Checkouts = page.locator("[type='button']").getByText("Checkout");
    }

    async DashBoardActions(ProductName) {
        const products = await this.products.allTextContents();
        console.log(products);

        let i = 0;
        for (const prod of products) {
            //console.log(prod);

            console.log(i)
            if (prod == ProductName) {

                await this.addToCart.nth(i).click();
                //console.log(await prod);

            }
            await i++;


        }

        await this.cart.click();
        console.log(await this.cartProduct.textContent());
    }

    async checkout(ProductName) {
        await expect(this.cartProduct).toHaveText(ProductName);
        await this.Checkouts.click();
    }
}
module.exports = { DashBoardPage }