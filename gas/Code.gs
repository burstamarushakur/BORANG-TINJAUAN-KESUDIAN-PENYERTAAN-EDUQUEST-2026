function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Tunggu sehingga 10 saat untuk lock

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RESPON");
    if (!sheet) {
      return createJsonResponse({status: "error", message: "Sheet 'RESPON' tidak dijumpai"});
    }

    var data = {};
    // Handle JSON post data or Form parameters
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch(err) {
        // If not JSON, it might be form data in contents or just use e.parameter
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }

    // Double check if data is empty, sometimes e.parameter is better
    if (Object.keys(data).length === 0) {
      data = e.parameter;
    }

    var timestamp = new Date();
    var row = [
      timestamp,
      data.namaSekolah || data['namaSekolah'] || "",
      data.kodSekolah || data['kodSekolah'] || "",
      data.ppd || data['ppd'] || "",
      data.negeri || data['negeri'] || "",
      data.anggaranMurid || data['anggaranMurid'] || 0,
      data.namaGpk || data['namaGpk'] || "",
      data.noTelGpk || data['noTelGpk'] || ""
    ];

    sheet.appendRow(row);

    return createJsonResponse({status: "success"});
  } catch (error) {
    return createJsonResponse({status: "error", message: error.toString()});
  } finally {
    lock.releaseLock();
  }
}

function createJsonResponse(output) {
  return ContentService.createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    var action = e.parameter.action;
    
    if (action === 'list') {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RESPON");
      if (!sheet) {
        return ContentService.createTextOutput(JSON.stringify({status: "error", message: "Sheet RESPON not found"}))
          .setMimeType(ContentService.MimeType.JSON);
      }

      var data = sheet.getDataRange().getValues();
      if (data.length <= 1) {
        return ContentService.createTextOutput(JSON.stringify({status: "success", data: []}))
          .setMimeType(ContentService.MimeType.JSON);
      }

      var headers = data[0];
      var result = [];

      for (var i = 1; i < data.length; i++) {
        var row = data[i];
        var obj = {};
        for (var j = 0; j < headers.length; j++) {
          obj[headers[j]] = row[j];
        }
        result.push(obj);
      }

      // Sort latest first
      result.reverse();

      return ContentService.createTextOutput(JSON.stringify({status: "success", data: result}))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: "Invalid action"}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle OPTIONS preflight request (if needed, though text/plain avoids it)
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
