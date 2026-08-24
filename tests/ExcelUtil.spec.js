

const { test, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
``
async function ExcelRead(Replacevalue,newPrice,change,filePath) {
  //const output = { row: -1, column: -1 };
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const sheet = workbook.getWorksheet('Sheet1');
  const results = await WriteExcel(sheet);
  const updateresults= await updateValue(Replacevalue,newPrice,change,sheet);
  await workbook.xlsx.writeFile(filePath);

  console.log(results);
  console.log(updateresults);

}
async function updateValue(Replacevalue,newPrice,change,sheet){
  const updateresults = [];
  sheet.eachRow((row,rowNumber)=>{
    row.eachCell((cell,columnNumber)=>{
      if(cell.value==Replacevalue){

        updateresults.push({row:rowNumber,column:columnNumber});

        sheet.getCell(rowNumber,change.columnvalue).value=newPrice;
      }
    })
    })

    return updateresults;
  }




async function WriteExcel(sheet) {
  const output = { row: -1, column: -1 };
  const results = [];
  sheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, cellNumber) => {
      //console.log(cell.value);
      if (cell.value == 'Mango') {
        //console.log("Row is : " + output.row + " Cell is : " + output.column);
        output.row = rowNumber;
        output.column = cellNumber;
        //This will push values into array
        results.push({ row: output.row, column: output.column }); // 1,2
        //this will Replace cell value with Tester
        sheet.getCell(output.row, output.column).value = "Orange";

      }
    })
  })

  return results;
}

//ExcelRead('C:/Users/mechk/Downloads/PlayWrightAutomation/ExcelTestData.xlsx');
//ExcelRead("Banana",20,{columnvalue:4},'C:/Users/mechk/Downloads/PlayWrightAutomation/download.xlsx');

test('Upload , DOwnload and Excel Action Test', async({browser}) =>{
const filePath = 'C:/Users/mechk/Downloads/PlayWrightAutomation/download.xlsx';
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

const [download] = await Promise.all([
  
  page.waitForEvent('download'),
  page.locator('#downloadButton').click(),
])
//const DownloadPromise = page.waitForEvent('download');
//await page.locator('#downloadButton').click();
//const download = await DownloadPromise;
await download.saveAs(filePath);
 
await ExcelRead("Kivi",209999,{columnvalue:4},'C:/Users/mechk/Downloads/PlayWrightAutomation/download.xlsx');
await page.locator("[id='fileinput']").click();
await page.locator("[id='fileinput']").setInputFiles(filePath);
await page.screenshot({path : 'Excelreference.png'});

const desiredrow = await page.getByRole('row').filter({hasText : 'Kivi'});
await expect(desiredrow.locator("[data-column-id='4']")).toHaveText('209999');
console.log(await desiredrow.locator("[data-column-id='4']").textContent());
})