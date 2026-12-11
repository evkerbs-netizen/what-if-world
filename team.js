(function(){
"use strict";
const $=id=>document.getElementById(id);
const notice=$("teamNotice"),roomsBox=$("teamRooms"),detail=$("roomDetail"),count=$("roomCount");
let db=null,user=null,activeChannel=null,activeRoomId=null,roomRefreshSequence=0;
function say(message,error){notice.textContent=message;notice.classList.toggle("error",!!error);notice.hidden=!message;}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function init(){
 try{
  const auth=await window.WIWCloud.signedInClient();
  if(!auth){say("Чтобы создавать комнаты и присоединяться к расследованиям, сначала войди в аккаунт.",true);roomsBox.innerHTML='<div class="team-empty">Войди в <a href="account.html">профиль</a>, чтобы увидеть свои комнаты.</div>';count.textContent="НЕТ СЕССИИ";return;}
  db=auth.db;user=auth.user;await loadRooms();
 }catch(e){say(e.message||"Не удалось подключиться к архиву.",true);roomsBox.innerHTML='<div class="team-empty">Не удалось загрузить комнаты. Попробуй обновить страницу.</div>';count.textContent="ОШИБКА";}
}
async function loadRooms(){
 const {data:members,error:mErr}=await db.from("team_members").select("room_id,role,joined_at").eq("user_id",user.id).order("joined_at",{ascending:false});
 if(mErr)throw mErr;
 const {data:owned,error:oErr}=await db.from("team_rooms").select("id,game_key,game_title,invite_code,status,created_at,creator_id").eq("creator_id",user.id).order("created_at",{ascending:false});
 if(oErr)throw oErr;
 const ids=[...new Set([...(members||[]).map(x=>x.room_id),...(owned||[]).map(x=>x.id)])];
 if(!ids.length){roomsBox.innerHTML='<div class="team-empty">Пока нет комнат. Создай первую или присоединись по коду приглашения.</div>';count.textContent="0 КОМНАТ";return;}
 const {data:rows,error}=await db.from("team_rooms").select("id,game_key,game_title,invite_code,status,created_at,creator_id").in("id",ids).order("created_at",{ascending:false});
 if(error)throw error;
 count.textContent=(rows||[]).length+" КОМНАТ";
 roomsBox.innerHTML=(rows||[]).map(r=>'<article class="team-room-card"><div class="eyebrow">'+(r.creator_id===user.id?"СОЗДАТЕЛЬ":"УЧАСТНИК")+'</div><h3>'+esc(r.game_title)+'</h3><p>Статус: '+(r.status==="open"?"Открыта":"Закрыта")+'</p><div class="room-code">'+esc(r.invite_code)+'</div><button type="button" data-open-room="'+esc(r.id)+'">Открыть комнату ↗</button></article>').join("");
 roomsBox.querySelectorAll("[data-open-room]").forEach(b=>b.addEventListener("click",()=>openRoom(b.dataset.openRoom).catch(e=>say(e.message||"Не удалось открыть комнату.",true))));
}
async function createRoom(){
 const option=$("gameChoice").selectedOptions[0];
 const gameKey=$("gameChoice").value,gameTitle=option?.dataset.title||option?.textContent||gameKey;
 const {data,error}=await db.rpc("create_team_room",{p_game_key:gameKey,p_game_title:gameTitle});
 if(error)throw error;
 say("Комната создана. Отправь другу код приглашения: "+data.invite_code);
 await loadRooms();await openRoom(data.id);
}
async function joinRoom(){
 const code=$("inviteCode").value.trim().toUpperCase();
 if(!code){say("Введи код приглашения.",true);return;}
 const {data,error}=await db.rpc("join_team_room",{p_invite_code:code});
 if(error)throw error;
 $("inviteCode").value="";say("Ты присоединился к расследованию.");
 await loadRooms();await openRoom(data);
}
async function refreshRoomDetail(id,scroll=false){
 const sequence=++roomRefreshSequence;
 const {data:room,error}=await db.from("team_rooms").select("id,game_key,game_title,invite_code,status,creator_id").eq("id",id).single();
 if(error)throw error;
 const [{data:members,error:mErr},{data:progress,error:pErr}]=await Promise.all([
  db.from("team_members").select("user_id,role,joined_at").eq("room_id",id).order("joined_at"),
  db.from("team_progress").select("progress,updated_at,updated_by").eq("room_id",id).maybeSingle()
 ]);
 if(mErr)throw mErr;if(pErr)throw pErr;
 if(sequence!==roomRefreshSequence||activeRoomId!==id)return;
 detail.hidden=false;
 detail.innerHTML='<div class="eyebrow">КОМНАТА РАССЛЕДОВАНИЯ</div><h2>'+esc(room.game_title)+'</h2><p>Код для приглашения</p><div class="room-code">'+esc(room.invite_code)+'</div><button type="button" id="copyRoomCode">Скопировать код</button><p>Участники: '+(members||[]).length+'</p><p>Общий прогресс: '+(progress?.updated_at?"сохранён":"пока не начат")+'</p><p class="team-muted">Игра: '+esc(room.game_key)+' · '+(room.status==="open"?"комната открыта":"комната закрыта")+'</p><a class="btn btn-primary" href="play.html?case=last-train&room='+encodeURIComponent(room.id)+'">Начать совместное расследование ↗</a>';
 $("copyRoomCode").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(room.invite_code);say("Код скопирован.");}catch(e){say("Не удалось скопировать. Код: "+room.invite_code,true);}});
 if(scroll)detail.scrollIntoView({behavior:"smooth",block:"nearest"});
}
async function openRoom(id){
 if(activeRoomId!==id){
  roomRefreshSequence++;
  if(activeChannel){try{await db.removeChannel(activeChannel);}catch(_){}activeChannel=null;}
  activeRoomId=id;
 }
 await refreshRoomDetail(id,true);
 if(activeChannel)return;
 activeChannel=db.channel("team-room-"+id)
  .on("postgres_changes",{event:"*",schema:"public",table:"team_progress",filter:"room_id=eq."+id},()=>refreshRoomDetail(id).catch(e=>console.warn("Team room refresh failed:",e.message)))
  .subscribe(status=>{
   if(status==="CHANNEL_ERROR"||status==="TIMED_OUT"||status==="CLOSED")say("Связь с комнатой временно потеряна. Обнови страницу, чтобы восстановить данные.",true);
  });
}
$("createRoomBtn").addEventListener("click",async()=>{try{$("createRoomBtn").disabled=true;await createRoom();}catch(e){say(e.message||"Не удалось создать комнату.",true);}finally{$("createRoomBtn").disabled=false;}});
$("joinRoomBtn").addEventListener("click",async()=>{try{$("joinRoomBtn").disabled=true;await joinRoom();}catch(e){say(e.message||"Не удалось присоединиться к комнате.",true);}finally{$("joinRoomBtn").disabled=false;}});
init().catch(e=>say(e.message||"Ошибка загрузки командного режима.",true));
})();