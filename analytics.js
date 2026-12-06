// Privacy-conscious page-view counter for WHAT IF WORLD.
// Uses a random first-party visitor ID; no fingerprinting and no raw IP storage.
(function () {
  const KEY = "wiw_analytics_visitor_v1";
  const LANG_KEY = "wiw_language_v1";
  const LANGS = new Set(["en", "ru", "es", "zh", "de", "fr"]);
  function visitorId() {
    try {
      let id = localStorage.getItem(KEY);
      if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(KEY, id);
      }
      return id;
    } catch (_) {
      return crypto.randomUUID();
    }
  }
  const id = visitorId();
  let languageValue = document.documentElement.lang || "en";
  try { languageValue = localStorage.getItem(LANG_KEY) || languageValue; } catch (_) {}
  const language = LANGS.has(languageValue) ? languageValue : "en";
  const page = location.pathname.slice(0, 120) || "/";
  let lastSent = 0;
  function sendView() {
    const now = Date.now();
    if (now - lastSent < 25000) return;
    lastSent = now;
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ visitorId: id, pagePath: page, language })
    }).catch(() => {});
  }
  sendView();
  window.addEventListener("pageshow", sendView);
  window.setInterval(sendView, 60000);
})();
