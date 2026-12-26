// background.js
const BLOCKLIST = [
  // TikTok & ByteDance
  "ads-api.tiktok.com", "analytics.tiktok.com", "ads-sg.tiktok.com",
  "analytics-sg.tiktok.com", "business-api.tiktok.com", "ads.tiktok.com",
  "log.byteoversea.com", "mon.tiktokv.com", "log.tiktokv.com",

  // Analytics, Session Replay & Behavioral
  "dick.googleanalytics.com", "click.googleanalytics.com",
  "www.google-analytics.com", "ssl.google-analytics.com", "google-analytics.com",
  "www.googletagmanager.com", "googletagmanager.com", "analytics.google.com",
  "freshmarketer.com", "claritybt.freshmarketer.com", "fwtracks.freshmarketer.com",
  "siftscience.com", "cdn.siftscience.com", "cdn.permutive.com",
  "onetag-sys.com", "pippio.com", "id5-sync.com",
  "mouseflow.com", "cdn.mouseflow.com", "o2.mouseflow.com", "gtm.mouseflow.com", "api.mouseflow.com",
  "adm.hotjar.com", "identify.hotjar.com", "insights.hotjar.com",
  "script.hotjar.com", "surveys.hotjar.com", "careers.hotjar.com", "static.hotjar.com", "vars.hotjar.com",
  "mc.yandex.ru", "an.yandex.ru", "yandex.ru", "yandex.net",
  "clarity.ms", "mixpanel.com", "segment.com", "segment.io", "amplitude.com",
  "heapanalytics.com", "matomo.cloud", "plausible.io", "luckyorange.com",
  "inspectlet.com", "fullstory.com", "quantummetric.com", "smartlook.com",
  
  // Error Monitoring
  "sentry.io", "ingest.sentry.io", "sentry.com", "browser.sentry-cdn.com", "js.sentry-cdn.com", "sentry-cdn.com",
  "bugsnag.com", "notify.bugsnag.com", "sessions.bugsnag.com", "d2wy8f7a9ursnm.cloudfront.net",
  "raygun.io", "rollbar.com", "trackjs.com", "atatus.com", "appsignal.com", "honeybadger.io", "airbrake.io",
  "newrelic.com", "nr-data.net", "js-agent.newrelic.com", "datadoghq.com", "datadoghq.eu",
  "logrocket.io", "logrocket.com", "lr-ingest.io", "lr-in.com",
  
  // Mobile Attribution
  "app.appsflyer.com", "appsflyer.com", "app.adjust.com", "adjust.com",
  "api2.branch.io", "brnc.it", "kochava.com", "control.kochava.com",
  "tenjin.io", "singular.net",
  
  // Data Brokers / DMPs / Identity Resolution
  "crwdcntrl.net", "bcp.crwdcntrl.net", "tags.crwdcntrl.net", "ad.crwdcntrl.net", "sync.crwdcntrl.net",
  "bidswitch.net", "prod.uidapi.com", "bluekai.com", "tags.bluekai.com",
  "adsrvr.org", "casalemedia.com", "33across.com", "agkn.com", "liadm.com",
  "rlcdn.com", "tapad.com", "tribalfusion.com", "turn.com", "mathtag.com",
  "sync.mathtag.com", "pixel.mathtag.com", "exelator.com", "demdex.net", "omtrdc.net",
  "everesttech.net", "sync-tm.everesttech.net", "adnxs.com", "rubiconproject.com",
  "pubmatic.com", "openx.net", "indexww.com", "sharethrough.com", "gumgum.com",
  "districtm.io", "sovrn.com", "triplelift.com", "yieldmo.com", "criteo.com", "criteo.net",
  
  // Fingerprinting & Fraud Detection
  "fingerprintjs.com", "fpjs.io", "maxmind.com", "datadome.co",
  
  // Yahoo Trackers
  "analytics.yahoo.com", "geo.yahoo.com", "udcm.yahoo.com",
  "analytics.query.yahoo.com", "partnerads.ysm.yahoo.com",
  "log.fc.yahoo.com", "gemini.yahoo.com", "adtech.yahooinc.com", "ads.yahoo.com",
  
  // Unity Ads
  "auction.unityads.unity3d.com", "webview.unityads.unity3d.com",
  "config.unityads.unity3d.com", "adserver.unityads.unity3d.com",
  "unityads.unity3d.com", "unity3d.com",
  
  // Device Telemetry (Realme, Xiaomi, Oppo, Huawei)
  "iot-eu-logger.realme.com", "iot-logger.realme.com",
  "bdapi-ads.realmemobile.com", "bdapi-in-ads.realmemobile.com",
  "api.ad.xiaomi.com", "data.mistat.xiaomi.com", "data.mistat.india.xiaomi.com",
  "data.mistat.rus.xiaomi.com", "sdkconfig.ad.xiaomi.com", "sdkconfig.ad.intl.xiaomi.com",
  "tracking.rus.miui.com", "adsfs.oppomobile.com", "adx.ads.oppomobile.com",
  "ck.ads.oppomobile.com", "data.ads.oppomobile.com",
  "metrics.data.hicloud.com", "metrics2.data.hicloud.com", "metrics1.data.hicloud.com",
  "metrics5.data.hicloud.com", "metrics31.data.hicloud.com", "grs.hicloud.com",
  "logservice.hicloud.com", "logservice1.hicloud.com", "logbak.hicloud.com", "log.data.hicloud.com",
  "click.oneplus.cn",
  
  // Apple & Samsung
  "iadsdk.apple.com", "metrics.icloud.com", "metrics.mzstatic.com",
  "api-adservices.apple.com", "books-analytics-events.apple.com",
  "weather-analytics-events.apple.com", "notes-analytics-events.apple.com",
  "stocks-analytics-events.apple.com", "news-analytics-events.apple.com",
  "app-measurement.com", "samsungads.com", "smetrics.samsung.com",
  "samsung-com.112.2o7.net", "samsungapps.com", "samsungacr.com",
  
  // Social Media
  "pixel.facebook.com", "an.facebook.com", "static.ads-twitter.com", "ads-api.twitter.com",
  "ads.linkedin.com", "analytics.pointdrive.linkedin.com", "ads.pinterest.com",
  "log.pinterest.com", "trk.pinterest.com", "events.reddit.com", "events.redditmedia.com",
  "ads.youtube.com",
  
  // Amazon & Google Ads
  "adtago.s3.amazonaws.com", "analyticsengine.s3.amazonaws.com",
  "analytics.s3.amazonaws.com", "advice-ads.s3.amazonaws.com", "amazon-adsystem.com",
  "pagead2.googlesyndication.com", "adservice.google.com", "pagead2.googleadservices.com",
  "afs.googlesyndication.com", "doubleclick.net", "googlesyndication.com",
  "googleadservices.com",
  
  // Adcolony & General Ad Networks
  "ads30.adcolony.com", "adc3-launch.adcolony.com", "events3alt.adcolony.com", "wd.adcolony.com",
  "advertising.com", "taboola.com", "outbrain.com", "scorecardresearch.com",
  "quantserve.com", "zedo.com", "revcontent.com", "mgid.com", "propellerads.com",
  "popads.net", "adcash.com", "clickadu.com", "exoclick.com", "juicyads.com",
  "trafficjunky.com", "adsterra.com", "media.net", "smartadserver.com",
  "springserve.com", "innovid.com", "tremorhub.com", "adsafeprotected.com",
  "moatads.com", "doubleverify.com", "adform.net", "flashtalking.com",
  "sizmek.com", "serving-sys.com", "adobedtm.com"
];

