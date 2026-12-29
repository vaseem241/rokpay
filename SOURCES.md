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

## Expansion checked 2026-12-29 (78 services)

Official pages opened via web search + page fetch where noted; rate-limited/unverifiable URLs withheld as null.

| Service | Official source used | Note |
|---|---|---|
| MX Player | https://support.mxplayer.in/support/solutions/articles/43000785964-do-i-need-to-cancel-my-membership-manually- | Verified by opening official support.mxplayer.in cancellation article; email shown on official MX Player support pages in search results. |
| ALTBalaji (ALTT) | — (null) | No official cancel/help URL verified via search and browser.open; app-store listings only, so cancel_url and email set null. |
| Hoichoi | https://help.hoichoi.tv/ | Verified by opening official help.hoichoi.tv, which lists Cancellation & Refund and How to cancel your subscription; email on official hoichoi.tv pages in search results. |
| Sun NXT | https://www.sunnxt.com/faq | Verified by opening official sunnxt.com FAQ with refund, auto-renewal and contact email. |
| Aha | https://www.aha.video/faq.html | Verified by opening official aha.video FAQ page; cancellation details and email shown in official FAQ search result. |
| Lionsgate Play India | https://lionsgateplay.com/en/contact | Contact URL quoted in official app listing search result and opened on lionsgateplay.com, though page text did not render; no email verified on official page. |
| Discovery+ India | — (null) | No official India cancel/help URL verified; search reports standalone India app/website discontinued in November 2026, so cancel_url set null. |
| Apple TV+ India | https://support.apple.com/en-asia/118398 | Verified by opening official Apple Support cancellation article. |
| Gaana Plus | https://gaana.com/subscribe/buy-gaana-plus | Verified by opening official gaana.com Gaana Plus page with cancel and refund FAQ. |
| JioSaavn Pro | https://help.jiosaavn.com/hc/en-us/articles/360020522171-How-do-I-cancel-my-subscription | Verified by opening official help.jiosaavn.com cancellation article. |
| Wynk Music Premium | https://wynk.in/music/tnc | Verified by opening official wynk.in terms page; no official cancel-help page or email verified, so this is a terms link only. |
| Hungama Music | https://support.Hungama.com/portal/en/kb/articles/how-do-i-stop-my-subscription-from-hungama-ott-app | Verified by opening official support.hungama.com article with stop-subscription steps and support email; article is for Hungama OTT app. |
| YouTube Music Premium | https://support.google.com/youtubemusic/answer/6308278?hl=en-TT&co=GENIE.Platform%3DDesktop | Verified by opening official Google support article for YouTube Premium/YouTube Music Premium cancellation. |
| Xbox Game Pass India | — (null) | Official Microsoft/Xbox routes found in search, but browser.open verification was rate-limited, so cancel_url set null rather than unverified. |
| PlayStation Plus India | https://www.playstation.com/en-ae/support/store/cancel-ps-store-subscription/ | Verified by opening official playstation.com subscription cancellation page; page is en-ae locale and notes services may vary by country/region. |
| EA Play | https://help.ea.com/en/articles/ea-account/how-to-cancel-ea-play/ | Verified by opening official help.ea.com EA Play cancellation article. |
| Nintendo Switch Online | https://support.nintendo.com/my/nso/cancellation/index.html | Verified by opening official support.nintendo.com cancellation page. |
| Discord Nitro | https://support.discord.com/hc/en-us/articles/19580873036695-How-to-Cancel-your-Nitro-Subscription | Verified by opening official support.discord.com Nitro cancellation article. |
| Twitch subscriptions | — (null) | No official Twitch cancel/help URL returned as a verifiable full URL in search results, so cancel_url set null. |
| Crunchyroll India | — (null) | No official Crunchyroll help URL verified via search/browser.open, so cancel_url and email set null. |
| MUBI India | — (null) | No official MUBI help/cancel URL verified via search/browser.open, so cancel_url and email set null. |
| BookMyShow Stream | https://support.bookmyshow.com/support/solutions/articles/4000190567-can-i-cancel-my-bookmyshow-stream-transaction-and-get-a-refund- | Verified by opening official support.bookmyshow.com Stream cancellation/refund article. |
| Tata Play Binge | https://www.tataplay.com/binge/tata-play-binge-prime | Verified by opening official tataplay.com Binge page FAQ on cancelling anytime via app/WhatsApp/call centre; email shown on official Tata Play refund-policy page in search results. |
| ShemarooMe | https://pro.shemaroome.com/faq | Verified by opening official pro.shemaroome.com FAQ with unsubscribe steps for account, Google Play and iTunes. |
| Eros Now | https://erosnow.com/helpcenter | Verified by opening official erosnow.com help centre with billing, refund and cancel sections. |
| DocuBay | https://razorpay.docubay.com/support | Verified by opening official docubay.com support page with cancel-by-payment-mode steps, refund statement and contact email. |
| Notion | https://www.notion.com/en-gb/help/upgrade-or-downgrade-your-plan | Official Notion Help page opened; app-store purchases cancel in that store. |
| Zoom | https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066687 | Official Zoom Support page opened. |
| Dropbox | https://help.dropbox.com/plans/cancel-family-plan | Official Dropbox Help Family-plan page opened; steps shown are for Family manager, mobile purchases cancel via app store. |
| iCloud+ India | https://support.apple.com/en-am/108318?device-type=mac | Official Apple Support page opened. |
| Google Workspace | https://knowledge.workspace.google.com/admin/billing/cancel-google-workspace-for-gmail-accounts | Official Google Workspace Help page for Gmail-address accounts opened; domain accounts use linked official page. |
| Grammarly | https://support.grammarly.com/hc/en-us/articles/115000090172-How-to-cancel-your-subscription | Official Grammarly Support page opened. |
| Duolingo Super | https://en.duolingo.com/help/cancel-my-super-duolingo-subscription | Official Duolingo Help page opened. |
| Coursera Plus | https://www.coursera.support/s/article/learner-000001189 | Official Coursera Support page opened; Plus does not auto-cancel. |
| Headspace | https://help.headspace.com/hc/en-us/articles/115008364988-How-do-I-cancel-my-subscription | Official Headspace Help page opened and lists support email. |
| Truecaller Premium | https://support.truecaller.com/support/solutions/articles/81000392426-how-do-i-cancel-my-premium-subscription-android- | Official Truecaller Support Android page opened. |
| NordVPN | https://nordvpn.com/blog/nordvpn-cancellation-and-refund-process/ | Official NordVPN page opened and lists support email. |
| Todoist | https://www.todoist.com/help/account-and-billing/billing/cancel-a-todoist-subscription-08AmJLVkC | Official Todoist Help page opened. |
| Slack | https://slack.com/intl/en-au/help/articles/48764458651795-Change-or-cancel-your-paid-Slack-subscription | Official Slack Help page opened; owner/upgrader only. |
| GitHub Copilot/Pro | https://docs.GitHub.com/en/copilot/managing-copilot/managing-copilot-as-an-individual-subscriber/managing-your-copilot-subscription/modifying-your-copilot-subscription-as-an-individual-user | Official GitHub Docs page opened. |
| Perplexity Pro | https://www.perplexity.ai/help-center/en/articles/10354283-cancel-a-subscription | Official Perplexity Help page opened. |
| Moneycontrol Pro | — (null) | Official Moneycontrol page found in search but browser.open rate-limited (429), so URL withheld as unverified by open. |
| Mint Premium | — (null) | Official Livemint page found in search but browser.open rate-limited (429), so URL/email withheld as unverified by open. |
| Zerodha (AMC) | — (null) | Official Zerodha Support page found in search but browser.open rate-limited (429), so URL withheld. |
| Groww | — (null) | Official Groww Help page found in search but browser.open rate-limited (429), so URL withheld. |
| smallcase | — (null) | Official smallcase page found in search but browser.open rate-limited (429), so URL/email withheld. |
| Tickertape Pro | — (null) | Official Tickertape Help page found in search but browser.open rate-limited (429), so URL withheld. |
| Trendlyne | — (null) | Official Trendlyne Help page found in search but browser.open rate-limited (429), so URL/email withheld. |
| Calm | — (null) | Official Calm Support page found in search; not opened due to browser.open rate limit in this batch, URL withheld. |
| ExpressVPN | — (null) | Official ExpressVPN Support page found in search; not opened due to browser.open rate limit, URL withheld. |
| Proton VPN/Proton Unlimited | — (null) | Official Proton VPN support page found in search; not opened due to browser.open rate limit, URL withheld. |
| Asana | — (null) | Official Asana Help page found in search; not opened due to browser.open rate limit, URL withheld. |
| Zepto Pass | https://www.zeptonow.com/pass-tnc | Verified on official zeptonow.com Pass T&Cs via search + browser.open; no in-app cancel flow stated. |
| BigBasket bbStar | https://www.bigbasket.com/bbstar/ | Verified on official bigbasket.com/bbstar cancellation policy via search + browser.open; support email from official bigbasket FAQ. |
| Licious Infiniti | https://www.licious.in/infiniti-tnc | Verified on official licious.in Infiniti T&Cs via search + browser.open; support email from official Licious FAQ/footer. |
| Country Delight VIP Membership | https://countrydelight.in/app/faq?page=membership | Verified on official countrydelight.in membership FAQ via search + browser.open. |
| FreshToHome Purple | https://static.freshtohome.com/fth-purple/tnc.html | Verified on official static.freshtohome.com Purple T&Cs via search + browser.open; email from official FAQ. |
| MakeMyTrip Double Black | https://promos.makemytrip.com/doubleblack-faqs1.html | Verified on official promos.makemytrip.com Double Black page via search + browser.open; no support email shown there. |
| Flipkart BLACK (Plus/VIP successor) | https://www.flipkart.com/pages/fk-black-faq | Verified on official flipkart.com BLACK FAQ via search + browser.open; no support email shown. |
| FITTR Coaching Plans | https://www.fittr.com/return-refund-policy/ | Verified on official fittr.com refund policy via search + browser.open. |
| GOQii Subscription | https://goqii.com/in-en/terms | Verified on official goqii.com terms, Cancellation section, via search + browser.open. |
| UltrahumanX | https://www.ultrahuman.com/om/x/faq/ | Verified on official ultrahuman.com UltrahumanX FAQ (Oman locale path) via search + browser.open. |
| Vedantu Courses/Subscriptions | https://www.vedantu.com/blog/how-to-get-a-refund-from-vedantu | Verified on official vedantu.com refund article via search + browser.open. |
| Cuemath Program | https://www.cuemath.com/refund-policy/ | Verified on official cuemath.com refund policy via search + browser.open; no support email shown there. |
| Coding Ninjas Courses | https://www.codingninjas.com/policy/pricing-and-refund.pdf | Verified on official codingninjas.com pricing/refund policy PDF via search + browser.open. |
| Scaler Programs | https://fp.scaler.com/terms | Verified on official fp.scaler.com terms via search + browser.open. |
| Great Learning Academy Pro+ | https://www.mygreatlearning.com/terms | Verified on official mygreatlearning.com terms via search + browser.open/find for Manage Subscription clause. |
| Simplilearn Courses | — (null) | Verified on official simplilearn.com course page via search + browser.open; no dedicated cancel URL or support email shown there, so both left null. |
| Testbook Pass | — (null) | Verified on official testbook.com Pass FAQ via search + browser.open; page was a course page and email was redacted, so cancel_url and support_email left null. |
| Adda247 Courses/MahaPacks | https://supportdesk.adda247.com/browse-faqs/Live%20Class/I%20want%20to%20cancel%20my%20subscription | Verified on official supportdesk.adda247.com cancel-subscription FAQ via search + browser.open; no general support email shown. |
| Oliveboard Edge/Subscriptions | https://www.oliveboard.in/terms/ | Verified on official oliveboard.in terms, Cancellation & Refund Policy, via search + browser.open. |
| Tata Play DTH | https://www.tataplay.com/dth/tnc/refund-policy-terms-conditions | Verified on official tataplay.com refund policy via search + browser.open. |
| JioFiber/JioHome | https://www.jio.com/selfcare/erefund/ | Official jio.com search results verified the e-refund page and deposit terms; browser.open for this page hit a 429 rate limit, so re-verify live before publishing. |
| Dish TV DTH | https://www.dishtv.in/terms-and-conditions.html | Official dishtv.in search results verified AutoPay terms; browser.open hit a 429 rate limit, so re-verify live before publishing. Corporate email only was shown, so support_email left null. |
| Shaadi.com Premium Membership | https://www.shaadi.com/info/customer-relations/faq/payments | Official shaadi.com search results verified payments/refund FAQ and auto-renew FAQ; browser.open hit a 429 rate limit, so re-verify live before publishing. |
| BharatMatrimony Membership | https://m.bharatmatrimony.com/mobwap/registration/terms.php | Official bharatmatrimony.com search results verified terms and helpdesk email; browser.open hit a 429 rate limit, so re-verify live before publishing. |
| Jeevansathi Membership | https://www.jeevansathi.com/refund-and-cancellation-policy | Official jeevansathi.com search results verified refund/cancellation policy and cancel-renewal steps; browser.open hit a 429 rate limit, so re-verify live before publishing. |
| Naukri FastForward | https://resume.naukri.com/frequently-asked-questions-faq/category/general/existing-customers/ | Official naukri.com/resume.naukri.com search results verified FastForward FAQ and service email; browser.open hit a 429 rate limit, so re-verify live before publishing. |
