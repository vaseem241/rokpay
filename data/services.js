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
  }
];
