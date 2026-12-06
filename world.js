(function(){
 const KEY="wiw_selected_world_v1",SAVED="wiw_saved_worlds_v1";
 const $=id=>document.getElementById(id),text=(id,value,fallback)=>{$(id).textContent=String(value||fallback||"Not specified in this scenario.");};
 const toast=message=>{const el=$("toast");el.textContent=message;el.classList.add("show");window.setTimeout(()=>el.classList.remove("show"),2200);};
 let world=null;try{world=JSON.parse(sessionStorage.getItem(KEY)||"null");}catch(_){}
 if(!world||!world.title){$("emptyState").hidden=false;return;}
 $("worldContent").hidden=false;
 text("worldLabel","WORLD "+(world.label||"A")+" · "+(world.mode||"HYBRID"));text("worldTitle",world.title);text("worldSummary",world.summary);text("worldOpportunity",world.opportunity);text("worldRisk",world.risk);text("worldConfidence",world.confidence,"Not specified");text("year1",world.year1);text("year3",world.year3);text("year5",world.year5);text("year10",world.year10);text("createdLabel",world.createdAt?new Date(world.createdAt).toLocaleDateString():"NEW REALITY");
 const eventKey="wiw_events_"+String(world.id||world.title).replace(/[^a-z0-9_-]/gi,"_");
 let events=[];try{events=JSON.parse(localStorage.getItem(eventKey)||"[]");if(!Array.isArray(events))events=[];}catch(_){events=[];}
 const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function renderEvents(){
  $("eventEmpty").hidden=events.length>0;
  $("eventList").innerHTML=events.slice().reverse().map((e,i)=>'<article class="event-card"><div class="event-top"><span class="event-tag">TURNING POINT '+String(events.length-i).padStart(2,"0")+'</span><span class="event-time">'+escape(e.time||"NEW EVENT")+'</span></div><h3>'+escape(e.title)+'</h3><p class="event-situation">'+escape(e.situation)+'</p><div class="event-details"><div><b>WHY IT HAPPENED</b><p>'+escape(e.cause)+'</p></div><div><b>WHAT IS AT STAKE</b><p>'+escape(e.stakes)+'</p></div></div><div class="response-heading">POSSIBLE RESPONSES <span>Not selected</span></div><div class="response-grid">'+(e.responses||[]).map((r,n)=>'<div class="response-card"><span>OPTION '+String.fromCharCode(65+n)+'</span><h4>'+escape(r.label)+'</h4><p>'+escape(r.description)+'</p><small>TRADE-OFF: '+escape(r.tradeoff)+'</small></div>').join("")+'</div></article>').join("");
 }
 renderEvents();
 $("saveWorld").addEventListener("click",function(){try{const saved=JSON.parse(localStorage.getItem(SAVED)||"[]");const id=world.id||(world.id="world-"+Date.now());const copy={...world,events};const i=saved.findIndex(item=>item.id===id);if(i>=0)saved[i]=copy;else saved.unshift(copy);localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));toast("World saved on this device.");}catch(_){toast("Could not save this world on this device.");}});
 $("generateEvent").addEventListener("click",async function(){
  const button=this;if(button.disabled)return;button.disabled=true;button.textContent="Generating…";$("eventError").hidden=true;$("eventLoading").hidden=false;
  try{
   const response=await fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({world,history:events.map(e=>({title:e.title,situation:e.situation}))})});
   const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not generate an event.");
   events.push(data.event);localStorage.setItem(eventKey,JSON.stringify(events.slice(-30)));renderEvents();$("eventList").lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"});
  }catch(error){$("eventError").textContent=error.message;$("eventError").hidden=false;}
  finally{$("eventLoading").hidden=true;button.disabled=false;button.textContent="✧ Generate event";}
 });
})();