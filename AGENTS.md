# AGENTS.md — RokPay

## Hard rules (accuracy & legal safety)
- NEVER invent a cancel URL or support email. Verify against the merchant's official help/terms page; if not publicly listed there, set the field to null.
- NEVER call a merchant a scam or use defamatory language. Factual steps, policies and difficulty only, with last_verified date.
- No merchant logos. Text names only (nominative use) + non-affiliation disclaimer in every footer.
- NEVER ask for UPI IDs, bank accounts, card numbers, OTPs, passwords or logins — in UI, copy or forms.
- No payment/affiliate links until owner approves, disclosures are added, and links are verified. No earnings claims.
- Outbound links: rel="noopener noreferrer nofollow", target="_blank".
- Everything client-side; no PII collection. GA4 analytics always on (owner decision 2026-12-29, no consent banner); never send typed search text, statement data, amounts, dates or personal data to analytics. Privacy page must stay truthful.

## Data schema (data/services.js)
{id, name, category (OTT|Music|Delivery|Fitness|EdTech|News|SaaS|Telecom|Gaming|Cloud|Finance|Shopping|Travel|Matrimony|Jobs), difficulty (Easy|Medium|Hard), cancel_url (https or null), support_email (or null), refund_policy, steps_merchant[], last_verified (YYYY-MM-DD)}
Record the official source for every entry in SOURCES.md.

## Workflow
After any data/copy edit: `python3 build_seo.py && python3 qa_check.py`. Fix errors before pushing.
Monthly: re-verify top merchants' URLs/emails/policies and bump last_verified.
Base URL placeholder: https://vaseem241.github.io/rokpay/ (index.html, privacy.html, robots.txt, app.js, build_seo.py).
