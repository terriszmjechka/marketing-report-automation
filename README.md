# Marketing Report Automation — Free Workflow Templates

**Automated client reporting for digital marketing agencies** — GitHub Actions workflows, Google Ads Scripts, and Make.com automations that eliminate manual report assembly.

---

## What's Included (Free)

| Template | What It Does | Setup Time |
|----------|-------------|------------|
| [`weekly-report.yml`](.github/workflows/weekly-report.yml) | Pulls GA4 + Ads data, emails formatted report every Monday | ~1 hour |
| [`budget-alert.js`](scripts/budget-alert.js) | Google Ads Script: fires Slack/email when account overspends 20% | ~20 min |
| [`qs-tracker.js`](scripts/qs-tracker.js) | Google Ads Script: logs Quality Score weekly to Google Sheets | ~20 min |
| [`report-narrative.py`](scripts/report-narrative.py) | Python: uses Claude API to write plain-English report narrative | ~30 min |

---

## Quick Start

### Option 1 — GitHub Actions Weekly Report

```bash
# 1. Fork this repo
# 2. Add secrets in Settings > Secrets:
#    GA4_PROPERTY_ID=your_property_id
#    GOOGLE_ADS_CUSTOMER_ID=xxx-xxx-xxxx
#    REPORT_EMAIL=client@example.com
#    ANTHROPIC_API_KEY=sk-ant-...  (optional: for AI-written narrative)
# 3. The workflow runs every Monday at 7am UTC automatically
```

### Option 2 — Google Ads Scripts

1. Open Google Ads → Tools → Scripts
2. Copy content from `scripts/budget-alert.js`
3. Replace `SLACK_WEBHOOK_URL` with your webhook
4. Schedule hourly

---

## The Free Templates vs. The Full Playbook

These templates cover the **technical setup**. The **[AI Automation Playbook](https://terriszmjechka.github.io/ai-automation-playbook/)** adds:

- 20 complete workflows (not just reporting — also lead gen, content ops, admin)
- Tool stack recommendations for each workflow with free-tier options
- Estimated time savings per workflow
- Step-by-step setup without needing to read code

**[$19 → Get the full AI Automation Playbook](https://buy.stripe.com/cNi9AV9QlaJnf7S7qC6Vq03)**

---

## Templates

### Weekly Report GitHub Action

See: [`.github/workflows/weekly-report.yml`](.github/workflows/weekly-report.yml)

Requires: Google service account with GA4 + Ads read access, an SMTP relay (or Gmail app password), and optionally an Anthropic API key for the narrative section.

### Google Ads Scripts

See: [`scripts/`](scripts/)

These run directly inside Google Ads — no external hosting required.

### Make.com Workflows

Import templates from the [`make-templates/`](make-templates/) directory directly into Make.com (requires free account).

---

## Contributing

PRs welcome. Tested automations that genuinely save agency time will be merged.

---

## License

MIT — use freely, attribution appreciated but not required.
