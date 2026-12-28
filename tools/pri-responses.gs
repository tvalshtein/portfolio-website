// Saves PRI survey answers from the website to a private spreadsheet in your Google Drive.
//
// Set up once, signed in to the Google account that should own the data:
// 1. Go to https://script.google.com, make a new project, and paste in this file.
// 2. Choose "setup" in the toolbar and click Run. Approve access. The log shows the new spreadsheet's address.
// 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
// 4. Copy the web app address (it ends in /exec) into data-endpoint in
//    behavioral-science/works/gray-areas-of-romance.qmd, then publish the site.
//
// "Anyone" lets visitors add a row. It does not let them see the spreadsheet.

const MAX_ROWS = 20000; // Stops a spammer from filling the sheet

const COLUMNS = ["date", "after_work", "explicit_images", "profanity", "unannounced", "describe_sex", "watch", "ask_relationships",
  "check_up", "cards", "gifts", "private_things", "social_activities", "intimate_touch", "pri_mean"];

function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SHEET_ID")) {
    const book = SpreadsheetApp.create("PRI survey responses");
    book.getSheets()[0].appendRow(COLUMNS);
    props.setProperty("SHEET_ID", book.getId());
  }
  Logger.log(SpreadsheetApp.openById(props.getProperty("SHEET_ID")).getUrl());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const answers = JSON.parse(e.postData.contents).answers;
    const valid = Array.isArray(answers) && answers.length === 13 && answers.every((a) => Number.isInteger(a) && a >= 1 && a <= 7);
    if (!valid) return reply(false);
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID")).getSheets()[0];
    if (sheet.getLastRow() > MAX_ROWS) return reply(false);
    const today = Utilities.formatDate(new Date(), "America/New_York", "yyyy-MM-dd"); // Date only, to keep answers anonymous
    sheet.appendRow([today, ...answers, answers.reduce((s, a) => s + a, 0) / 13]);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
