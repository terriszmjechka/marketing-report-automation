// Google Ads Script: Budget Overspend Alert
// Setup: Tools > Scripts > New Script. Paste this, set SLACK_WEBHOOK_URL, schedule hourly.
// Full guide: https://terriszmjechka.github.io/ai-automation-playbook/

var SLACK_WEBHOOK_URL = 'YOUR_SLACK_WEBHOOK_URL'; // or set to '' to use email only
var ALERT_EMAIL = 'you@youragency.com';
var OVERSPEND_THRESHOLD = 1.20; // 20% over daily budget triggers alert

function main() {
  var campaignIterator = AdsApp.campaigns()
    .withCondition("Status = ENABLED")
    .get();

  while (campaignIterator.hasNext()) {
    var campaign = campaignIterator.next();
    var stats = campaign.getStatsFor("TODAY");
    var cost = stats.getCost();
    var budget = campaign.getBudget().getAmount();

    if (budget > 0 && cost > budget * OVERSPEND_THRESHOLD) {
      var pct = ((cost / budget) * 100).toFixed(0);
      var msg = '⚠️ Budget Alert: ' + campaign.getName() +
        '\nSpent: $' + cost.toFixed(2) +
        ' / Budget: $' + budget.toFixed(2) +
        ' (' + pct + '%)';

      if (SLACK_WEBHOOK_URL) {
        sendSlack(msg);
      }
      MailApp.sendEmail(ALERT_EMAIL, '⚠️ Ads Budget Alert', msg);
    }
  }
}

function sendSlack(message) {
  var payload = JSON.stringify({ text: message });
  var options = {
    method: 'post',
    contentType: 'application/json',
    payload: payload,
    muteHttpExceptions: true
  };
  UrlFetchApp.fetch(SLACK_WEBHOOK_URL, options);
}
