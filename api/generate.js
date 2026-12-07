// WHAT IF WORLD — scenario generator with server-enforced daily quotas.
// Required server-only Vercel variables: GEMINI_API_KEY, SUPABASE_URL,
// SUPABASE_SERVICE_ROLE_KEY, QUOTA_HASH_SECRET.
const crypto = require("crypto");
const LANGUAGE_NAMES = { en: "English", ru: "Russian", es: "Spanish", zh: "Simplified Chinese", de: "German", fr: "French" };
const MODEL = "gemini-3.8-flash";
const getLanguage = value => LANGUAGE_NAMES[value] ? value : "en";

async function refundQuota(quota) {
  if (!quota?.subjectType || !quota?.subjectId) return;
  const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    console.error("Quota refund skipped: service configuration missing");
    return;
  }
  try {
    const response = await fetch(supabaseUrl + "/rest/v1/rpc/refund_generation_quota", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: "Bearer " + serviceKey
      },
      body: JSON.stringify({
        p_subject_type: quota.subjectType,
        p_subject_id: quota.subjectId,
        p_usage_date: quota.usageDate
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) console.error("Quota refund failed", response.status);
  } catch (error) {
    console.error("Quota refund failed", error?.name || "Error");
  }
}

async function consumeQuota(req) {
  const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const hashSecret = process.env.QUOTA_HASH_SECRET;
  if (!supabaseUrl || !serviceKey || !hashSecret) {
    const error = new Error("Quota service is not configured. Add the required server environment variables.");
    error.statusCode = 503;
    throw error;
  }

  let subjectType = "guest";
  let subjectId;
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

  if (token) {
    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: serviceKey, Authorization: "Bearer " + token }
    });
    if (userResponse.ok) {
      const user = await userResponse.json();
      if (user?.id) {
        subjectType = "user";
        subjectId = user.id;
      }
    }
  }

  if (!subjectId) {
    // Vercel supplies x-forwarded-for. Only a keyed hash is stored; raw IPs never enter the database.
    const forwarded = String(req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || "unknown");
    const ip = forwarded.split(",")[0].trim().slice(0, 100);
    subjectId = crypto.createHmac("sha256", hashSecret).update(ip).digest("hex");
  }

  const dailyLimit = subjectType === "user" ? 20 : 3;
  const quotaResponse = await fetch(supabaseUrl + "/rest/v1/rpc/consume_generation_quota", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: "Bearer " + serviceKey
    },
    body: JSON.stringify({
      p_subject_type: subjectType,
      p_subject_id: subjectId,
      p_daily_limit: dailyLimit
    })
  });
  const payload = await quotaResponse.json().catch(() => null);
  if (!quotaResponse.ok || !Array.isArray(payload) || !payload[0]) {
    console.error("Quota service error", quotaResponse.status);
    const error = new Error("The generation limit service is temporarily unavailable.");
    error.statusCode = 503;
    throw error;
  }
  return { ...payload[0], subjectType, subjectId, dailyLimit, usageDate: new Date().toISOString().slice(0, 10) };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "AI is not configured yet." });

  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  const mode = ["REALISTIC", "CREATIVE", "HYBRID"].includes(req.body?.mode) ? req.body.mode : "HYBRID";
  const language = getLanguage(req.body?.language);
  if (!question || question.length > 240) {
    return res.status(400).json({ error: "Enter a question of 1–240 characters." });
  }

  let quota;
  try {
    quota = await consumeQuota(req);
  } catch (error) {
    return res.status(error.statusCode || 503).json({ error: error.message || "Quota check failed." });
  }

  if (!quota.allowed) {
    const guest = quota.subjectType === "guest";
    return res.status(429).json({
      code: guest ? "GUEST_LIMIT_REACHED" : "DAILY_LIMIT_REACHED",
      error: guest
        ? "You've explored 3 realities. Create a free account to continue."
        : "You've reached your 20 daily generations. Please come back tomorrow.",
      used: quota.used,
      limit: quota.dailyLimit,
      resetsAt: quota.resets_at
    });
  }

  const system = `You are WHAT IF WORLD, an imaginative but careful scenario simulator.
Write every user-facing JSON value in ${LANGUAGE_NAMES[language]}. Keep JSON keys exactly as specified in English; translate all values, including confidence labels.
Create exactly three genuinely distinct alternative scenarios for the user's What If question.
Mode: ${mode}.
REALISTIC: grounded in plausible mechanisms and clearly state assumptions.
CREATIVE: imaginative, internally coherent, and clearly fictional where appropriate.
HYBRID: combine plausible consequences with surprising possibilities.
Never claim to know or predict the future. For real-world topics, distinguish known facts from assumptions and uncertainty. Do not invent precise statistics. Avoid presenting speculation as fact.
Return ONLY valid JSON with this exact shape:
{"scenarios":[{"title":"short distinctive title","summary":"2-3 sentence overview","year1":"likely developments by year one","year3":"possible developments by year three","year5":"possible developments by year five","year10":"possible developments by year ten","opportunity":"main opportunity","risk":"main risk","confidence":"Low, Medium, or High"}]}
Create exactly three scenarios with distinct central paths. Keep fields concise.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      signal: AbortSignal.timeout(120000),
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
        generationConfig: {
          temperature: mode === "CREATIVE" ? 0.95 : 0.75,
          maxOutputTokens: 2200,
          responseMimeType: "application/json"
        }
      })
    });
    const payload = await response.json();
    if (!response.ok) {
      // Log provider diagnostics on the server only. Never log the API key or request headers.
      console.error("Gemini API error", JSON.stringify({
        httpStatus: response.status,
        status: payload?.error?.status || null,
        code: payload?.error?.code || null,
        message: payload?.error?.message || "No provider error message returned",
        model: MODEL
      }));
      let publicMessage = "The AI provider could not complete this simulation. Please try again.";
      if (response.status === 429) publicMessage = "The AI request limit has been reached. Please try again later.";
      else if (response.status === 401 || response.status === 403) publicMessage = "The AI service rejected its API credentials or access. The site administrator needs to check the Gemini API key and project access.";
      else if (response.status === 404) publicMessage = "The selected AI model or API endpoint was not found. The site administrator needs to check the model configuration.";
      else if (response.status >= 500) publicMessage = "The AI provider is temporarily unavailable. Please try again later.";
      await refundQuota(quota);
      return res.status(response.status === 429 ? 429 : 502).json({ error: publicMessage });
    }
    const raw = payload?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!raw) {
      await refundQuota(quota);
      return res.status(502).json({ error: "The AI returned an empty response. Please try again." });
    }
    let result;
    try { result = JSON.parse(raw); }
    catch {
      await refundQuota(quota);
      return res.status(502).json({ error: "The AI returned invalid JSON. Please try again." });
    }
    if (!Array.isArray(result.scenarios) || result.scenarios.length !== 3) {
      await refundQuota(quota);
      return res.status(502).json({ error: "The AI response had an unexpected format. Please try again." });
    }
    const fields = ["title", "summary", "year1", "year3", "year5", "year10", "opportunity", "risk", "confidence"];
    const scenarios = result.scenarios.map(scenario => Object.fromEntries(fields.map(key => [
      key, typeof scenario?.[key] === "string" ? scenario[key].slice(0, 1200) : ""
    ])));
    return res.status(200).json({
      scenarios,
      quota: { used: quota.used, limit: quota.dailyLimit, remaining: quota.remaining, type: quota.subjectType, resetsAt: quota.resets_at }
    });
  } catch (error) {
    console.error("Scenario generation failed", error?.name || "Error");
    await refundQuota(quota);
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      return res.status(504).json({ error: "The AI is taking too long to respond. Please try again in a moment." });
    }
    return res.status(502).json({ error: "Could not connect to the AI service. Please try again." });
  }
};
