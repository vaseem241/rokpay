// RokPay — consent-gated Google Analytics 4.
// GA loads ONLY after the visitor accepts. Search text, service names typed
// by the user, amounts and dates are never sent to analytics — only generic
// event names plus, for guide_open, the directory service id and category.
// Consent can be withdrawn anytime via the "Cookie settings" link.
(function () {
  "use strict";
  var MEASUREMENT_ID = "G-SF749QQFQB";
  var KEY = "rokpay_analytics_consent"; // "granted" | "denied"
  var loaded = false;

  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* private mode */ }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  // Consent Mode v2: everything denied until the visitor chooses.
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied"
  });

  function loadGA() {
    if (loaded) { return; }
    loaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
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
  }

  // Safe event helper used by app.js. Allowlist only: generic event names,
  // and for guide_open the directory service id + category. Anything else
  // (typed search text, amounts, dates, names) is dropped here.
  var ALLOWED_EVENTS = {
    guide_open: ["service_id", "category"],
    ics_download: [],
    email_copy: [],
    whatsapp_share: [],
    savings_calc: [],
    autopay_check_open: [],
    wizard_app_select: ["app"],
    statement_scan: []
  };
  window.rokpayTrack = function (name, params) {
    if (stored() !== "granted" || !loaded) { return; }
    if (!Object.prototype.hasOwnProperty.call(ALLOWED_EVENTS, name)) { return; }
    var clean = {};
    ALLOWED_EVENTS[name].forEach(function (k) {
      if (params && typeof params[k] === "string") { clean[k] = params[k]; }
    });
    gtag("event", name, clean);
  };

  function banner() {
    var old = document.getElementById("cookieConsent");
    if (old) { old.remove(); }
    var box = document.createElement("div");
    box.id = "cookieConsent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie consent");
    box.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;" +
      "background:#111827;color:#f9fafb;border-radius:12px;padding:14px 16px;" +
      "box-shadow:0 8px 30px rgba(0,0,0,.35);font-size:14px;line-height:1.45;max-width:640px;margin:0 auto";
    var privacyHref = /\/pages\//.test(window.location.pathname) ? "../privacy.html" : "privacy.html";
    box.innerHTML =
      "<p style='margin:0 0 10px'>We use Google Analytics cookies, only with your consent, " +
      "to count visits and see which cancellation guides help most. RokPay works fully without them, " +
      "and what you type (search text, amounts, dates) is never sent to analytics. " +
      "<a href='" + privacyHref + "' style='color:#6ee7b7'>Privacy &amp; disclosure</a></p>" +
      "<div style='display:flex;gap:10px;flex-wrap:wrap'>" +
      "<button type='button' id='cookieAccept' style='flex:1;min-width:120px;padding:10px;border:0;border-radius:8px;background:#059669;color:#fff;font-weight:600;cursor:pointer'>Accept analytics</button>" +
      "<button type='button' id='cookieReject' style='flex:1;min-width:120px;padding:10px;border:1px solid #4b5563;border-radius:8px;background:transparent;color:#f9fafb;font-weight:600;cursor:pointer'>Reject</button>" +
      "</div>";
    document.body.appendChild(box);
    document.getElementById("cookieAccept").addEventListener("click", function () {
      store("granted"); box.remove(); loadGA();
    });
    document.getElementById("cookieReject").addEventListener("click", function () {
      store("denied"); box.remove();
      // Withdrawal: if GA already loaded this session, deny again at once.
      gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied"
      });
    });
  }

  function settingsLink() {
    var a = document.createElement("a");
    a.href = "#";
    a.textContent = "Cookie settings";
    a.addEventListener("click", function (e) { e.preventDefault(); banner(); });
    var footer = document.querySelector("footer .container") || document.querySelector("footer");
    if (footer) {
      var p = document.createElement("p");
      p.appendChild(a);
      footer.appendChild(p);
    } else {
      a.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:9998;font-size:12px";
      document.body.appendChild(a);
    }
  }

  function init() {
    settingsLink();
    var choice = stored();
    if (choice === "granted") { loadGA(); }
    else if (choice !== "denied") { banner(); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
