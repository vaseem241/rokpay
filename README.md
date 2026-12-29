# RokPay — UPI AutoPay & Subscription Kill-Switch

Free, zero-login, browser-only directory of 108 Indian subscriptions (paginated, 10 per page by default) with dual-layer cancellation guides:
1. Cancel at the merchant (official steps + official link + copyable email template).
2. Revoke the UPI AutoPay mandate (PhonePe / Google Pay / Paytm / BHIM + NPCI UPI Help).

Plus a browser-only .ics renewal-reminder generator (alert any chosen number of days before billing) and a savings calculator with WhatsApp share.

## Run locally
Open `index.html` in a browser, or `python3 -m http.server` in this folder.

## Build & QA
```
python3 build_seo.py   # generates pages/cancel-<id>.html, sitemap.xml, data/pages_manifest.json
python3 qa_check.py
```

## Deploy
GitHub Pages via `.github/workflows/deploy.yml` (build + QA on push to main). Canonical/base URL currently `https://vaseem241.github.io/rokpay/` — update in index.html, privacy.html, robots.txt, app.js and build_seo.py when a custom domain is added.

## Rules
See AGENTS.md. Never ask users for UPI/bank/card/OTP. No payment or affiliate links yet; monetisation (AdSense/affiliates/detox pack) only after domain + traffic + disclosures.
