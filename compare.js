(function(){
 const KEY="wiw_saved_worlds_v1";const $=id=>document.getElementById(id);const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));let worlds=[];try{worlds=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(worlds))worlds=[];}catch(_){}
 const a=$("worldA"),b=$("worldB");const option=(w,i)=>'<option value="'+i+'">'+esc(w.title||"Untitled world")+(w.parentWorldId?' · Parallel':'')+'</option>';
 if(worlds.length<2){$("empty").hidden=false;return;}
 a.innerHTML=worlds.map(option).join("");b.innerHTML=worlds.map(option).join("");b.selectedIndex=1;
 function getEvents(w){if(Array.isArray(w.events)&&w.events.length)return w.events;try{return JSON.parse(localStorage.getItem("wiw_events_"+String(w.id).replace(/[^a-z0-9_-]/gi,"_"))||"[]");}catch(_){return[];}}
 function render(){
  const wa=worlds[Number(a.value)],wb=worlds[Number(b.value)];if(!wa||!wb||wa.id===wb.id){$("comparison").hidden=true;return;}
  const ea=getEvents(wa),eb=getEvents(wb),da=ea.filter(e=>e.decision),db=eb.filter(e=>e.decision);
  $("comparison").hidden=false;
  $("stats").innerHTML='<article class="stat"><span>EVENTS · FIRST WORLD</span><strong>'+ea.length+'</strong></article><article class="stat"><span>EVENTS · SECOND WORLD</span><strong>'+eb.length+'</strong></article><article class="stat"><span>RECORDED DECISIONS</span><strong>'+da.length+' / '+db.length+'</strong></article>';
  const shared=ea.find(e=>eb.some(x=>x.id===e.id));let divergence="No shared event identifier was found. These realities may have been created independently.";
  if(wa.id===wb.parentWorldId||wb.id===wa.parentWorldId){const child=wa.id===wb.parentWorldId?wb:wa;divergence='These realities are linked. The parallel branch split from "'+esc(child.branchChoice||"an alternative response")+'" at event '+esc(child.branchFromEventId||"not recorded")+'.';}
  else if(shared){const xa=shared.decision?.decisionTitle||"No recorded choice",xb=(eb.find(x=>x.id===shared.id)?.decision?.decisionTitle)||"No recorded choice";divergence='First shared event: "'+esc(shared.title)+'". Recorded outcomes: '+esc(xa)+' versus '+esc(xb)+'.';}
  $("divergence").innerHTML='<h2>Where the realities diverge</h2><p>'+divergence+'</p>';
  function column(w,events,decisions){const fork=w.parentWorldId?'<div class="fact"><b>BRANCH ORIGIN</b><span>'+esc(w.branchChoice||"Alternative choice")+'</span></div>':'';const facts='<div class="facts"><div class="fact"><b>OPPORTUNITY</b><span>'+esc(w.opportunity||"Not specified")+'</span></div><div class="fact"><b>RISK</b><span>'+esc(w.risk||"Not specified")+'</span></div><div class="fact"><b>DECISIONS</b><span>'+decisions.length+'</span></div><div class="fact"><b>EVENTS</b><span>'+events.length+'</span></div>'+fork+'</div>';const timeline=events.length?events.map((e,i)=>'<div class="step"><b>'+esc(e.title||"Untitled event")+'</b><small>'+esc(e.time||"EVENT "+(i+1))+'</small><p>'+esc(e.decision?.decisionTitle||"No decision recorded")+'</p><p>'+esc(e.decision?.worldUpdate||e.situation||"")+'</p></div>').join(""):'<p class="no-data">No saved event history for this world yet.</p>';return '<article class="world-column"><span class="pill">'+(w.parentWorldId?'PARALLEL REALITY':'SAVED REALITY')+'</span><h2>'+esc(w.title)+'</h2><p class="summary">'+esc(w.summary||"")+'</p>'+facts+'<h3>EVENT & DECISION TIMELINE</h3>'+timeline+'</article>';}
  $("worldColumns").innerHTML=column(wa,ea,da)+column(wb,eb,db);
 }
 a.addEventListener("change",render);b.addEventListener("change",render);render();
})();