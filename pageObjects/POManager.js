const {LoginPage} = require('./LoginPage')
const {DashBoardPage} = require('./DashBoardPage')
const {PaymentPages} = require('./paymentPages')
class POManager {
    constructor(page) {

        this.page = page;
        this.loginpage = new LoginPage(this.page);
        this.dashboardpage = new DashBoardPage(this.page);
        this.paymentPages = new PaymentPages(this.page);

    }

    getLoginpage(){
        
        return this.loginpage;
    }

    getDashBoardPage(){
        return this.dashboardpage;
    }

     getpaymentPages(){
        return this.paymentPages;
    }
}
module.exports = { POManager }