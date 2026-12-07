(function(){
 const KEY="wiw_selected_world_v1",SAVED="wiw_saved_worlds_v1";
 const $=id=>document.getElementById(id),text=(id,value,fallback)=>{$(id).textContent=String(value||fallback||"Not specified in this scenario.");};
 const toast=message=>{const el=$("toast");el.textContent=message;el.classList.add("show");window.setTimeout(()=>el.classList.remove("show"),2400);};
 let world=null;try{world=JSON.parse(sessionStorage.getItem(KEY)||"null");}catch(_){}
 if(!world||!world.title){$("emptyState").hidden=false;return;}
 $("worldContent").hidden=false;
 text("worldLabel","WORLD "+(world.label||"A")+" · "+(world.mode||"HYBRID"));text("worldTitle",world.title);text("worldSummary",world.summary);text("worldOpportunity",world.opportunity);text("worldRisk",world.risk);text("worldConfidence",world.confidence,"Not specified");text("year1",world.year1);text("year3",world.year3);text("year5",world.year5);text("year10",world.year10);text("createdLabel",world.createdAt?new Date(world.createdAt).toLocaleDateString():"NEW REALITY");
 if(!world.id){world.id="world-"+Date.now();try{sessionStorage.setItem(KEY,JSON.stringify(world));}catch(_){}}
 const eventKey="wiw_events_"+String(world.id).replace(/[^a-z0-9_-]/gi,"_");
 let events=[];try{events=JSON.parse(localStorage.getItem(eventKey)||"null");if(!Array.isArray(events))events=Array.isArray(world.events)?world.events:[];}catch(_){events=Array.isArray(world.events)?world.events:[];}try{localStorage.setItem(eventKey,JSON.stringify(events.slice(-30)));}catch(_){}
 const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const saveEvents=()=>{localStorage.setItem(eventKey,JSON.stringify(events.slice(-30)));saveWorld(false);};
 function renderEvents(){
  $("eventEmpty").hidden=events.length>0;
  $("eventList").innerHTML=events.slice().reverse().map((e,i)=>{
   const eventId=escape(e.id||("event-"+i));
   const decision=e.decision;
   const options=(e.responses||[]).map((r,n)=>'<div class="response-card"><span>OPTION '+String.fromCharCode(65+n)+'</span><h4>'+escape(r.label)+'</h4><p>'+escape(r.description)+'</p><small>TRADE-OFF: '+escape(r.tradeoff)+'</small>'+(decision?'':'<button class="decision-button" data-event="'+eventId+'" data-option="'+n+'">Choose this response</button>')+'</div>').join("");
   const custom=decision?'':'<div class="custom-decision"><label for="custom-'+eventId+'">Or write your own decision</label><textarea id="custom-'+eventId+'" maxlength="1200" rows="3" placeholder="I decide to…"></textarea><button class="decision-button custom-submit" data-event="'+eventId+'">Submit my decision ↗</button></div>';
   const branchButtons=decision?(e.responses||[]).map((r,n)=>{const chosen=decision.optionIndex===n||String(decision.choice||"").startsWith(r.label+":");return chosen?'':'<button class="decision-button branch-button" data-event="'+eventId+'" data-option="'+n+'">↗ Create parallel world: '+escape(r.label)+'</button>';}).join(""):'';
   const result=decision?'<div class="decision-result"><div class="eyebrow">YOUR DECISION · '+escape(decision.decisionTitle)+'</div><h4>Immediate outcome</h4><p>'+escape(decision.immediateOutcome)+'</p><h4>Long-term consequences</h4><p>'+escape(decision.longTermConsequences)+'</p><div class="event-details"><div><b>BENEFITS</b><ul>'+((decision.benefits||[]).map(x=>'<li>'+escape(x)+'</li>').join(""))+'</ul></div><div><b>COSTS & RISKS</b><ul>'+((decision.costs||[]).map(x=>'<li>'+escape(x)+'</li>').join(""))+'</ul></div></div><h4>Next possible development</h4><p>'+escape(decision.nextDevelopment)+'</p><div class="world-update"><b>WORLD STATE UPDATE</b><p>'+escape(decision.worldUpdate)+'</p></div><div class="branch-panel"><b>WHAT IF YOU HAD CHOSEN DIFFERENTLY?</b><p>Create a separate reality from another response. This world will remain unchanged.</p>'+branchButtons+'</div></div>':'';
   return '<article class="event-card" data-event-card="'+eventId+'"><div class="event-top"><span class="event-tag">TURNING POINT '+String(events.length-i).padStart(2,"0")+'</span><span class="event-time">'+escape(e.time||"NEW EVENT")+'</span></div><h3>'+escape(e.title)+'</h3><p class="event-situation">'+escape(e.situation)+'</p><div class="event-details"><div><b>WHY IT HAPPENED</b><p>'+escape(e.cause)+'</p></div><div><b>WHAT IS AT STAKE</b><p>'+escape(e.stakes)+'</p></div></div><div class="response-heading">POSSIBLE RESPONSES <span>'+(decision?'Decision recorded':'You decide')+'</span></div><div class="response-grid">'+options+'</div>'+result+(!decision?custom:'')+'</article>';
  }).join("");
 }
 renderEvents();

 const shareButton=$("shareWorld");
 if(shareButton){
  shareButton.addEventListener("click",()=>{
   const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
   const ctx=canvas.getContext("2d");
   const bg=ctx.createLinearGradient(0,0,1080,1350);
   bg.addColorStop(0,"#0b1530");bg.addColorStop(.48,"#21164d");bg.addColorStop(1,"#070b1b");
   ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);
   const glow=ctx.createRadialGradient(850,210,10,850,210,570);
   glow.addColorStop(0,"rgba(105,227,255,.30)");glow.addColorStop(1,"rgba(105,227,255,0)");
   ctx.fillStyle=glow;ctx.fillRect(0,0,1080,900);
   ctx.strokeStyle="rgba(157,133,255,.22)";ctx.lineWidth=2;
   for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(870,235,95+i*58,0,Math.PI*2);ctx.stroke();}
   ctx.fillStyle="rgba(255,255,255,.035)";ctx.fillRect(52,52,976,1246);
   ctx.strokeStyle="rgba(156,234,255,.28)";ctx.lineWidth=2;ctx.strokeRect(52,52,976,1246);

   const wrap=(value,maxWidth,font)=>{
    ctx.font=font;const words=String(value||"").trim().split(/\s+/).filter(Boolean);const lines=[];let line="";
    for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}
    if(line)lines.push(line);return lines;
   };
   const drawLines=(lines,x,y,lineHeight,maxLines)=>{
    lines.slice(0,maxLines).forEach(line=>{ctx.fillText(line,x,y);y+=lineHeight;});
    return y;
   };

   ctx.fillStyle="#9ceaff";ctx.font="800 29px Arial";ctx.fillText("WHAT IF WORLD",92,126);
   ctx.textAlign="right";ctx.fillStyle="#a58bff";ctx.font="700 20px Arial";
   ctx.fillText(String(world.mode||"HYBRID").toUpperCase()+" · ALTERNATIVE REALITY",988,124);ctx.textAlign="left";

   ctx.fillStyle="#8deaff";ctx.font="800 18px Arial";ctx.fillText("THE QUESTION",92,218);
   const question=world.question||("What if "+(world.title||"")+"?");
   ctx.fillStyle="#dbe7ff";ctx.font="italic 30px Arial";
   const questionLines=wrap(question,880,"italic 30px Arial");
   let y=drawLines(questionLines,92,266,43,3);
   if(questionLines.length>3){ctx.fillText("…",92,y);y+=43;}

   y=Math.max(y+55,470);
   ctx.fillStyle="#a58bff";ctx.font="800 18px Arial";ctx.fillText("A DIFFERENT REALITY",92,y);y+=58;
   ctx.fillStyle="#ffffff";
   let titleFont=64,titleLines=wrap(world.title||"A new reality",880,"700 64px Arial");
   while(titleFont>44&&titleLines.length>3){titleFont-=4;titleLines=wrap(world.title||"A new reality",880,"700 "+titleFont+"px Arial");}
   ctx.font="700 "+titleFont+"px Arial";
   y=drawLines(titleLines,92,y,titleFont+13,3);

   y=Math.max(y+45,790);
   ctx.fillStyle="#8deaff";ctx.font="800 18px Arial";ctx.fillText("FROM THIS SCENARIO",92,y);y+=48;
   const quote=world.summary||world.opportunity||"Explore every possibility.";
   ctx.fillStyle="#c8d3f0";ctx.font="italic 31px Arial";
   const quoteLines=wrap("“"+quote+"”",870,"italic 31px Arial");
   drawLines(quoteLines,92,y,48,5);

   ctx.strokeStyle="rgba(156,234,255,.55)";ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(92,1150);ctx.lineTo(988,1150);ctx.stroke();
   ctx.fillStyle="#9ceaff";ctx.font="800 23px Arial";ctx.fillText("ONE QUESTION. INFINITE POSSIBILITIES.",92,1208);
   ctx.fillStyle="#8995bb";ctx.font="20px Arial";ctx.fillText("Explore Every Possibility",92,1255);
   ctx.textAlign="right";ctx.fillText("what-if-world-eight.vercel.app",988,1255);ctx.textAlign="left";

   const overlay=document.createElement("div");overlay.className="share-overlay";
   const dialog=document.createElement("section");dialog.className="share-dialog";
   dialog.innerHTML='<h2>Share your reality</h2><p>Your question, alternate reality and a quote from its scenario — ready to share.</p><img class="share-preview" alt="WHAT IF WORLD share card preview"><div class="share-controls"><button type="button" class="share-primary" data-download>Download PNG</button><button type="button" data-share>Share</button><button type="button" data-close>Close</button></div>';
   dialog.querySelector("img").src=canvas.toDataURL("image/png");
   const filename="what-if-world-"+String(world.title||"reality").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+".png";
   dialog.querySelector("[data-download]").onclick=()=>{const a=document.createElement("a");a.download=filename;a.href=canvas.toDataURL("image/png");a.click();};
   dialog.querySelector("[data-share]").onclick=async()=>{try{const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw new Error("Could not create image");const file=new File([blob],filename,{type:"image/png"});if(navigator.canShare?.({files:[file]}))await navigator.share({title:world.title||"WHAT IF WORLD",text:world.question||"Explore this alternative reality.",files:[file]});else{const a=document.createElement("a");a.download=filename;a.href=canvas.toDataURL("image/png");a.click();}}catch(error){if(error.name!=="AbortError")toast("Sharing is unavailable. Download the image instead.");}};
   dialog.querySelector("[data-close]").onclick=()=>overlay.remove();
   overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.remove();});
   overlay.appendChild(dialog);document.body.appendChild(overlay);
  });
 }

 $("saveWorld").addEventListener("click",saveWorld);
 async function saveWorld(showMessage=true){try{const saved=JSON.parse(localStorage.getItem(SAVED)||"[]");const id=world.id||(world.id="world-"+Date.now());const copy={...world,events,updatedAt:new Date().toISOString()};const i=saved.findIndex(item=>item.id===id);if(i>=0)saved[i]=copy;else saved.unshift(copy);localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));sessionStorage.setItem(KEY,JSON.stringify(world));let cloudSaved=false;if(window.WIWCloud)cloudSaved=await window.WIWCloud.saveWorld(copy);if(showMessage)toast(cloudSaved?"World saved and synced to your account.":"World saved on this device. Sign in to enable cloud sync.");return true;}catch(error){if(showMessage)toast("Saved locally; cloud sync issue: "+error.message);return false;}}
 async function resolveDecision(event,choice,button){
  if(event.decision||button.disabled)return;
  button.disabled=true;button.textContent="Analyzing your decision…";
  try{
   const response=await fetch("/api/decision",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,event,choice,language:localStorage.getItem('wiw_language_v1')||'en',history:events.filter(e=>e.decision).map(e=>({event:e.title,decision:e.decision.decisionTitle,worldUpdate:e.decision.worldUpdate}))})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not resolve this decision.");
   event.decision={choice,optionIndex:Number.isInteger(event._pendingOptionIndex)?event._pendingOptionIndex:null,result:data.result,decisionTitle:data.result.decisionTitle,immediateOutcome:data.result.immediateOutcome,longTermConsequences:data.result.longTermConsequences,benefits:data.result.benefits,costs:data.result.costs,nextDevelopment:data.result.nextDevelopment,worldUpdate:data.result.worldUpdate,createdAt:data.result.createdAt};delete event._pendingOptionIndex;
   world.currentState=data.result.worldUpdate;saveEvents();sessionStorage.setItem(KEY,JSON.stringify(world));renderEvents();saveWorld();toast("Your decision has shaped this world.");
   document.querySelector('[data-event-card="'+CSS.escape(event.id)+'"]')?.scrollIntoView({behavior:"smooth",block:"center"});
  }catch(error){button.disabled=false;button.textContent="Try again";const card=button.closest(".event-card");let note=card.querySelector(".decision-error");if(!note){note=document.createElement("p");note.className="decision-error";button.parentNode.appendChild(note);}note.textContent=error.message;}
 }
 async function createParallelWorld(sourceEvent,optionIndex,button){
  const option=sourceEvent.responses?.[optionIndex];if(!option||!sourceEvent.decision||button.disabled)return;
  button.disabled=true;button.textContent="Creating parallel reality…";
  try{
   saveWorld();
   const sourceIndex=events.findIndex(e=>String(e.id)===String(sourceEvent.id));if(sourceIndex<0)throw new Error("The original event could not be found.");
   const branchId="world-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
   const branchEvents=JSON.parse(JSON.stringify(events.slice(0,sourceIndex+1)));
   const forkEvent=branchEvents[branchEvents.length-1];delete forkEvent.decision;
   const choice=option.label+": "+option.description+" Trade-off accepted: "+option.tradeoff;
   const history=branchEvents.slice(0,-1).filter(e=>e.decision).map(e=>({event:e.title,decision:e.decision.decisionTitle,worldUpdate:e.decision.worldUpdate}));
   const response=await fetch("/api/decision",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,event:forkEvent,choice,language:localStorage.getItem('wiw_language_v1')||'en',history})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not create the parallel reality.");
   forkEvent.decision={choice,optionIndex,result:data.result,decisionTitle:data.result.decisionTitle,immediateOutcome:data.result.immediateOutcome,longTermConsequences:data.result.longTermConsequences,benefits:data.result.benefits,costs:data.result.costs,nextDevelopment:data.result.nextDevelopment,worldUpdate:data.result.worldUpdate,createdAt:data.result.createdAt};
   const child={...world,id:branchId,title:world.title+" — "+option.label,label:(world.label||"A")+"′",createdAt:new Date().toISOString(),parentWorldId:world.id,branchFromEventId:sourceEvent.id,branchChoice:option.label,branchCreatedAt:new Date().toISOString(),currentState:data.result.worldUpdate};
   localStorage.setItem("wiw_events_"+branchId.replace(/[^a-z0-9_-]/gi,"_"),JSON.stringify(branchEvents.slice(-30)));
   const saved=JSON.parse(localStorage.getItem(SAVED)||"[]");const existing=saved.findIndex(w=>w.id===branchId);if(existing>=0)saved[existing]={...child,events:branchEvents};else saved.unshift({...child,events:branchEvents});localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));
   let branchCloudSaved=false;
   try{if(window.WIWCloud)branchCloudSaved=await window.WIWCloud.saveWorld({...child,events:branchEvents,updatedAt:new Date().toISOString()});}catch(cloudError){console.warn("Parallel world cloud save deferred:",cloudError.message);}
   sessionStorage.setItem(KEY,JSON.stringify(child));toast(branchCloudSaved?"Parallel world created and synced. Opening its timeline…":"Parallel world created on this device. Opening its timeline…");location.href="world.html";
  }catch(error){button.disabled=false;button.textContent="Try again";toast(error.message||"Could not create parallel world.");}
 }
 $("eventList").addEventListener("click",function(e){
  const button=e.target.closest(".decision-button");if(!button)return;
  const event=events.find(item=>String(item.id)===button.dataset.event);if(!event)return;
  if(button.classList.contains("branch-button")){createParallelWorld(event,Number(button.dataset.option),button);return;}
  let choice="";
  if(button.classList.contains("custom-submit")){const field=$("custom-"+button.dataset.event);choice=field?.value.trim()||"";if(!choice){toast("Write your decision first.");return;}}
  else{const option=event.responses?.[Number(button.dataset.option)];if(!option)return;event._pendingOptionIndex=Number(button.dataset.option);choice=option.label+": "+option.description+" Trade-off accepted: "+option.tradeoff;}
  resolveDecision(event,choice,button);
 });
 $("generateEvent").addEventListener("click",async function(){
  const button=this;if(button.disabled)return;button.disabled=true;button.textContent="Generating…";$("eventError").hidden=true;$("eventLoading").hidden=false;
  try{
   const response=await fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,language:localStorage.getItem('wiw_language_v1')||'en',history:events.map(e=>({title:e.title,situation:e.situation,decision:e.decision?.decisionTitle,worldUpdate:e.decision?.worldUpdate}))})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not generate an event.");
   events.push(data.event);saveEvents();renderEvents();$("eventList").lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"});
  }catch(error){$("eventError").textContent=error.message;$("eventError").hidden=false;}
  finally{$("eventLoading").hidden=true;button.disabled=false;button.textContent="✧ Generate event";}
 });
})();