#!/usr/bin/env python3
"""QA: data schema, links safety, no banned claims, generated pages exist."""
import json,re,pathlib,sys
ROOT=pathlib.Path(__file__).resolve().parent
errors=[];warnings=[]
src=(ROOT/"data/services.js").read_text()
m=re.search(r"const SERVICES\s*=\s*(\[.*\]);?\s*$",src,re.S)
services=json.loads(m.group(1)) if m else []
if len(services)<100: errors.append(f"Only {len(services)} services (<100)")
ids=set();cats=set()
REQ=["id","name","category","difficulty","cancel_url","support_email","refund_policy","steps_merchant","last_verified"]
for s in services:
    for k in REQ:
        if k not in s: errors.append(f"{s.get('id')}: missing {k}")
    if s["id"] in ids: errors.append(f"duplicate id {s['id']}")
    ids.add(s["id"]);cats.add(s["category"])
    if s["difficulty"] not in ("Easy","Medium","Hard"): errors.append(f"{s['id']}: bad difficulty")
    if s["cancel_url"] and not s["cancel_url"].startswith("https://"): errors.append(f"{s['id']}: cancel_url not https")
    if s["support_email"] and "@" not in s["support_email"]: errors.append(f"{s['id']}: bad email")
    if len(s["steps_merchant"])<2: errors.append(f"{s['id']}: too few steps")
    if not (ROOT/"pages"/f"cancel-{s['id']}.html").exists(): errors.append(f"{s['id']}: page not generated (run build_seo.py)")
for c in ["OTT","Music","Delivery","Fitness","EdTech","News","SaaS","Telecom","Gaming","Cloud","Finance"]:
    if c not in cats: warnings.append(f"category missing: {c}")
for f in ["index.html","autopay-check.html","autopay.js","styles.css","app.js","analytics.js","googlebd0121be29c00c77.html","privacy.html","404.html","robots.txt","README.md","AGENTS.md","SOURCES.md","sitemap.xml",".github/workflows/deploy.yml"]:
    if not (ROOT/f).exists(): errors.append(f"missing file {f}")
banned=["scam","YOUR_","aff=","rzp.io"]
for p in list(ROOT.glob("*.html"))+list((ROOT/"pages").glob("*.html"))+[ROOT/"app.js",ROOT/"autopay.js",ROOT/"data/services.js"]:
    t=p.read_text().lower()
    for b in banned:
        if b.lower() in t: errors.append(f"{p.name}: banned string '{b}'")
    for href in re.findall(r'href="(https?://[^"]+)"[^>]*>',p.read_text()):
        pass
    for tag in re.findall(r'<a [^>]*href="https?://[^"]+"[^>]*>',p.read_text()):
        if "vaseem241.github.io" not in tag and 'rel="noopener noreferrer nofollow"' not in tag:
            errors.append(f"{p.name}: outbound link missing safe rel: {tag[:90]}")
for w in warnings: print("WARN:",w)
if errors:
    print("QA FAILED");[print("ERROR:",e) for e in errors];sys.exit(1)
print(f"QA PASSED: {len(services)} services, {len(cats)} categories, {len(warnings)} warnings")
