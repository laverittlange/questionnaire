/**
 * girls night out — storage for the self-hosted copy
 *
 * paste this into script.google.com, deploy it as a web app, then drop the
 * /exec url into the ENDPOINT line near the top of index.html.
 *
 * doPost  — a new answer arrives, gets appended to the sheet
 * doGet   — hands back everyone's answers WITHOUT names or instagrams, so the
 *           bubbles can fill in for every visitor while the real names stay
 *           in your sheet where only you can see them
 */

var SHEET = "responses";
var HEADERS = ["at","name","alias","instagram","club","songs","rave","styles","styleOther","over","id"];

function sheet_() {
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  var sh = doc.getSheetByName(SHEET);
  if (!sh) {
    sh = doc.insertSheet(SHEET);
    sh.appendRow(HEADERS);
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var r = JSON.parse(e.postData.contents);
    sheet_().appendRow([
      r.at || "",
      r.name || "",
      r.alias || "",
      r.instagram || "",
      r.club || "",
      (r.songs || []).join(" | "),
      r.rave || "",
      (r.styles || []).join(" | "),
      r.styleOther || "",
      r.over || "",
      r.id || ""
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  var rows = sheet_().getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var v = rows[i];
    if (!v[10]) continue;
    out.push({
      id: String(v[10]),
      at: String(v[0]),
      alias: String(v[2]),
      club: String(v[4]),
      songs: split_(v[5]),
      rave: String(v[6]),
      styles: split_(v[7]),
      styleOther: String(v[8]),
      over: String(v[9])
    });
  }
  return json_(out);
}

function split_(v) {
  return String(v || "").split("|").map(function (s) { return s.trim(); }).filter(String);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
