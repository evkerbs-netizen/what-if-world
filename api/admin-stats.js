// WHAT IF WORLD — owner-only dashboard data.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const allowedEmails = (process.env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  if (!url || !key) return res.status(503).json({ code: "ANALYTICS_NOT_CONFIGURED", error: "Analytics storage is not configured." });
  if (!allowedEmails.length) return res.status(503).json({ code: "ADMIN_NOT_CONFIGURED", error: "Add your account email to the server-only ADMIN_EMAILS setting in Vercel." });
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return res.status(401).json({ error: "Sign in with your owner account." });
  try {
    const userResponse = await fetch(url + "/auth/v1/user", {
      headers: { apikey: key, Authorization: "Bearer " + token }
    });
    if (!userResponse.ok) return res.status(401).json({ error: "Your session is invalid. Sign in again." });
    const user = await userResponse.json();
    const email = String(user?.email || "").toLowerCase();
    if (!email || !allowedEmails.includes(email)) return res.status(403).json({ error: "This account is not authorized to view the owner dashboard." });
    // The account page uses this lightweight mode to reveal the private dashboard link.
    // It confirms authorization without returning any analytics data.
    if (req.query?.access_only === "1") return res.status(200).json({ authorized: true });
    const statsResponse = await fetch(url + "/rest/v1/rpc/get_admin_dashboard_stats", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key, Authorization: "Bearer " + key },
      body: "{}"
    });
    if (!statsResponse.ok) {
      console.error("Admin stats query failed", statsResponse.status);
      return res.status(503).json({ error: "Dashboard statistics are not available yet. Apply the analytics SQL migration first." });
    }
    const stats = await statsResponse.json();
    return res.status(200).json(stats);
  } catch (_) {
    return res.status(503).json({ error: "Could not connect to the analytics service." });
  }
};
