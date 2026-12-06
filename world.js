(function(){
 const KEY="wiw_selected_world_v1",SAVED="wiw_saved_worlds_v1";
 const $=id=>document.getElementById(id),text=(id,value,fallback)=>{$(id).textContent=String(value||fallback||"Not specified in this scenario.");};
 const toast=message=>{const el=$("toast");el.textContent=message;el.classList.add("show");window.setTimeout(()=>el.classList.remove("show"),2400);};
 let world=null;try{world=JSON.parse(sessionStorage.getItem(KEY)||"null");}catch(_){}
 if(!world||!world.title){$("emptyState").hidden=false;return;}
 $("worldContent").hidden=false;
 text("worldLabel","WORLD "+(world.label||"A")+" · "+(world.mode||"HYBRID"));text("worldTitle",world.title);text("worldSummary",world.summary);text("worldOpportunity",world.opportunity);text("worldRisk",world.risk);text("worldConfidence",world.confidence,"Not specified");text("year1",world.year1);text("year3",world.year3);text("year5",world.year5);text("year10",world.year10);text("createdLabel",world.createdAt?new Date(world.createdAt).toLocaleDateString():"NEW REALITY");
 const eventKey="wiw_events_"+String(world.id||world.title).replace(/[^a-z0-9_-]/gi,"_");
 let events=[];try{events=JSON.parse(localStorage.getItem(eventKey)||"[]");if(!Array.isArray(events))events=[];}catch(_){events=[];}
 const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const saveEvents=()=>localStorage.setItem(eventKey,JSON.stringify(events.slice(-30)));
 function renderEvents(){
  $("eventEmpty").hidden=events.length>0;
  $("eventList").innerHTML=events.slice().reverse().map((e,i)=>{
   const eventId=escape(e.id||("event-"+i));
   const decision=e.decision;
   const options=(e.responses||[]).map((r,n)=>'<div class="response-card"><span>OPTION '+String.fromCharCode(65+n)+'</span><h4>'+escape(r.label)+'</h4><p>'+escape(r.description)+'</p><small>TRADE-OFF: '+escape(r.tradeoff)+'</small>'+(decision?'':'<button class="decision-button" data-event="'+eventId+'" data-option="'+n+'">Choose this response</button>')+'</div>').join("");
   const custom=decision?'':'<div class="custom-decision"><label for="custom-'+eventId+'">Or write your own decision</label><textarea id="custom-'+eventId+'" maxlength="1200" rows="3" placeholder="I decide to…"></textarea><button class="decision-button custom-submit" data-event="'+eventId+'">Submit my decision ↗</button></div>';
   const result=decision?'<div class="decision-result"><div class="eyebrow">YOUR DECISION · '+escape(decision.decisionTitle)+'</div><h4>Immediate outcome</h4><p>'+escape(decision.immediateOutcome)+'</p><h4>Long-term consequences</h4><p>'+escape(decision.longTermConsequences)+'</p><div class="event-details"><div><b>BENEFITS</b><ul>'+((decision.benefits||[]).map(x=>'<li>'+escape(x)+'</li>').join(""))+'</ul></div><div><b>COSTS & RISKS</b><ul>'+((decision.costs||[]).map(x=>'<li>'+escape(x)+'</li>').join(""))+'</ul></div></div><h4>Next possible development</h4><p>'+escape(decision.nextDevelopment)+'</p><div class="world-update"><b>WORLD STATE UPDATE</b><p>'+escape(decision.worldUpdate)+'</p></div></div>':'<div class="custom-decision"><label for="custom-'+eventId+'">Or write your own decision</label><textarea id="custom-'+eventId+'" maxlength="1200" rows="3" placeholder="I decide to…"></textarea><button class="decision-button custom-submit" data-event="'+eventId+'">Submit my decision ↗</button></div>';
   return '<article class="event-card" data-event-card="'+eventId+'"><div class="event-top"><span class="event-tag">TURNING POINT '+String(events.length-i).padStart(2,"0")+'</span><span class="event-time">'+escape(e.time||"NEW EVENT")+'</span></div><h3>'+escape(e.title)+'</h3><p class="event-situation">'+escape(e.situation)+'</p><div class="event-details"><div><b>WHY IT HAPPENED</b><p>'+escape(e.cause)+'</p></div><div><b>WHAT IS AT STAKE</b><p>'+escape(e.stakes)+'</p></div></div><div class="response-heading">POSSIBLE RESPONSES <span>'+(decision?'Decision recorded':'You decide')+'</span></div><div class="response-grid">'+options+'</div>'+result+(!decision?custom:'')+'</article>';
  }).join("");
 }
 renderEvents();
 $("saveWorld").addEventListener("click",saveWorld);
 function saveWorld(){try{const saved=JSON.parse(localStorage.getItem(SAVED)||"[]");const id=world.id||(world.id="world-"+Date.now());const copy={...world,events};const i=saved.findIndex(item=>item.id===id);if(i>=0)saved[i]=copy;else saved.unshift(copy);localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));sessionStorage.setItem(KEY,JSON.stringify(world));toast("World and its decisions saved on this device.");}catch(_){toast("Could not save this world on this device.");}}
 async function resolveDecision(event,choice,button){
  if(event.decision||button.disabled)return;
  button.disabled=true;button.textContent="Analyzing your decision…";
  try{
   const response=await fetch("/api/decision",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,event,choice,history:events.filter(e=>e.decision).map(e=>({event:e.title,decision:e.decision.decisionTitle,worldUpdate:e.decision.worldUpdate}))})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not resolve this decision.");
   event.decision={choice,result:data.result,decisionTitle:data.result.decisionTitle,immediateOutcome:data.result.immediateOutcome,longTermConsequences:data.result.longTermConsequences,benefits:data.result.benefits,costs:data.result.costs,nextDevelopment:data.result.nextDevelopment,worldUpdate:data.result.worldUpdate,createdAt:data.result.createdAt};
   world.currentState=data.result.worldUpdate;saveEvents();sessionStorage.setItem(KEY,JSON.stringify(world));renderEvents();saveWorld();toast("Your decision has shaped this world.");
   document.querySelector('[data-event-card="'+CSS.escape(event.id)+'"]')?.scrollIntoView({behavior:"smooth",block:"center"});
  }catch(error){button.disabled=false;button.textContent="Try again";const card=button.closest(".event-card");let note=card.querySelector(".decision-error");if(!note){note=document.createElement("p");note.className="decision-error";button.parentNode.appendChild(note);}note.textContent=error.message;}
 }
 $("eventList").addEventListener("click",function(e){
  const button=e.target.closest(".decision-button");if(!button)return;
  const event=events.find(item=>String(item.id)===button.dataset.event);if(!event)return;
  let choice="";
  if(button.classList.contains("custom-submit")){const field=$("custom-"+button.dataset.event);choice=field?.value.trim()||"";if(!choice){toast("Write your decision first.");return;}}
  else{const option=event.responses?.[Number(button.dataset.option)];if(!option)return;choice=option.label+": "+option.description+" Trade-off accepted: "+option.tradeoff;}
  resolveDecision(event,choice,button);
 });
 $("generateEvent").addEventListener("click",async function(){
  const button=this;if(button.disabled)return;button.disabled=true;button.textContent="Generating…";$("eventError").hidden=true;$("eventLoading").hidden=false;
  try{
   const response=await fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,history:events.map(e=>({title:e.title,situation:e.situation,decision:e.decision?.decisionTitle,worldUpdate:e.decision?.worldUpdate}))})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not generate an event.");
   events.push(data.event);saveEvents();renderEvents();$("eventList").lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"});
  }catch(error){$("eventError").textContent=error.message;$("eventError").hidden=false;}
  finally{$("eventLoading").hidden=true;button.disabled=false;button.textContent="✧ Generate event";}
 });
})();