const ExcelJS = require('exceljs');
const { test, expect } = require('@playwright/test');

async function ExcelRead(Value) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData.xlsx");
    const sheet = workbook.getWorksheet('Sheet1');
    let pricerow = 0;
    console.log(Value.toLowerCase());

    await excelUtils(sheet, Value);



}

async function excelUtils(sheet, Value) {

    //get price rownumber
    sheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {

            if (cell.value.toString().toLowerCase() === Value.toLowerCase()) {

                console.log(rowNumber, colNumber);
            }

        })
    }
    )

}

async function ExcelWrite(filepath,Value, PriceUpdate,priceValue) {
    const workBook = new ExcelJS.Workbook();
    await workBook.xlsx.readFile(filepath);
    const workSheet = workBook.getWorksheet("Sheet1");
    console.log(Value.toLowerCase());

    let output = { row: -1, column: -1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {

            if (cell.value.toString().toLowerCase() === Value.toLowerCase()) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        }

        )

    })
    const cellvalue = workSheet.getCell(output.row, output.column + PriceUpdate.columnValue);
    // cellvalue.value="Republic";
    cellvalue.value = priceValue;
    await workBook.xlsx.writeFile(filepath);
}
//ExcelRead("price");
//ExcelWrite("Kivi",{rowvaluw:0,columnValue:2});

test('Excel Download and Upload', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const pageTitle = page.getByText('RAHUL SHETTY ACADEMY PRACTISE');
    await expect(pageTitle).toBeVisible();
    await page.screenshot({ path: 'testScreenshot.png' });

    const [downlaod] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button').filter({ hasText: 'Download' }).click(),

    ])

    const name = "Kivi";
    const filepath ="C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData2.xlsx";
    await downlaod.saveAs(filepath);
    await ExcelWrite(filepath,name,{rowvaluw:0,columnValue:2},'200');
    const uploadbuttonele = page.locator('#fileinput');
    await page.locator('#fileinput').setInputFiles(filepath);
    await page.screenshot({path:'Screenshots/ExcelfileUpload.png'});

    //await expect(uploadbuttonele.getByText('ExcelTestData2.xlsx')).toBeVisible();
    const fruitname = page.getByText(name);
    
    console.log("The price of Kivi is "+ fruitname.locator('cell-4-undefined').textContent());
    await expect(fruitname.locator('cell-4-undefined').textContent()).toHaveText('200');




})