/* Launch intro: play the full video once per tab session, with skip and GIF fallback. */
(()=>{
  const root=document.getElementById("zg-intro");
  if(!root) return;
  let seen=false;
  try { seen=sessionStorage.getItem("zg-intro-seen-v1")==="1"; } catch (_) {}
  if(seen){root.hidden=true;return;}
  document.body.classList.add("zg-intro-active");
  const video=root.querySelector(".zg-intro-video");
  const fallback=root.querySelector(".zg-intro-fallback");
  let fallbackTimer=0;
  let finished=false;
  const finish=()=>{
    if(finished||root.hidden) return;
    finished=true;
    window.clearTimeout(fallbackTimer);
    try { sessionStorage.setItem("zg-intro-seen-v1","1"); } catch (_) {}
    if(video){video.pause();video.removeAttribute("src");}
    root.classList.add("is-leaving");
    document.body.classList.remove("zg-intro-active");
    window.setTimeout(()=>{root.hidden=true;},700);
  };
  const showFallback=()=>{
    if(finished) return;
    if(video) video.hidden=true;
    if(fallback) fallback.hidden=false;
    window.clearTimeout(fallbackTimer);
    fallbackTimer=window.setTimeout(finish,2200);
  };
  const skip=root.querySelector("[data-zg-intro-skip]");
  if(skip) skip.addEventListener("click",finish);
  if(!video){showFallback();return;}
  video.addEventListener("ended",finish,{once:true});
  video.addEventListener("error",showFallback,{once:true});
  video.addEventListener("loadedmetadata",()=>{
    if(Number.isFinite(video.duration)&&video.duration>0){
      window.clearTimeout(fallbackTimer);
      fallbackTimer=window.setTimeout(finish,(video.duration+3)*1000);
    }
  },{once:true});
  fallbackTimer=window.setTimeout(showFallback,12000);
  const playAttempt=video.play();
  if(playAttempt&&typeof playAttempt.catch==="function") playAttempt.catch(showFallback);
})();
