// RokPay service directory. Verified against official help pages; see SOURCES.md.
// Never invent cancel_url/support_email: use null when not publicly listed on an official page.
const SERVICES = [
  {
    "id": "netflix-india",
    "name": "Netflix India",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://help.netflix.com/en/node/407",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Go to the Manage your membership page and sign in.",
      "Tap or click Cancel.",
      "Tap or click Finish Cancellation.",
      "If no Cancel option is shown, check Membership on your Account page for payment-partner instructions."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "jiohotstar",
    "name": "JioHotstar",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Open JioHotstar and go to My Space.",
      "Open Help & Settings, then Account Settings (Subscriptions & Devices on web).",
      "Select Cancel next to the current plan.",
      "Confirm Cancel Auto renewal; if billed by Google Play/Apple/partner, cancel with that biller."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "amazon-prime-india",
    "name": "Amazon Prime India",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in on Amazon.in and open Your Prime Membership.",
      "Open Manage Membership / Update, cancel and more.",
      "Select End Membership.",
      "Continue through confirmation screens and confirm End on expiry date or End Now if shown."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "sonyliv",
    "name": "SonyLIV",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://origin-staticv2.sonyliv.com/UI_icons/india_faqs.html",
    "support_email": "livsupport@sonyliv.com",
    "refund_policy": "No refunds or credits for partial-month periods or unwatched content, but access continues until the end of the subscription period.",
    "steps_merchant": [
      "Sign in to SonyLIV.",
      "Go to My Purchases.",
      "Click Cancel to unsubscribe for card, wallet, UPI or in-app billing subscriptions.",
      "If billed via Google Play, Apple or Amazon, cancel in that store/account instead."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "zee5",
    "name": "ZEE5",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://faq.zee5.com/portal/en/kb/articles/keep-the-entertainment-rolling-how-to-manage-auto-renewal-on-zee5",
    "support_email": "support.in@zee5.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in and open Profile.",
      "Open Control Center, then Account Management on web or Plans & Rentals in the Android app.",
      "Open My Subscription / Manage Subscription.",
      "Choose Cancel Renewal / Cancel Subscription and confirm."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "spotify-india",
    "name": "Spotify India",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://support.spotify.com/tr-en/article/cancel-premium/",
    "support_email": null,
    "refund_policy": "Premium stays until the next billing date, then the account switches to free.",
    "steps_merchant": [
      "Go to your Spotify account page.",
      "Select Cancel plan under Your plan or Manage your plan.",
      "Continue through to the confirmation message.",
      "If no change-plan option is shown, use the partner contact link under Payment."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "youtube-premium-india",
    "name": "YouTube Premium India",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://support.google.com/youtube/answer/6308278",
    "support_email": null,
    "refund_policy": "When cancelled, you will not be charged again unless you re-subscribe and benefits continue until the end of the billing period.",
    "steps_merchant": [
      "Tap your profile picture, then Paid memberships.",
      "Tap the membership to cancel.",
      "Tap Continue to cancel, select a reason and tap Next.",
      "Tap Yes, cancel; Apple/Google Play/partner-billed memberships must be cancelled with that biller."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "apple-music-india",
    "name": "Apple Music India",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://support.apple.com/en-in/guide/music-web-review/apdm8de77edb/web",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Go to music.apple.com and sign in.",
      "Click the My Account button, then Settings.",
      "In Subscriptions, click Manage.",
      "Click Cancel Subscription and follow the onscreen instructions."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "swiggy-one",
    "name": "Swiggy One",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://www.swiggy.com/terms-and-conditions",
    "support_email": "support@swiggy.in",
    "refund_policy": "Swiggy One/One Lite once purchased cannot be cancelled or terminated during its effective period; if Swiggy cancels/modifies it, a prorated refund for full months remaining may apply except for misuse/fraud/terms violations.",
    "steps_merchant": [
      "Check the membership expiry in the Swiggy/Instamart app, as official terms do not allow mid-period cancellation.",
      "Do not renew after expiry if you want to stop.",
      "If bought with an order that is cancelled, the membership is cancelled and fee refunded per terms.",
      "Contact Swiggy support for account-specific help."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "zomato-gold",
    "name": "Zomato Gold",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://www.zomato.com/policies/terms-of-service",
    "support_email": "gold@zomato.com",
    "refund_policy": "Membership once purchased is non-transferable and non-refundable and is valid until the membership plan expires.",
    "steps_merchant": [
      "Check Gold plan expiry in the Zomato app, as official terms state no refund once purchased.",
      "Use Gold chat support in the Zomato app for membership queries.",
      "Or email gold@zomato.com for Gold queries.",
      "Do not renew after expiry if you want to stop."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "cult-fit",
    "name": "Cult.fit",
    "category": "Fitness",
    "difficulty": "Hard",
    "cancel_url": "https://support.cult.fit/support/solutions/articles/25000020725-can-i-cancel-my-cultpass-elite-and-get-a-refund-",
    "support_email": "hello@cult.fit.com",
    "refund_policy": "Cult.fit states there is no facility to cancel an active cultpass ELITE membership.",
    "steps_merchant": [
      "Check whether the plan is an active cultpass pack or a monthly auto-renewing subscription.",
      "For an active cultpass, contact Cult.fit support; the official help page says it cannot be cancelled.",
      "For monthly auto-renewal, cancel before the next billing date or cancel the renewal through the app store used for purchase.",
      "Keep the support reply or cancellation confirmation."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "healthifyme",
    "name": "HealthifyMe",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": "support@healthifyme.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Identify whether HealthifyMe, Google Play, or the Apple App Store billed the subscription.",
      "If billed directly, email HealthifyMe support from the registered account and request cancellation and written confirmation.",
      "If billed through an app store, cancel the subscription in that store's subscription settings.",
      "Check that auto-renewal is off before the next billing date."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "unacademy",
    "name": "Unacademy",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://unacademy.com/refund-policy",
    "support_email": "help@unacademy.com",
    "refund_policy": "Unacademy states online subscriptions cannot be changed or cancelled once paid and no refund will be provided.",
    "steps_merchant": [
      "Review the refund-policy page for the subscription type purchased.",
      "Email Unacademy support from the registered email with subscription and payment details.",
      "Ask specifically for auto-renewal to be stopped and for written confirmation.",
      "If billed through an app store, also cancel renewal in that store."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "physicswallah",
    "name": "PhysicsWallah (PW)",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.pw.live/contact-us",
    "support_email": "support@pw.live",
    "refund_policy": "PW terms checked state online batches/services are non-refundable, although a same-amount batch change may be requested within 10 days of a mistaken purchase; individual batch terms may differ.",
    "steps_merchant": [
      "Check the specific batch or course terms, because refund rules vary by product.",
      "Contact PW support by email with the registered mobile number, batch name, and payment details.",
      "Ask for cancellation or stopping of any future auto-debit and written confirmation.",
      "If billed through an app store, cancel renewal in that store as well."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "byjus",
    "name": "BYJU'S",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://byjus.com/byjus-updated-refund-policy/",
    "support_email": "cancellations@byjus.com",
    "refund_policy": "For covered Limited Offer Products, course fees are fully refundable within 14 days after delivery, activation, or orientation, with no refund after 14 days and no device-fee refund.",
    "steps_merchant": [
      "Check whether the product is covered by the refund policy and calculate the 14-day deadline.",
      "Email the cancellation request to the official cancellations address with order and registered-account details.",
      "Ask for written approval and the refund amount and timeline.",
      "Follow up by email if the approved refund is not received within the stated period."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "adobe-india",
    "name": "Adobe Creative Cloud India",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://helpx.adobe.com/in/account/individual/terms-policies-and-regulations/adobe-subscription-terms.html",
    "support_email": null,
    "refund_policy": "For most plans Adobe gives a full refund if cancelled within 14 days of initial purchase; after 14 days payment is generally non-refundable and an annual billed-monthly plan may incur a fee of 50% of the remaining contract balance.",
    "steps_merchant": [
      "Sign in to the Adobe account used for purchase.",
      "Open Plans and payment and select Manage plan for the relevant plan.",
      "Select Cancel your plan and continue through the cancellation screens.",
      "Review any refund or cancellation fee, confirm cancellation, and keep the confirmation."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "canva-india",
    "name": "Canva India",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://www.canva.com/help/cancel-canva-plan/",
    "support_email": null,
    "refund_policy": "Cancelling stops renewal and paid features remain available until the current billing period ends, after which the account continues on Canva Free.",
    "steps_merchant": [
      "Log in to the Canva account or team that holds the paid plan.",
      "Open the account profile menu and select Settings.",
      "Select Billing and then Cancel plan under the relevant plan.",
      "Follow the prompts to confirm and keep the confirmation email."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "microsoft-365-india",
    "name": "Microsoft 365 India",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.microsoft.com/en-us/topic/46e2634c-c64b-4c65-94b9-2cc9c960e91b",
    "support_email": null,
    "refund_policy": "Microsoft states not all cancellations result in a refund and refund eligibility for a subscription bought from Microsoft is checked during cancellation.",
    "steps_merchant": [
      "Sign in with the Microsoft account used to purchase Microsoft 365.",
      "Open Services and subscriptions and select Cancel subscription or Upgrade or Cancel.",
      "Review the cancellation page and select I don't want my subscription.",
      "Follow the remaining prompts and keep the confirmation."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "google-one-india",
    "name": "Google One India",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.google.com/googleone/answer/9056360",
    "support_email": null,
    "refund_policy": "In most countries or regions Google storage-plan purchases are non-refundable, and storage and benefits remain available until the end of the billing cycle after cancellation.",
    "steps_merchant": [
      "Open the Google One app with the account that holds the plan.",
      "Tap Menu, then Membership plans, then Manage plan.",
      "Tap Cancel membership.",
      "Tap Cancel Subscription and keep the confirmation."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "times-prime",
    "name": "Times Prime",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.timesprime.com/faq",
    "support_email": "support@timesprime.com",
    "refund_policy": "Times Prime describes its membership as non-refundable.",
    "steps_merchant": [
      "Log in to Times Prime with the registered mobile number or email.",
      "Open My Profile to disable auto-renewal.",
      "Confirm auto-renewal is off for the next membership period.",
      "Email Times Prime support if the option is unavailable and request written confirmation."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "jiocinema",
    "name": "JioCinema (now JioHotstar)",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://www.jiostar.com/press-release/jiohotstar-unveiling-infinite-possibilities/",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Note: JioStar announced on 14 February 2025 that JioCinema and Disney+ Hotstar came together as JioHotstar, with existing subscribers to transition to JioHotstar subscriptions.",
      "Open JioHotstar/My Account for the account that holds the plan and look for subscription/auto-renewal controls.",
      "Cancel auto-renewal there if billed directly; if billed by Apple/Google Play or bundled with a recharge, cancel/expire through that biller/partner.",
      "Keep confirmation and check any UPI/card mandate separately."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "airtel-xstream",
    "name": "Airtel Xstream Play Premium",
    "category": "Telecom",
    "difficulty": "Medium",
    "cancel_url": "https://www.airtelxstream.in/xstream-premium",
    "support_email": "121@in.airtel.com",
    "refund_policy": "Airtel Xstream states you can cancel Xstream Play Premium anytime through the Airtel Xstream Play app and access continues until the current subscription period ends.",
    "steps_merchant": [
      "Open the Airtel Xstream Play app (or Airtel Thanks app for Thanks/Digital Store subscriptions) and sign in with the Airtel number.",
      "Open your Xstream Play Premium / active subscription section.",
      "Select cancel/turn off auto-renewal and confirm.",
      "If no cancel option appears (bundled/partner plan), contact Airtel support via the app or 121@in.airtel.com."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "jio-postpaid",
    "name": "Jio Postpaid / Add-on Packs",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.jio.com/help/contact-us",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Open MyJio and sign in with the Jio postpaid number; check Mobile/My Plans for the active add-on/postpaid plan.",
      "For AutoPay, use Menu > JioPay > JioAutoPay in MyJio to modify/cancel the mandate, noting Jio states modification/cancellation takes effect from the upcoming debit trigger.",
      "For add-on/VAS or postpaid closure not removable in-app, raise it via MyJio > JioCare/Help & Support or call 199/198 as listed on Jio help pages.",
      "Clear outstanding/final dues and save the service-request/confirmation reference."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "vi-subscriptions",
    "name": "Vi (Vodafone Idea) Subscriptions",
    "category": "Telecom",
    "difficulty": "Medium",
    "cancel_url": "https://www.myvi.in/help-support/vi-customer-care-number",
    "support_email": "customercare@vodafoneidea.com",
    "refund_policy": "Vi's official care page lists refund of deposits after closure/termination of service within 45 days; subscription/VAS refund terms were not verified on that page.",
    "steps_merchant": [
      "For VAS, use Vi's listed VAS Deactivation number 155223 from your Vi number and follow the prompts/SMS instructions.",
      "Alternatively open the Vi App/website chat (Vic) or call 199 for requests / 198 for complaints.",
      "Ask for deactivation of the named subscription/add-on and a complaint/service reference.",
      "For postpaid closure, request termination via Vi Care/store/email and clear dues; Vi lists termination/closure requests within 7 working days."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "the-hindu",
    "name": "The Hindu Digital Subscription",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.thehindu.com/faq/",
    "support_email": "customersupport@thehindu.co.in",
    "refund_policy": "The Hindu FAQ states recurring-plan refunds are not applicable, other plans are refund-eligible only in the first 7 days, and cancelled recurring access continues till the end of the billing cycle with no refunds.",
    "steps_merchant": [
      "Check whether you are on a recurring plan; The Hindu FAQ says you can cancel anytime with no cancellation fees.",
      "Contact The Hindu at customersupport@thehindu.co.in to change/cancel, as directed in the FAQ.",
      "For a refund request, include transaction ID, registered mobile/email ID and reason in that email.",
      "Keep the confirmation; access, if applicable, runs to the end of the billing cycle."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "et-prime",
    "name": "Economic Times Prime",
    "category": "News",
    "difficulty": "Easy",
    "cancel_url": "https://buy.indiatimes.com/ET/not/plans",
    "support_email": "care@etprime.com",
    "refund_policy": "ET Prime's official plans page states there is no refund policy once the subscription is purchased, and auto-renewal can be cancelled from My Subscriptions.",
    "steps_merchant": [
      "Sign in to Economic Times/ET Prime with the subscribed account.",
      "Go to My Subscriptions.",
      "Cancel/turn off auto-renewal for the next scheduled payment and confirm.",
      "For queries, email care@etprime.com as listed on the official page."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "linkedin-premium-india",
    "name": "LinkedIn Premium India",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://www.linkedin.com/help/linkedin/answer/a551618",
    "support_email": null,
    "refund_policy": "LinkedIn Help states after cancellation your plan expires at the end of the current billing cycle and you should cancel at least one day before the next scheduled billing date to avoid another charge.",
    "steps_merchant": [
      "If you signed up directly through LinkedIn, cancel from the LinkedIn desktop website or LinkedIn mobile app on Android, per LinkedIn Help.",
      "If you bought on iOS mobile web, use LinkedIn on desktop because cancellation is not available in the iOS app.",
      "Complete the Premium subscription cancellation flow in your account/Admin Center and confirm.",
      "Cancel at least one day before the next billing date; use LinkedIn Help contact for billing issues."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "chatgpt-plus-india",
    "name": "ChatGPT Plus India",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription",
    "support_email": null,
    "refund_policy": "OpenAI states cancelling stops future renewals, does not automatically refund previous charges, and paid features normally remain until the end of the current billing period.",
    "steps_merchant": [
      "Cancel through the platform where you purchased: chatgpt.com, Apple App Store, or Google Play.",
      "For chatgpt.com: sign in, open account menu > Settings > Billing, then under Cancel plan select Cancel.",
      "Cancel at least 24 hours before the next billing date to avoid the next charge.",
      "Confirm the subscription is no longer set to renew on the billing platform."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "amazon-music-india",
    "name": "Amazon Music Unlimited India",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://www.amazon.com/gp/help/customer/display.html?nodeId=GCRZL3F2UZMNP3T3",
    "support_email": null,
    "refund_policy": "Amazon's help page states you can use Amazon Music Unlimited until your plan ends, and Apple/Google Play/mobile-provider sign-ups must cancel/request refunds through that provider under its policies.",
    "steps_merchant": [
      "If you signed up through Amazon, go to Your Amazon Music Settings.",
      "Go to the Amazon Music Unlimited section.",
      "Select Cancel in your Subscription Renewal details.",
      "Confirm the cancellation; if billed by Apple/Google Play/carrier, cancel with that provider instead."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "audible-india",
    "name": "Audible India",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://www.audible.in/legal/conditions-of-use",
    "support_email": null,
    "refund_policy": "Audible India Conditions state if you cancel membership/subscription you will not receive a refund of fees already paid, member benefits terminate on cancellation, and purchased-content access is not terminated.",
    "steps_merchant": [
      "Use unused credits before cancelling, as Audible states credits expire immediately upon cancellation/termination unless used prior.",
      "Visit your Account Details page on Audible.in.",
      "Adjust membership settings/subscription preferences to cancel/disable automatic renewal, or contact Audible Customer Service.",
      "Keep confirmation; purchased titles remain accessible per the Conditions."
    ],
    "last_verified": "2026-12-28"
  },
  {
    "id": "adda247-mahapack",
    "name": "Adda247 Courses/MahaPacks",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://supportdesk.adda247.com/browse-faqs/Live%20Class/I%20want%20to%20cancel%20my%20subscription",
    "support_email": null,
    "refund_policy": "All purchases including Live Classes, Video Courses, Test Series, Ebooks, Books, MahaPacks and Degree Programs are final and non-refundable per support desk.",
    "steps_merchant": [
      "Check your course/MahaPack validity in your Adda247 account",
      "Do not renew or repurchase at expiry",
      "Revoke any UPI/card AutoPay mandate in your payment app if set up",
      "Use Adda247 support desk for account-specific queries"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://www.aha.video/faq.html",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "aha",
    "last_verified": "2026-12-29",
    "name": "Aha",
    "refund_policy": "Official FAQ says cancelling stops future renewals and access continues until the current renewal date; cancel at least 48 hours before renewal to avoid a charge already initiated.",
    "steps_merchant": [
      "Sign in and go to My Aha > Account Details > Plans & Purchases.",
      "For UPI/card plans, open subscription details and tap cancel subscription.",
      "Confirm and verify status under Plans & Purchases.",
      "If billed via Apple, Amazon or Google Play, cancel with that biller instead."
    ],
    "support_email": "support@aha.video"
  },
  {
    "cancel_url": null,
    "category": "OTT",
    "difficulty": "Medium",
    "id": "altbalaji",
    "last_verified": "2026-12-29",
    "name": "ALTBalaji (ALTT)",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the ALTT/ALTBalaji app or website with the subscribed account.",
      "Open profile/account and subscription settings.",
      "Cancel auto-renewal and confirm.",
      "If billed via Google Play or Apple, cancel in that store's subscriptions instead."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://support.apple.com/en-asia/118398",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "apple-tv-plus-india",
    "last_verified": "2026-12-29",
    "name": "Apple TV+ India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Go to tv.apple.com and sign in with the paying Apple Account.",
      "Open account icon > Settings > Subscriptions > Manage.",
      "Choose Cancel Subscription and confirm.",
      "If billed via Google Play or Amazon, cancel only through that biller."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "SaaS",
    "difficulty": "Medium",
    "id": "asana",
    "last_verified": "2026-12-29",
    "name": "Asana",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Billing owner/admin/super admin clicks profile photo",
      "Select Admin console > Billing tab",
      "Under Plan details select Cancel plan",
      "Confirm; manually invoiced plans use Contact support/billing"
    ],
    "support_email": null
  },
  {
    "id": "bharatmatrimony-membership",
    "name": "BharatMatrimony Membership",
    "category": "Matrimony",
    "difficulty": "Hard",
    "cancel_url": "https://m.bharatmatrimony.com/mobwap/registration/terms.php",
    "support_email": "helpdesk@bharatmatrimony.com",
    "refund_policy": "Membership/renewal/auto-renewal payments are treated as non-refundable in the terms; a separate money-back guarantee applies only to specified Classic memberships if conditions are met.",
    "steps_merchant": [
      "Check membership plan and expiry in your account",
      "Turn off auto-renewal if enabled and revoke any payment mandate",
      "For guarantee claims, contact helpdesk with account details",
      "Let membership expire without renewal"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "bigbasket-bbstar",
    "name": "BigBasket bbStar",
    "category": "Delivery",
    "difficulty": "Medium",
    "cancel_url": "https://www.bigbasket.com/bbstar/",
    "support_email": "customerservice@bigbasket.com",
    "refund_policy": "Cancel within first 15 days; fee credited back to bbwallet and any cashback availed is reverted. No cancellation after 15 days.",
    "steps_merchant": [
      "Check your bbStar membership start date",
      "If within 15 days, request cancellation from your bigbasket account/membership section or customer care",
      "Confirm the fee is credited to bbwallet",
      "If past 15 days, let the membership expire and do not renew"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://support.bookmyshow.com/support/solutions/articles/4000190567-can-i-cancel-my-bookmyshow-stream-transaction-and-get-a-refund-",
    "category": "OTT",
    "difficulty": "Hard",
    "id": "bookmyshow-stream",
    "last_verified": "2026-12-29",
    "name": "BookMyShow Stream",
    "refund_policy": "Official support says BookMyShow Stream bought/rented movie purchases cannot be cancelled or refunded.",
    "steps_merchant": [
      "Note Stream is rent/buy per title, not a recurring subscription to auto-renew.",
      "Sign in to BookMyShow and check Your Orders/Stream Library for the purchase.",
      "Do not expect a cancel auto-renew option for a Stream transaction.",
      "For playback issues, use BookMyShow live chat/support."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Fitness",
    "difficulty": "Easy",
    "id": "calm",
    "last_verified": "2026-12-29",
    "name": "Calm",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Identify where purchased: Calm.com, Apple or Google Play",
      "Web: log in, profile icon > Settings > Manage Subscription",
      "Click Cancel Subscription and follow prompts",
      "App purchases cancel in Apple/Google Play subscriptions"
    ],
    "support_email": null
  },
  {
    "id": "coding-ninjas-courses",
    "name": "Coding Ninjas Courses",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.codingninjas.com/policy/pricing-and-refund.pdf",
    "support_email": "refund@codingninjas.com",
    "refund_policy": "100% refund only within the stated window: 7 days of batch start for Job Bootcamp/Certification, 14 days for TechVarsity (first semester); after that fees are non-refundable. Refunds processed within 25 working days.",
    "steps_merchant": [
      "Check your batch start date and offering type",
      "Email refund@codingninjas.com within the window with subject including your registered email id",
      "Keep proof the email was received in time",
      "If on a loan, confirm loan cancellation separately"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "country-delight-vip",
    "name": "Country Delight VIP Membership",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://countrydelight.in/app/faq?page=membership",
    "support_email": "info@countrydelight.in",
    "refund_policy": "Membership cannot be cancelled once enrolled; savings/money-back guarantee terms apply only as stated in the app/FAQ, with auto-renewal conditions.",
    "steps_merchant": [
      "Open the Country Delight app and check VIP membership details",
      "Go to Menu > Account & Preferences to stop auto-renewal of membership",
      "Separately disable wallet Autopay in account settings if enabled",
      "Let the current membership run to expiry"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://www.coursera.support/s/article/learner-000001189",
    "category": "EdTech",
    "difficulty": "Easy",
    "id": "coursera-plus",
    "last_verified": "2026-12-29",
    "name": "Coursera Plus",
    "refund_policy": "Canceling will not refund past payments but stops future payments.",
    "steps_merchant": [
      "Log in to Coursera.org if subscribed on web",
      "Go to Purchases > Subscriptions tab",
      "Find Coursera Plus",
      "Click Cancel subscription; app purchases cancel via Apple/Google Play"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "OTT",
    "difficulty": "Medium",
    "id": "crunchyroll-india",
    "last_verified": "2026-12-29",
    "name": "Crunchyroll India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in at Crunchyroll website and open profile > Settings > Membership Info to see biller.",
      "If billed directly, choose Cancel Subscription and finish cancellation prompts.",
      "Confirm membership shows an end date.",
      "If billed via Apple, Google Play, Amazon or PlayStation, cancel with that biller."
    ],
    "support_email": null
  },
  {
    "id": "cuemath-program",
    "name": "Cuemath Program",
    "category": "EdTech",
    "difficulty": "Medium",
    "cancel_url": "https://www.cuemath.com/refund-policy/",
    "support_email": null,
    "refund_policy": "Pro-rata refund for eligible unused classes; request at least 15 days before 12 months from invoice date; attended/missed/lapsed classes and payment/EMI/tax charges are not refundable; processed within 15 business days after confirmation.",
    "steps_merchant": [
      "Check invoice date and remaining unused classes",
      "In the Cuemath app, submit a request via Get Support under Account",
      "Confirm the pro-rata calculation and deductions",
      "Coordinate EMI foreclosure with your bank/lender separately if applicable"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://support.discord.com/hc/en-us/articles/19580873036695-How-to-Cancel-your-Nitro-Subscription",
    "category": "Gaming",
    "difficulty": "Easy",
    "id": "discord-nitro",
    "last_verified": "2026-12-29",
    "name": "Discord Nitro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Cancel on the same device type used for purchase.",
      "Desktop/browser: User Settings cogwheel > Subscriptions > Cancel on Nitro banner.",
      "Mobile: avatar > cogwheel > Billing Settings > Manage Nitro > cancel.",
      "Alternatively cancel Apple/Google Play billed subscriptions in device store settings; access ends at period end."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "OTT",
    "difficulty": "Hard",
    "id": "discovery-plus-india",
    "last_verified": "2026-12-29",
    "name": "Discovery+ India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Check who billed you: Discovery+, Google Play, Apple, Amazon or a partner platform.",
      "Sign in to that biller and open subscription settings.",
      "Cancel auto-renewal and confirm the end date.",
      "Keep payment receipts if a refund for unused annual time is due."
    ],
    "support_email": null
  },
  {
    "id": "dish-tv",
    "name": "Dish TV DTH",
    "category": "Telecom",
    "difficulty": "Medium",
    "cancel_url": "https://www.dishtv.in/terms-and-conditions.html",
    "support_email": null,
    "refund_policy": "AutoPay mandate can be cancelled/withdrawn through Dish TV's mechanism, but cancelling AutoPay does not automatically cancel the subscription; amounts due up to subscription cancellation remain payable.",
    "steps_merchant": [
      "Cancel/withdraw the AutoPay mandate through Dish TV's mechanism or your payment app",
      "Separately request subscription disconnection from Dish TV customer care",
      "Confirm dues and effective disconnection date",
      "Keep the request reference"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://razorpay.docubay.com/support",
    "category": "OTT",
    "difficulty": "Hard",
    "id": "docubay",
    "last_verified": "2026-12-29",
    "name": "DocuBay",
    "refund_policy": "Official support says DocuBay does not have a refund policy and a one-time membership once availed cannot be refunded.",
    "steps_merchant": [
      "Check payment mode first, as cancellation route depends on it.",
      "Google Play/Apple: cancel in store subscriptions.",
      "Card/Paytm/MI TV/Amazon Pay: email contact@docubay.com at least 72 working hours before end date per official support.",
      "Confirm cancellation; uninstalling app does not cancel membership."
    ],
    "support_email": "contact@docubay.com"
  },
  {
    "cancel_url": "https://help.dropbox.com/plans/cancel-family-plan",
    "category": "Cloud",
    "difficulty": "Easy",
    "id": "dropbox",
    "last_verified": "2026-12-29",
    "name": "Dropbox",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Log in to dropbox.com",
      "Click avatar in bottom-left > Manage account",
      "Click Cancel plan at bottom of page",
      "Select reason and click Continue canceling"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://en.duolingo.com/help/cancel-my-super-duolingo-subscription",
    "category": "EdTech",
    "difficulty": "Easy",
    "id": "duolingo-super",
    "last_verified": "2026-12-29",
    "name": "Duolingo Super",
    "refund_policy": "Canceling will not retroactively refund payments and prior fees cannot be prorated.",
    "steps_merchant": [
      "Cancel where you subscribed; deleting app/account does not cancel",
      "Web: sign in, profile picture > Settings",
      "Select Super Duolingo",
      "Select Cancel subscription and confirm; app purchases confirm in App Store/Google Play"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://help.ea.com/en/articles/ea-account/how-to-cancel-ea-play/",
    "category": "Gaming",
    "difficulty": "Medium",
    "id": "ea-play",
    "last_verified": "2026-12-29",
    "name": "EA Play",
    "refund_policy": "Official EA help says EA Play memberships are not refundable, with some exceptions such as upgrading to EA Play Pro on EA app.",
    "steps_merchant": [
      "For EA app PC membership, sign in to EA Account.",
      "Open Subscriptions and Memberships / Your membership and select Cancel membership.",
      "Confirm Cancel membership again on the page that opens.",
      "If joined via PlayStation, Xbox, Steam or Epic, cancel through that platform."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://erosnow.com/helpcenter",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "eros-now",
    "last_verified": "2026-12-29",
    "name": "Eros Now",
    "refund_policy": "Official help centre says no refund for remainder of billing period and subscription remains active until period end.",
    "steps_merchant": [
      "Sign in on ErosNow.com and open Account Settings from top right.",
      "Click Subscriptions, then Cancel Subscription.",
      "Follow confirmation instructions and keep email confirmation.",
      "If subscribed via iPhone/iPad/Apple TV or Android, manage via Apple/Google Play instead."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "expressvpn",
    "last_verified": "2026-12-29",
    "name": "ExpressVPN",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Cannot cancel inside app; use browser or app store",
      "Go to My subscription and log in",
      "Click Cancel subscription below Automatic renewal",
      "Follow prompts; app-store purchases cancel in that store"
    ],
    "support_email": null
  },
  {
    "id": "fittr-coaching",
    "name": "FITTR Coaching Plans",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": "https://www.fittr.com/return-refund-policy/",
    "support_email": "support@fittr.com",
    "refund_policy": "Only 6/12/24-week coaching packages are refund-eligible within 30 days of purchase, one-time per user, with deductions (e.g. Rs 500 for 12/24-week transformation, Rs 1,000 for couple packs); many other packages are non-refundable.",
    "steps_merchant": [
      "Check your plan type and purchase date against the 30-day window",
      "Raise a support ticket or email FITTR support requesting refund/coach change",
      "Share order/account details requested by support",
      "Confirm deduction and refund timeline in writing"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "flipkart-black",
    "name": "Flipkart BLACK (Plus/VIP successor)",
    "category": "Shopping",
    "difficulty": "Hard",
    "cancel_url": "https://www.flipkart.com/pages/fk-black-faq",
    "support_email": null,
    "refund_policy": "Membership cannot be cancelled post-purchase; fee is non-refundable and non-cancellable. Bundled YouTube Premium expires with BLACK validity.",
    "steps_merchant": [
      "Check BLACK validity in My Account on Flipkart",
      "Do not extend/renew when the pack ends",
      "For queries, use the priority Help Center in My Account",
      "Let bundled benefits expire at end of validity"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "freshtohome-purple",
    "name": "FreshToHome Purple",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://static.freshtohome.com/fth-purple/tnc.html",
    "support_email": "customercare@freshtohome.com",
    "refund_policy": "No refunds for unused membership benefits or any portion of the subscription fee; membership cannot be paused or cancelled mid-term and auto-expires unless renewed.",
    "steps_merchant": [
      "Check your Purple plan period (30/90/180 days) in your account",
      "Do not renew when the plan expires",
      "Use Purple Cash before its 30-day validity ends",
      "Contact customer care for account queries"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://gaana.com/subscribe/buy-gaana-plus",
    "category": "Music",
    "difficulty": "Easy",
    "id": "gaana-plus",
    "last_verified": "2026-12-29",
    "name": "Gaana Plus",
    "refund_policy": "Official Gaana page says subscription purchases/renewals are not refundable and benefits continue for the rest of the billing cycle after cancelling renewal.",
    "steps_merchant": [
      "Sign in to Gaana app and go to Settings > Profile.",
      "Open the subscription page and toggle off auto-renewal.",
      "Confirm and check the expiry date.",
      "If billed via Google Play or Apple, cancel in that store instead."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://docs.github.com/en/copilot/managing-copilot/managing-copilot-as-an-individual-subscriber/managing-your-copilot-subscription/modifying-your-copilot-subscription-as-an-individual-user",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "github-copilot",
    "last_verified": "2026-12-29",
    "name": "GitHub Copilot/Pro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Click profile picture > Settings",
      "Go to Billing & licensing > Licensing (or Plans and usage)",
      "In GitHub Copilot section open Manage subscription > Cancel subscription",
      "Select Cancel Copilot Pro/Pro+/Max"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://knowledge.workspace.google.com/admin/billing/cancel-google-workspace-for-gmail-accounts",
    "category": "SaaS",
    "difficulty": "Medium",
    "id": "google-workspace",
    "last_verified": "2026-12-29",
    "name": "Google Workspace",
    "refund_policy": "If funds remain after canceling, contact Google to request a refund; Annual/Fixed-Term plans are charged the remaining contract balance.",
    "steps_merchant": [
      "Export/save data first",
      "In Google Admin console go to Menu > Billing > Subscriptions",
      "Click subscription > More > Cancel Subscription",
      "Select reason, Continue to cancel, then Cancel My Subscription"
    ],
    "support_email": null
  },
  {
    "id": "goqii-subscription",
    "name": "GOQii Subscription",
    "category": "Fitness",
    "difficulty": "Easy",
    "cancel_url": "https://goqii.com/in-en/terms",
    "support_email": "renewals@goqii.com",
    "refund_policy": "Cancel anytime; access continues to end of paid period. Annual plans cancelled within 30 days with no coaching sessions used may get pro-rata refund less 10% admin fee within 14 working days; after 30 days no refund.",
    "steps_merchant": [
      "In the GOQii app go to Settings > Subscription > Cancel",
      "Alternatively email renewals@goqii.com to cancel",
      "Confirm you will not be charged for the next cycle",
      "Export your data within 30 days after cancellation if needed"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://support.grammarly.com/hc/en-us/articles/115000090172-How-to-cancel-your-subscription",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "grammarly",
    "last_verified": "2026-12-29",
    "name": "Grammarly",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in and click Account tab",
      "Click Your account > Subscription",
      "Click Cancel Subscription at bottom",
      "Click Continue, choose reason, click Cancel Subscription"
    ],
    "support_email": null
  },
  {
    "id": "great-learning-academy-pro-plus",
    "name": "Great Learning Academy Pro+",
    "category": "EdTech",
    "difficulty": "Medium",
    "cancel_url": "https://www.mygreatlearning.com/terms",
    "support_email": "info@mygreatlearning.com",
    "refund_policy": "Academy Pro+ fees are payable in advance and non-refundable; subscription auto-renews monthly unless cancelled on the Manage Subscription Page before the next billing cycle. Other programs follow offer-letter terms.",
    "steps_merchant": [
      "Log in to your Great Learning account",
      "Open the Manage Subscription Page",
      "Cancel before the next monthly billing cycle starts",
      "Save the cancellation confirmation"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Hard",
    "id": "groww",
    "last_verified": "2026-12-29",
    "name": "Groww",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sell holdings and square off positions",
      "Open Groww demat closure flow in app/help",
      "Click NEXT",
      "Confirm with Accept and Continue and complete verification"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://help.headspace.com/hc/en-us/articles/115008364988-How-do-I-cancel-my-subscription",
    "category": "Fitness",
    "difficulty": "Easy",
    "id": "headspace",
    "last_verified": "2026-12-29",
    "name": "Headspace",
    "refund_policy": "Subscriptions purchased directly through Headspace.com are stated non-refundable, with case-by-case review for special circumstances.",
    "steps_merchant": [
      "If bought on website, log in via browser not app",
      "Visit subscription manage page from official help link",
      "Click CANCEL MEMBERSHIP",
      "If button missing, email support; app purchases cancel in Apple/Google Play"
    ],
    "support_email": "help@headspace.com"
  },
  {
    "cancel_url": "https://help.hoichoi.tv/",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "hoichoi",
    "last_verified": "2026-12-29",
    "name": "Hoichoi",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Hoichoi and open account/subscription settings.",
      "Choose cancel subscription or turn off auto-renewal.",
      "Confirm cancellation and check the end date.",
      "If billed via Google Play or Apple, cancel in that store instead."
    ],
    "support_email": "support@hoichoi.tv"
  },
  {
    "cancel_url": "https://support.hungama.com/portal/en/kb/articles/how-do-i-stop-my-subscription-from-hungama-ott-app",
    "category": "Music",
    "difficulty": "Easy",
    "id": "hungama-music",
    "last_verified": "2026-12-29",
    "name": "Hungama Music",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Hungama app and open profile at top right.",
      "Select Manage my Subscription.",
      "Choose stop/cancel subscription and confirm.",
      "If billed via Google Play or Apple iTunes, cancel auto-renewal in that store instead."
    ],
    "support_email": "support@hungama.com"
  },
  {
    "cancel_url": "https://support.apple.com/en-am/108318?device-type=mac",
    "category": "Cloud",
    "difficulty": "Easy",
    "id": "icloud-plus",
    "last_verified": "2026-12-29",
    "name": "iCloud+ India",
    "refund_policy": "Partial refunds are available where required by law; contact Apple within 14 days of a recent plan change for a refund.",
    "steps_merchant": [
      "On iPhone/iPad open Settings and tap your name",
      "Tap Subscriptions > iCloud+ under Active",
      "Tap Cancel Subscription",
      "Confirm; change applies after current billing period"
    ],
    "support_email": null
  },
  {
    "id": "jeevansathi-membership",
    "name": "Jeevansathi Membership",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://www.jeevansathi.com/refund-and-cancellation-policy",
    "support_email": "help@jeevansathi.com",
    "refund_policy": "30-day refund guarantee for eligible first-time main-plan subscribers if no interest acceptance is received and conditions are met; approved refunds usually processed in 10-14 business days.",
    "steps_merchant": [
      "In app/website: menu > Account & Settings > Manage Membership > Cancel renewal",
      "Alternatively cancel the mandate in your UPI app or via SI Hub for cards",
      "For refund-guarantee claims, contact support within the specified time",
      "Confirm no future auto-debits will be processed"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "jiofiber",
    "name": "JioFiber/JioHome",
    "category": "Telecom",
    "difficulty": "Medium",
    "cancel_url": "https://www.jio.com/selfcare/erefund/",
    "support_email": null,
    "refund_policy": "Security deposit is refundable after device return and account closure; Jio states refunds via NEFT and process may take up to 60 days from cancellation request.",
    "steps_merchant": [
      "Raise a disconnection/cancellation request through MyJio or JioFiber Care",
      "Return router, set-top box, adapters and cables in working condition",
      "Claim refundable amounts on Jio e-refund if eligible",
      "Track disconnection and refund status in MyJio"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://help.jiosaavn.com/hc/en-us/articles/360020522171-How-do-I-cancel-my-subscription",
    "category": "Music",
    "difficulty": "Easy",
    "id": "jiosaavn-pro",
    "last_verified": "2026-12-29",
    "name": "JioSaavn Pro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Open JioSaavn app and go to Settings > Manage Plan > Change Plan.",
      "Select No Plan/Free Plan and confirm cancellation.",
      "On web, use profile > Account Settings > Subscriptions > Cancel.",
      "If billed via Google Play or Apple, also deactivate in that store; turn off at least 24 hours before period end."
    ],
    "support_email": null
  },
  {
    "id": "licious-infiniti",
    "name": "Licious Infiniti",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://www.licious.in/infiniti-tnc",
    "support_email": "talktous@licious.com",
    "refund_policy": "Subscriptions are non-transferable and non-refundable; no refunds for terminated/suspended subscriptions due to violations.",
    "steps_merchant": [
      "Check your Infiniti plan validity in the Licious app",
      "Do not select a renewal plan when it expires",
      "Use any Licious Cash within the subscription period or up to 30 days after expiry",
      "Contact Licious support for account-specific queries"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://lionsgateplay.com/en/contact",
    "category": "OTT",
    "difficulty": "Medium",
    "id": "lionsgate-play-india",
    "last_verified": "2026-12-29",
    "name": "Lionsgate Play India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Lionsgate Play and open account/subscription settings.",
      "Choose cancel or turn off auto-renewal and confirm.",
      "Use the official contact page if no cancel option is shown.",
      "If billed via Google Play, Apple or Amazon, cancel with that biller instead."
    ],
    "support_email": null
  },
  {
    "id": "makemytrip-double-black",
    "name": "MakeMyTrip Double Black",
    "category": "Travel",
    "difficulty": "Hard",
    "cancel_url": "https://promos.makemytrip.com/doubleblack-faqs1.html",
    "support_email": null,
    "refund_policy": "Membership cancellation is not allowed during the 1-year program period; booking-cancellation refunds under the program go to My Cash/MyWallet subject to caps and eligibility.",
    "steps_merchant": [
      "Check your Double Black enrolment/expiry date in your MakeMyTrip account",
      "Do not renew the program after the 1-year period",
      "Use eligible free-cancellation benefits before expiry if needed",
      "Contact MakeMyTrip support through the app/website for account queries"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": null,
    "category": "News",
    "difficulty": "Medium",
    "id": "mint-premium",
    "last_verified": "2026-12-29",
    "name": "Mint Premium",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Mint/Livemint account used for subscription",
      "Open account/subscription settings",
      "Turn off auto-renew/cancel renewal if shown",
      "If bought via app store, cancel in Apple/Google Play subscriptions"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Medium",
    "id": "moneycontrol-pro",
    "last_verified": "2026-12-29",
    "name": "Moneycontrol Pro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Log in on Moneycontrol website/app with Pro account",
      "Open profile/user icon > My PRO or My Subscription",
      "Choose Cancel Membership to stop auto-renewal",
      "Confirm before renewal date shown in account"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "OTT",
    "difficulty": "Medium",
    "id": "mubi-india",
    "last_verified": "2026-12-29",
    "name": "MUBI India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to MUBI website and open Settings > Subscription.",
      "Choose cancel subscription/membership and confirm through prompts.",
      "Check access end date in subscription settings.",
      "If billed via Apple, Google Play, Roku or Amazon, cancel with that biller."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://support.mxplayer.in/support/solutions/articles/43000785964-do-i-need-to-cancel-my-membership-manually-",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "mx-player",
    "last_verified": "2026-12-29",
    "name": "MX Player",
    "refund_policy": "Official help says auto-renewal was deactivated and prorated refunds apply for membership validity beyond the June 2026 discontinuation dates.",
    "steps_merchant": [
      "Sign in to MX Player and open My Account > My Memberships to check status.",
      "Official help says no manual cancellation is required as auto-renewal was deactivated.",
      "If billed via Apple, check Apple subscriptions for confirmation.",
      "Keep any refund or membership confirmation for reference."
    ],
    "support_email": "support@mxplayer.in"
  },
  {
    "id": "naukri-fastforward",
    "name": "Naukri FastForward",
    "category": "Jobs",
    "difficulty": "Hard",
    "cancel_url": "https://resume.naukri.com/frequently-asked-questions-faq/category/general/existing-customers/",
    "support_email": "service@naukri.com",
    "refund_policy": "Naukri states it does not refund FastForward payments; service concerns are handled by customer care.",
    "steps_merchant": [
      "Log in and check My Paid Services for service status/expiry",
      "Do not renew the paid service at expiry",
      "Revoke any AutoPay mandate in your payment app if set up",
      "Contact FastForward customer care for service concerns"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://support.nintendo.com/my/nso/cancellation/index.html",
    "category": "Gaming",
    "difficulty": "Medium",
    "id": "nintendo-switch-online",
    "last_verified": "2026-12-29",
    "name": "Nintendo Switch Online",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Use the Nintendo Account that bought the membership.",
      "On console, open Nintendo eShop, select user icon, then Cancel Automatic Renewal in Nintendo Switch Online section.",
      "Or sign in to Nintendo Account website, select Nintendo Switch Online, then Cancel your Pass by Turning Off Auto-Renewal.",
      "Disable at least 48 hours before expiration; access continues until expiration."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://nordvpn.com/blog/nordvpn-cancellation-and-refund-process/",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "nordvpn",
    "last_verified": "2026-12-29",
    "name": "NordVPN",
    "refund_policy": "30-day money-back guarantee applies only to initial auto-renewal purchase directly from official website, not renewals.",
    "steps_merchant": [
      "Log in to Nord Account",
      "Click Billing in left menu",
      "Click Cancel in Auto-renewal section",
      "Click Cancel auto-renewal; app-store purchases cancel in that store"
    ],
    "support_email": "support@nordvpn.com"
  },
  {
    "cancel_url": "https://www.notion.com/en-gb/help/upgrade-or-downgrade-your-plan",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "notion",
    "last_verified": "2026-12-29",
    "name": "Notion",
    "refund_policy": "Full refund if you downgrade within 3 days of monthly signup or 30 days of annual signup.",
    "steps_merchant": [
      "Open Notion on desktop or web in the paid workspace",
      "Go to Settings > Billing > Change plan",
      "Select Free plan and click Continue",
      "Give feedback and click Downgrade"
    ],
    "support_email": null
  },
  {
    "id": "oliveboard-edge",
    "name": "Oliveboard Edge/Subscriptions",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.oliveboard.in/terms/",
    "support_email": "support@oliveboard.in",
    "refund_policy": "All payments are final and non-refundable, except discretionary consideration for duplicate payment or technical failure preventing access, requested in writing within 72 hours with no more than 10% content accessed.",
    "steps_merchant": [
      "Check subscription expiry in your Oliveboard account",
      "For duplicate/technical-failure cases, email support within 72 hours of purchase",
      "Do not renew at expiry",
      "Revoke any AutoPay mandate in your payment app if set up"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://www.perplexity.ai/help-center/en/articles/10354283-cancel-a-subscription",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "perplexity-pro",
    "last_verified": "2026-12-29",
    "name": "Perplexity Pro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Cancel on platform where bought",
      "Web: All settings > Account",
      "Under Your subscription click Manage",
      "Click Manage drop-down > Cancel subscription and decline offer if shown"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://www.playstation.com/en-ae/support/store/cancel-ps-store-subscription/",
    "category": "Gaming",
    "difficulty": "Easy",
    "id": "playstation-plus-india",
    "last_verified": "2026-12-29",
    "name": "PlayStation Plus India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to PlayStation Account Management on web.",
      "Select Subscription, then Cancel below PlayStation Plus.",
      "Or on PS5: Settings > Users and Accounts > Account > Payment and Subscriptions > Subscriptions.",
      "Confirm; official page says it deactivates from next payment date."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "proton-vpn",
    "last_verified": "2026-12-29",
    "name": "Proton VPN/Proton Unlimited",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Proton account",
      "Select Subscription in sidebar",
      "Scroll to Cancel subscription > Continue",
      "Confirm Cancel subscription, select reason and Submit"
    ],
    "support_email": null
  },
  {
    "id": "scaler-programs",
    "name": "Scaler Programs",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://fp.scaler.com/terms",
    "support_email": "refund@scaler.com",
    "refund_policy": "Refund only if requested within 14 days from the first class (meet-and-greet); no refunds after the refund window, and third-party financing payments remain the customer's responsibility.",
    "steps_merchant": [
      "Check your first class date against the 14-day window",
      "Email refund@scaler.com within the window to opt out",
      "Provide bank details/documents requested for NEFT/IMPS/RTGS refund",
      "If financed, confirm lender obligations separately"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "shaadi-premium",
    "name": "Shaadi.com Premium Membership",
    "category": "Matrimony",
    "difficulty": "Hard",
    "cancel_url": "https://www.shaadi.com/info/customer-relations/faq/payments",
    "support_email": null,
    "refund_policy": "Membership fees are generally not refunded, with exceptions at management discretion; a separate 30-day money-back guarantee applies only if its conditions are met.",
    "steps_merchant": [
      "Check membership type, expiry and auto-renew status in your account",
      "Unsubscribe from auto-renewal via the website unsubscribe link or customer service",
      "If claiming the 30-day guarantee, contact support with proof conditions were met",
      "Confirm premium access end date in writing"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://pro.shemaroome.com/faq",
    "category": "OTT",
    "difficulty": "Easy",
    "id": "shemaroome",
    "last_verified": "2026-12-29",
    "name": "ShemarooMe",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to ShemarooMe and tap profile icon.",
      "Go to Account details > View active plans > Unsubscribe.",
      "Select reason and confirm unsubscribe.",
      "If billed via Google Play or iTunes/Apple, cancel in that store instead."
    ],
    "support_email": null
  },
  {
    "id": "simplilearn-courses",
    "name": "Simplilearn Courses",
    "category": "EdTech",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Official course pages state a 7-day money-back guarantee: send a refund request via email within 7 days of purchase for 100% refund, subject to course terms.",
    "steps_merchant": [
      "Check purchase date against the 7-day window",
      "Send a refund request via email as directed on your course page/support channel",
      "Include order and registered account details",
      "Confirm eligibility and timeline in writing"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://slack.com/intl/en-au/help/articles/48764458651795-Change-or-cancel-your-paid-Slack-subscription",
    "category": "SaaS",
    "difficulty": "Medium",
    "id": "slack",
    "last_verified": "2026-12-29",
    "name": "Slack",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "On desktop click Admin or workspace name",
      "Select Manage billing > Overview > Change subscription details",
      "Select Downgrade to Free and choose timing",
      "Continue to checkout, review, click Downgrade Slack"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Medium",
    "id": "smallcase",
    "last_verified": "2026-12-29",
    "name": "smallcase",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Open smallcase app/partner platform",
      "Go to Subscriptions section/dashboard",
      "Select fee-based smallcase subscription",
      "Cancel/turn off auto-renewal; eMandate may require email request per official page"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://www.sunnxt.com/faq",
    "category": "OTT",
    "difficulty": "Medium",
    "id": "sun-nxt",
    "last_verified": "2026-12-29",
    "name": "Sun NXT",
    "refund_policy": "Official FAQ says none of its plans are refundable.",
    "steps_merchant": [
      "Sign in to Sun NXT and check your plan and renewal date in account settings.",
      "Send a cancellation request at least 72 hours before renewal as stated in the official FAQ.",
      "Confirm cancellation in writing from support.",
      "If billed via Apple/Google Play in-app purchase, cancel in that store instead."
    ],
    "support_email": "contact@sunnxt.com"
  },
  {
    "cancel_url": "https://www.tataplay.com/binge/tata-play-binge-prime",
    "category": "OTT",
    "difficulty": "Medium",
    "id": "tata-play-binge",
    "last_verified": "2026-12-29",
    "name": "Tata Play Binge",
    "refund_policy": "Official FAQ says cancellation is effective after expiry of the monthly active plan; refund rule not verified on the page checked.",
    "steps_merchant": [
      "Sign in to Tata Play Binge app with registered mobile number/OTP.",
      "Open account/my plan/manage subscription.",
      "Choose cancel plan/subscription and confirm.",
      "Alternatively cancel via Tata Play WhatsApp/customer care; if billed via Google Play, cancel there."
    ],
    "support_email": "help@tataplay.com"
  },
  {
    "id": "tata-play-dth",
    "name": "Tata Play DTH",
    "category": "Telecom",
    "difficulty": "Medium",
    "cancel_url": "https://www.tataplay.com/dth/tnc/refund-policy-terms-conditions",
    "support_email": "help@tataplay.com",
    "refund_policy": "Refund of unutilised account balance on cancellation, subject to lock-in/minimum period and deductions; processed by NEFT within 20 business days after documents and CPE return if applicable.",
    "steps_merchant": [
      "Place a cancellation request via helpline, email, or chat on tataplay.com/dth/help",
      "Return rental/entrustment CPE if applicable",
      "Submit cancelled cheque copy for NEFT refund",
      "Confirm final balance and refund timeline"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "testbook-pass",
    "name": "Testbook Pass",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Testbook Pass purchases are final and non-refundable; plan cannot be changed or cancelled after purchase. Autopay mandates can be cancelled/paused in the UPI app.",
    "steps_merchant": [
      "Check Pass expiry in your Testbook account",
      "If Autopay is enabled, cancel/pause the mandate in your UPI app",
      "Do not renew the Pass at expiry",
      "Contact Testbook support through official channels for payment errors"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Easy",
    "id": "tickertape-pro",
    "last_verified": "2026-12-29",
    "name": "Tickertape Pro",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Log in to Tickertape with registered email",
      "Visit membership page in account",
      "Click End subscription for monthly recurring plan",
      "Confirm cancellation in pop-up"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://www.todoist.com/help/account-and-billing/billing/cancel-a-todoist-subscription-08AmJLVkC",
    "category": "SaaS",
    "difficulty": "Medium",
    "id": "todoist",
    "last_verified": "2026-12-29",
    "name": "Todoist",
    "refund_policy": "Yearly plan within 30-day refund window can cancel now for a refund; otherwise access continues to period end.",
    "steps_merchant": [
      "Log in on todoist.com web",
      "Click avatar > Settings > Subscription",
      "Click Cancel plan and choose reason",
      "In billing portal Overview click Pro plan > Cancel plan and confirm"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Easy",
    "id": "trendlyne",
    "last_verified": "2026-12-29",
    "name": "Trendlyne",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Log in to Trendlyne",
      "Open profile menu > My Subscriptions",
      "Cancel auto-renewal for recurring plan",
      "App purchases cancel in Apple/Google Play; one-time plans need no cancellation"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://support.truecaller.com/support/solutions/articles/81000392426-how-do-i-cancel-my-premium-subscription-android-",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "truecaller-premium",
    "last_verified": "2026-12-29",
    "name": "Truecaller Premium",
    "refund_policy": "After trial ends no refunds are processed; Gold, prepaid/one-time and upgraded plans have stated exclusions.",
    "steps_merchant": [
      "Android: open Google Play Store",
      "Tap profile icon > Payments & subscriptions > Subscriptions",
      "Select Truecaller",
      "Tap Cancel subscription and follow prompts"
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Gaming",
    "difficulty": "Medium",
    "id": "twitch-subscriptions",
    "last_verified": "2026-12-29",
    "name": "Twitch subscriptions",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Twitch and open your Subscriptions management page.",
      "For web-bought subs, open the cog on the channel/Turbo subscription.",
      "Select Don't Renew Subscription and confirm again on the next page.",
      "Subs bought in iOS/Android app must be cancelled in app or via Apple/Google Play."
    ],
    "support_email": null
  },
  {
    "id": "ultrahumanx",
    "name": "UltrahumanX",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": "https://www.ultrahuman.com/om/x/faq/",
    "support_email": "support@ultrahuman.com",
    "refund_policy": "Full refund if the plan has not been used and you cancel within 60 days of purchase; device refund stated as available within 30 days of purchase.",
    "steps_merchant": [
      "Check UltrahumanX purchase date and whether the plan has been used",
      "Contact Ultrahuman support to request cancellation within 60 days",
      "Provide order/account details requested",
      "Confirm refund amount and timeline in writing"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "id": "vedantu-courses",
    "name": "Vedantu Courses/Subscriptions",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.vedantu.com/blog/how-to-get-a-refund-from-vedantu",
    "support_email": "vcare@vedantu.com",
    "refund_policy": "Course-dependent: long-term, crash, one-to-one and Superkids listed as no refund, with a separate improvement-program exception for eligible long-term enrolments; check your course enrolment page.",
    "steps_merchant": [
      "Check the refund terms on your specific course enrolment page",
      "Email vcare@vedantu.com from your registered email with course details",
      "Alternatively use the Ask Vedantu chat on the website",
      "Ask for written confirmation of eligibility and timeline"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": "https://wynk.in/music/tnc",
    "category": "Music",
    "difficulty": "Medium",
    "id": "wynk-music-premium",
    "last_verified": "2026-12-29",
    "name": "Wynk Music Premium",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to Wynk Music app with the subscribed mobile number.",
      "Open profile/account or subscription settings.",
      "Turn off auto-renewal or cancel Premium and confirm.",
      "If billed via Google Play, Apple or an Airtel plan, cancel/manage with that biller."
    ],
    "support_email": null
  },
  {
    "cancel_url": null,
    "category": "Gaming",
    "difficulty": "Easy",
    "id": "xbox-game-pass-india",
    "last_verified": "2026-12-29",
    "name": "Xbox Game Pass India",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to your Microsoft account Services & subscriptions page with the purchasing account.",
      "Find Game Pass, select Manage, then Cancel subscription or turn off recurring billing.",
      "Alternatively on console: Profile & system > Settings > Account > Subscriptions > Cancel.",
      "If billed via Google Play or Apple, cancel with that store."
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://support.google.com/youtubemusic/answer/6308278?hl=en-TT&co=GENIE.Platform%3DDesktop",
    "category": "Music",
    "difficulty": "Easy",
    "id": "youtube-music-premium",
    "last_verified": "2026-12-29",
    "name": "YouTube Music Premium",
    "refund_policy": "Official help says benefits continue until the end of the billing period after cancellation; no refund rule verified on the page checked.",
    "steps_merchant": [
      "Note this is the same paid membership flow as YouTube Premium.",
      "Go to youtube.com/paid_memberships and sign in.",
      "Click Manage membership > Deactivate > Continue to cancel.",
      "Confirm Yes, cancel; if billed via Apple or Google Play, cancel with that biller."
    ],
    "support_email": null
  },
  {
    "id": "zepto-pass",
    "name": "Zepto Pass",
    "category": "Delivery",
    "difficulty": "Hard",
    "cancel_url": "https://www.zeptonow.com/pass-tnc",
    "support_email": "support@zeptonow.com",
    "refund_policy": "Membership fee is non-refundable, non-transferable and non-exchangeable per Zepto Pass terms.",
    "steps_merchant": [
      "Check your Zepto Pass expiry in the Zepto app",
      "Do not renew the Pass when it expires",
      "For membership queries, email support with subject 'Zepto Pass'",
      "Also revoke any UPI AutoPay mandate in your UPI app if one was set up"
    ],
    "last_verified": "2026-12-29"
  },
  {
    "cancel_url": null,
    "category": "Finance",
    "difficulty": "Hard",
    "id": "zerodha",
    "last_verified": "2026-12-29",
    "name": "Zerodha (AMC)",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Clear negative balance, square off positions, sell/transfer holdings",
      "Login to Console > Account > Segments",
      "Scroll to Account closure and select reason",
      "Proceed to eSign with Aadhaar and submit"
    ],
    "support_email": null
  },
  {
    "cancel_url": "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066687",
    "category": "SaaS",
    "difficulty": "Easy",
    "id": "zoom",
    "last_verified": "2026-12-29",
    "name": "Zoom",
    "refund_policy": "Canceling does not automatically generate a refund; see Zoom Terms for refund details.",
    "steps_merchant": [
      "Sign in to Zoom web portal as owner/admin with billing rights",
      "Click profile picture > Plans and billing",
      "Cancel add-ons first, then locate plan and click Manage",
      "Click Cancel plan and confirm"
    ],
    "support_email": null
  }
];