const AD_PATHS = [
  "*/ads/*", "*/adserver/*", "*/banners/*", "*/ad-banner/*",
  "*/advertising/*", "*/sponsored/*", "*/ad_slot/*", "*/ad_img/*",
  "*/pagead/*", "*/adframe/*", "*/adclick/*", "*/adserve/*",
  "*/analytics/*", "*/track/*", "*/pixel/*", "*/metrics/*", "*/telemetry/*",
  "*/partnerads/*", "*/adtech/*", "*/fingerprint/*", "*/v1/attribution/*",
  "*google-analytics*", "*googletagmanager*", "*hotjar*", "*yandex*", "*sentry*", "*bugsnag*",
  "*tiktok*", "*byteoversea*"
];

const RESOURCE_TYPES = [
  "main_frame", "sub_frame", "script", "image", "xmlhttprequest",
  "stylesheet", "font", "media", "ping", "other", "csp_report"
];

const BASE_BLOCK_ID = 1000;
const BASE_ALLOW_ID = 9000;
const BASE_ANTI_ID = 8000;

const DEFAULT_SETTINGS = {
  enabled: true,
  whitelist: [],
  blockedCount: 0,
  stealthMode: true,
  stats: { scripts: 0, images: 0, iframes: 0, xmlhttprequest: 0, other: 0 }
};

