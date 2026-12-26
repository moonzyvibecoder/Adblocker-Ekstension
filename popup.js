// popup.js
const enabledInput = document.querySelector("#enabled");
const stealthInput = document.querySelector("#stealth");
const countEl = document.querySelector("#count");
const statusEl = document.querySelector("#status");
const siteEl = document.querySelector("#site");
const whitelistBtn = document.querySelector("#whitelistBtn");
const resetBtn = document.querySelector("#resetBtn");

const statScript = document.querySelector("#statScript");
const statImage = document.querySelector("#statImage");
const statFrame = document.querySelector("#statFrame");
const statXhr = document.querySelector("#statXhr");

let currentHost = "";

function normalizeHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function isWhitelisted(host, whitelist) {
  return whitelist.some((domain) => {
    return host === domain || host.endsWith(`.${domain}`);
  });
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function getState() {
  return chrome.runtime.sendMessage({ type: "getState" });
}

async function render() {
  const tab = await getActiveTab();
  currentHost = normalizeHost(tab?.url || "");

  const state = await getState();

  enabledInput.checked = state.enabled;
  stealthInput.checked = state.stealthMode;
  countEl.textContent = state.blockedCount;
  statusEl.textContent = state.enabled ? "Aktif" : "Nonaktif";
  statusEl.classList.toggle("off", !state.enabled);
  siteEl.textContent = currentHost || "Halaman ini";

  statScript.textContent = state.stats.scripts || 0;
  statImage.textContent = state.stats.images || 0;
  statFrame.textContent = state.stats.iframes || 0;
  statXhr.textContent = state.stats.xmlhttprequest || 0;

  const whitelisted = currentHost ? isWhitelisted(currentHost, state.whitelist) : false;

  whitelistBtn.disabled = !currentHost;
  whitelistBtn.textContent = whitelisted ? "Hapus dari whitelist" : "Whitelist situs ini";
  whitelistBtn.classList.toggle("active", whitelisted);
}

enabledInput.addEventListener("change", async () => {
  await chrome.runtime.sendMessage({ type: "setEnabled", enabled: enabledInput.checked });
  await render();
});

stealthInput.addEventListener("change", async () => {
  await chrome.runtime.sendMessage({ type: "setStealth", stealthMode: stealthInput.checked });
  await render();
});

whitelistBtn.addEventListener("click", async () => {
  if (!currentHost) return;
  await chrome.runtime.sendMessage({ type: "toggleWhitelist", domain: currentHost });
  await render();
});

resetBtn.addEventListener("click", async () => {
  await chrome.runtime.sendMessage({ type: "resetStats" });
  await render();
});

render();
setInterval(render, 1500);