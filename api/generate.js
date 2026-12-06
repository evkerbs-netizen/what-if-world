// WHAT IF WORLD — server-side Gemini scenario generator
// The API key is stored only in Vercel as GEMINI_API_KEY.\nconst LANGUAGE_NAMES = { en: "English", ru: "Russian", es: "Spanish", zh: "Simplified Chinese", de: "German", fr: "French" };
function getLanguage(value) { return LANGUAGE_NAMES[value] ? value : "en"; }

const MODEL = "gemini-3.8-flash";

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI is not configured yet. Add GEMINI_API_KEY in Vercel project settings." });
  }

  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  const mode = ["REALISTIC", "CREATIVE", "HYBRID"].includes(req.body?.mode) ? req.body.mode : "HYBRID";\n  const language = getLanguage(req.body?.language);

  if (!question || question.length > 240) {
    return res.status(400).json({ error: "Enter a question of 1–240 characters." });
  }

  const system = `You are WHAT IF WORLD, an imaginative but careful scenario simulator.\nWrite every user-facing JSON value in ${LANGUAGE_NAMES[language]}. Keep JSON keys exactly as specified in English; translate all values, including confidence labels.
Create exactly three genuinely distinct alternative scenarios for the user's What If question.
Mode: ${mode}.
REALISTIC: grounded in plausible mechanisms and clearly state assumptions.
CREATIVE: imaginative, internally coherent, and clearly fictional where appropriate.
HYBRID: combine plausible consequences with surprising possibilities.
Never claim to know or predict the future. For real-world topics, distinguish known facts from assumptions and uncertainty. Do not invent precise statistics. Avoid presenting speculation as fact.
Return ONLY valid JSON with this exact shape:
{
  "scenarios": [
    {
      "title": "short distinctive title",
      "summary": "2-3 sentence overview",
      "year1": "likely developments by year one",
      "year3": "possible developments by year three",
      "year5": "possible developments by year five",
      "year10": "possible developments by year ten",
      "opportunity": "main opportunity",
      "risk": "main risk",
      "confidence": "Low, Medium, or High"
    }
  ]
}
Each scenario must differ in its central path, not just wording. Keep each field concise and useful.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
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
      console.error("Gemini API error", response.status, payload?.error?.status || "unknown");
      return res.status(response.status === 429 ? 429 : 502).json({
        error: response.status === 429
          ? "The AI request limit has been reached. Please try again later."
          : "The AI provider could not complete this simulation. Please try again."
      });
    }

    const raw = payload?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    if (!raw) return res.status(502).json({ error: "The AI returned an empty response. Please try again." });

    let result;
    try {
      result = JSON.parse(raw);
    } catch {
      const cleaned = raw.replace(/^```json\s*/i, "").replace(/\s*```$/, "");
      result = JSON.parse(cleaned);
    }

    if (!Array.isArray(result.scenarios) || result.scenarios.length !== 3) {
      return res.status(502).json({ error: "The AI response had an unexpected format. Please try again." });
    }

    const fields = ["title", "summary", "year1", "year3", "year5", "year10", "opportunity", "risk", "confidence"];
    const scenarios = result.scenarios.map(s => Object.fromEntries(fields.map(k => [
      k, typeof s?.[k] === "string" ? s[k].slice(0, 1200) : ""
    ])));
    return res.status(200).json({ scenarios });
  } catch (error) {
    console.error("Scenario generation failed", error?.name || "Error");
    return res.status(500).json({ error: "Could not connect to the AI service. Please try again." });
  }
};