async function getSettings() {
  const stored = await chrome.storage.local.get(["enabled", "whitelist", "blockedCount", "stealthMode", "stats"]);
  return { ...DEFAULT_SETTINGS, ...stored, stats: { ...DEFAULT_SETTINGS.stats, ...(stored.stats || {}) } };
}

async function saveSettings(patch) {
  await chrome.storage.local.set(patch);
}

async function clearDynamicRules() {
  const rules = await chrome.declarativeNetRequest.getDynamicRules();
  if (!rules.length) return;
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: rules.map((rule) => rule.id)
  });
}

async function syncRules() {
  const settings = await getSettings();
  await clearDynamicRules();
  if (!settings.enabled) return;

  const addRules = [];

  BLOCKLIST.forEach((domain, index) => {
    addRules.push({
      id: BASE_BLOCK_ID + index,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: `||${domain}^`,
        resourceTypes: RESOURCE_TYPES
      }
    });
  });

  AD_PATHS.forEach((path, index) => {
    addRules.push({
      id: BASE_BLOCK_ID + BLOCKLIST.length + index,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: path,
        resourceTypes: ["image", "sub_frame", "script", "xmlhttprequest"]
      }
    });
  });

  settings.whitelist.forEach((domain, index) => {
    addRules.push({
      id: BASE_ALLOW_ID + index,
      priority: 2,
      action: { type: "allowAllRequests" },
      condition: {
        requestDomains: [domain],
        resourceTypes: ["main_frame"]
      }
    });
  });

  if (settings.stealthMode) {
    addRules.push({
      id: BASE_ANTI_ID + 1,
      priority: 3,
      action: {
        type: "modifyHeaders",
        requestHeaders: [
          { header: "referer", operation: "remove" },
          { header: "dnt", operation: "set", value: "1" },
          { header: "sec-ch-ua", operation: "remove" }
        ]
      },
      condition: { resourceTypes: RESOURCE_TYPES }
    });
  }

  if (addRules.length) {
    await chrome.declarativeNetRequest.updateDynamicRules({ addRules });
  }
}

async function incrementBlockedCount(count = 1, type = "other") {
  const settings = await getSettings();
  const stats = settings.stats;
  if (stats[type] !== undefined) stats[type] += count;
  else stats.other += count;
  await saveSettings({ blockedCount: settings.blockedCount + count, stats });
}

chrome.runtime.onInstalled.addListener(async () => {
  await saveSettings(await getSettings());
  await syncRules();
});

chrome.runtime.onStartup.addListener(syncRules);

if (chrome.declarativeNetRequest.onRuleMatchedDebug) {
  chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((info) => {
    if (info.rule.ruleId >= BASE_BLOCK_ID && info.rule.ruleId < BASE_ALLOW_ID) {
      incrementBlockedCount(1, info.request.type);
    }
  });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    if (message.type === "getState") {
      sendResponse(await getSettings());
      return;
    }
    if (message.type === "setEnabled") {
      await saveSettings({ enabled: Boolean(message.enabled) });
      await syncRules();
      sendResponse(await getSettings());
      return;
    }
    if (message.type === "setStealth") {
      await saveSettings({ stealthMode: Boolean(message.stealthMode) });
      await syncRules();
      sendResponse(await getSettings());
      return;
    }
    if (message.type === "toggleWhitelist") {
      const settings = await getSettings();
      const domain = String(message.domain || "").trim();
      if (!domain) { sendResponse(await getSettings()); return; }
      let whitelist = [...settings.whitelist];
      if (whitelist.includes(domain)) whitelist = whitelist.filter((item) => item !== domain);
      else whitelist.push(domain);
      await saveSettings({ whitelist });
      await syncRules();
      sendResponse(await getSettings());
      return;
    }
    if (message.type === "blocked") {
      await incrementBlockedCount(Number(message.count) || 1, message.resourceType || "other");
      sendResponse({ ok: true });
      return;
    }
    if (message.type === "resetStats") {
      await saveSettings({ blockedCount: 0, stats: DEFAULT_SETTINGS.stats });
      sendResponse(await getSettings());
      return;
    }
  })();
  return true;
});