(function(){
 const KEY="wiw_saved_worlds_v1",SELECTED="wiw_selected_world_v1",DELETED="wiw_deleted_world_ids_v1";
 const list=document.getElementById("worldList"),empty=document.getElementById("emptyState"),count=document.getElementById("worldCount");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const toast=message=>{const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");};
 let worlds=[];try{worlds=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(worlds))worlds=[];}catch(_){worlds=[];}
 let deletedWorldIds=new Set();try{const raw=JSON.parse(localStorage.getItem(DELETED)||"[]");if(Array.isArray(raw))deletedWorldIds=new Set(raw.map(String));}catch(_){}
 function persist(){localStorage.setItem(KEY,JSON.stringify(worlds.slice(0,50)));}
 function persistDeleted(){try{localStorage.setItem(DELETED,JSON.stringify([...deletedWorldIds].slice(-100)));}catch(_){} }
 function render(){
  count.textContent=worlds.length+" SAVED "+(worlds.length===1?"WORLD":"WORLDS");
  empty.hidden=worlds.length>0;
  if(!worlds.length){list.innerHTML="";return;}
  list.innerHTML=worlds.map((w,i)=>{
   if(w.kind==="case-house")return '<article class="world-card"><div class="card-top"><span>ДЕЛО №002 · МИСТИКА</span><span>'+esc(w.updatedAt?new Date(w.updatedAt).toLocaleDateString():"СОХРАНЕНО")+'</span></div><h2>'+esc(w.title||"Дом, которого нет")+'</h2><p class="summary">'+esc(w.summary||"Мистическое расследование в Северогорске")+'</p><div class="meta">ПРОГРЕСС · '+(w.caseState?.ending?"ДЕЛО ЗАВЕРШЕНО":("УЛИКИ "+(w.caseState?.evidence?.length||0)+" · СЦЕН "+(w.caseState?.visited?.length||0)))+'</div><div class="actions"><a class="primary" href="house.html?resume=1">'+(w.caseState?.ending?"Перечитать финал ↗":"Продолжить расследование ↗")+'</a><button class="remove delete-world" data-index="'+i+'">Удалить</button></div></article>';
   if(w.kind==="case")return '<article class="world-card"><div class="card-top"><span>ДЕЛО №001 · РАССЛЕДОВАНИЕ</span><span>'+esc(w.updatedAt?new Date(w.updatedAt).toLocaleDateString():"СОХРАНЕНО")+'</span></div><h2>'+esc(w.title||"Последний рейс")+'</h2><p class="summary">'+esc(w.summary||"Сохранённое расследование")+'</p><div class="meta">ПРОГРЕСС · '+(w.caseState?.finished?"ДЕЛО ЗАВЕРШЕНО":("УЛИКИ "+(w.caseState?.found?.length||0)+" ИЗ 3"))+'</div><div class="actions"><a class="primary" href="'+(w.caseState?.finished?"play.html?case=last-train&view=ending":"play.html?case=last-train&resume=last-train")+'">'+(w.caseState?.finished?"Посмотреть материалы ↗":"Продолжить расследование ↗")+'</a><button class="remove delete-world" data-index="'+i+'">Удалить</button></div></article>';
   return '<article class="world-card"><div class="card-top"><span>WORLD '+esc(w.label||String.fromCharCode(65+i))+' · '+esc(w.mode||"HYBRID")+(w.parentWorldId?' · PARALLEL REALITY':'')+'</span><span>'+esc(w.createdAt?new Date(w.createdAt).toLocaleDateString():"SAVED")+'</span></div><h2>'+esc(w.title||"Untitled world")+'</h2><p class="summary">'+esc(w.summary||"No summary available.")+'</p>'+(w.parentWorldId?'<div class="meta">BRANCH FROM · '+esc(w.branchChoice||"Alternative response")+'</div>':'')+'<div class="meta">YEAR 1 · '+esc(w.year1||"Not specified")+'</div><div class="actions"><button class="primary open-world" data-index="'+i+'">Open world ↗</button><button class="remove delete-world" data-index="'+i+'">Remove</button></div></article>';
  }).join("");
  list.querySelectorAll(".open-world").forEach(b=>b.addEventListener("click",()=>{try{sessionStorage.setItem(SELECTED,JSON.stringify(worlds[Number(b.dataset.index)]));location.href="world.html";}catch(_){toast("Could not open this world.");}}));
  list.querySelectorAll(".delete-world").forEach(b=>b.addEventListener("click",async()=>{
   const i=Number(b.dataset.index),removed=worlds[i];if(!removed)return;
   const id=String(removed.id);
   deletedWorldIds.add(id);persistDeleted();
   worlds.splice(i,1);persist();render();
   try{
    if(window.WIWCloud)await window.WIWCloud.removeWorld(removed.id);
    toast("World removed.");
   }catch(error){
    deletedWorldIds.delete(id);persistDeleted();
    worlds.splice(Math.min(i,worlds.length),0,removed);persist();render();
    toast("Could not remove the cloud copy; the item was restored: "+error.message);
   }
  }));
 }
 async function sync(){
  if(!window.WIWCloud)return;
  try{
   const cloud=await window.WIWCloud.listWorlds();
   if(cloud===null)return;
   const fetchedRemoteIds=new Set(cloud.map(w=>String(w.id)));
   // A local tombstone prevents a stale cloud read from resurrecting a deleted save.
   for(const id of [...deletedWorldIds]){
    if(fetchedRemoteIds.has(id)){
     try{await window.WIWCloud.removeWorld(id);}catch(error){console.warn("Cloud deletion retry deferred:",error.message);}
    }else{
     deletedWorldIds.delete(id);
    }
   }
   persistDeleted();
   worlds=worlds.filter(w=>!deletedWorldIds.has(String(w.id)));
   const visibleCloud=cloud.filter(remote=>!deletedWorldIds.has(String(remote.id)));
   const byId=new Map(worlds.map(w=>[String(w.id),w]));
   for(const remote of visibleCloud){const local=byId.get(String(remote.id));if(!local){worlds.push(remote);continue;}
    const localTime=Date.parse(local.updatedAt||local.createdAt||0)||0,remoteTime=Date.parse(remote.updatedAt||0)||0;
    if(remoteTime>localTime)Object.assign(local,remote);
   }
   const remoteIds=new Set(visibleCloud.map(w=>String(w.id)));
   for(const local of worlds){const id=String(local.id);if(!remoteIds.has(id)&&!deletedWorldIds.has(id)){try{const eventKey="wiw_events_"+id.replace(/[^a-z0-9_-]/gi,"_");try{const history=JSON.parse(localStorage.getItem(eventKey)||"[]");if(Array.isArray(history)&&history.length)local.events=history;}catch(_){}local.updatedAt=local.updatedAt||local.createdAt||new Date().toISOString();await window.WIWCloud.saveWorld(local);}catch(error){console.warn("Cloud migration deferred:",error.message);}}}
   worlds=worlds.slice(0,50);persist();render();
  }catch(error){console.warn("Cloud sync unavailable:",error.message);}
 }
 render();sync();
})();