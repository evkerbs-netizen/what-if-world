/* Launch intro: once per tab session, skippable, no impact on game pages. */
(()=> {
  const root=document.getElementById("zg-intro");
  if(!root) return;
  let seen=false;
  try { seen=sessionStorage.getItem("zg-intro-seen-v1")==="1"; } catch (_) {}
  if(seen){root.hidden=true;return;}
  document.body.classList.add("zg-intro-active");
  const finish=()=>{
    if(root.classList.contains("is-leaving")||root.hidden) return;
    try { sessionStorage.setItem("zg-intro-seen-v1","1"); } catch (_) {}
    root.classList.add("is-leaving");
    document.body.classList.remove("zg-intro-active");
    window.setTimeout(()=>{root.hidden=true;},700);
  };
  const skip=root.querySelector("[data-zg-intro-skip]");
  if(skip) skip.addEventListener("click",finish);
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(finish,reduced?1200:5000);
})();
