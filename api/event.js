// WHAT IF WORLD — significant event generator
// Uses the server-side Gemini key stored in Vercel as GEMINI_API_KEY.\nconst LANGUAGE_NAMES = { en: "English", ru: "Russian", es: "Spanish", zh: "Simplified Chinese", de: "German", fr: "French" };
function getLanguage(value) { return LANGUAGE_NAMES[value] ? value : "en"; }

const MODEL = "gemini-3.8-flash";
module.exports = async function handler(req,res){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"});}
 const apiKey=process.env.GEMINI_API_KEY;
 if(!apiKey)return res.status(503).json({error:"AI is not configured. Check the Vercel environment variable."});
 const world=req.body?.world;
 if(!world||typeof world!=="object"||typeof world.title!=="string"||typeof world.summary!=="string")return res.status(400).json({error:"A valid selected world is required."});
 const history=Array.isArray(req.body?.history)?req.body.history.slice(-8):[];\n const language=getLanguage(req.body?.language);
 const context=JSON.stringify({title:world.title,summary:world.summary,mode:world.mode,year1:world.year1,year3:world.year3,year5:world.year5,year10:world.year10,opportunity:world.opportunity,risk:world.risk});
 const system=`You are the Event Engine inside WHAT IF WORLD, an interactive alternative-reality simulator.\nWrite every user-facing JSON value in ${LANGUAGE_NAMES[language]}. Keep JSON keys exactly as specified in English.
Generate ONE significant, coherent event that could happen next in the selected scenario. It should create a meaningful dilemma or turning point, not random filler.
The world is a simulation, not a factual prediction. Respect its tone and internal logic. Do not decide what the user does.
Return ONLY valid JSON with exactly this shape:
{"title":"short event title","time":"when this event occurs, expressed relative to the scenario (e.g. A few months into the new path)","situation":"2-4 concise sentences describing what happened","cause":"why this event emerged in this scenario","stakes":"what may be affected if the user responds or does nothing","responses":[{"label":"short response name","description":"one sentence describing this possible response","tradeoff":"main downside or cost"},{"label":"...","description":"...","tradeoff":"..."},{"label":"...","description":"...","tradeoff":"..."}]}
Provide exactly three distinct possible responses. They are options, not recommendations. Do not select one. Avoid precise invented statistics.`;
 try{
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":apiKey},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:"SELECTED WORLD:\n"+context+"\n\nRECENT EVENTS TO AVOID REPEATING:\n"+JSON.stringify(history)}]}],generationConfig:{temperature:0.8,maxOutputTokens:1400,responseMimeType:"application/json"}})});
  const payload=await response.json();
  if(!response.ok){console.error("Gemini event error",response.status,payload?.error?.status||"unknown");return res.status(response.status===429?429:502).json({error:response.status===429?"AI request limit reached. Try again later.":"The AI could not create an event. Please try again."});}
  const raw=payload?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
  if(!raw)return res.status(502).json({error:"The AI returned an empty event."});
  let result;try{result=JSON.parse(raw);}catch{result=JSON.parse(raw.replace(/^```json\s*/i,"").replace(/\s*```$/,""));}
  if(!result.title||!result.situation||!Array.isArray(result.responses)||result.responses.length!==3)return res.status(502).json({error:"The AI event had an unexpected format."});
  const clean=s=>typeof s==="string"?s.slice(0,1000):"";
  return res.status(200).json({event:{id:"event-"+Date.now(),title:clean(result.title),time:clean(result.time),situation:clean(result.situation),cause:clean(result.cause),stakes:clean(result.stakes),responses:result.responses.map(r=>({label:clean(r.label),description:clean(r.description),tradeoff:clean(r.tradeoff)})),createdAt:new Date().toISOString()}});
 }catch(error){console.error("Event generation failed",error?.name||"Error");return res.status(500).json({error:"Could not connect to the AI service. Please try again."});}
};