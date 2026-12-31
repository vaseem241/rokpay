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
  },
  {
    "id": "1password",
    "name": "1Password",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://support.1password.com/refund-policy/",
    "support_email": "support@1password.com",
    "refund_policy": "Cancel anytime per official refund policy page; check that page for refund eligibility.",
    "steps_merchant": [
      "Sign in to your 1Password account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "99acres",
    "name": "99acres",
    "category": "Shopping",
    "difficulty": "Hard",
    "cancel_url": "https://www.99acres.com/info/terms-and-conditions",
    "support_email": null,
    "refund_policy": "Terms: payment once subscribed is not refundable and refund, if any, is at Info Edge discretion.",
    "steps_merchant": [
      "Open the official 99acres app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "abp-live-premium",
    "name": "ABP Live Premium",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://news.abplive.com/abplive-premium/subscription-terms-and-conditions",
    "support_email": "subscriptions@abpnetwork.com",
    "refund_policy": "Official terms: refunds only for unresolved technical issues or as required by law; access continues to end of billing period after cancel.",
    "steps_merchant": [
      "Sign in to the official ABP Live Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "act-fibernet",
    "name": "ACT Fibernet",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.actcorp.in/node/279",
    "support_email": "helpdesk@actcorp.in",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official ACT Fibernet app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "airtable",
    "name": "Airtable",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://support.airtable.com/docs/changing-your-airtable-plan",
    "support_email": null,
    "refund_policy": "Downgrade to Free takes effect at end of billing cycle; check official billing terms for refunds.",
    "steps_merchant": [
      "Sign in to your Airtable account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "airtel-digital-tv",
    "name": "Airtel Digital TV",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.airtel.in/dth-faqs/",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Airtel Digital TV app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "airtel-xstream-fiber",
    "name": "Airtel Xstream Fiber",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.airtel.in/terms-conditions/airtel-xstream-fiber",
    "support_email": null,
    "refund_policy": "Official terms snippet: advance rental plan payment is not refunded if cancelled before agreed tenure maturity.",
    "steps_merchant": [
      "Sign in to the official Airtel Xstream Fiber app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "aisle",
    "name": "Aisle",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://www.aisle.co/termsofuse.html",
    "support_email": "team@aisle.co",
    "refund_policy": "Cancel in Apple/Google IAP account at least 24 hours before renewal; deleting app/account does not cancel. Payments generally non-refundable with limited exceptions in terms.",
    "steps_merchant": [
      "Check who bills you for Aisle: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "amar-ujala-premium",
    "name": "Amar Ujala Premium",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Amar Ujala Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "amazon-kindle-unlimited",
    "name": "Amazon Kindle Unlimited",
    "category": "EdTech",
    "difficulty": "Easy",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Amazon Kindle Unlimited app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "angel-one",
    "name": "Angel One",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://www.angelone.in/support/hindi/your-account/account-closure",
    "support_email": "support@angelone.in",
    "refund_policy": "Account closure permanent, processed in about 3 working days if no holdings/positions/SIPs/dues; cannot reopen within 90 days per support page.",
    "steps_merchant": [
      "Download statements/reports from Angel One and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "anytime-fitness-india",
    "name": "Anytime Fitness India",
    "category": "Fitness",
    "difficulty": "Hard",
    "cancel_url": "https://sit.anytimefitness.com/en-in/membership-terms",
    "support_email": "memberexperience@anytimefitness.in",
    "refund_policy": "Membership fee non-refundable; exceptions include club closure/move over 5 km with pro-rata refund, and medical/relocation rules for recurring plans. Home club handles billing.",
    "steps_merchant": [
      "Read your signed Anytime Fitness India home-club agreement for notice period, freeze/transfer and refund clauses.",
      "Give written cancellation/non-renewal notice to your home club and keep stamped copy/email proof.",
      "Ask in writing about final dues, auto-debit stop date and any refund eligibility.",
      "Check bank/card/UPI mandates separately and monitor next statement; do not pay anyone outside official club channels to cancel."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "apollo-247-circle",
    "name": "Apollo 24/7 Circle",
    "category": "Fitness",
    "difficulty": "Hard",
    "cancel_url": "https://www.apollo247.com/refund-policy",
    "support_email": "helpdesk@apollo247.com",
    "refund_policy": "Circle terms found via partner page say programme cannot be cancelled/refunded except discretionary special cases; eligible service refunds per Apollo refund policy. Confirm in app.",
    "steps_merchant": [
      "Open the official Apollo 24/7 Circle app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "backblaze",
    "name": "Backblaze",
    "category": "Cloud",
    "difficulty": "Medium",
    "cancel_url": "https://help.backblaze.com/hc/en-us/articles/217665118-Refunds",
    "support_email": null,
    "refund_policy": "No refunds on monthly plans; 1/2-year plans full refund up to 30 days after subscribing.",
    "steps_merchant": [
      "Sign in to your Backblaze account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "bharatpe-for-business",
    "name": "BharatPe for Business",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://bharatpe-website-nextjs.bharatpe.co/support-steps-to-close-your-account",
    "support_email": "hello@bharatpe.com",
    "refund_policy": "Merchant account/device closure: transfer balance, cancel QR/speaker/swipe orders, return hardware, clear loans/dues before deletion request.",
    "steps_merchant": [
      "Download statements/reports from BharatPe for Business and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "bitwarden-premium",
    "name": "Bitwarden Premium",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://bitwarden.com/help/cancel-a-subscription/",
    "support_email": null,
    "refund_policy": "Cancelling within 30 days of creating premium/families subscription may be eligible for automatic refund.",
    "steps_merchant": [
      "Sign in to your Bitwarden Premium account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "blinkist",
    "name": "Blinkist",
    "category": "EdTech",
    "difficulty": "Medium",
    "cancel_url": "https://www.blinkist.com/content/cancellation",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Blinkist app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "box",
    "name": "Box",
    "category": "Cloud",
    "difficulty": "Medium",
    "cancel_url": "https://support.box.com/hc/en-us/articles/360043694874-How-To-Cancel-Your-Box-Account-Subscription",
    "support_email": "cancel@box.com",
    "refund_policy": "Account cancels at end of service term; annual-term commitments may restrict downgrade/cancel - check terms.",
    "steps_merchant": [
      "Sign in to your Box account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "bsnl-bharat-fiber",
    "name": "BSNL Bharat Fiber",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://selfcare.bsnl.co.in/tungsten/UI/facelets/contactUsBeforeLogin.xhtml",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official BSNL Bharat Fiber app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "bumble-premium",
    "name": "Bumble Premium",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://support.bumble.com/hc/en-us/articles/28534541366045-Canceling-subscriptions",
    "support_email": null,
    "refund_policy": "Cancel where billed at least 24 hours before renewal; keep perks till period end. Refund eligibility depends on platform/terms, request separately.",
    "steps_merchant": [
      "Check who bills you for Bumble Premium: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "business-standard-premium",
    "name": "Business Standard Premium",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.business-standard.com/terms-conditions",
    "support_email": "assist@bsmail.in",
    "refund_policy": "Official terms: no refund if you change your mind after access provided; cancellation takes effect at end of current period.",
    "steps_merchant": [
      "Sign in to the official Business Standard Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "caravan-magazine",
    "name": "Caravan Magazine",
    "category": "News",
    "difficulty": "Easy",
    "cancel_url": "https://caravanmagazine.in/profile/recurring",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Caravan Magazine app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "career-power",
    "name": "Career Power",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.careerpower.in/rrb-ntpc-online-coaching.html",
    "support_email": "info@careerpower.in",
    "refund_policy": "Official page FAQ: no refund once order confirmed, no order cancellation provision (discretionary exceptions).",
    "steps_merchant": [
      "Check your Career Power course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "chaupal",
    "name": "Chaupal",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://about.chaupal.tv/terms-india/",
    "support_email": null,
    "refund_policy": "Official India terms: payments are non-refundable and no refunds/credits for partial periods, to the extent permitted by law.",
    "steps_merchant": [
      "Sign in to the official Chaupal app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "claude-pro",
    "name": "Claude Pro",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription",
    "support_email": null,
    "refund_policy": "Cancelling stops renewal; paid access generally runs to end of billing period. Refund eligibility depends on platform/region - check official refund article.",
    "steps_merchant": [
      "Sign in to your Claude Pro account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "cleartax",
    "name": "ClearTax (Clear)",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://cleartax.in/meta/terms/index.html",
    "support_email": "support@cleartax.in",
    "refund_policy": "Self e-filing credit refund only before e-filing attempt; assisted/software refunds depend on service stage and agreement. Email payments/support as directed in terms.",
    "steps_merchant": [
      "Export/download your data and invoices from ClearTax (Clear) before cancelling.",
      "Open official account/subscription/billing settings and cancel or downgrade to free, choosing end-of-cycle if offered.",
      "Save confirmation email/screenshot showing end date and next charge status.",
      "Check card/UPI mandates separately and monitor next statement for unexpected renewal."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "clickup",
    "name": "ClickUp",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://help.clickup.com/hc/en-us/articles/13673035695127-Downgrade-your-plan",
    "support_email": null,
    "refund_policy": "First paid plan includes 30-day satisfaction guarantee per official pricing article; later charges check support.",
    "steps_merchant": [
      "Sign in to your ClickUp account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "cyberghost",
    "name": "CyberGhost",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.cyberghostvpn.com/hc/en-us/articles/360017373799-How-Can-I-Cancel-My-Subscription",
    "support_email": "support@cyberghost.ro",
    "refund_policy": "Money-back guarantee: 14 days on 1-month, 45 days on 6+ month plans (app-store purchases excluded).",
    "steps_merchant": [
      "Sign in to your CyberGhost account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "dailyhunt-premium",
    "name": "Dailyhunt Premium",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://m.dailyhunt.in/privacy?mode=wap",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Dailyhunt Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "dainik-bhaskar-db-prime",
    "name": "Dainik Bhaskar DB Prime",
    "category": "News",
    "difficulty": "Hard",
    "cancel_url": "https://epaper.bhaskar.com/refund-policy",
    "support_email": null,
    "refund_policy": "Official ePaper refund policy: no credit/refunds/prorated billing for cancelled subscriptions; double card charge may be refunded within 14 working days.",
    "steps_merchant": [
      "Sign in to the official Dainik Bhaskar DB Prime app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "dashlane",
    "name": "Dashlane",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.dashlane.com/hc/en-us/articles/12247552144786-Cancel-my-Dashlane-subscription-and-stop-autorenewal",
    "support_email": null,
    "refund_policy": "Full refund may be requested when cancelling within 30 days of buying personal plan.",
    "steps_merchant": [
      "Sign in to your Dashlane account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "deccan-herald-premium",
    "name": "Deccan Herald Premium",
    "category": "News",
    "difficulty": "Easy",
    "cancel_url": "https://www.deccanherald.com/subscribe",
    "support_email": "support@deccanherald.com",
    "refund_policy": "Official FAQ: monthly plans no refunds; yearly/2-year plans refund within 7 days of purchase via support.",
    "steps_merchant": [
      "Sign in to the official Deccan Herald Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "dhan",
    "name": "Dhan",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://dhan.freshdesk.com/support/solutions/articles/82000832217-how-can-i-close-my-dhan-account-",
    "support_email": null,
    "refund_policy": "Account closure via exit portal after clearing holdings/balance/positions; team responds in 1-2 working days per support article.",
    "steps_merchant": [
      "Download statements/reports from Dhan and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "doubtnut",
    "name": "Doubtnut",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check official terms before publishing.",
    "steps_merchant": [
      "Check your Doubtnut course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "elearnmarkets",
    "name": "Elearnmarkets",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://www.elearnmarkets.com/terms-of-use",
    "support_email": "support@elearnmarkets.com",
    "refund_policy": "Courses generally non-refundable; special-circumstance refund claim within 7 working days.",
    "steps_merchant": [
      "Check your Elearnmarkets course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check official terms before publishing.",
    "steps_merchant": [
      "Sign in to your ElevenLabs account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "entri",
    "name": "Entri",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://entri.app/learner-agreement/",
    "support_email": null,
    "refund_policy": "Strict no-refund policy with rare case-by-case exceptions; course cancellation window/fees in learner agreement annexure.",
    "steps_merchant": [
      "Check your Entri course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "epic-on",
    "name": "EPIC ON",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://www.epicon.in/feedback",
    "support_email": "epicon@epiccompany.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official EPIC ON app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "et-money-genius",
    "name": "ET Money Genius",
    "category": "Finance",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": "help@etmoneycare.com",
    "refund_policy": "No official Genius cancel/refund page verified in search; cancel in app before renewal, screenshot confirmation, and email support if option is not visible.",
    "steps_merchant": [
      "Open the official ET Money Genius app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "evernote",
    "name": "Evernote",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://help.evernote.com/hc/en-us/articles/115005949208-How-to-cancel-your-Evernote-subscription",
    "support_email": null,
    "refund_policy": "Subscription remains active until end of billing cycle, then reverts to Free; check refund policy.",
    "steps_merchant": [
      "Sign in to your Evernote account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "excitel-broadband",
    "name": "Excitel Broadband",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.excitel.com/excitel-tnc/",
    "support_email": null,
    "refund_policy": "Official terms: prepaid plan charges are not refundable; interest-free security deposit refunded online within 45 working days after ONU return/acceptance.",
    "steps_merchant": [
      "Sign in to the official Excitel Broadband app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "extramarks",
    "name": "Extramarks",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.extramarks.com/terms-of-use",
    "support_email": "customersupport@extramarks.com",
    "refund_policy": "Official terms: generally no refund/cancellation after transaction; 1yr+ packages have 7-day free-look in stated conditions; cancelled package amount not refunded.",
    "steps_merchant": [
      "Check your Extramarks course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "figma",
    "name": "Figma",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://help.figma.com/hc/en-us/articles/360039482174-Delete-a-team",
    "support_email": null,
    "refund_policy": "No refund of annual fee portion on cancel except limited cases in renewal/cancellation terms.",
    "steps_merchant": [
      "Sign in to your Figma account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "fitpass",
    "name": "FITPASS",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": "https://fitpass.co.in/subscription-terms-and-conditions",
    "support_email": "care@fitpass.co.in",
    "refund_policy": "Non-refundable, no refund for unused time; cancel at least 72 hours before renewal to avoid next charge; benefits till end of cycle.",
    "steps_merchant": [
      "Open the official FITPASS app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "fortnite-crew",
    "name": "Fortnite Crew",
    "category": "Gaming",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check Epic/platform terms before publishing.",
    "steps_merchant": [
      "Sign in to your Fortnite Crew account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "frontline-subscription",
    "name": "Frontline Subscription",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://frontline.thehindu.com/faq/",
    "support_email": "customersupport@thehindu.co.in",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Frontline Subscription app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "geforce-now",
    "name": "GeForce NOW",
    "category": "Gaming",
    "difficulty": "Easy",
    "cancel_url": "https://www.nvidia.com/en-gb/geforce-now/membership-terms",
    "support_email": null,
    "refund_policy": "Payments non-refundable, no refunds/credits for partially used periods per membership terms.",
    "steps_merchant": [
      "Sign in to your GeForce NOW account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "google-ai-pro-gemini-advanced",
    "name": "Gemini Advanced (Google AI Pro)",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.google.com/googleone/answer/16476748",
    "support_email": null,
    "refund_policy": "Cancel via Google One settings; check official terms for refund eligibility.",
    "steps_merchant": [
      "Sign in to your Gemini Advanced (Google AI Pro) account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "golds-gym-india",
    "name": "Gold's Gym India",
    "category": "Fitness",
    "difficulty": "Hard",
    "cancel_url": "https://goldsgym.in/terms-and-conditions/",
    "support_email": null,
    "refund_policy": "Terms state gym membership payments availing an offer will not be refunded/transferred; club agreement controls. Get home-club terms in writing.",
    "steps_merchant": [
      "Read your signed Gold's Gym India home-club agreement for notice period, freeze/transfer and refund clauses.",
      "Give written cancellation/non-renewal notice to your home club and keep stamped copy/email proof.",
      "Ask in writing about final dues, auto-debit stop date and any refund eligibility.",
      "Check bank/card/UPI mandates separately and monitor next statement; do not pay anyone outside official club channels to cancel."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "gtpl",
    "name": "GTPL",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://webapi.gtpl.net/WebSiteImages/InvestorRelation/Policies__Documents/MOP%2008-04-2026.pdf",
    "support_email": null,
    "refund_policy": "Official Manual of Practice: on subscriber request (at least 15 days prior) GTPL/LCO disconnects and refunds deposits due subject to terms.",
    "steps_merchant": [
      "Sign in to the official GTPL app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "hathway-broadband",
    "name": "Hathway Broadband",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.hathway.com/Home/TermsAndConditions",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Hathway Broadband app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "headway",
    "name": "Headway",
    "category": "EdTech",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": "support@get-headway.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Headway app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "healthkart-premium",
    "name": "HealthKart Premium",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": "care@healthkart.com",
    "refund_policy": "No official subscription cancel/refund page verified in search; ask support in writing before renewal and check app account section.",
    "steps_merchant": [
      "Open the official HealthKart Premium app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "hindustan-times-ht-premium",
    "name": "Hindustan Times HT Premium",
    "category": "News",
    "difficulty": "Hard",
    "cancel_url": "https://accounts.hindustantimes.com/ht/userplan?funnel_entry=my_account&type=plain&ref=ht&cta=my_account",
    "support_email": "support@hindustantimes.com",
    "refund_policy": "Official subscription FAQ: purchases are final; cancellations and refunds are not available for these subscriptions (auto-renew consent may still need turning off).",
    "steps_merchant": [
      "Sign in to the official Hindustan Times HT Premium app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "hinge-plus",
    "name": "Hinge+",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://help.hinge.co/hc/en-us/articles/13198710538515-How-can-I-request-a-refund",
    "support_email": null,
    "refund_policy": "Most purchases non-refundable; subscription refund help mainly for purchases in last 14 days via Apple/Google/Hinge depending on biller. Cancel at least 24 hours before renewal.",
    "steps_merchant": [
      "Check who bills you for Hinge+: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "housing-premium",
    "name": "Housing.com Premium",
    "category": "Shopping",
    "difficulty": "Hard",
    "cancel_url": "https://contents.housing.com/2/65/301296/746/7c286f42-4d73-40d8.pdf",
    "support_email": null,
    "refund_policy": "Premium terms: once started cannot be cancelled/paused/transferred; no auto-renewal; Moneyback refund only under stated conditions and claim window.",
    "steps_merchant": [
      "Open the official Housing.com Premium app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "india-today-magazine-subscription",
    "name": "India Today Magazine Subscription",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://subscriptions.intoday.in/can-ref-policy",
    "support_email": "wecare@intoday.com",
    "refund_policy": "Official policy: cancel anytime unless offer states otherwise; pro-rata refund of un-serviced copies, not after free gift dispatched; refund 4-6 weeks after bank details.",
    "steps_merchant": [
      "Sign in to the official India Today Magazine Subscription app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "indian-express-digital",
    "name": "Indian Express Digital",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://indianexpress.com/subscribe/",
    "support_email": "subscriptions@indianexpress.com",
    "refund_policy": "Official subscribe FAQ: no-refund policy stated.",
    "steps_merchant": [
      "Sign in to the official Indian Express Digital app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "indmoney",
    "name": "INDmoney",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://www.indmoney.com/page/refund-cancellation-policy",
    "support_email": "support@indmoney.com",
    "refund_policy": "Refund/cancellation policy covers transactions; successful payments generally cannot be cancelled except insurance free-look. Membership fee refund not clearly stated, confirm in app/support.",
    "steps_merchant": [
      "Download statements/reports from INDmoney and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "ixigo-assured",
    "name": "ixigo Assured",
    "category": "Travel",
    "difficulty": "Medium",
    "cancel_url": "https://www.ixigo.com/ixigo-assured-trains-policy",
    "support_email": null,
    "refund_policy": "Paid add-on, not a standalone subscription: train fare refund rules apply on eligible cancellation; ixigo/IRCTC/payment/free-cancellation charges are non-refundable per official policy.",
    "steps_merchant": [
      "Open the official ixigo Assured app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "jagran-plus",
    "name": "Jagran Plus",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.jagranjosh.com/subscription-policy",
    "support_email": "support.jagran@jagrannewmedia.com",
    "refund_policy": "Official Jagran subscription policy: no refunds except genuine pricing error; double charge refund in 14 working days; cancel before renewal.",
    "steps_merchant": [
      "Sign in to the official Jagran Plus app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "jioairfiber",
    "name": "JioAirFiber",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://myjiostatic.cdn.jio.com/jio/regulatory/rjil-telecom-charter-2025.pdf",
    "support_email": "care@jio.com",
    "refund_policy": "Official Jio charter: services disconnected within seven days of request subject to equipment return; amount due after dues adjustment refunded within 60 days.",
    "steps_merchant": [
      "Sign in to the official JioAirFiber app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "jupiter-money",
    "name": "Jupiter Money",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://jupiter.money/how-to-close-my-account/",
    "support_email": null,
    "refund_policy": "Close products via in-app chat first, then data deletion; partner-bank account/card dues and balances must be settled/transferred.",
    "steps_merchant": [
      "Download statements/reports from Jupiter Money and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "khatabook",
    "name": "Khatabook",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://khatabook.com/contact/",
    "support_email": "feedback@khatabook.com",
    "refund_policy": "Core ledger is free; paid extras/coins are prepaid in app. No public subscription refund page verified, ask support in writing and check Play/App Store subscriptions if billed there.",
    "steps_merchant": [
      "Open the official Khatabook app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "kuku-fm",
    "name": "Kuku FM",
    "category": "Music",
    "difficulty": "Medium",
    "cancel_url": "https://kukufm.com:443/support",
    "support_email": "support@kukufm.com",
    "refund_policy": "Official support page: no-refund policy; cancelling only prevents future renewals, no refund for current subscription.",
    "steps_merchant": [
      "Sign in to the official Kuku FM app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "kuvera",
    "name": "Kuvera",
    "category": "Finance",
    "difficulty": "Medium",
    "cancel_url": "https://kuvera.in/privacy-mar-2026",
    "support_email": "help@kuvera.in",
    "refund_policy": "Account closure by writing to help email; closing login does not sell investments. Cancel SIPs/mandates separately and download statements.",
    "steps_merchant": [
      "Download statements/reports from Kuvera and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "lastpass",
    "name": "LastPass",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.lastpass.com/s/document-item?language=en_US&_LANG=nl_NL&bundleId=lastpass&topicId=LastPass%2Fcancel-premium-plan.html&sfdcIFrameOrigin=null",
    "support_email": null,
    "refund_policy": "Prepaid plan generally no credit/refund on cancel (Families exception); access until expiry.",
    "steps_merchant": [
      "Sign in to your LastPass account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "learnapp",
    "name": "LearnApp",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": "help@learnapp.com",
    "refund_policy": "Not verified from official cancel/refund page - check official terms before publishing.",
    "steps_merchant": [
      "Check your LearnApp course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "leonardo-ai",
    "name": "Leonardo AI",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://leonardo.ai/terms-of-service",
    "support_email": "contact@leonardo.ai",
    "refund_policy": "Terms say cancellation takes effect at end of current subscription period; tokens/subscription generally non-refundable per pricing/refund pages - check terms.",
    "steps_merchant": [
      "Sign in to your Leonardo AI account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "magicbricks-prime",
    "name": "Magicbricks Prime (MB Prime)",
    "category": "Shopping",
    "difficulty": "Hard",
    "cancel_url": "https://www.magicbricks.com/mbutility/terms.html",
    "support_email": null,
    "refund_policy": "Terms: 50% treated as activation/admin charges, remaining 50% may be refundable pro-rata depending on usage; some clauses say subscribed payments non-refundable/discretionary. Get written confirmation.",
    "steps_merchant": [
      "Open the official Magicbricks Prime (MB Prime) app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "mahendras",
    "name": "Mahendras",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://www.mahendras.org/terms-of-use",
    "support_email": "support@mahendras.org",
    "refund_policy": "Fees generally non-refundable, no refund after course activation/partial usage; duplicate payments refunded after verification.",
    "steps_merchant": [
      "Check your Mahendras course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "manoramamax",
    "name": "ManoramaMAX",
    "category": "OTT",
    "difficulty": "Easy",
    "cancel_url": "https://www.manoramamax.com/faq.html",
    "support_email": "feedback_manoramamax@mmtv.in",
    "refund_policy": "Cancel auto-renewal at least 72 hours before plan ends per official FAQ; cancelling inside 72 hours may charge one more cycle.",
    "steps_merchant": [
      "Sign in to the official ManoramaMAX app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "mega-pro",
    "name": "MEGA Pro",
    "category": "Cloud",
    "difficulty": "Easy",
    "cancel_url": "https://help.mega.io/plans-storage/payments-billing/cancel-subscription",
    "support_email": null,
    "refund_policy": "Generally payments not refundable, with limited error/mistake exceptions and short windows.",
    "steps_merchant": [
      "Sign in to your MEGA Pro account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "microsoft-copilot-pro",
    "name": "Microsoft Copilot Pro",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.microsoft.com/en-gb/microsoft-365-copilot/about-microsoft-copilot-pro",
    "support_email": null,
    "refund_policy": "Check Microsoft subscription terms; refund window may be limited.",
    "steps_merchant": [
      "Sign in to your Microsoft Copilot Pro account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "midjourney",
    "name": "Midjourney",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://docs.midjourney.com/hc/en-us/articles/27868888211213-Turning-Off-Automatic-Renewals",
    "support_email": "billing@midjourney.com",
    "refund_policy": "Access/GPU time remains until period ends after cancelling; check official docs for any refund option.",
    "steps_merchant": [
      "Sign in to your Midjourney account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "minecraft-realms",
    "name": "Minecraft Realms",
    "category": "Gaming",
    "difficulty": "Medium",
    "cancel_url": "https://help.minecraft.net/hc/en-us/articles/35758234749581",
    "support_email": null,
    "refund_policy": "Realms subscription not typically eligible for full/partial refunds.",
    "steps_merchant": [
      "Sign in to your Minecraft Realms account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "miro",
    "name": "Miro",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://help.miro.com/hc/en-us/articles/360011986179-Cancel-your-Miro-subscription",
    "support_email": null,
    "refund_policy": "No refunds for unused time; paid access until end of billing period.",
    "steps_merchant": [
      "Sign in to your Miro account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "monday-com",
    "name": "Monday.com",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://support.monday.com/hc/en-us/articles/24256854535570-How-to-cancel-a-monday-product",
    "support_email": null,
    "refund_policy": "New customers may have 30-day prorated refund eligibility; existing-customer terms differ - check official refund article.",
    "steps_merchant": [
      "Sign in to your Monday.com account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "mullvad-vpn",
    "name": "Mullvad VPN",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://mullvad.net/en/help/faq",
    "support_email": "support@mullvadvpn.net",
    "refund_policy": "14-day money-back guarantee except cash/crypto per official FAQ.",
    "steps_merchant": [
      "Sign in to your Mullvad VPN account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "ndtv-profit",
    "name": "NDTV Profit",
    "category": "News",
    "difficulty": "Hard",
    "cancel_url": "https://www.ndtvprofit.com/terms-of-use",
    "support_email": null,
    "refund_policy": "Official terms: no credit/refunds/prorated billing; subscription once made cannot be cancelled during period; all payments final/non-refundable, duplicate charge exception up to 21 working days.",
    "steps_merchant": [
      "Sign in to the official NDTV Profit app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "newslaundry-subscription",
    "name": "Newslaundry Subscription",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.newslaundry.com/terms-of-services",
    "support_email": "subscription@newslaundry.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Newslaundry Subscription app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "nobroker-plans",
    "name": "NoBroker Plans",
    "category": "Shopping",
    "difficulty": "Hard",
    "cancel_url": "https://www.nobroker.in/owner/nri-plans",
    "support_email": "hello@nobroker.in",
    "refund_policy": "MoneyBack refunds only if plan conditions met (e.g. claim window and proof); other plans may not refund. Read plan terms shown at purchase.",
    "steps_merchant": [
      "Open the official NoBroker Plans app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "obsidian-sync",
    "name": "Obsidian Sync",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check official terms before publishing.",
    "steps_merchant": [
      "Sign in to your Obsidian Sync account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "olx-premium",
    "name": "OLX Premium / Packages",
    "category": "Shopping",
    "difficulty": "Medium",
    "cancel_url": "https://help.olx.in/hc/en-us/articles/40750877530013-Auto-Renewal-Subscription",
    "support_email": null,
    "refund_policy": "Cancelling auto-renewal stops future charges, current package stays till expiry and is not refunded by that action; packages generally non-refundable per help pages.",
    "steps_merchant": [
      "Open the official OLX Premium / Packages app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "onecard",
    "name": "OneCard",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://www.getonecard.app/legal/appdeleteblog/",
    "support_email": "help@getonecard.app",
    "refund_policy": "Card account closure after clearing dues/EMIs; closure charges may apply if cancelled within 6 months of activation per MITC. Excess/refund after closure to verified bank account.",
    "steps_merchant": [
      "Download statements/reports from OneCard and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "outlook-subscription",
    "name": "Outlook Subscription",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://subscription.outlookindia.com/mobile/terms.html",
    "support_email": "yourhelpline@outlookindia.com",
    "refund_policy": "Official terms: cancellation request will not be entertained once assured free gift has been dispatched.",
    "steps_merchant": [
      "Sign in to the official Outlook Subscription app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "oyo-wizard",
    "name": "OYO Wizard",
    "category": "Travel",
    "difficulty": "Hard",
    "cancel_url": "https://www.oyorooms.com/wizard/",
    "support_email": null,
    "refund_policy": "Official Wizard terms state membership is non-transferable and non-refundable once purchased; validity depends on tier. Do not renew if unwanted.",
    "steps_merchant": [
      "Open the official OYO Wizard app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "paytm-first",
    "name": "Paytm First",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://paytm.com/offer/kfc",
    "support_email": null,
    "refund_policy": "Official Paytm offer FAQ says First membership cannot be cancelled or refunded after purchase; turn off auto-renewal in app if shown to stop future renewal.",
    "steps_merchant": [
      "Open the official Paytm First app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "pcloud",
    "name": "pCloud",
    "category": "Cloud",
    "difficulty": "Easy",
    "cancel_url": "https://help.pcloud.com/article/upgrading-downgrading-canceling",
    "support_email": "support@pcloud.com",
    "refund_policy": "Cancellation applies next billing period; cancelling is not a refund request. Terms mention 14-day money-back guarantee - check terms.",
    "steps_merchant": [
      "Sign in to your pCloud account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "pharmeasy-plus",
    "name": "PharmEasy Plus",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": "https://pharmeasy.in/help/pharmeasy-plus-43000566797/can-i-cancel-my-pharmeasy-plus-membership-after-i-have-purchased-it--43000562803",
    "support_email": null,
    "refund_policy": "Official help pages conflict: one says cancel anytime via customer care with refund based on duration/purchase date, another says cannot cancel. Ask care in writing and keep reply.",
    "steps_merchant": [
      "Open the official PharmEasy Plus app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "pocket-fm",
    "name": "Pocket FM",
    "category": "Music",
    "difficulty": "Easy",
    "cancel_url": "https://pocketfm.com/support/refunds-and-billing",
    "support_email": "care@pocketfm.com",
    "refund_policy": "Official support page: cancelling stops future renewals and does not refund a charge already gone through.",
    "steps_merchant": [
      "Sign in to the official Pocket FM app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "practo-plus",
    "name": "Practo Plus",
    "category": "Fitness",
    "difficulty": "Medium",
    "cancel_url": "https://infinity.practo.com/",
    "support_email": null,
    "refund_policy": "Practo Plus Infinity page says cancel after 3 months with pro-rata refund if no OPD/IPD benefits used; check current plan terms in app as page may be dated.",
    "steps_merchant": [
      "Open the official Practo Plus app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "private-internet-access",
    "name": "Private Internet Access",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://helpdesk.privateinternetaccess.com/hc/en-us/articles/46565550505627-How-Do-I-Cancel-My-Subscription",
    "support_email": "support@privateinternetaccess.com",
    "refund_policy": "30-day money-back guarantee for eligible website purchases; app-store purchases excluded.",
    "steps_merchant": [
      "Sign in to your Private Internet Access account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "quackquack",
    "name": "QuackQuack",
    "category": "Matrimony",
    "difficulty": "Medium",
    "cancel_url": "https://www.quackquack.in/v2/help/upgrade_payments.php",
    "support_email": "wecare@quackquack.in",
    "refund_policy": "Stop auto-renewal in Settings > My Orders > Manage Payments for direct/card/Paytm, or in Apple/Google store; full refund only if cancelled within 3 working days and service unused per terms summaries.",
    "steps_merchant": [
      "Check who bills you for QuackQuack: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "roblox-premium",
    "name": "Roblox Premium",
    "category": "Gaming",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check Roblox/platform terms before publishing.",
    "steps_merchant": [
      "Sign in to your Roblox Premium account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "runway",
    "name": "Runway",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://help.runwayml.com/hc/en-us/articles/21668396605971-How-do-I-cancel-my-plan",
    "support_email": null,
    "refund_policy": "Access retained until end of billing cycle; cancelling does not itself trigger immediate refund.",
    "steps_merchant": [
      "Sign in to your Runway account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "scripbox",
    "name": "Scripbox",
    "category": "Finance",
    "difficulty": "Medium",
    "cancel_url": "https://scripbox.com/pricing",
    "support_email": "help@scripbox.com",
    "refund_policy": "Cancel subscription anytime, access stops at period end; advance-paid unutilised periods refunded pro-rata within 2 weeks after period end, discount/trial conditions apply.",
    "steps_merchant": [
      "Open the official Scripbox app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "scroll-membership",
    "name": "Scroll Membership",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://scroll.in/terms",
    "support_email": "support@scroll.in",
    "refund_policy": "Official terms: refunds only within first week of subscription by writing to support@scroll.in from subscribed email; processed in 5-7 business days.",
    "steps_merchant": [
      "Sign in to the official Scroll Membership app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "slice",
    "name": "Slice",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://help.slice.bank.in/support/solutions/articles/84000392208-what-are-the-steps-to-close-my-account-with-slice-",
    "support_email": "help@slice.bank.in",
    "refund_policy": "Account closure permanent, closed in 24 hours after request/checks per help page; clear dues first and do not expect reapply option.",
    "steps_merchant": [
      "Download statements/reports from Slice and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "snap-fitness-india",
    "name": "Snap Fitness India",
    "category": "Fitness",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "No India-specific official cancel terms verified; membership is via home club/franchise, so follow signed agreement and give written notice to home club.",
    "steps_merchant": [
      "Read your signed Snap Fitness India home-club agreement for notice period, freeze/transfer and refund clauses.",
      "Give written cancellation/non-renewal notice to your home club and keep stamped copy/email proof.",
      "Ask in writing about final dues, auto-debit stop date and any refund eligibility.",
      "Check bank/card/UPI mandates separately and monitor next statement; do not pay anyone outside official club channels to cancel."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "stage",
    "name": "STAGE",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://www.stage.in/en/faq",
    "support_email": "support@stage.in",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official STAGE app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "stockedge",
    "name": "StockEdge",
    "category": "Finance",
    "difficulty": "Easy",
    "cancel_url": "https://stockedge.com/faq/plans-payments/cancellations-refunds",
    "support_email": "support@stockedge.com",
    "refund_policy": "Amount once paid generally non-refundable; cancelling stops auto-renewal, benefits until expiry (research-service early-exit rules may differ).",
    "steps_merchant": [
      "Sign in to your StockEdge account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "storytel-india",
    "name": "Storytel India",
    "category": "Music",
    "difficulty": "Easy",
    "cancel_url": "https://support.storytel.com/hc/en-001/articles/360010486719-Cancel-your-subscription",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Storytel India app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "study-iq",
    "name": "Study IQ",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": "support@studyiq.com",
    "refund_policy": "Refund/cancellation policy not verified on retrieved official page - check course terms before publishing.",
    "steps_merchant": [
      "Check your Study IQ course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "sun-direct",
    "name": "Sun Direct",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.sundirect.in/terms-and-conditions",
    "support_email": null,
    "refund_policy": "Official terms: no cancellation once an online top-up transaction completes; technical/duplicate-charge refunds assessed case-by-case, up to 10 working days if approved.",
    "steps_merchant": [
      "Sign in to the official Sun Direct app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "surfshark",
    "name": "Surfshark",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.surfshark.com/hc/en-us/articles/360003069694-How-to-cancel-auto-renewal-for-your-Surfshark-subscription",
    "support_email": null,
    "refund_policy": "Cancelling auto-renewal does not grant refund for unused period; access until period ends.",
    "steps_merchant": [
      "Sign in to your Surfshark account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "tally-prime",
    "name": "TallyPrime",
    "category": "SaaS",
    "difficulty": "Medium",
    "cancel_url": "https://tallysolutions.com/tallyprime-subscription-auto-renewal-faq/",
    "support_email": "support@tallysolutions.com",
    "refund_policy": "Cancel anytime in My Subscription, effective next renewal cycle; subscription plans non-refundable for current period.",
    "steps_merchant": [
      "Export/download your data and invoices from TallyPrime before cancelling.",
      "Open official account/subscription/billing settings and cancel or downgrade to free, choosing end-of-cycle if offered.",
      "Save confirmation email/screenshot showing end date and next charge status.",
      "Check card/UPI mandates separately and monitor next statement for unexpected renewal."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "tata-1mg-care-plan",
    "name": "Tata 1mg Care Plan",
    "category": "Fitness",
    "difficulty": "Easy",
    "cancel_url": "https://www.1mg.com/subscription-plan/subscriptions",
    "support_email": null,
    "refund_policy": "Fee is non-recurring per official page; cancel before using any benefit for full refund, no cancellation/refund after using a benefit.",
    "steps_merchant": [
      "Open the official Tata 1mg Care Plan app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "the-news-minute-membership",
    "name": "The News Minute Membership",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": "https://www.thenewsminute.com/terms-and-conditions",
    "support_email": "subs@thenewsminute.com",
    "refund_policy": "Official terms: membership payments are non-refundable; cancel by request to members@thenewsminute.com.",
    "steps_merchant": [
      "Sign in to the official The News Minute Membership app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "the-quint-membership",
    "name": "The Quint Membership",
    "category": "News",
    "difficulty": "Easy",
    "cancel_url": "https://www.thequint.com/membership/faq",
    "support_email": "TQMembersOnly@thequint.com",
    "refund_policy": "Official FAQ: membership payments non-refundable after 2 working days; within 2 working days mistaken payments may be cancelled/refunded; cancel from profile, active till expiry.",
    "steps_merchant": [
      "Sign in to the official The Quint Membership app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "the-wire-membership",
    "name": "The Wire Membership",
    "category": "News",
    "difficulty": "Medium",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official The Wire Membership app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "times-of-india-toi-plus",
    "name": "Times of India TOI+",
    "category": "News",
    "difficulty": "Hard",
    "cancel_url": "https://timesofindia.indiatimes.com/toi-plus/faq",
    "support_email": "toipluscare@timesinternet.in",
    "refund_policy": "Official FAQ: free trial or paid membership cannot be cancelled and refunded before subscription period runs out.",
    "steps_merchant": [
      "Sign in to the official Times of India TOI+ app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "tinder-plus-india",
    "name": "Tinder Plus India",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://www.help.tinder.com/hc/en-us/articles/115003554466-Cancel-your-subscription",
    "support_email": null,
    "refund_policy": "Cancel where billed (Apple/Google/Tinder.com); deleting app does not cancel. Most purchases non-refundable, limited 14-day review for direct purchases per help pages.",
    "steps_merchant": [
      "Check who bills you for Tinder Plus India: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "toppr",
    "name": "Toppr",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": null,
    "support_email": null,
    "refund_policy": "Not verified from official source - check official terms before publishing.",
    "steps_merchant": [
      "Check your Toppr course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "trello-premium",
    "name": "Trello Premium",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://support.atlassian.com/trello/docs/change-or-cancel-your-trello-plan/",
    "support_email": null,
    "refund_policy": "Workspace becomes free at end of billing period; refunds available within first 30 days of upgrading per Atlassian billing article.",
    "steps_merchant": [
      "Sign in to your Trello Premium account on the official website/app with the account that paid.",
      "Open Account / Settings, then Billing, Subscription or Plan (exact label varies).",
      "Choose Cancel, Cancel auto-renewal, Downgrade to Free, or contact support if no self-serve cancel option is shown, and confirm.",
      "Save the confirmation and end date; if you paid via UPI AutoPay/app store, also check that mandate/store subscription is stopped."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "trulymadly",
    "name": "TrulyMadly",
    "category": "Matrimony",
    "difficulty": "Easy",
    "cancel_url": "https://trulymadly.com/terms",
    "support_email": "contact@trulymadly.com",
    "refund_policy": "Auto-renewing premium: cancel direct purchase in profile payment settings or in Apple/Google store; no prorated refund, access till paid period end.",
    "steps_merchant": [
      "Check who bills you for TrulyMadly: Apple, Google Play, or the service directly (receipt/order ID).",
      "Cancel in that same place at least 24 hours before renewal; deleting the app/profile does not cancel billing.",
      "Confirm the subscription shows cancelled with an end date and save a screenshot.",
      "Monitor the next statement and check UPI/card mandates separately; never share OTP/PIN with anyone claiming to cancel for you."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "uber-one-india",
    "name": "Uber One India",
    "category": "Travel",
    "difficulty": "Easy",
    "cancel_url": "https://help.uber.com/riders/article/canceling-my-uber-one-membership?nodeId=d44daf3d-4c96-44fd-9cb4-09252db29e8c",
    "support_email": null,
    "refund_policy": "Cancel in app up to 48 hours before next payment to avoid charge; benefits usually run to end of paid period, trial benefits may end on cancellation. Check official help for your plan.",
    "steps_merchant": [
      "Open the official Uber One India app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "upstox",
    "name": "Upstox",
    "category": "Finance",
    "difficulty": "Hard",
    "cancel_url": "https://upstox.com/help-center/251173/",
    "support_email": "support@upstox.com",
    "refund_policy": "Account closure, not subscription refund: clear holdings/positions/dues/SIPs, download reports; closure review 3-4 working days per help centre.",
    "steps_merchant": [
      "Download statements/reports from Upstox and note holdings, balance, dues, SIPs/mandates and open positions.",
      "Clear/transfer holdings and dues, cancel SIPs and recurring mandates separately where applicable.",
      "Submit closure/cancel request only through the official app/website/help route and complete verification there.",
      "Save closure confirmation/ticket number and monitor bank/card statements; never share OTP/PIN/password with callers."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "urban-company-uc-plus",
    "name": "Urban Company UC Plus",
    "category": "Shopping",
    "difficulty": "Medium",
    "cancel_url": "https://pro.urbanclap.com/helpcenter",
    "support_email": "help@urbancompany.com",
    "refund_policy": "Check UC Plus terms in app/help centre before renewal; no clear public refund rule verified in search, so ask support in writing and keep reply.",
    "steps_merchant": [
      "Open the official Urban Company UC Plus app/website and sign in to the account used for purchase.",
      "Go to profile/account/subscription or billing section and cancel/turn off auto-renew; if no self-serve option, contact official support in writing.",
      "Confirm cancellation and save confirmation/screenshot with the end/renewal date.",
      "Check bank/UPI/card mandates separately and monitor the next statement; never share OTP/PIN with anyone."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "videocon-d2h",
    "name": "Videocon d2h",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://www.d2h.com/contact-us.html",
    "support_email": null,
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Videocon d2h app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "vision-ias",
    "name": "Vision IAS",
    "category": "EdTech",
    "difficulty": "Hard",
    "cancel_url": "https://visionias.in/refund/",
    "support_email": "enquiry@visionias.in",
    "refund_policy": "Once enrolled, fee generally not refunded/transferred; course change may deduct min 25% admin charges; extra-payment refunds within 15 days after proof.",
    "steps_merchant": [
      "Check your Vision IAS course/plan terms and payment receipt for cancellation window and refund rules.",
      "Raise cancellation/refund request through official support/contact channel from registered email/mobile, with order/invoice details.",
      "Ask for written confirmation of cancellation, auto-renewal stop and any refund decision.",
      "If paid via UPI AutoPay/EMI/app store, separately check that mandate/EMI/store subscription status."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "vyapar",
    "name": "Vyapar",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://vyaparapp.in/privacy",
    "support_email": null,
    "refund_policy": "Refund request within 7 days of purchase for 100% money back on purchases of 1 year or more; processing up to 7 business days per official policy page.",
    "steps_merchant": [
      "Export/download your data and invoices from Vyapar before cancelling.",
      "Open official account/subscription/billing settings and cancel or downgrade to free, choosing end-of-cycle if offered.",
      "Save confirmation email/screenshot showing end date and next charge status.",
      "Check card/UPI mandates separately and monitor next statement for unexpected renewal."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "watcho",
    "name": "Watcho",
    "category": "OTT",
    "difficulty": "Medium",
    "cancel_url": "https://watchopedia.watcho.com/terms-of-use",
    "support_email": "hello@watcho.com",
    "refund_policy": "Check official terms; not verified on the official page checked.",
    "steps_merchant": [
      "Sign in to the official Watcho app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "you-broadband",
    "name": "You Broadband",
    "category": "Telecom",
    "difficulty": "Hard",
    "cancel_url": "https://itapps.youbroadband.in/default/homeuser/faq.jsp",
    "support_email": "customercare@youbroadband.co.in",
    "refund_policy": "Official FAQ/terms: subscription fee and one-time payments are not refunded; modem deposit refunded after modem return and dues adjustment.",
    "steps_merchant": [
      "Sign in to the official You Broadband app or website with the account that was billed.",
      "Open Account / Profile / Subscription (or service) settings and look for Manage, Cancel, Turn off auto-renew or Disconnection.",
      "Confirm cancellation/disconnection and save the confirmation, reference number or screenshot; check the end date shown.",
      "If billed via Google Play, Apple, Amazon or a telecom/partner bundle, cancel with that biller instead, and also revoke any UPI AutoPay/card mandate in your payment app."
    ],
    "last_verified": "2026-12-31"
  },
  {
    "id": "zoho-books",
    "name": "Zoho Books",
    "category": "SaaS",
    "difficulty": "Easy",
    "cancel_url": "https://www.zoho.com/store/customer/cancel-subscription.html",
    "support_email": null,
    "refund_policy": "Cancel downgrades to Free Edition; refund full within first month (monthly) or 45 days (annual), forgotten renewal within 5 business days monthly/15 days annual per refund policy.",
    "steps_merchant": [
      "Export/download your data and invoices from Zoho Books before cancelling.",
      "Open official account/subscription/billing settings and cancel or downgrade to free, choosing end-of-cycle if offered.",
      "Save confirmation email/screenshot showing end date and next charge status.",
      "Check card/UPI mandates separately and monitor next statement for unexpected renewal."
    ],
    "last_verified": "2026-12-31"
  }
];
