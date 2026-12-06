// WHAT IF WORLD — minimal first-party page-view collection.
const { randomUUID } = require("crypto");
const LANGUAGES = new Set(["en", "ru", "es", "zh", "de", "fr"]);
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(503).json({ error: "Analytics storage is not configured." });
  const visitorId = typeof req.body?.visitorId === "string" ? req.body.visitorId : "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitorId)) {
    return res.status(400).json({ error: "Invalid visitor identifier." });
  }
  const language = LANGUAGES.has(req.body?.language) ? req.body.language : "en";
  const rawPath = typeof req.body?.pagePath === "string" ? req.body.pagePath : "/";
  const pagePath = rawPath.startsWith("/") && !rawPath.startsWith("//")
    ? rawPath.split("?")[0].slice(0, 120) : "/";
  const country = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();
  const countryCode = /^[A-Z]{2}$/.test(country) ? country : null;
  try {
    const response = await fetch(url + "/rest/v1/analytics_events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
        apikey: key,
        Authorization: "Bearer " + key
      },
      body: JSON.stringify({
        event_name: "page_view",
        visitor_id: visitorId || randomUUID(),
        page_path: pagePath,
        language,
        country_code: countryCode
      })
    });
    if (!response.ok) {
      console.error("Analytics insert failed", response.status);
      return res.status(503).json({ error: "Analytics could not be saved." });
    }
    return res.status(204).end();
  } catch (_) {
    return res.status(503).json({ error: "Analytics service unavailable." });
  }
};
