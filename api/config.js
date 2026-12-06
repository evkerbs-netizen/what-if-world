// Public browser configuration. The Supabase publishable key is designed for client use.
// Never return or expose a Supabase secret/service_role key from this endpoint.
module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || "";
  if (!url || !key) {
    return res.status(503).json({ error: "Supabase is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY in Vercel." });
  }
  return res.status(200).json({ url, publishableKey: key });
};
