const { expect } = require('@playwright/test')


class PaymentPages {

    constructor(page) {
        this.page=page;
        this.creditCard = page.locator(".payment__types").getByText("Credit Card");
        this.quantity = page.locator(".item__quantity");
        this.calender = page.locator("select.input.ddl");
        this.username = page.locator("input.input.txt").nth(2);
        this.cvv = page.locator("input.input.txt").nth(1);
        this.ApplyCoupon = page.locator("button.btn.btn-primary.mt-1");
        this.couponApplied = page.locator("p.mt-1.ng-star-inserted");
        this.coupon=page.locator("input.input.txt").nth(3);

    }

    async payments() {

        await this.creditCard.click();

        await expect(this.quantity).toHaveText("Quantity: 1");
        console.log(
            await expect(this.quantity).toHaveText("Quantity: 1"));

        await this.calender.nth(0).selectOption("10");
        await this.calender.nth(1).selectOption("30");
        await this.cvv.fill("052");
        console.log(await this.cvv.inputValue());
        await this.username.fill("Karthik SIvashankar");
        await this.coupon.fill("rahulshettyacademy");
        await this.ApplyCoupon.getByText("Apply Coupon").click();
            await expect(this.couponApplied).toContainText("* Coupon Applied");
    }
}

module.exports = { PaymentPages };