#!/usr/bin/env python3
"""
Generate AI-written report narrative from GA4 + Ads data using Claude API.
Full guide: https://terriszmjechka.github.io/ai-automation-playbook/
"""
import json, sys, os
import anthropic

def main():
    if len(sys.argv) < 3:
        print("Usage: report_narrative.py <ga4_data.json> <ads_data.json>")
        sys.exit(1)

    with open(sys.argv[1]) as f:
        ga4_data = json.load(f)
    with open(sys.argv[2]) as f:
        ads_data = json.load(f)

    client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

    prompt = f"""Write a 2-paragraph executive summary for a digital marketing client report.

GA4 data (last 7 days vs prior 7 days):
{json.dumps(ga4_data, indent=2)}

Google Ads data (last 7 days vs prior 7 days):
{json.dumps(ads_data, indent=2)}

Tone: professional, clear, no jargon. Paragraph 1: what happened this week (key wins and declines). Paragraph 2: what we're doing next week and why."""

    message = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=400,
        messages=[{"role": "user", "content": prompt}]
    )
    print(message.content[0].text)

if __name__ == "__main__":
    main()
