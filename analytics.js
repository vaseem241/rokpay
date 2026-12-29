// RokPay — Google Analytics 4 (always on, owner decision 2026-12-29).
// Tracks page views and generic clicks/events at every stage.
// NEVER sent: typed search text, statement contents/results, amounts, dates,
// service names typed by the user, or any UPI/bank/card/login details.
(function () {
  "use strict";
  var MEASUREMENT_ID = "G-SF749QQFQB";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted"
  });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var ALLOWED_EVENTS = {
    guide_open: ["service_id", "category"],
    official_link_click: ["service_id"],
    full_guide_click: ["service_id"],
    search_used: [],
    category_filter: ["category"],
    difficulty_filter: ["difficulty"],
    pagination: ["page"],
    per_page_change: ["per_page"],
    reminder_set: ["days_before"],
    ics_download: ["days_before"],
    email_copy: [],
    whatsapp_share: [],
    savings_calc: [],
    autopay_check_open: [],
    wizard_app_select: ["app"],
    statement_scan: [],
    modal_close: []
  };
  window.rokpayTrack = function (name, params) {
    if (!Object.prototype.hasOwnProperty.call(ALLOWED_EVENTS, name)) { return; }
    var clean = {};
    ALLOWED_EVENTS[name].forEach(function (k) {
      var v = params && params[k];
      if (typeof v === "string" || typeof v === "number") { clean[k] = v; }
    });
    gtag("event", name, clean);
  };

  // Generic outbound-link click tracking: destination domain only.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) { return; }
    try {
      var u = new URL(a.href, window.location.href);
      if (u.hostname && u.hostname !== window.location.hostname) {
        gtag("event", "outbound_click", { link_domain: u.hostname });
      }
    } catch (err) { /* ignore */ }
  });
})();
