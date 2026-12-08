/**
 * WhiteStyle Dental Clinic — GA4 AI Search Referral & 5-CTA Key Event Tracker
 * Targets: whitestyle.com, whitestyle.com/ja, whinish.com, whinish.com/ja
 * Active GA4 Properties: G-J75QHMVY8T (All domains), G-BYRZ7V9HEK (whitestyle.com)
 *
 * Safe to load on both legacy HTML (<script defer>) and Next.js (<Script strategy="afterInteractive">).
 * Uses window.dataLayer fallback so clicks are never lost even before gtag.js finishes booting.
 */
(function () {
  if (typeof window === "undefined" || window.__WHITESTYLE_AI_CTA_TRACKER__) return;
  window.__WHITESTYLE_AI_CTA_TRACKER__ = true;

  var AI_REFERRER_RULES = [
    { name: "chatgpt", re: /(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/i },
    { name: "perplexity", re: /(^|\.)perplexity\.ai$/i },
    { name: "gemini", re: /(^|\.)(gemini\.google\.com|bard\.google\.com)$/i },
    { name: "claude", re: /(^|\.)claude\.ai$/i },
    { name: "copilot", re: /(^|\.)(copilot\.microsoft\.com|edgeservices\.bing\.com)$/i },
    { name: "naver_cue", re: /(^|\.)cue\.search\.naver\.com$/i },
    { name: "deepseek", re: /(^|\.)deepseek\.com$/i },
    { name: "grok", re: /(^|\.)(grok\.com|x\.ai)$/i },
    { name: "meta_ai", re: /(^|\.)meta\.ai$/i },
    { name: "poe", re: /(^|\.)poe\.com$/i },
    { name: "you", re: /(^|\.)you\.com$/i },
    { name: "wrtn", re: /(^|\.)wrtn\.ai$/i }
  ];

  var STORAGE_KEY_SRC = "ws_ai_origin_source";
  var STORAGE_KEY_LANDING = "ws_ai_origin_landing";

  function sendGtagEvent(eventName, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
      } else {
        window.dataLayer.push(["event", eventName, params]);
      }
    } catch (_) {
      // Fail silently so user navigation is never interrupted
    }
  }

  function detectAiSource() {
    var refHost = "";
    try {
      if (document.referrer) {
        refHost = new URL(document.referrer).hostname.toLowerCase();
      }
    } catch (_) {}

    for (var i = 0; i < AI_REFERRER_RULES.length; i++) {
      if (refHost && AI_REFERRER_RULES[i].re.test(refHost)) {
        return { source: AI_REFERRER_RULES[i].name, host: refHost };
      }
    }

    // Fallback: ChatGPT / Perplexity sometimes attach utm_source=chatgpt.com or similar
    try {
      var utm = (new URLSearchParams(window.location.search).get("utm_source") || "").toLowerCase();
      for (var j = 0; j < AI_REFERRER_RULES.length; j++) {
        if (utm && (utm.indexOf(AI_REFERRER_RULES[j].name) !== -1 || AI_REFERRER_RULES[j].re.test(utm))) {
          return { source: AI_REFERRER_RULES[j].name, host: utm };
        }
      }
    } catch (_) {}

    return null;
  }

  function getSiteLocale() {
    var p = (window.location.pathname || "/").toLowerCase();
    var q = (window.location.search || "").toLowerCase();
    if (p.indexOf("/ja") === 0 || q.indexOf("mir_code=12187") !== -1) return "ja";
    if (p.indexOf("/en") === 0) return "en";
    return "ko";
  }

  function recordAiSessionIfMatched() {
    var detected = detectAiSource();
    if (!detected) return;
    try {
      if (!sessionStorage.getItem(STORAGE_KEY_SRC)) {
        sessionStorage.setItem(STORAGE_KEY_SRC, detected.source);
        sessionStorage.setItem(STORAGE_KEY_LANDING, window.location.pathname);
        sendGtagEvent("ai_search_session_start", {
          ai_origin_source: detected.source,
          ai_referrer_host: detected.host,
          site_locale: getSiteLocale(),
          landing_path: window.location.pathname,
          transport_type: "beacon"
        });
      }
    } catch (_) {}
  }

  function getStoredAiSource() {
    try {
      return sessionStorage.getItem(STORAGE_KEY_SRC) || "none";
    } catch (_) {
      return "none";
    }
  }

  function classifyCtaHref(href) {
    if (!href) return null;
    var low = href.toLowerCase().trim();
    var digits = low.replace(/[^0-9]/g, "");

    if (low.indexOf("booking.naver.com") !== -1 || (low.indexOf("map.naver.com") !== -1 && low.indexOf("booking") !== -1)) {
      return { event: "click_naver_booking", channel: "naver_booking" };
    }
    if (low.indexOf("pf.kakao.com") !== -1 || low.indexOf("open.kakao.com") !== -1) {
      return { event: "click_kakao_consult", channel: "kakao_consult" };
    }
    if (low.indexOf("line.me") !== -1 || low.indexOf("lin.ee") !== -1) {
      return { event: "click_line_jp", channel: "line_jp" };
    }
    if (low.indexOf("tel:") === 0) {
      if (digits.indexOf("1030465010") !== -1) {
        return { event: "click_tel_jp_direct", channel: "tel_jp_interpreter_direct" };
      }
      if (digits.indexOf("15777287") !== -1 || digits.indexOf("025697528") !== -1 || digits.indexOf("25697528") !== -1) {
        return { event: "click_tel_kr", channel: "tel_kr_main" };
      }
      return { event: "click_tel_other", channel: "tel_other" };
    }
    return null;
  }

  recordAiSessionIfMatched();

  document.addEventListener(
    "click",
    function (evt) {
      var target = evt.target;
      if (!target || typeof target.closest !== "function") return;
      var anchor = target.closest("a[href]");
      if (!anchor) return;

      var href = anchor.getAttribute("href") || "";
      var matched = classifyCtaHref(href);
      if (!matched) return;

      var label = (anchor.innerText || anchor.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 80);
      sendGtagEvent(matched.event, {
        cta_channel: matched.channel,
        link_url: href,
        link_text: label,
        page_path: window.location.pathname,
        site_locale: getSiteLocale(),
        ai_origin_source: getStoredAiSource(),
        transport_type: "beacon"
      });
    },
    true
  );
})();
