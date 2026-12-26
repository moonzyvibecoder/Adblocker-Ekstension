// content.js
const AD_SELECTORS = [
  '[id^="google_ads"]', '[id^="div-gpt-ad"]', '[id^="ad-slot"]', '[id^="ad-banner"]',
  '[id^="banner-ad"]', '[class*="ad-slot"]', '[class*="ad-container"]', '[class*="ad-wrapper"]',
  '[class*="ad-banner"]', '[class*="ad-box"]', '[class*="adsbygoogle"]', '[class^="ad-"]',
  '[class$="-ad"]', '[class*="-ad-"]', '[class*=" ad-"]', '[class*=" ads"]', '[class*="ads-"]',
  '.adsbygoogle', '.advertisement', '.advert', '.sponsored', '.promoted', '.banner-ad',
  '[data-ad]', '[data-ad-slot]', '[aria-label="Advertisement"]',
  'iframe[src*="doubleclick.net"]', 'iframe[src*="googlesyndication.com"]',
  'iframe[src*="adservice.google"]', 'iframe[src*="amazon-adsystem"]',
  'iframe[src*="hotjar.com"]', 'iframe[src*="yandex.ru"]', 'iframe[src*="ads"]',
  'iframe[src*="banner"]', 'iframe[src*="sentry.io"]', 'iframe[src*="bugsnag.com"]',
  'ins.adsbygoogle', '[class*="advertisement"]', 'div[id*="ad-"]', 'iframe[src*="adcolony"]',
  'iframe[src*="facebook.com/plugins"]', 'iframe[src*="platform.twitter.com"]',
  'iframe[src*="badge.linkedin.com"]', 'iframe[src*="pinterest.com/pin"]',
  'iframe[src*="unityads"]', 'iframe[src*="yahoo.com"]', 'iframe[src*="gemini"]',
  'iframe[src*="freshmarketer"]', 'iframe[src*="mouseflow"]', 'iframe[src*="appsflyer"]',
  'iframe[src*="tiktok.com"]', 'iframe[src*="byteoversea.com"]',
  'img[src*="pixel.facebook"]', 'img[src*="analytics"]', 'img[src*="tracking"]',
  'img[src*="metrics"]', 'img[src*="telemetry"]', 'img[src*="geo.yahoo"]',
  'img[src*="fingerprint"]', 'img[src*="crwdcntrl"]', 'img[src*="bidswitch"]',
  'img[src*="tiktok.com"]', 'img[src*="byteoversea.com"]',
  'script[src*="ads.js"]', 'script[src*="pagead.js"]', 'script[src*="adsbygoogle.js"]',
  'script[src*="unityads"]', 'script[src*="gemini.yahoo"]', 'script[src*="freshmarketer"]',
  'script[src*="fingerprintjs"]', 'script[src*="fpjs.io"]', 'script[src*="appsflyer"]',
  'script[src*="google-analytics"]', 'script[src*="googletagmanager"]',
  'script[src*="hotjar"]', 'script[src*="yandex"]', 'script[src*="sentry"]', 'script[src*="bugsnag"]',
  'script[src*="tiktok.com"]', 'script[src*="byteoversea.com"]'
];

const TRACKER_COOKIES = [
  "_ga", "_gid", "_gat", "_gac_", "_gcl_", "_ym_uid", "_ym_d", "_ym_isad", "_ym_visorc",
  "_hjSessionUser_", "_hjSession_", "_hjAbsoluteSessionInProgress", "_clck", "_clsk",
  "mp_", "ajs_", "amplitude_", "sentry_", "bugsnag_", "logrocket_",
  "_fbp", "_fbc", "fr", "IDE", "NID", "datadome", "_pin_unauth", "_tt_enable_cookie",
  "personalization_id", "MUID", "MR", "SRM_B", "ANONCHK", "CLID", "SM", "s_vi", "s_fid",
  "A3", "B", "s_v_web_id", "s_did", "unityads", "unityads_uid", "_uet", "_uetvid",
  "_scid", "_scid_session", "_branch_match_id", "_branch_referrer", "ajs_user_id",
  "ajs_anonymous_id", "ajs_group_id", "amplitude_id", "mp_mixpanel__c", "fs_uid",
  "_ttp", "ttclid", "tt_cs_id", "tt_u_id"
];

