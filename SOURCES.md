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

## Expansion 2026-12-31 (108 → 233 services)

| Service | Official source checked | Note |
|---|---|---|
| 1Password | https://support.1password.com/refund-policy/ | Official 1Password support refund-policy URL and support email shown in official search result. |
| 99acres | https://www.99acres.com/info/terms-and-conditions | Official 99acres terms. |
| ABP Live Premium | https://news.abplive.com/abplive-premium/subscription-terms-and-conditions | abplive.com premium terms checked: cancel by email procedure and subscriptions email. |
| ACT Fibernet | https://www.actcorp.in/node/279 | actcorp.in customer support page checked: helpdesk email and helplines shown. |
| Airtable | https://support.airtable.com/docs/changing-your-airtable-plan | Official Airtable support verified via search. |
| Airtel Digital TV | https://www.airtel.in/dth-faqs/ | airtel.in DTH FAQs checked: channel deactivate/customer care; no support email shown, so email null. |
| Airtel Xstream Fiber | https://www.airtel.in/terms-conditions/airtel-xstream-fiber | airtel.in Xstream Fiber terms checked: router recovery on discontinuance; no support email shown. |
| Aisle | https://www.aisle.co/termsofuse.html | Official Aisle terms; support email from Play listing. |
| Amar Ujala Premium | — (null) | No official amarujala.com cancel/help/terms page verified in search (only app listings/privacy mentions), so cancel_url and email null. |
| Amazon Kindle Unlimited | — (null) | amazon.co.uk official help checked (India amazon.in help not returned): Manage membership cancel steps; no support email. Verify on amazon.in before publishing. Cancel URL left null: only amazon.co.uk help verified, amazon.in page not verified. |
| Angel One | https://www.angelone.in/support/hindi/your-account/account-closure | Official Angel One support account closure page. |
| Anytime Fitness India | https://sit.anytimefitness.com/en-in/membership-terms | Official Anytime Fitness India membership terms and contact page email. |
| Apollo 24/7 Circle | https://www.apollo247.com/refund-policy | Official Apollo refund policy with helpdesk email; Circle-specific page not on apollo247.com in search. |
| Backblaze | https://help.backblaze.com/hc/en-us/articles/217665118-Refunds | Official Backblaze help refunds article verified; cancel by removing backups/licenses per official guide. |
| BharatPe for Business | https://bharatpe-website-nextjs.bharatpe.co/support-steps-to-close-your-account | Official BharatPe support closure steps; email from official Play listing. Replaces QuickBooks India (availability unclear). |
| Bitwarden Premium | https://bitwarden.com/help/cancel-a-subscription/ | Official Bitwarden help verified via search. |
| Blinkist | https://www.blinkist.com/content/cancellation | blinkist.com cancellation page checked: web cancel form/login, app purchases via iTunes/Google Play; no support email shown. |
| Box | https://support.box.com/hc/en-us/articles/360043694874-How-To-Cancel-Your-Box-Account-Subscription | Official Box support verified; cancel email shown on official article. |
| BSNL Bharat Fiber | https://selfcare.bsnl.co.in/tungsten/UI/facelets/contactUsBeforeLogin.xhtml | bsnl.co.in selfcare customer-care page checked: Bharat Fiber helpline shown; no general support email shown. |
| Bumble Premium | https://support.bumble.com/hc/en-us/articles/28534541366045-Canceling-subscriptions | Official Bumble Support canceling subscriptions article. |
| Business Standard Premium | https://www.business-standard.com/terms-conditions | business-standard.com terms checked: cancellation policy and assist email. |
| Caravan Magazine | https://caravanmagazine.in/profile/recurring | caravanmagazine.in profile/recurring page checked: recurring subscriptions/cancel subscription shown; no support email shown. |
| Career Power | https://www.careerpower.in/rrb-ntpc-online-coaching.html | Official Career Power page with refund FAQ verified; info email shown on official privacy page. Note support may route via Adda247. |
| Chaupal | https://about.chaupal.tv/terms-india/ | about.chaupal.tv India terms checked: cancel via Account page; no general support email shown there, so email null. |
| Claude Pro | https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription | Official Claude support cancel article verified via search. |
| ClearTax (Clear) | https://cleartax.in/meta/terms/index.html | Official ClearTax terms with refund/cancellation clause. |
| ClickUp | https://help.clickup.com/hc/en-us/articles/13673035695127-Downgrade-your-plan | Official ClickUp help verified; downgrade article includes Cancel plan. |
| CyberGhost | https://support.cyberghostvpn.com/hc/en-us/articles/360017373799-How-Can-I-Cancel-My-Subscription | Official CyberGhost support verified; email shown on official article. |
| Dailyhunt Premium | https://m.dailyhunt.in/privacy?mode=wap | dailyhunt.in privacy page checked: cancel before term end or contact grievance for billing/subscription; no general support email used. |
| Dainik Bhaskar DB Prime | https://epaper.bhaskar.com/refund-policy | bhaskar.com ePaper refund policy checked; no support email shown there, so email null. |
| Dashlane | https://support.dashlane.com/hc/en-us/articles/12247552144786-Cancel-my-Dashlane-subscription-and-stop-autorenewal | Official Dashlane support verified via search. |
| Deccan Herald Premium | https://www.deccanherald.com/subscribe | deccanherald.com subscribe FAQ checked: cancel auto-renewal from profile subscription tab, support email. URL has redirect param from search result - clean before publishing. |
| Dhan | https://dhan.freshdesk.com/support/solutions/articles/82000832217-how-can-i-close-my-dhan-account- | Official Dhan Freshdesk support article. |
| Doubtnut | — (null) | Official cancel/help URL not retrieved in search; left null, email null. |
| Elearnmarkets | https://www.elearnmarkets.com/terms-of-use | Official Elearnmarkets terms verified; support email shown on official grievance page. |
| ElevenLabs | — (null) | Official cancel/help URL not retrieved in search; left null, email null. Do not use third-party guides. |
| Entri | https://entri.app/learner-agreement/ | Official Entri learner agreement verified via search. |
| EPIC ON | https://www.epicon.in/feedback | epicon.in Help/Feedback checked: store cancellation steps and contact email. |
| ET Money Genius | — (null) | Official ET Money privacy page lists help email; Genius cancel URL unverified, left null. |
| Evernote | https://help.evernote.com/hc/en-us/articles/115005949208-How-to-cancel-your-Evernote-subscription | Official Evernote help verified via search. |
| Excitel Broadband | https://www.excitel.com/excitel-tnc/ | excitel.com terms checked: prepaid/refund and device return; no support email shown in checked snippet. |
| Extramarks | https://www.extramarks.com/terms-of-use | Official Extramarks terms/contact verified; email shown officially. |
| Figma | https://help.figma.com/hc/en-us/articles/360039482174-Delete-a-team | Official Figma help verified; article contains Professional plan cancel steps. |
| FITPASS | https://fitpass.co.in/subscription-terms-and-conditions | Official FITPASS subscription terms; care email on official pages. |
| Fortnite Crew | — (null) | Official Epic cancel URL not retrieved in search; left null, email null. Cancel via purchase platform. |
| Frontline Subscription | https://frontline.thehindu.com/faq/ | frontline.thehindu.com FAQ checked: contact customer support to change/cancel, email shown. |
| GeForce NOW | https://www.nvidia.com/en-gb/geforce-now/membership-terms | Official NVIDIA membership terms verified via search. |
| Gemini Advanced (Google AI Pro) | https://support.google.com/googleone/answer/16476748 | Official Google One/Gemini help verified via search. |
| Gold's Gym India | https://goldsgym.in/terms-and-conditions/ | Official Gold's Gym India terms. |
| GTPL | https://webapi.gtpl.net/WebSiteImages/InvestorRelation/Policies__Documents/MOP%2008-04-2026.pdf | gtpl.net Manual of Practice PDF checked: disconnection terms; no support email shown. |
| Hathway Broadband | https://www.hathway.com/Home/TermsAndConditions | hathway.com terms checked; only website grievance email shown, so support email null. |
| Headway | — (null) | makeheadway.com official page checked: support@get-headway.com shown in footer; no official cancel/help/terms page verified, so cancel_url null. |
| HealthKart Premium | — (null) | Official product pages show Premium Member pricing and care email; cancel URL unverified, left null. |
| Hindustan Times HT Premium | https://accounts.hindustantimes.com/ht/userplan?funnel_entry=my_account&type=plain&ref=ht&cta=my_account | hindustantimes.com accounts FAQ checked: cancel/refund answer and support email. Substitution for Livemint/Mint (already listed). |
| Hinge+ | https://help.hinge.co/hc/en-us/articles/13198710538515-How-can-I-request-a-refund | Official Hinge Help refund article. |
| Housing.com Premium | https://contents.housing.com/2/65/301296/746/7c286f42-4d73-40d8.pdf | Official Housing Premium terms PDF on contents.housing.com. |
| India Today Magazine Subscription | https://subscriptions.intoday.in/can-ref-policy | intoday.in cancellation/refund policy checked: written cancel to wecare email. |
| Indian Express Digital | https://indianexpress.com/subscribe/ | indianexpress.com subscribe page checked: cancel via My Account/email and subscriptions email. |
| INDmoney | https://www.indmoney.com/page/refund-cancellation-policy | Official INDmoney refund policy and customer service page email. |
| ixigo Assured | https://www.ixigo.com/ixigo-assured-trains-policy | Official ixigo Assured trains policy. |
| Jagran Plus | https://www.jagranjosh.com/subscription-policy | jagranjosh.com (Jagran group) subscription policy checked: cancellation terms and support email; Jagran.com-specific Plus page not verified. |
| JioAirFiber | https://myjiostatic.cdn.jio.com/jio/regulatory/rjil-telecom-charter-2025.pdf | jio.com charter PDF checked: termination via care/email/store and care@jio.com shown. |
| Jupiter Money | https://jupiter.money/how-to-close-my-account/ | Official Jupiter account closure page. |
| Khatabook | https://khatabook.com/contact/ | Official Khatabook contact page; paid-extras model, not a clear monthly subscription. |
| Kuku FM | https://kukufm.com:443/support | kukufm.com support page checked for refund policy; support email shown on official kukufm.com terms pages. |
| Kuvera | https://kuvera.in/privacy-mar-2026 | Official Kuvera privacy policy account termination section. |
| LastPass | https://support.lastpass.com/s/document-item?language=en_US&_LANG=nl_NL&bundleId=lastpass&topicId=LastPass%2Fcancel-premium-plan.html&sfdcIFrameOrigin=null | Official LastPass support verified via search. |
| LearnApp | — (null) | Official cancel URL not retrieved; help email shown on official LearnApp course page. |
| Leonardo AI | https://leonardo.ai/terms-of-service | Official Leonardo terms verified; contact email shown in terms. |
| Magicbricks Prime (MB Prime) | https://www.magicbricks.com/mbutility/terms.html | Official Magicbricks terms. |
| Mahendras | https://www.mahendras.org/terms-of-use | Official Mahendras terms verified; email shown in terms contact section. |
| ManoramaMAX | https://www.manoramamax.com/faq.html | manoramamax.com FAQ checked: cancel auto-renewal steps and contact email shown. |
| MEGA Pro | https://help.mega.io/plans-storage/payments-billing/cancel-subscription | Official MEGA help verified via search. |
| Microsoft Copilot Pro | https://support.microsoft.com/en-gb/microsoft-365-copilot/about-microsoft-copilot-pro | Official Microsoft support verified; page says Copilot Pro no longer available for new purchase, existing subscribers could continue until cancel/support end - verify current status before publishing. |
| Midjourney | https://docs.midjourney.com/hc/en-us/articles/27868888211213-Turning-Off-Automatic-Renewals | Official Midjourney docs verified; billing email shown on official contacting-support article. |
| Minecraft Realms | https://help.minecraft.net/hc/en-us/articles/35758234749581 | Official Minecraft help verified via search. |
| Miro | https://help.miro.com/hc/en-us/articles/360011986179-Cancel-your-Miro-subscription | Official Miro help verified via search. |
| Monday.com | https://support.monday.com/hc/en-us/articles/24256854535570-How-to-cancel-a-monday-product | Official monday support verified via search. |
| Mullvad VPN | https://mullvad.net/en/help/faq | Official Mullvad FAQ verified; note Mullvad removed new recurring PayPal/card subscriptions - mostly prepaid time, cancel = do not renew / cancel app-store sub if any. |
| NDTV Profit | https://www.ndtvprofit.com/terms-of-use | ndtvprofit.com terms checked: paid subscription exists in terms (app sale reportedly paused); no support email shown. |
| Newslaundry Subscription | https://www.newslaundry.com/terms-of-services | Added to reach 42. newslaundry.com terms checked: change/cancel by emailing subscription@newslaundry.com. |
| NoBroker Plans | https://www.nobroker.in/owner/nri-plans | Official NoBroker plans page showing moneyback terms; email on official NoBroker forum page. |
| Obsidian Sync | — (null) | Official cancel/help URL not retrieved in search; left null, email null. |
| OLX Premium / Packages | https://help.olx.in/hc/en-us/articles/40750877530013-Auto-Renewal-Subscription | Official OLX India Help Center auto-renewal article. |
| OneCard | https://www.getonecard.app/legal/appdeleteblog/ | Official OneCard account deletion page and MITC references. |
| Outlook Subscription | https://subscription.outlookindia.com/mobile/terms.html | outlookindia.com subscription terms/contact checked: helpline email for subscription queries. |
| OYO Wizard | https://www.oyorooms.com/wizard/ | Official OYO Wizard page with terms. |
| Paytm First | https://paytm.com/offer/kfc | Official Paytm page with First membership FAQ. |
| pCloud | https://help.pcloud.com/article/upgrading-downgrading-canceling | Official pCloud help verified; email shown on official article. |
| PharmEasy Plus | https://pharmeasy.in/help/pharmeasy-plus-43000566797/can-i-cancel-my-pharmeasy-plus-membership-after-i-have-purchased-it--43000562803 | Official PharmEasy help article; conflicting official article noted. |
| Pocket FM | https://pocketfm.com/support/refunds-and-billing | pocketfm.com refunds/billing support checked: Manage Subscription cancel and care email. |
| Practo Plus | https://infinity.practo.com/ | Official Practo Infinity page. |
| Private Internet Access | https://helpdesk.privateinternetaccess.com/hc/en-us/articles/46565550505627-How-Do-I-Cancel-My-Subscription | Official PIA helpdesk verified; email shown on official refund article. |
| QuackQuack | https://www.quackquack.in/v2/help/upgrade_payments.php | Official QuackQuack help payments page; email from App Store listing text. |
| Roblox Premium | — (null) | Official Roblox cancel URL not retrieved in search; left null, email null. Verify current Premium availability before publishing. |
| Runway | https://help.runwayml.com/hc/en-us/articles/21668396605971-How-do-I-cancel-my-plan | Official Runway help verified via search. |
| Scripbox | https://scripbox.com/pricing | Official Scripbox pricing page cancellation FAQ; help email on official help page. |
| Scroll Membership | https://scroll.in/terms | scroll.in terms checked: Scroll+ opt-out/refund policy and support email. |
| Slice | https://help.slice.bank.in/support/solutions/articles/84000392208-what-are-the-steps-to-close-my-account-with-slice- | Official Slice help article. |
| Snap Fitness India | — (null) | Search found only non-India Snap terms, left null rather than using wrong-country terms. |
| STAGE | https://www.stage.in/en/faq | stage.in FAQ checked: Settings > Manage Subscription cancel steps and support email. |
| StockEdge | https://stockedge.com/faq/plans-payments/cancellations-refunds | Official StockEdge FAQ verified; email shown officially. |
| Storytel India | https://support.storytel.com/hc/en-001/articles/360010486719-Cancel-your-subscription | support.storytel.com cancel article checked: website vs Apple/Google routes; no support email shown. |
| Study IQ | — (null, official contact was http only) | Official StudyIQ contact page verified; support email shown on official course pages. |
| Sun Direct | https://www.sundirect.in/terms-and-conditions | sundirect.in terms checked: cancellation/refund and add-on deactivation via call centre; no support email shown. |
| Surfshark | https://support.surfshark.com/hc/en-us/articles/360003069694-How-to-cancel-auto-renewal-for-your-Surfshark-subscription | Official Surfshark support verified via search. |
| TallyPrime | https://tallysolutions.com/tallyprime-subscription-auto-renewal-faq/ | Official TallyPrime auto-renewal FAQ; support email on official Tally store refund page. |
| Tata 1mg Care Plan | https://www.1mg.com/subscription-plan/subscriptions | Official Tata 1mg subscription page. |
| The News Minute Membership | https://www.thenewsminute.com/terms-and-conditions | thenewsminute.com terms/contact checked: cancel email in terms, subs email on contact page. |
| The Quint Membership | https://www.thequint.com/membership/faq | thequint.com membership FAQ checked: cancel/refund and membership email. Substitution for Inshorts (no clear paid plan). |
| The Wire Membership | — (null) | Added to reach 42. No official thewire.in cancel/help/terms page verified in search, so cancel_url and email null. |
| Times of India TOI+ | https://timesofindia.indiatimes.com/toi-plus/faq | timesofindia.indiatimes.com TOI+ FAQ checked: cancellation policy and care email. |
| Tinder Plus India | https://www.help.tinder.com/hc/en-us/articles/115003554466-Cancel-your-subscription | Official Tinder Help cancel article. |
| Toppr | — (null) | Official cancel/help URL not retrieved in search; left null, email null (third-party listings not used). |
| Trello Premium | https://support.atlassian.com/trello/docs/change-or-cancel-your-trello-plan/ | Official Atlassian/Trello support verified via search. |
| TrulyMadly | https://trulymadly.com/terms | Official TrulyMadly terms; support email from Play listing. |
| Uber One India | https://help.uber.com/riders/article/canceling-my-uber-one-membership?nodeId=d44daf3d-4c96-44fd-9cb4-09252db29e8c | Official Uber Help cancel page found via search 2026-12-31. |
| Upstox | https://upstox.com/help-center/251173/ | Official Upstox help centre account closure article. |
| Urban Company UC Plus | https://pro.urbanclap.com/helpcenter | Official UC help centre lists UC Plus Membership topic; support email from official Play listing. |
| Videocon d2h | https://www.d2h.com/contact-us.html | d2h.com contact page checked (now Dish TV brand d2h): helplines shown, no support email shown. |
| Vision IAS | https://visionias.in/refund/ | Official Vision IAS refund policy verified; email shown officially. |
| Vyapar | https://vyaparapp.in/privacy | Official Vyapar cancellation/refund policy page (privacy URL). |
| Watcho | https://watchopedia.watcho.com/terms-of-use | watcho.com subdomain terms checked: hello@watcho.com shown; no dedicated cancel page verified. |
| You Broadband | https://itapps.youbroadband.in/default/homeuser/faq.jsp | youbroadband.in FAQ checked: cancel/disconnect by call or email, email shown. |
| Zoho Books | https://www.zoho.com/store/customer/cancel-subscription.html | Official Zoho cancel subscription page. |
