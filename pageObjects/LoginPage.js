const dataSet = JSON.parse(JSON.stringify(require('../Utils/EcommerceTestData.json')));
class LoginPage {

    constructor(page) {
        this.page = page;
        this.loginpage = page.locator("#userEmail");
        this.password = page.locator("[type='password']");
        this.submit = page.locator("#login");
    }

    async login() {

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async Loginactions(userEmail, password) {
        await this.loginpage.fill(userEmail);
        await this.password.fill(password);
        await this.submit.click();
        console.log(await this.page.title());
        await this.page.waitForLoadState('networkidle');
    }

}
module.exports={LoginPage};