const STEALTH_DOMAINS = [
  "doubleclick.net", "googlesyndication.com", "googleadservices.com",
  "google-analytics.com", "googletagmanager.com", "adservice.google.com",
  "adcolony.com", "amazonaws.com", "facebook.com", "twitter.com",
  "linkedin.com", "pinterest.com", "reddit.com", "redditmedia.com",
  "xiaomi.com", "miui.com", "oppomobile.com", "realme.com", "realmemobile.com",
  "hicloud.com", "apple.com", "icloud.com", "mzstatic.com",
  "samsung.com", "samsungads.com", "2o7.net", "ads.js", "pagead.js",
  "yahoo.com", "yahooinc.com", "unity3d.com", "unityads",
  "freshmarketer.com", "mouseflow.com", "hotjar.com", "appsflyer.com",
  "adjust.com", "branch.io", "kochava.com", "fingerprintjs.com", "fpjs.io",
  "crwdcntrl.net", "bluekai.com", "bidswitch.net", "mathtag.com",
  "yandex.ru", "yandex.net", "mc.yandex.ru", "an.yandex.ru",
  "sentry.io", "sentry-cdn.com", "bugsnag.com", "d2wy8f7a9ursnm.cloudfront.net",
  "tiktok.com", "byteoversea.com"
];

let settings = null;
let pendingCount = 0;
let observer = null;
let mutationQueue = [];
let flushScheduled = false;
let stealthApplied = false;

function normalizeHost(host) {
  return String(host || "").replace(/^www\./, "");
}

function isWhitelisted(host, whitelist) {
  const normalized = normalizeHost(host);
  return whitelist.some((domain) => normalized === domain || normalized.endsWith(`.${domain}`));
}

function isTracker(url) {
  if (!url || typeof url !== 'string') return false;
  const lower = url.toLowerCase();
  return STEALTH_DOMAINS.some(d => lower.includes(d)) ||
         lower.includes('analytics.js') ||
         lower.includes('gtag/js') ||
         lower.includes('hotjar') ||
         lower.includes('metrika') ||
         lower.includes('sentry') ||
         lower.includes('bugsnag') ||
         lower.includes('googletagmanager') ||
         lower.includes('google-analytics') ||
         lower.includes('tiktok') ||
         lower.includes('byteoversea');
}

function clearTrackers() {
  const domain = location.hostname;
  const paths = ["/", "/;path=/"];
  TRACKER_COOKIES.forEach((cookieName) => {
    paths.forEach((path) => {
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; domain=${domain}`;
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; domain=.${domain}`;
    });
  });
}

