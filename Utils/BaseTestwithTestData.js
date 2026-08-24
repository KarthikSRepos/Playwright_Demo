const base = require('@playwright/test');

exports.customtest = base.test.extend({

    testDataforOrder : {
    userEmail : "karthiksiva@gmail.com",
    Password : "Wolverine01!",
    ProductName : "iphone 13 pro"
    }
}
)