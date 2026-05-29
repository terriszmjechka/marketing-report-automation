// Google Ads Script: Quality Score Tracker
// Logs QS for all enabled keywords weekly to a Google Sheet.
// Full guide: https://terriszmjechka.github.io/ai-automation-playbook/

var SPREADSHEET_URL = 'YOUR_GOOGLE_SHEET_URL';
var SHEET_NAME = 'QS Log';

function main() {
  var ss = SpreadsheetApp.openByUrl(SPREADSHEET_URL);
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  
  // Add header if sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date', 'Campaign', 'Ad Group', 'Keyword', 'Match Type', 'QS', 'Landing Page Exp', 'Ad Relevance', 'Expected CTR']);
  }

  var today = new Date().toISOString().split('T')[0];
  var keywordIterator = AdsApp.keywords()
    .withCondition("Status = ENABLED")
    .withCondition("QualityScore > 0")
    .orderBy("QualityScore ASC")
    .get();

  var rows = [];
  while (keywordIterator.hasNext()) {
    var kw = keywordIterator.next();
    rows.push([
      today,
      kw.getCampaign().getName(),
      kw.getAdGroup().getName(),
      kw.getText(),
      kw.getMatchType(),
      kw.getQualityScore(),
      kw.getQualityInfo().getLandingPageExperience(),
      kw.getQualityInfo().getAdRelevance(),
      kw.getQualityInfo().getExpectedClickthroughRate()
    ]);
  }

  if (rows.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    Logger.log('Logged ' + rows.length + ' keywords to ' + SHEET_NAME);
  }
}