function injectCSS() {
  const style = document.createElement("style");
  style.id = "__cb_style_" + Math.random().toString(36).slice(2, 8);
  style.textContent = `
    ${AD_SELECTORS.join(",")} {
      display: none !important;
      height: 0 !important;
      width: 0 !important;
      min-height: 0 !important;
      min-width: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      opacity: 0 !important;
      pointer-events: none !important;
      visibility: hidden !important;
    }
    [style*="width: 300px"], [style*="width: 728px"], [style*="width: 160px"] {
      display: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

async function loadSettings() {
  settings = await chrome.runtime.sendMessage({ type: "getState" });
}

function hideAds(root = document) {
  if (!settings?.enabled) return;
  if (isWhitelisted(location.hostname, settings.whitelist)) return;
  const selector = AD_SELECTORS.join(",");
  const elements = root.querySelectorAll(selector);
  elements.forEach((element) => {
    if (element.dataset.cbHidden === "1") return;
    element.dataset.cbHidden = "1";
    element.style.setProperty("display", "none", "important");
    element.style.setProperty("height", "0", "important");
    element.style.setProperty("width", "0", "important");
    element.style.setProperty("visibility", "hidden", "important");
    pendingCount += 1;
  });
  if (pendingCount > 0) {
    chrome.runtime.sendMessage({ type: "blocked", count: pendingCount, resourceType: "other" });
    pendingCount = 0;
  }
}

function flushMutations() {
  if (flushScheduled) return;
  flushScheduled = true;
  requestAnimationFrame(() => {
    flushScheduled = false;
    const batch = mutationQueue;
    mutationQueue = [];
    batch.forEach((node) => hideAds(node));
  });
}

function startObserver() {
  if (observer) observer.disconnect();
  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          mutationQueue.push(node);
        }
      }
    }
    flushMutations();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

function applyStealth() {
  if (stealthApplied) return;
  stealthApplied = true;

  const origCreateElement = document.createElement;
  document.createElement = function(tagName, options) {
    const el = origCreateElement.call(document, tagName, options);
    if (tagName.toLowerCase() === 'script') {
      const origSetAttribute = el.setAttribute;
      el.setAttribute = function(name, value) {
        if (name.toLowerCase() === 'src' && isTracker(value)) {
          return;
        }
        return origSetAttribute.call(this, name, value);
      };
      let srcValue = '';
      try {
        Object.defineProperty(el, 'src', {
          set: function(val) {
            if (isTracker(val)) return;
            srcValue = val;
            this.setAttribute('src', val);
          },
          get: function() { return srcValue; },
          configurable: true
        });
      } catch (e) {}
    }
    return el;
  };

  const origAppendChild = Element.prototype.appendChild;
  Element.prototype.appendChild = function (el) {
    if (el.tagName === "SCRIPT" && el.src && isTracker(el.src)) {
      return el;
    }
    return origAppendChild.call(this, el);
  };

  const origInsertBefore = Element.prototype.insertBefore;
  Element.prototype.insertBefore = function (newNode, referenceNode) {
    if (newNode.tagName === "SCRIPT" && newNode.src && isTracker(newNode.src)) {
      return newNode;
    }
    return origInsertBefore.call(this, newNode, referenceNode);
  };

  const origWrite = document.write;
  document.write = function(html) {
    if (typeof html === 'string') {
      const lower = html.toLowerCase();
      if (lower.includes('google-analytics') || lower.includes('hotjar') || lower.includes('yandex') || lower.includes('sentry') || lower.includes('bugsnag') || lower.includes('tiktok')) {
        return;
      }
    }
    return origWrite.call(document, html);
  };

  const origSendBeacon = navigator.sendBeacon;
  navigator.sendBeacon = function(url, data) {
    if (isTracker(url)) return true;
    return origSendBeacon.call(navigator, url, data);
  };

  const origXHROpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...args) {
    if (isTracker(url)) {
      this.__blocked = true;
    }
    return origXHROpen.call(this, method, url, ...args);
  };

  const origXHRSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function(data) {
    if (this.__blocked) return;
    return origXHRSend.call(this, data);
  };

  const observer2 = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if ((node.tagName === "IFRAME" || node.tagName === "SCRIPT") && isTracker(node.src)) {
            node.remove();
          }
          const elements = node.querySelectorAll('iframe, script');
          elements.forEach(el => {
            if (isTracker(el.src)) el.remove();
          });
        }
      }
    }
  });
  observer2.observe(document.documentElement, { childList: true, subtree: true });

  const adGlobals = [
    "adsbygoogle", "googletag", "dataLayer", "ga", "gtag", "_gaq", "fbq", "hj",
    "mixpanel", "_fbq", "twttr", "pintrk", "rdt", "lintrk", "insights",
    "miTrack", "oppoAd", "realmeTrack", "huaweiMetrics", "samsungAd", "appleAds",
    "yahooAnalytics", "ywa", "unityAds", "UnityAds", "fs", "FS", "FullStory",
    "branch", "branch_instance", "ajs", "analytics", "heap", "_hsq", "hj",
    "mParticle", "mp", "mparticle", "optimizely", "gaGlobal", "google_tag_manager",
    "Sentry", "Bugsnag", "ym", "ttq", "TiktokAnalyticsObject"
  ];
  adGlobals.forEach((name) => {
    try {
      if (!(name in window)) {
        Object.defineProperty(window, name, {
          configurable: true,
          get() { return undefined; },
          set() {}
        });
      }
    } catch {}
  });

  const trackingParams = [
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "fbclid", "gclid", "gclsrc", "dclid", "msclkid", "mc_eid", "mc_cid", "yclid",
    "twclid", "ttclid", "li_fat_id", "epik", "s_kwcid", "_branch_match_id",
    "_branch_referrer", "irclickid", "igshid", "sc_cid", "wickedid", "oly_enc_id",
    "oly_anon_id", "vero_id", "mkt_tok", "trk_contact", "cmpid", "camp", "ad_id"
  ];
  const origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function (input, init) {
      if (typeof input === "string") {
        if (isTracker(input)) return new Promise(() => {});
        try {
          const u = new URL(input, location.origin);
          trackingParams.forEach((p) => u.searchParams.delete(p));
          input = u.toString();
        } catch {}
      } else if (input instanceof Request) {
        if (isTracker(input.url)) return new Promise(() => {});
        try {
          const u = new URL(input.url, location.origin);
          trackingParams.forEach((p) => u.searchParams.delete(p));
          input = new Request(u.toString(), input);
        } catch {}
      }
      return origFetch.call(this, input, init);
    };
  }
}

async function init() {
  await loadSettings();
  if (!settings?.enabled) return;
  if (isWhitelisted(location.hostname, settings.whitelist)) return;

  if (settings.stealthMode) applyStealth();
  injectCSS();
  clearTrackers();
  setInterval(clearTrackers, 1500);

  hideAds(document);
  startObserver();
}

init();