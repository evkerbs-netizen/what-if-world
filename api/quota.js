// WHAT IF WORLD — read-only daily quota status.
const crypto = require("crypto");
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return res.status(405).json({ error: "Method not allowed" }); }
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.QUOTA_HASH_SECRET;
  if (!url || !key || !secret) return res.status(503).json({ error: "Quota service is not configured." });
  try {
    let type = "guest", id;
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (token) {
      const r = await fetch(url + "/auth/v1/user", { headers: { apikey: key, Authorization: "Bearer " + token } });
      if (r.ok) { const u = await r.json(); if (u?.id) { type = "user"; id = u.id; } }
    }
    if (!id) {
      const forwarded = String(req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || "unknown");
      id = crypto.createHmac("sha256", secret).update(forwarded.split(",")[0].trim().slice(0,100)).digest("hex");
    }
    const limit = type === "user" ? 20 : 3;
    const r = await fetch(url + "/rest/v1/rpc/get_generation_quota_status", {
      method:"POST", headers:{"Content-Type":"application/json",apikey:key,Authorization:"Bearer "+key},
      body:JSON.stringify({p_subject_type:type,p_subject_id:id,p_daily_limit:limit})
    });
    const data = await r.json().catch(()=>null);
    if (!r.ok || !Array.isArray(data) || !data[0]) return res.status(503).json({error:"Could not read quota status."});
    return res.status(200).json({...data[0], type, limit});
  } catch (_) { return res.status(503).json({error:"Could not read quota status."}); }
};
