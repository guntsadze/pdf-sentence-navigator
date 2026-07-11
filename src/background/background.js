chrome.webNavigation.onBeforeNavigate.addListener(
  (details) => {
    if (details.frameId === 0) {
      const url = details.url;

      if (
        url.toLowerCase().endsWith(".pdf") &&
        !url.includes("native=true") &&
        !url.startsWith("chrome-extension://")
      ) {
        const viewerUrl =
          chrome.runtime.getURL("viewer.html") +
          "?file=" +
          encodeURIComponent(url);
        chrome.tabs.update(details.tabId, { url: viewerUrl });
      }
    }
  },
  { url: [{ urlSuffix: ".pdf" }] },
);
