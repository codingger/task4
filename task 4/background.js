let activeTabId = null;
let activeDomain = null;
let startTime = null;

function getDomain(url) {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return null;
  }
}

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  if (startTime && activeDomain) {
    const duration = Date.now() - startTime;
    saveTime(activeDomain, duration);
  }

  const tab = await chrome.tabs.get(activeInfo.tabId);
  activeTabId = activeInfo.tabId;
  activeDomain = getDomain(tab.url);
  startTime = Date.now();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tabId === activeTabId && changeInfo.url) {
    if (startTime && activeDomain) {
      const duration = Date.now() - startTime;
      saveTime(activeDomain, duration);
    }
    activeDomain = getDomain(changeInfo.url);
    startTime = Date.now();
  }
});

chrome.runtime.onStartup.addListener(() => {
  startTime = Date.now();
});

function saveTime(domain, duration) {
  chrome.storage.local.get([domain], (result) => {
    let total = result[domain] || 0;
    total += Math.floor(duration / 1000);
    chrome.storage.local.set({ [domain]: total });
  });
}
