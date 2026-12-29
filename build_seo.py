#!/usr/bin/env python3
"""Generate per-merchant SEO pages, sitemap.xml and manifest from data/services.js"""
import html, json, re, pathlib, sys
ROOT=pathlib.Path(__file__).resolve().parent
BASE="https://vaseem241.github.io/rokpay/"
src=(ROOT/"data/services.js").read_text()
m=re.search(r"const SERVICES\s*=\s*(\[.*\]);?\s*$",src,re.S)
if not m: sys.exit("Could not parse SERVICES array in data/services.js")
services=json.loads(m.group(1))
esc=html.escape
MANDATE="""<div class="warn"><h2>Step 2 — Revoke the UPI AutoPay mandate</h2><ul>
<li><strong>PhonePe:</strong> Profile → AutoPay / Mandates → select merchant → Pause/Revoke.</li>
<li><strong>Google Pay:</strong> Profile photo → AutoPay → select mandate → Cancel AutoPay.</li>
<li><strong>Paytm:</strong> Profile → UPI &amp; Payment Settings → Automatic Payments / Mandates → revoke.</li>
<li><strong>BHIM:</strong> Mandates section → select mandate → revoke.</li></ul>
<p class="small">Menu names vary by app version. Check mandate status on <a href="https://upihelp.npci.org.in" target="_blank" rel="noopener noreferrer nofollow">NPCI UPI Help</a>. Revoking the mandate stops the debit but does not by itself cancel the merchant contract — do Step 1 too.</p></div>"""
(ROOT/"pages").mkdir(exist_ok=True)
manifest=[]
for s in services:
    title=f"How to Cancel {s['name']} Subscription & UPI AutoPay in India"
    desc=f"Dual-layer guide: cancel {s['name']} at the merchant and revoke the UPI AutoPay mandate in PhonePe/GPay/Paytm/BHIM. Official link, steps, refund notes. Last verified {s['last_verified']}."
    steps="".join(f"<li>{esc(x)}</li>" for x in s["steps_merchant"])
    official=f'<p><a class="btn" href="{esc(s["cancel_url"])}" target="_blank" rel="noopener noreferrer nofollow">Open official {esc(s["name"])} page</a></p>' if s.get("cancel_url") else ""
    email=f'<p class="small">Official support email: <a href="mailto:{esc(s["support_email"])}">{esc(s["support_email"])}</a></p>' if s.get("support_email") else '<p class="small muted">No official support email publicly listed — use the official help page.</p>'
    faq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
      {"@type":"Question","name":f"How do I cancel {s['name']} in India?","acceptedAnswer":{"@type":"Answer","text":" ".join(s["steps_merchant"])}},
      {"@type":"Question","name":"Does revoking UPI AutoPay cancel the subscription?","acceptedAnswer":{"@type":"Answer","text":"No. Revoking the mandate stops the bank debit, but the merchant contract may remain active. Cancel at the merchant first, then revoke the mandate."}}]}
    page=f"""<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} | RokPay</title><meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{BASE}pages/cancel-{s['id']}.html"><link rel="stylesheet" href="../styles.css">
<script type="application/ld+json">{json.dumps(faq)}</script></head><body>
<header><a class="brand" href="../index.html">RokPay</a> <span class="badge">🔒 100% Browser-Only</span></header>
<main class="wrap"><p><a href="../index.html">← All services</a></p>
<h1>How to cancel {esc(s['name'])} &amp; stop UPI AutoPay</h1>
<p class="muted">{esc(s['category'])} • Difficulty: <span class="diff-{esc(s['difficulty'])}"><strong>{esc(s['difficulty'])}</strong></span> • Last verified: {esc(s['last_verified'])}</p>
<h2>Step 1 — Cancel at the merchant</h2><ol>{steps}</ol>
<p class="small muted">Refund/access: {esc(s['refund_policy'])}</p>{official}{email}
{MANDATE}
<p class="small">Set a free renewal reminder on the <a href="../index.html">RokPay home page</a> so the next trial or annual plan never surprises you.</p>
</main><footer>Independent informational directory. All trademarks belong to their respective owners. Not affiliated with NPCI, PhonePe, Google Pay, Paytm, BHIM or {esc(s['name'])}. General information only, not financial advice.</footer>
<script src="../analytics.js"></script>
<script>window.addEventListener('load',function(){{if(window.rokpayTrack)rokpayTrack('guide_open',{{service_id:'{s['id']}',category:'{s['category']}'}});}});</script>
</body></html>"""
    (ROOT/"pages"/f"cancel-{s['id']}.html").write_text(page)
    manifest.append({"id":s["id"],"name":s["name"],"url":f"{BASE}pages/cancel-{s['id']}.html"})
urls=[BASE,BASE+"autopay-check.html",BASE+"privacy.html"]+[x["url"] for x in manifest]
sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f"<url><loc>{u}</loc></url>\n" for u in urls)+"</urlset>\n"
(ROOT/"sitemap.xml").write_text(sitemap)
(ROOT/"data/pages_manifest.json").write_text(json.dumps(manifest,indent=2))
print(f"Built {len(manifest)} merchant pages, sitemap {len(urls)} URLs")
