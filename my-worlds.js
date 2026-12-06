(function(){
 const KEY="wiw_saved_worlds_v1",SELECTED="wiw_selected_world_v1";
 const list=document.getElementById("worldList"),empty=document.getElementById("emptyState"),count=document.getElementById("worldCount");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 let worlds=[];try{worlds=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(worlds))worlds=[];}catch(_){worlds=[];}
 count.textContent=worlds.length+" SAVED "+(worlds.length===1?"WORLD":"WORLDS");
 if(!worlds.length){empty.hidden=false;return;}
 list.innerHTML=worlds.map((w,i)=>'<article class="world-card"><div class="card-top"><span>WORLD '+esc(w.label||String.fromCharCode(65+i))+' · '+esc(w.mode||"HYBRID")+(w.parentWorldId?' · PARALLEL REALITY':'')+'</span><span>'+esc(w.createdAt?new Date(w.createdAt).toLocaleDateString():"SAVED")+'</span></div><h2>'+esc(w.title||"Untitled world")+'</h2><p class="summary">'+esc(w.summary||"No summary available.")+'</p>'+(w.parentWorldId?'<div class="meta">BRANCH FROM · '+esc(w.branchChoice||"Alternative response")+'</div>':'')+'<div class="meta">YEAR 1 · '+esc(w.year1||"Not specified")+'</div><div class="actions"><button class="primary open-world" data-index="'+i+'">Open world ↗</button><button class="remove delete-world" data-index="'+i+'">Remove</button></div></article>').join("");
 list.querySelectorAll(".open-world").forEach(b=>b.addEventListener("click",()=>{try{sessionStorage.setItem(SELECTED,JSON.stringify(worlds[Number(b.dataset.index)]));location.href="world.html";}catch(_){document.getElementById("toast").textContent="Could not open this world.";document.getElementById("toast").classList.add("show");}}));
 list.querySelectorAll(".delete-world").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.index);worlds.splice(i,1);try{localStorage.setItem(KEY,JSON.stringify(worlds));location.reload();}catch(_){}}));
})();