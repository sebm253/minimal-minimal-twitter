// Used by the manifest v3 extension

chrome.runtime.onInstalled.addListener((object) => {
  if (object.reason !== "install") {
    return;
  }

  // Reload any open Twitter/X tabs
  chrome.tabs.query({ url: "*://twitter.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.reload(tab.id);
    });
  });
  chrome.tabs.query({ url: "*://x.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.reload(tab.id);
    });
  });
});
