const ExcelJS = require('exceljs');

async function ExcelRead(Value) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData.xlsx");
    const sheet = workbook.getWorksheet('Sheet1');
    let pricerow = 0;
    console.log(Value.toLowerCase());

    await excelUtils(sheet,Value);



}

async function excelUtils(sheet,Value){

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

async function ExcelWrite(Value,PriceUpdate) {
    const workBook = new ExcelJS.Workbook();
    await workBook.xlsx.readFile("C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData.xlsx");
    const workSheet = workBook.getWorksheet("Sheet1");
    console.log(Value.toLowerCase());

    let output = { row: -1, column: -1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {

            if (cell.value.toString().toLowerCase() === Value.toLowerCase()) {
                output.row=rowNumber;
                output.column=colNumber;
            }
        }

        )

    })
    const cellvalue = workSheet.getCell(output.row,output.column+PriceUpdate.columnValue);
   // cellvalue.value="Republic";
    cellvalue.value="250";
    await workBook.xlsx.writeFile("C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData.xlsx")
}
ExcelRead("price");
ExcelWrite("Kivi",{rowvaluw:0,columnValue:2});