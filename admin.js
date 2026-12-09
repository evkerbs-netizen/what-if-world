(function(){
  const $=id=>document.getElementById(id);
  let client=null, session=null;
  function note(id,message){$(id).textContent=message||"";}
  function number(id,value){$(id).textContent=Number(value||0).toLocaleString();}
  async function init(){
    try{
      const response=await fetch("/api/config",{cache:"no-store"});const config=await response.json();
      if(!response.ok||!window.supabase?.createClient)throw new Error(config.error||"Сервис аккаунтов временно недоступен.");
      client=window.supabase.createClient(config.url,config.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      const result=await client.auth.getSession();session=result.data.session;
      if(session)await loadDashboard();
    }catch(error){note("loginNotice",error.message);}
  }
  async function loadDashboard(){
    if(!session?.access_token){$("loginPanel").hidden=false;$("dashboard").hidden=true;return;}
    note("loginNotice","");note("dashNotice","Загружаем закрытую статистику…");
    const response=await fetch("/api/admin-stats",{headers:{Authorization:"Bearer "+session.access_token},cache:"no-store"});
    const data=await response.json().catch(()=>({error:"Некорректный ответ панели статистики."}));
    if(!response.ok){
      $("loginPanel").hidden=false;$("dashboard").hidden=true;
      note("loginNotice",data.error||"Не удалось открыть панель владельца.");
      if(response.status===401){await client.auth.signOut();session=null;}
      return;
    }
    $("loginPanel").hidden=true;$("dashboard").hidden=false;note("dashNotice","");
    number("onlineNow",data.online_now);number("visitorsToday",data.visitors_today);number("visitorsTotal",data.visitors_total);
    number("registrationsTotal",data.registrations_total);number("registrationsToday",data.registrations_today);
    number("generationsTotal",data.generations_total);number("generationsToday",data.generations_today);
    $("updatedAt").textContent="Обновлено: "+new Date(data.as_of).toLocaleString("ru-RU")+" · "+(data.timezone||"UTC");
    renderDaily(data.daily||[]);renderRanks("countries",data.countries||[],"country");renderRanks("languages",data.languages||[],"language");
  }
  function renderDaily(rows){
    const root=$("dailyChart");root.replaceChildren();
    const max=Math.max(1,...rows.flatMap(r=>[r.visitors||0,r.registrations||0,r.generations||0]));
    rows.forEach(row=>{
      const day=document.createElement("div");day.className="day";
      const bars=document.createElement("div");bars.className="bars";
      [["visitors",""],["registrations","reg"],["generations","gen"]].forEach(([key,cls])=>{
        const bar=document.createElement("i");bar.className="bar "+cls;
        bar.style.height=Math.max(2,((Number(row[key])||0)/max)*100)+"%";
        bar.title=({visitors:"Посетители",registrations:"Регистрации",generations:"Генерации"}[key])+": "+(row[key]||0);bars.appendChild(bar);
      });
      const label=document.createElement("label");label.textContent=String(row.date||"").slice(5);day.append(bars,label);root.append(day);
    });
  }
  function renderRanks(id,rows,key){
    const root=$(id);root.replaceChildren();const max=Math.max(1,...rows.map(x=>Number(x.visitors)||0));
    if(!rows.length){root.textContent="Пока нет данных.";return;}
    rows.forEach(row=>{
      const line=document.createElement("div");line.className="rank";
      const name=document.createElement("span");name.className="name";name.textContent=({country:{US:"США",DE:"Германия",GB:"Великобритания",RU:"Россия",FR:"Франция",NL:"Нидерланды",CA:"Канада",IN:"Индия",BR:"Бразилия",JP:"Япония",CN:"Китай"},language:{en:"Английский",ru:"Русский",de:"Немецкий",fr:"Французский",es:"Испанский",zh:"Китайский",pt:"Португальский",it:"Итальянский"}}[key]?.[String(row[key]||"").toUpperCase()]||({en:"Английский",ru:"Русский",de:"Немецкий",fr:"Французский",es:"Испанский",zh:"Китайский",pt:"Португальский",it:"Итальянский"}[String(row[key]||"").toLowerCase()]||row[key]||"Неизвестно");
      const track=document.createElement("div");track.className="track";
      const fill=document.createElement("div");fill.className="fill";fill.style.width=((Number(row.visitors)||0)/max*100)+"%";track.append(fill);
      const count=document.createElement("b");count.textContent=Number(row.visitors||0).toLocaleString();
      line.append(name,track,count);root.append(line);
    });
  }
  $("loginForm").addEventListener("submit",async event=>{
    event.preventDefault();if(!client)return;
    $("loginButton").disabled=true;note("loginNotice","Выполняется вход…");
    try{const result=await client.auth.signInWithPassword({email:$("email").value.trim(),password:$("password").value});if(result.error)throw result.error;session=result.data.session;await loadDashboard();}
    catch(error){note("loginNotice",error.message||"Не удалось войти.");}
    finally{$("loginButton").disabled=false;}
  });
  $("refreshButton").addEventListener("click",async()=>{const result=await client.auth.getSession();session=result.data.session;await loadDashboard();});
  $("logoutButton").addEventListener("click",async()=>{await client.auth.signOut();session=null;$("dashboard").hidden=true;$("loginPanel").hidden=false;$("password").value="";});
  client=null;init();
})();
