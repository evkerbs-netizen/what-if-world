(function(){
const $=id=>document.getElementById(id);
const KEY="zagranju_case_001_v1";
const SAVED="wiw_saved_worlds_v1";
const CASE_ID="case-last-train";
const clues={
 log:{label:"АРХИВ / ЖУРНАЛ",title:"Запись без отправления",body:"В журнале за 02:17 есть запись о прибытии состава № 0. Но номер состава зачёркнут старой красной линией. На полях рукой дежурного написано: «Не учитывать шестой вагон». Внизу страницы стоит дата — ровно 18 лет назад."},
 radio:{label:"АРХИВ / АУДИОЗАПИСЬ",title:"Голос из шестого вагона",body:"Сначала слышен обычный шум эфира. Затем голос диспетчера: «Северная, ответьте. Сколько человек вышло?» Другой голос отвечает: «Никто. Они всё ещё внутри». После паузы тот же голос произносит твоё имя — хотя ты никому его не называл."},
 platform:{label:"ОСМОТР / ПЛАТФОРМА №4",title:"Следы, которые обрываются",body:"На мокром бетоне видны следы нескольких человек. Они идут от поезда к стене старого служебного тоннеля и внезапно обрываются. На стене — свежая табличка: «Путь закрыт 18 лет назад»."}
};
let found=new Set(),started=false,finished=false,endingKey=null;
function save(){
 const state={found:[...found],started,finished,endingKey,updatedAt:new Date().toISOString()};
 try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
 try{
  const saved=JSON.parse(localStorage.getItem(SAVED)||"[]");
  const index=saved.findIndex(item=>item.id===CASE_ID);
  if(!started){if(index>=0)saved.splice(index,1);localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));if(window.WIWCloud?.removeWorld)window.WIWCloud.removeWorld(CASE_ID).catch(error=>console.warn("Case cloud reset deferred:",error.message));return;}
  const entry={id:CASE_ID,kind:"case",caseId:"last-train",title:"Последний рейс",label:"№001",mode:"РАССЛЕДОВАНИЕ",summary:"Дело на станции «Северная» · изучено улик: "+found.size+" из 3",createdAt:(index>=0?saved[index].createdAt:new Date().toISOString()),updatedAt:state.updatedAt,caseState:state,progress:finished?100:Math.round(found.size/3*75)};
  if(index>=0)saved[index]=entry;else saved.unshift(entry);
  localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));
  if(window.WIWCloud?.saveWorld)window.WIWCloud.saveWorld(entry).catch(error=>console.warn("Case cloud save deferred:",error.message));
 }catch(e){console.warn("Case progress save failed:",e);}
}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s){found=new Set(s.found||[]);started=!!s.started;finished=!!s.finished;endingKey=s.endingKey||null;}}catch(e){}}
function progress(){const count=found.size;$("progressBar").style.width=(finished?100:Math.round(count/3*75))+"%";document.querySelectorAll("[data-evidence]").forEach(el=>{const yes=found.has(el.dataset.evidence);el.classList.toggle("found",yes);el.lastChild.textContent=yes?"Материал изучен":"Пока не изучен";});$("caseHint").textContent=count===3?"Все материалы собраны. Теперь можно сформулировать версию.": "Изучено материалов: "+count+" из 3. Не делай выводов раньше времени.";}
function renderIntro(){ $("sceneLabel").textContent="ВХОДЯЩЕЕ СООБЩЕНИЕ";$("sceneTitle").textContent="Поезд, которого не должно быть";$("sceneText").innerHTML="<p>В 02:17 дежурный станции «Северная» сообщил о прибытии пассажирского состава на четвёртый путь. Поезд остановился, двери открылись. Но в расписании нет ни одного ночного рейса.</p><p>Через семь минут дежурный исчез. На платформе не осталось ни одного пассажира.</p><p><strong>Твоя задача — восстановить события этой ночи.</strong></p>";$("sceneActions").innerHTML='<button class="choice" data-action="begin">Начать осмотр станции ↗</button>';$("ending").classList.add("hidden");}
function renderHub(){ $("sceneLabel").textContent="ОСМОТР МЕСТА";$("sceneTitle").textContent="С чего начнёшь?";$("sceneText").innerHTML="<p>Ты находишься в пустой диспетчерской. На столе лежит журнал, из старого динамика доносится треск, а за окном видна платформа №4.</p><p>Изучи все три источника. В каждом скрыта часть ответа.</p>";$("sceneActions").innerHTML=Object.keys(clues).map(k=>'<button class="choice" data-clue="'+k+'" '+(found.has(k)?'disabled':'')+'>'+({log:"Изучить журнал дежурного",radio:"Прослушать радиопереговоры",platform:"Осмотреть платформу №4"}[k])+(found.has(k)?" · изучено":" ↗")+'</button>').join("")+(found.size===3?'<button class="choice" data-action="deduce">Собрать версию событий ↗</button>':"");}
function showClue(k){found.add(k);const c=clues[k];$("sceneLabel").textContent=c.label;$("sceneTitle").textContent=c.title;$("sceneText").innerHTML="<p>"+c.body+"</p><p><strong>Материал добавлен в личное досье.</strong></p>";$("sceneActions").innerHTML='<button class="choice" data-action="hub">Вернуться к осмотру ↗</button>'+(found.size===3?'<button class="choice" data-action="deduce">Собрать версию событий ↗</button>':"");progress();save();}
function renderDeduction(){$("sceneLabel").textContent="АНАЛИЗ ДОКАЗАТЕЛЬСТВ";$("sceneTitle").textContent="Три улики. Одна ночь."; $("sceneText").innerHTML="<p>Поезд № 0 появляется в журнале ровно в годовщину своего исчезновения. Голос из шестого вагона знает твоё имя. Следы ведут к тоннелю, закрытому 18 лет назад.</p><p><strong>Что ты сделаешь дальше?</strong></p>";$("sceneActions").innerHTML='<button class="choice" data-ending="wagon">Открыть шестой вагон</button><button class="choice" data-ending="tunnel">Войти в закрытый тоннель</button><button class="choice" data-ending="report">Передать материалы и вызвать подкрепление</button>';}
const endings={
 wagon:{title:"КОНЦОВКА I · ПАССАЖИР",body:"Дверь шестого вагона открывается без усилия. Внутри — пустые сиденья и один билет. На нём твоё имя и дата завтрашнего дня. Когда ты поднимаешь голову, поезд уже трогается. В окне напротив сидит человек, похожий на тебя."},
 tunnel:{title:"КОНЦОВКА II · ОБРАТНЫЙ ПУТЬ",body:"За стеной обнаруживается проход. На его стенах — десятки отметок роста и имена пропавших пассажиров. Последняя надпись сделана свежей краской: «Ты наконец вернулся». В глубине тоннеля загорается свет приближающегося поезда."},
 report:{title:"КОНЦОВКА III · ПРОТОКОЛ",body:"Подкрепление прибывает через девять минут. На записях камер платформа всё это время пуста. В журнале появляется новая строка: «02:17 — прибыл состав № 0. Дежурный: [ТВОЁ ИМЯ]». Дело закрывают. Но утром на столе находят билет на следующий рейс."}
};
function finish(k){finished=true;endingKey=k;const e=endings[k];$("sceneLabel").textContent="ДЕЛО ЗАВЕРШЕНО";$("sceneTitle").textContent="Расследование окончено";$("sceneText").innerHTML="<p>Ты выбрал свою версию событий. Но архив не подтверждает, что это конец истории.</p>";$("sceneActions").innerHTML="";$("ending").classList.remove("hidden");$("ending").innerHTML="<div class='eyebrow'>"+e.title+"</div><h3>"+e.title.split("·")[1]+"</h3><p>"+e.body+"</p><div class='game-buttons'><a class='btn btn-primary' href='index.html'>Вернуться в архив</a><button class='btn' id='again'>Посмотреть другую концовку ↗</button></div>";$("progressBar").style.width="100%";save();$("again").onclick=()=>{finished=false;endingKey=null;renderDeduction();$("ending").classList.add("hidden");$("progressBar").style.width="75%";save();};}
function reset(){found.clear();started=false;finished=false;endingKey=null;localStorage.removeItem(KEY);renderIntro();progress();save();}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.action==="begin"){started=true;renderHub();save();}else if(b.dataset.action==="hub"){renderHub();}else if(b.dataset.action==="deduce"){renderDeduction();}else if(b.dataset.clue){showClue(b.dataset.clue);}else if(b.dataset.ending){finish(b.dataset.ending);}});
$("resetCase").addEventListener("click",reset);
load();if(finished){renderHub();renderDeduction();if(endingKey&&endings[endingKey])finish(endingKey);}else if(started){renderHub();}else{renderIntro();}progress();
const params=new URLSearchParams(location.search);
const resumeRequested=params.get("resume")==="last-train";
const reviewRequested=params.get("view")==="ending";
if(reviewRequested&&finished&&endingKey&&endings[endingKey]){renderHub();progress();finish(endingKey);}
else if(resumeRequested&&started&&!finished){renderHub();progress();}
if(started)save();
})();