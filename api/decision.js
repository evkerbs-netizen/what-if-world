// WHAT IF WORLD — user-controlled decision resolution
// The AI analyzes the user's choice; it never chooses for them.\nconst LANGUAGE_NAMES = { en: "English", ru: "Russian", es: "Spanish", zh: "Simplified Chinese", de: "German", fr: "French" };
function getLanguage(value) { return LANGUAGE_NAMES[value] ? value : "en"; }

const MODEL = "gemini-3.8-flash";
module.exports = async function handler(req,res){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"});}
 const apiKey=process.env.GEMINI_API_KEY;
 if(!apiKey)return res.status(503).json({error:"AI is not configured. Check the Vercel environment variable."});
 const {world,event,choice,history}=req.body||{};\n const language=getLanguage(req.body?.language);
 if(!world||typeof world.title!=="string"||!event||typeof event.title!=="string"||typeof choice!=="string"||!choice.trim()||choice.length>1200)return res.status(400).json({error:"A world, event and decision (up to 1,200 characters) are required."});
 const clean=s=>typeof s==="string"?s.slice(0,1400):"";
 const system=`You are the Decision Engine of WHAT IF WORLD.\nWrite every user-facing JSON value in ${LANGUAGE_NAMES[language]}. Keep JSON keys exactly as specified in English. Preserve the user's exact choice; write the analysis and outcomes in ${LANGUAGE_NAMES[language]}. The user has already made a decision in an alternative-reality simulation.
Your task is to model plausible consequences of THAT exact decision and advance the story. Never change, reject, replace, or make the user's decision for them. Do not present outcomes as certain facts or predictions.
Return ONLY valid JSON with exactly this shape:
{"decisionTitle":"short title for the user's action","immediateOutcome":"2-3 sentences describing what happens soon after the decision","longTermConsequences":"2-4 sentences describing plausible wider effects and second-order consequences","benefits":["benefit 1","benefit 2"],"costs":["cost 1","cost 2"],"nextDevelopment":"one meaningful development that could follow from this outcome","worldUpdate":"2-3 sentences summarizing the world state after this decision"}
Keep consequences coherent with the selected world, the event, and prior decisions. Respect the user's exact choice, including custom decisions. Do not invent precise statistics. Clearly use conditional language where uncertainty matters.`;
 try{
  const prompt="WORLD:\n"+JSON.stringify({title:world.title,summary:world.summary,mode:world.mode})+"\n\nEVENT:\n"+JSON.stringify({title:event.title,situation:event.situation,cause:event.cause,stakes:event.stakes})+"\n\nUSER'S DECISION (AUTHORITATIVE):\n"+choice.trim()+"\n\nPREVIOUS DECISIONS:\n"+JSON.stringify(Array.isArray(history)?history.slice(-8):[]);
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":apiKey},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:0.75,maxOutputTokens:1700,responseMimeType:"application/json"}})});
  const payload=await response.json();
  if(!response.ok){console.error("Gemini decision error",response.status,payload?.error?.status||"unknown");return res.status(response.status===429?429:502).json({error:response.status===429?"AI request limit reached. Try again later.":"The AI could not analyze this decision. Please try again."});}
  const raw=payload?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
  if(!raw)return res.status(502).json({error:"The AI returned an empty decision analysis."});
  let result;try{result=JSON.parse(raw);}catch{result=JSON.parse(raw.replace(/^```json\s*/i,"").replace(/\s*```$/,""));}
  if(!result.decisionTitle||!result.immediateOutcome||!result.worldUpdate)return res.status(502).json({error:"The AI decision analysis had an unexpected format."});
  return res.status(200).json({result:{decisionTitle:clean(result.decisionTitle),immediateOutcome:clean(result.immediateOutcome),longTermConsequences:clean(result.longTermConsequences),benefits:Array.isArray(result.benefits)?result.benefits.slice(0,4).map(clean):[],costs:Array.isArray(result.costs)?result.costs.slice(0,4).map(clean):[],nextDevelopment:clean(result.nextDevelopment),worldUpdate:clean(result.worldUpdate),createdAt:new Date().toISOString()}});
 }catch(error){console.error("Decision analysis failed",error?.name||"Error");return res.status(500).json({error:"Could not connect to the AI service. Please try again."});}
};