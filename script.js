function doGet() {
  return HtmlService.createHtmlOutputFromFile('index');
}

function getSheetData() {

  var sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName("FORM");

  var data = sheet.getDataRange().getValues();

  var headers = data.shift();

  var result = data.map(function(row){

    var obj = {};

    headers.forEach(function(header, i){
      obj[header] = row[i];
    });

    return obj;
  });

  return JSON.stringify(result);
}