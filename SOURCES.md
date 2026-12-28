# SOURCES.md — verification record

Checked 2026-12-28 against official merchant help/terms pages (web search + page fetch).
Fields not publicly listed on an official page are null in data/services.js — never guessed.

| Service | Official source used | Email verified | Refund/access verified |
|---|---|---|---|
| Netflix India | https://help.netflix.com/en/node/407 | no (null) | no — marked not verified |
| JioHotstar | — (no official cancel/help URL found; null) | no (null) | no — marked not verified |
| Amazon Prime India | — (no official cancel/help URL found; null) | no (null) | no — marked not verified |
| SonyLIV | https://origin-staticv2.sonyliv.com/UI_icons/india_faqs.html | yes | yes |
| ZEE5 | https://faq.zee5.com/portal/en/kb/articles/keep-the-entertainment-rolling-how-to-manage-auto-renewal-on-zee5 | yes | no — marked not verified |
| Spotify India | https://support.spotify.com/tr-en/article/cancel-premium/ | no (null) | yes |
| YouTube Premium India | https://support.google.com/youtube/answer/6308278 | no (null) | yes |
| Apple Music India | https://support.apple.com/en-in/guide/music-web-review/apdm8de77edb/web | no (null) | no — marked not verified |
| Swiggy One | https://www.swiggy.com/terms-and-conditions | yes | yes |
| Zomato Gold | https://www.zomato.com/policies/terms-of-service | yes | yes |
| Cult.fit | https://support.cult.fit/support/solutions/articles/25000020725-can-i-cancel-my-cultpass-elite-and-get-a-refund- | yes | yes |
| HealthifyMe | — (no official cancel/help URL found; null) | yes | no — marked not verified |
| Unacademy | https://unacademy.com/refund-policy | yes | yes |
| PhysicsWallah (PW) | https://www.pw.live/contact-us | yes | yes |
| BYJU'S | https://byjus.com/byjus-updated-refund-policy/ | yes | yes |
| Adobe Creative Cloud India | https://helpx.adobe.com/in/account/individual/terms-policies-and-regulations/adobe-subscription-terms.html | no (null) | yes |
| Canva India | https://www.canva.com/help/cancel-canva-plan/ | no (null) | yes |
| Microsoft 365 India | https://support.microsoft.com/en-us/topic/46e2634c-c64b-4c65-94b9-2cc9c960e91b | no (null) | yes |
| Google One India | https://support.google.com/googleone/answer/9056360 | no (null) | yes |
| Times Prime | https://www.timesprime.com/faq | yes | yes |
| JioCinema (now JioHotstar) | https://www.jiostar.com/press-release/jiohotstar-unveiling-infinite-possibilities/ | no (null) | no — marked not verified |
| Airtel Xstream Play Premium | https://www.airtelxstream.in/xstream-premium | yes | yes |
| Jio Postpaid / Add-on Packs | https://www.jio.com/help/contact-us | no (null) | no — marked not verified |
| Vi (Vodafone Idea) Subscriptions | https://www.myvi.in/help-support/vi-customer-care-number | yes | no — marked not verified |
| The Hindu Digital Subscription | https://www.thehindu.com/faq/ | yes | yes |
| Economic Times Prime | https://buy.indiatimes.com/ET/not/plans | yes | yes |
| LinkedIn Premium India | https://www.linkedin.com/help/linkedin/answer/a551618 | no (null) | yes |
| ChatGPT Plus India | https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription | no (null) | yes |
| Amazon Music Unlimited India | https://www.amazon.com/gp/help/customer/display.html?nodeId=GCRZL3F2UZMNP3T3 | no (null) | yes |
| Audible India | https://www.audible.in/legal/conditions-of-use | no (null) | yes |

## Notes / gaps to re-verify
- JioHotstar, Amazon Prime India, HealthifyMe: no exact official cancel/help URL returned; cancel_url=null, steps from account flows corroborated by guides — re-verify on official account pages.
- Netflix refund/access policy not directly verified (help page fetch blocked); marked not verified.
- Spotify help article verified in tr-en locale; check in-en equivalent.
- Amazon Music help node is amazon.com; check amazon.in equivalent.
- ET Prime plans URL verified with tracking parameters; stored without parameters.
- JioCinema merged into JioHotstar (JioStar press release, 14 Feb 2025).
- NPCI UPI Help: https://upihelp.npci.org.in (mandate status). UPI app menu names vary by version — copy says so.
