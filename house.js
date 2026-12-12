(function () {
"use strict";

const SAVE_KEY = "zagranju_case_house_017_v1";
const WORLDS_KEY = "wiw_saved_worlds_v1";
const WORLD_ID = "case-house-017";
const $ = id => document.getElementById(id);
const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

const evidence = {
  letter:{title:"Письмо Елены",short:"Конверт без обратного адреса",detail:"Бумага пожелтела по краям, но сгибы свежие. Почтовый штемпель почти стёрт: читается только «Северогорск» и дата 14 января 1996 года. Елена исчезла восемь лет назад. На внутренней стороне клапана проступает короткая фраза: «Не ищи меня по адресу, который помнишь».",symbol:"✉",ref:"МАТЕРИАЛ 001"},
  routeNote:{title:"Путевой лист",short:"Карандашная пометка «17»",detail:"Водительский лист заполнен обычными рейсами. Напротив сегодняшней даты стоит фамилия Павла и маленькая цифра 17. Чернила вокруг пометки не размокли от снега — её сделали уже после того, как лист вынули из папки.",symbol:"▤",ref:"МАТЕРИАЛ 002"},
  housePhoto:{title:"Фотография дома №17",short:"Подъезд, которого нет на плане",detail:"На снимке — пятиэтажный корпус с узким окном лестничной клетки. На двери табличка «17». У края кадра видна детская коляска с оторванной ручкой. На обороте почерком Елены: «Паша, не забудь, где мы жили». Дата не указана.",symbol:"▧",ref:"МАТЕРИАЛ 003"},
  hotelEntry:{title:"Гостиничная книга",short:"Две записи с фамилией Орлов",detail:"Под записью Павла виден вдавленный след от строки, сделанной много лет назад: «Орлов П. — комната 12». На соседней странице проступает «Орлова Е. — комната 17». Чернила этой строки старые, однако бумага вокруг неё почти не пожелтела.",symbol:"▥",ref:"МАТЕРИАЛ 004"},
  signal:{title:"Ритм телефонного сигнала",short:"Три коротких удара и один длинный",detail:"Сигнал повторяется через равные интервалы: три коротких импульса, один длинный, затем тишина. Это не похоже на обычные помехи линии. Точно такой ритм слышен в конце старой кассеты.",symbol:"◖",ref:"МАТЕРИАЛ 005"},
  cityPlan:{title:"План микрорайона",short:"Номер 17 вырезан из схемы",detail:"На плане 1988 года между корпусами 14 и 16 — пустой прямоугольник. Волокна бумаги вокруг него обрезаны, но на сгибе сохранилась часть подписи: «...17». На более позднем плане нумерация просто перескакивает с 16 на 18.",symbol:"⌖",ref:"МАТЕРИАЛ 006"},
  repairLog:{title:"Журнал заявок ЖЭКа",short:"Вызов на четвёртый этаж",detail:"На странице после вырванного листа остался графитовый отпечаток: «4 этаж, кв.17, Орлова. Проводка, запах гари». Дата — 17 января 1988 года. Внизу страницы остался штамп: «Дверь 4-П закрыта в 02:17». Рядом — подпись Ю. Климова.",symbol:"▤",ref:"МАТЕРИАЛ 007"},
  schoolPhoto:{title:"Школьная фотография",short:"Павел и Елена на одном снимке",detail:"На обороте написано «после эвакуации». Павел узнаёт себя, но не помнит эту фотографию. Его одежда не соответствует сезону: на дворе январь, а на нём лёгкая рубашка. Елена стоит рядом и смотрит не в объектив, а чуть выше камеры.",symbol:"▧",ref:"МАТЕРИАЛ 008"},
  teacherNote:{title:"Слова Нины Андреевны",short:"«Ты сам держал дверь»",detail:"Бывшая учительница сначала вспомнила Елену, затем стала отрицать, что знала её. Единственная фраза, которую она повторила дважды: «Ты сам держал дверь». Она не объяснила, о какой двери говорила.",symbol:"✎",ref:"МАТЕРИАЛ 009"},
  utilityBill:{title:"Квитанция за электричество",short:"Оплачена вчера, адреса нет на карте",detail:"Адрес: Северогорск, квартал 4, дом 17, квартира 17. Плательщик — Е. Орлова. Дата оплаты — 14 января 1996 года. В графе показаний счётчика стоит 0217. Бумага сухая, хотя лежала в почтовом ящике под снегом.",symbol:"▧",ref:"МАТЕРИАЛ 010"},
  matchbox:{title:"Спичечный коробок",short:"На боку выведено число 17",detail:"Коробок почти пуст. На этикетке — старый городской телефонный код и название несуществующего кафе «Север». На боку мягким карандашом выведено число 17. Внутри лежит одна спичка с обугленным концом.",symbol:"▣",ref:"МАТЕРИАЛ 011"},
  litWindow:{title:"Отражение в окне",short:"Свет на четвёртом этаже",detail:"В окне была видна лампа и чашка на подоконнике. Но отражение не совпадало с фасадом: свет оставался на месте, когда Павел переходил улицу. На снегу под окном отпечатки подошв обрывались у глухой стены.",symbol:"▨",ref:"МАТЕРИАЛ 012"},
  mailboxLetter:{title:"Конверт из ящика №17",short:"Почтовая газета за январь 1988-го",detail:"Газета закрывала щель ящика. За ней оказался конверт, подписанный «Павлу». Внутри короткая записка: «Если ты нашёл этот ящик, значит, подъезд снова открылся. Ключ не потеряй». Подписи нет.",symbol:"✉",ref:"МАТЕРИАЛ 013"},
  key17:{title:"Ключ с биркой «4/17»",short:"Связка из старого почтового ящика",detail:"Латунный ключ тёплый, хотя в подъезде холодно. Бирка сделана из алюминиевой пластинки. На обратной стороне выгравировано «не лифт». Ключ подходит к двери квартиры, но не к почтовому ящику.",symbol:"⚿",ref:"МАТЕРИАЛ 014"},
  drawing:{title:"Детский рисунок",short:"Обгоревший лист на холодильнике",detail:"Нарисован пятиэтажный дом. В одном окне стоит человек, а на лестнице — двое детей. У одного ребёнка лицо закрашено чёрным карандашом. Подпись: «Мы все вышли». Слово «все» перечёркнуто несколько раз.",symbol:"✎",ref:"МАТЕРИАЛ 015"},
  cassette:{title:"Магнитофонная кассета",short:"Голос Павла на записи 1988 года",detail:"На лицевой стороне подпись «Паша. Не стирать». Первые минуты — обычный семейный разговор. Затем слышен голос Павла: «Я не выходил». По возрасту голос звучит старше, чем должен был звучать в 1988 году. В конце записи три коротких удара и один длинный.",symbol:"◖",ref:"МАТЕРИАЛ 016"},
  letters:{title:"Письма Елены",short:"«Не верь первому воспоминанию»",detail:"Последнее письмо датировано ночью пожара: «Если ты снова придёшь, не верь первому воспоминанию. Ты всегда помнишь только дверь. Я помню, кто остался с другой стороны». На нижнем краю листа вдавлено имя, но разобрать его нельзя.",symbol:"✉",ref:"МАТЕРИАЛ 017"},
  negative:{title:"Фотонегатив",short:"Третья фигура в дверном проёме",detail:"Обычная фотография показывает Павла и Елену у подъезда. На негативе видна ещё одна фигура в дверном проёме. Лицо похоже на отражение Павла в лифте. Дата проявки — 17 января 1988 года. Фигура стоит внутри квартиры, а не снаружи.",symbol:"▧",ref:"МАТЕРИАЛ 018"},
  residentRegister:{title:"Журнал жильцов",short:"Запись о Павле Орлове",detail:"Строка гласит: «Орлов Павел — квартира 17 — выбыл 17.01.1988». В графе причины стоит «пожар». Подпись похожа на почерк самого Павла. На последней странице есть ещё одна пустая строка с сегодняшней датой.",symbol:"▤",ref:"МАТЕРИАЛ 019"}
};

const imageData = key => {
  const data = window.WIW_HOUSE_IMAGES && window.WIW_HOUSE_IMAGES[key];
  if(data) return "data:image/webp;base64," + data;
  if(typeof key !== "string") return "";
  if(key.startsWith("asset.")) return key.slice(6);
  if(key.startsWith("loc.")) {
    const file = key.slice(4);
    const pngFiles = new Set(["0E11AF21-F8ED-4EF6-97E2-8DDDCFFD3EC3","705ABB36-BEED-4BB5-BA64-5D8C91933C0B","C7A8AFA0-97D2-4842-B4B3-C15874528400","F2D67BC3-A4BB-43EB-A5C4-F01833137ABE","54E815C6-5053-4DE7-B3A7-D74C50F6555E","4EA29D94-B3F3-414D-A566-BC5323D6A6A1","F79BFC96-1E88-4FDA-AC08-E43B531ECD58","BC0CF3F1-8DF0-45FE-9D1D-BE678690D4C6","C25713A7-D3C1-4B91-AED0-D8A8A1A98194"]);
    return "assets/house/locations/" + file + (pngFiles.has(file) ? ".png" : ".webp");
  }
  if(key.startsWith("ev.")) return "assets/house/evidence/" + key.slice(3) + ".webp";
  return "";
};
const evidenceImageFiles = {letter:"letter",routeNote:"route-sheet",housePhoto:"house-photo",hotelEntry:"hotel-ledger",signal:"telephone",cityPlan:"city-plan",repairLog:"repair-log",schoolPhoto:"school-photo",teacherNote:"teacher-note",utilityBill:"utility-bill",matchbox:"matchbox",litWindow:"window-reflection",mailboxLetter:"mailbox-envelope",key17:"key-4-17",drawing:"child-drawing",cassette:"cassette",letters:"letters",negative:"negative",residentRegister:"resident-register"};
Object.entries(evidenceImageFiles).forEach(([id,file]) => { if (evidence[id]) evidence[id].image = "ev." + file; });
const sceneImageFiles = {
  arrival:"705ABB36-BEED-4BB5-BA64-5D8C91933C0B",
  driver:"ev.route-sheet",
  dispatch:"ev.letter",
  photo:"ev.house-photo",
  hotel:"ev.hotel-ledger",
  "hotel-record":"ev.hotel-ledger",
  phone:"ev.telephone",
  morning:"705ABB36-BEED-4BB5-BA64-5D8C91933C0B",
  archive:"ev.city-plan",
  mechanic:"ev.repair-log",
  school:"ev.school-photo",
  teacher:"ev.teacher-note",
  "utility-mail":"ev.utility-bill",
  address:"ev.city-plan",
  wall:"0E11AF21-F8ED-4EF6-97E2-8DDDCFFD3EC3",
  passage:"C25713A7-D3C1-4B91-AED0-D8A8A1A98194",
  windows:"F2D67BC3-A4BB-43EB-A5C4-F01833137ABE",
  entrance:"BC0CF3F1-8DF0-45FE-9D1D-BE678690D4C6",
  mailbox:"ev.mailbox-envelope",
  elevator:"C25713A7-D3C1-4B91-AED0-D8A8A1A98194",
  apartment:"F79BFC96-1E88-4FDA-AC08-E43B531ECD58",
  cassette:"54E815C6-5053-4DE7-B3A7-D74C50F6555E",
  letters:"4EA29D94-B3F3-414D-A566-BC5323D6A6A1",
  negative:"ev.negative",
  "fire-versions":"4EA29D94-B3F3-414D-A566-BC5323D6A6A1",
  "dawn-ending":"705ABB36-BEED-4BB5-BA64-5D8C91933C0B",
  "stay-ending":"4EA29D94-B3F3-414D-A566-BC5323D6A6A1",
  register:"ev.resident-register",
  "final-call":"ev.telephone",
  "empty-ending":"705ABB36-BEED-4BB5-BA64-5D8C91933C0B",
  confession:"BC0CF3F1-8DF0-45FE-9D1D-BE678690D4C6"
};

const chapters = [
 {id:1,title:"Глава I · Дорога заканчивается",nodes:["arrival","driver","dispatch","photo","hotel","hotel-record","phone"]},
 {id:2,title:"Глава II · Город помнит иначе",nodes:["morning","archive","mechanic","school","teacher","utility-mail","address"]},
 {id:3,title:"Глава III · Подъезд между домами",nodes:["wall","passage","windows","entrance","mailbox","elevator"]},
 {id:4,title:"Глава IV · Квартира №17",nodes:["apartment","cassette","letters","negative","fire-versions"]},
 {id:5,title:"Глава V · Последняя запись",nodes:["dawn-ending","stay-ending","register","final-call","empty-ending","confession"]}
];

const scenes = {
 "arrival":{chapter:1,location:"АВТОСТАНЦИЯ",mood:"station",caption:"СЕВЕРОГОРСК · 19:40",title:"Последний автобус",text:"<p>Автобус тяжело тормозит у платформы. За запотевшим стеклом — три фонаря, низкое здание автостанции и тёмные пятиэтажки. Водитель не выключает двигатель.</p><p>«Дальше сегодня не поеду. Дорогу перемело. Если утром трактор не пройдёт — будете ждать».</p><p>В кармане Павла лежит письмо. На конверте его имя написано почерком Елены. Сестра исчезла восемь лет назад.</p><blockquote>«Если ты получил это письмо, значит, дом снова появился. Не заходи в квартиру №17».</blockquote>",evidence:["letter"],note:"Павел приехал в Северогорск после письма от сестры Елены. Автобусное сообщение может остановиться из-за метели.",choices:[{id:"ask-driver",label:"Задержать водителя и спросить, что он знает",next:"driver"},{id:"go-inside",label:"Войти на автостанцию",next:"dispatch",primary:true}]},
 "driver":{chapter:1,location:"АВТОБУСНАЯ ПЛАТФОРМА",mood:"terminal",caption:"ПОСЛЕДНИЙ РЕЙС · 19:46",title:"Пометка в путевом листе",text:"<p>Водитель уже тянется к двери кабины. На просьбу показать путевой лист он раздражённо вздыхает, но всё-таки протягивает папку.</p><p>Напротив сегодняшней даты стоит фамилия Павла и маленькая цифра 17. Водитель говорит, что пассажира с такой фамилией привозил сюда и раньше. «То ли прошлой зимой, то ли лет десять назад. Не помню».</p><p>Пометка сделана карандашом. Вокруг неё нет следов от воды, хотя весь лист мокрый от снега.</p>",evidence:["routeNote"],note:"В путевом листе уже была пометка «17» напротив сегодняшнего рейса.",choices:[{id:"ask-mark",label:"Спросить, кто поставил цифру",next:"dispatch"},{id:"take-note",label:"Сфотографировать пометку и идти внутрь",next:"dispatch",set:{tookRouteNote:true}}]},
 "dispatch":{chapter:1,location:"ДИСПЕТЧЕРСКАЯ",mood:"terminal",caption:"АВТОСТАНЦИЯ · 20:05",title:"Женщина, которая узнала почерк",text:"<p>Галина Сергеевна закрывает кассу. На вопрос о доме №17 она отвечает: «У нас нет такого адреса».</p><p>Когда Павел достаёт конверт, женщина замолкает. Она узнаёт почерк, но не хочет смотреть на письмо долго. «Похож. Только она ведь…» — Галина не заканчивает фразу и просит Павла не звонить после десяти.</p><p>За мутным стеклом остановки медленно гаснет последний фонарь.</p>",choices:[{id:"show-photo",label:"Показать фотографию, вложенную в письмо",next:"photo",primary:true},{id:"hide-letter",label:"Не показывать письмо и узнать дорогу до гостиницы",next:"hotel"}]},
 "photo":{chapter:1,location:"ДИСПЕТЧЕРСКАЯ",mood:"terminal",caption:"ФОТОГРАФИЯ · БЕЗ ДАТЫ",title:"Подъезд на снимке",text:"<p>На фотографии — серый подъезд, детская коляска у двери и табличка «17». На обратной стороне: «Паша, не забудь, где мы жили».</p><p>Галина рассматривает снимок и указывает на водосточную трубу. «Похоже на корпус за старой котельной. Но там всегда была глухая стена. Я сама там работала».</p><p>Она возвращает фотографию, словно та обожгла ей пальцы.</p>",evidence:["housePhoto"],note:"На фотографии есть дом №17. Галина узнаёт место за котельной, но утверждает, что там стена.",choices:[{id:"to-hotel",label:"Отправиться в гостиницу",next:"hotel",primary:true}]},
 "hotel":{chapter:1,location:"ГОСТИНИЦА «СЕВЕР»",mood:"room",caption:"КОМНАТА 12 · 21:10",title:"Книга регистрации",text:"<p>В гостинице пахнет мокрой шерстью и хлоркой. Администратор записывает Павла в книгу и долго смотрит на страницу.</p><p>Под свежей записью проступает вдавленный след от прежней строки. На корешке книги стоит год — 1988. Администратор говорит, что книгу не открывали много лет.</p><p>Ключ от комнаты 12 оказывается уже вставлен в замок с внутренней стороны, хотя Павел только что получил его.</p>",choices:[{id:"inspect-book",label:"Изучить книгу под настольной лампой",next:"hotel-record",primary:true},{id:"leave-book",label:"Не задерживаться и подняться в комнату",next:"phone"}]},
 "hotel-record":{chapter:1,location:"ГОСТИНИЦА «СЕВЕР»",mood:"room",caption:"АРХИВНАЯ ЗАПИСЬ · 1988",title:"Комната, которой не было",text:"<p>Боковой свет лампы проявляет ещё одну строку: «Орлова Е. — комната 17». Рядом — фамилия Павла и номер его нынешней комнаты.</p><p>Администратор утверждает, что книгу не открывали. Она просит не фотографировать страницу и закрывает журнал ладонью.</p><p>У двери слышен медленный скрип. Коридор пуст.</p>",evidence:["hotelEntry"],note:"Елена и Павел уже регистрировались в этой гостинице в 1988 году. Номер Елены — 17.",choices:[{id:"go-phone",label:"Подняться в комнату и попробовать позвонить",next:"phone",primary:true}]},
 "phone":{chapter:1,location:"КОРИДОР ГОСТИНИЦЫ",mood:"room",caption:"ТЕЛЕФОН · 22:17",title:"Три коротких удара",text:"<p>В коридоре стоит телефон-автомат, хотя гостиница утверждает, что линию отключили. На листке из письма есть номер. Павел набирает его.</p><p>В трубке слышны три коротких удара, пауза и один длинный. Потом голос Елены: «Паша, ты опять опоздал». Связь обрывается.</p><p>Когда Павел кладёт трубку, телефон продолжает гудеть ещё несколько секунд.</p>",evidence:["signal"],note:"Телефонный ритм: три коротких сигнала и один длинный. Тот же рисунок может повториться на других записях.",choices:[{id:"wait-morning",label:"Дождаться утра",next:"morning",primary:true}]},
 "morning":{chapter:2,location:"ЦЕНТР СЕВЕРОГОРСКА",mood:"station",caption:"СЛЕДУЮЩЕЕ УТРО · 08:30",title:"Город просыпается",text:"<p>Снег за ночь почти закрыл вход в гостиницу. Дорога по-прежнему непроходима. Магазин открылся, котельная дымит, на остановке ждут трое людей. Всё выглядит обычно.</p><p>Павлу нужно понять, почему в документах появляется несуществующий дом. В архиве ЖЭКа могут храниться планы микрорайона. Слесарь Юрий Климов помнит старые адреса и аварийные вызовы.</p>",choices:[{id:"go-archive",label:"Начать с архивных планов ЖЭКа",next:"archive",primary:true},{id:"find-mechanic",label:"Найти слесаря Юрия Климова",next:"mechanic"}]},
 "archive":{chapter:2,location:"АРХИВ ЖЭКа",mood:"room",caption:"ПЛАНЫ МИКРОРАЙОНА · 1988",title:"Пустое место между корпусами",text:"<p>План за 1988 год показывает пустой прямоугольник между корпусами 14 и 16. Волокна бумаги вокруг него обрезаны. На более поздней схеме нумерация просто перескакивает с 16 на 18.</p><p>На сгибе старого листа сохранилась часть подписи: «...17». Сотрудница архива уверяет, что вырезанный фрагмент — след старого ремонта, хотя к плану прикасались ножницами.</p>",evidence:["cityPlan"],note:"На планах отсутствует дом №17. Схема выглядит изменённой вручную.",choices:[{id:"school-next",label:"Проверить школьные архивы",next:"school",primary:true}]},
 "mechanic":{chapter:2,location:"ПОДЪЕЗД КОРПУСА №16",mood:"room",caption:"ЖУРНАЛ ЗАЯВОК · ЖЭК",title:"Слесарь помнит адрес",text:"<p>Юрий Климов чинит радиатор. Он уверяет, что менял проводку в доме №17 после короткого замыкания. В журнале заявок нужная страница вырвана.</p><p>На следующем листе остался графитовый отпечаток: «4 этаж, кв.17, Орлова. Проводка, запах гари». Юрий смотрит на собственную подпись и говорит, что не помнит этого вызова.</p>",evidence:["repairLog"],note:"В журнале ЖЭКа есть след заявки из квартиры 17 на четвёртом этаже. Дата — 17 января 1988 года.",choices:[{id:"school-from-mechanic",label:"Показать фамилию Орловой в школьном архиве",next:"school",primary:true}]},
 "school":{chapter:2,location:"СТАРАЯ ШКОЛА",mood:"room",caption:"ШКОЛЬНЫЙ АРХИВ · 1988",title:"Фотография класса",text:"<p>В старом альбоме Павел находит фотографию класса. Он узнаёт себя, хотя на снимке ему должно быть около девятнадцати. Рядом стоит Елена. На обороте написано: «Снимок сделан после эвакуации».</p><p>Учительница утверждает, что в том году Павел уже жил в другом городе. В списках учеников его фамилии нет.</p>",evidence:["schoolPhoto"],note:"Павел помнит не все годы детства. На школьном фото он и Елена изображены вместе после эвакуации.",choices:[{id:"talk-teacher",label:"Поговорить с Ниной Андреевной",next:"teacher"},{id:"check-post",label:"Вернуться к гостинице и проверить почтовый ящик",next:"utility-mail",primary:true}]},
 "teacher":{chapter:2,location:"СТАРАЯ ШКОЛА",mood:"room",caption:"РАЗГОВОР · БЕЗ ЗАПИСИ",title:"«Ты сам держал дверь»",text:"<p>Нина Андреевна сначала называет Елену по имени, затем говорит, что перепутала её с другой ученицей. Она помнит пожар, но утверждает, что огонь был в соседнем корпусе.</p><p>Когда Павел спрашивает, кто вывел его из здания, Нина отвечает: «Ты сам держал дверь». Она не может или не хочет объяснять, какую именно дверь.</p>",evidence:["teacherNote"],note:"Учительница помнит пожар и странно говорит о двери, которую Павел будто бы держал сам.",choices:[{id:"postbox-next",label:"Проверить почтовый ящик гостиницы",next:"utility-mail",primary:true}]},
 "utility-mail":{chapter:2,location:"ГОСТИНИЦА «СЕВЕР»",mood:"room",caption:"ПОЧТОВЫЙ ЯЩИК · 10:17",title:"Квитанция за электричество",text:"<p>В ящике лежит квитанция. Адрес указан полностью: «Северогорск, квартал 4, дом 17, квартира 17». Плательщик — Е. Орлова. Дата оплаты — вчерашний день.</p><p>В графе показаний счётчика стоит 0217. Бумага сухая, хотя в ящике лежит снег. Сотрудник гостиницы говорит, что почту сюда не доставляют уже несколько лет.</p>",evidence:["utilityBill"],note:"Появилась квитанция, оплаченная вчера на адрес дома №17. Теперь адрес можно проверить по найденным материалам.",choices:[{id:"solve-address",label:"Сопоставить документы и восстановить адрес",next:"address",primary:true}]},
 "address":{chapter:2,location:"АРХИВ / ЛИЧНЫЕ ЗАПИСИ",mood:"room",caption:"СОПОСТАВЛЕНИЕ УЛИК",title:"Четвёртый подъезд, семнадцатая квартира",text:"<p>В документах сходятся три детали: квартал 4, дом 17, квартира 17. Но на плане дом отсутствует. Запись слесаря указывает на четвёртый этаж, а квитанция повторяет число 0217.</p><p>Чтобы найти проход, нужно подтвердить адрес не по памяти, а по двум независимым источникам.</p>",puzzle:"address",note:"Для решения нужны минимум две улики из трёх: план микрорайона, журнал ЖЭКа, квитанция. Если материалов не хватает, вернись к документам.",choices:[]},
 "wall":{chapter:3,location:"СТАРАЯ КОТЕЛЬНАЯ",mood:"house",caption:"КВАРТАЛ 4 · 18:42",title:"Глухая стена",text:"<p>Между корпусами 14 и 16 видна только стена с потёками. На снегу нет следов. Под трубой лежит свежий окурок и тёплая спичка.</p><p>На кирпиче на уровне глаз процарапано: «Не входи, если не помнишь». Павел проводит пальцем по буквам. Края царапин влажные.</p>",evidence:["matchbox"],note:"За котельной — глухая стена. На ней свежая надпись и найден спичечный коробок с номером 17.",choices:[{id:"wait-dark",label:"Дождаться, пока погаснут фонари",next:"passage",primary:true}]},
 "passage":{chapter:3,location:"МЕЖДУ КОРПУСАМИ",mood:"house",caption:"ПРОХОД · 21:17",title:"Дверь в стене",text:"<p>После отключения фонарей метель на несколько минут стихает. Между корпусами появляется узкий проход. За ним стоит подъезд, которого не было днём. Свет не горит, но за стеклом двери кто-то двигается.</p><p>Снег не заносит порог. На ручке нет инея. Павел слышит, как за дверью медленно прокручивается ключ.</p>",choices:[{id:"approach-door",label:"Подойти к двери подъезда",next:"entrance",primary:true},{id:"watch-windows",label:"Сначала осмотреть окна с улицы",next:"windows"}]},
 "windows":{chapter:3,location:"ДВОР ДОМА №17",mood:"house",caption:"ЧЕТВЁРТЫЙ ЭТАЖ · 21:23",title:"Свет за стеклом",text:"<p>В окне четвёртого этажа видна комната, в которой горит настольная лампа. На подоконнике стоит чашка. Когда Павел переходит улицу, свет остаётся на месте, будто не отражается в стекле, а висит в темноте.</p><p>На снегу под окном отпечатки обуви ведут к стене и обрываются. Ни одного следа обратно.</p>",evidence:["litWindow"],note:"Окно квартиры на четвёртом этаже светится, хотя снаружи нет видимого входа.",choices:[{id:"enter-from-windows",label:"Войти в подъезд",next:"entrance",primary:true}]},
 "entrance":{chapter:3,location:"ПОДЪЕЗД ДОМА №17",mood:"house",caption:"ВНУТРИ · 21:31",title:"Почтовые ящики",text:"<p>В подъезде пахнет мокрой штукатуркой и угольной пылью. На ящиках фамилии жильцов написаны разными чернилами. Один ящик заклеен газетой за январь 1988 года.</p><p>Под газетой виден край конверта с почерком Елены. На лестничной площадке тихо тикают часы, хотя их стрелки не двигаются.</p>",choices:[{id:"inspect-mailboxes",label:"Осмотреть заклеенный ящик №17",next:"mailbox",primary:true}]},
 "mailbox":{chapter:3,location:"ПОЧТОВЫЕ ЯЩИКИ",mood:"house",caption:"ЯЩИК №17 · 21:35",title:"Почта, которая ждала восемь лет",text:"<p>За газетой находится конверт, подписанный «Павлу». Внутри записка: «Если ты нашёл этот ящик, значит, подъезд снова открылся. Ключ не потеряй».</p><p>В ящике лежит латунный ключ с алюминиевой биркой. На ней выбито «4/17», а на обратной стороне — «не лифт».</p>",evidence:["mailboxLetter"],note:"В ящике №17 лежали записка для Павла и ключ с биркой «4/17».",puzzle:"mailbox",choices:[]},
 "elevator":{chapter:3,location:"ЛИФТОВАЯ КАБИНА",mood:"house",caption:"МЕЖДУ ЭТАЖАМИ · 21:47",title:"Пятый этаж",text:"<p>Лифт не работает, но двери открываются. На панели четыре кнопки. Кнопка «4» продавлена и не возвращается.</p><p>В зеркале кабины Павел видит за спиной женщину в зимнем пальто. Когда он оборачивается, кабина пуста. Лифт останавливается между этажами, и над дверью загорается цифра «5», которой нет на панели.</p>",evidence:["key17"],note:"Ключ с биркой «4/17» не предназначен для лифта. В зеркале Павел увидел женскую фигуру.",choices:[{id:"exit-elevator",label:"Выйти на этаже, которого нет на панели",next:"apartment",primary:true}]},
 "apartment":{chapter:4,location:"КВАРТИРА №17",mood:"interior",caption:"ЧЕТВЁРТЫЙ ЭТАЖ · БЕЗ ВРЕМЕНИ",title:"Две чашки на столе",text:"<p>За дверью обычная двухкомнатная квартира конца восьмидесятых. На кухне остывший чайник, на столе две чашки, в коридоре детские сапоги.</p><p>Пыль лежит ровным слоем, кроме двух дорожек от двери к комнате. Одна пара следов маленькая, другая — взрослая. На холодильнике висит обгоревший детский рисунок.</p><p>В комнате Елены стоит магнитофон. На столе лежат письма, аккуратно перевязанные ниткой. Не торопись: осмотри комнату, прежде чем что-либо трогать.</p>",note:"Квартира выглядит обжитой, но следы на пыли не совпадают по возрасту. Здесь сохранились вещи Елены.",choices:[]},
 "cassette":{chapter:4,location:"КУХНЯ КВАРТИРЫ №17",mood:"interior",caption:"МАГНИТОФОН · СТОРОНА А",title:"«Я не выходил»",text:"<p>На лицевой стороне кассеты написано «Паша. Не стирать». Первые минуты — обычный семейный разговор: Елена просит брата закрыть окно.</p><p>Потом звучит голос Павла: «Я не выходил». Он произносит фразу спокойно, будто отвечает на давно заданный вопрос. Голос звучит старше, чем должен был звучать в 1988 году.</p><p>В самом конце слышны три коротких удара и один длинный — тот самый ритм, что был в телефонной трубке.</p>",evidence:["cassette","signal"],note:"В конце кассеты повторяется телефонный ритм. На записи звучит голос Павла, который он не помнит.",choices:[{id:"read-letters-after-tape",label:"Проверить письма в комнате Елены",next:"letters",primary:true}]},
 "letters":{chapter:4,location:"КОМНАТА ЕЛЕНЫ",mood:"interior",caption:"ПИСЬМО · 17 ЯНВАРЯ 1988",title:"Не верь первому воспоминанию",text:"<p>В ящике стола лежат письма Елены. Последнее датировано ночью пожара.</p><blockquote>«Если ты снова придёшь, не верь первому воспоминанию. Ты всегда помнишь только дверь. Я помню, кто остался с другой стороны».</blockquote><p>На нижнем краю листа вдавлено имя, но разобрать его нельзя. От бумаги пахнет дымом, хотя следов огня в комнате нет.</p>",evidence:["letters"],note:"Елена просит Павла не доверять первому воспоминанию о пожаре. Ключевая деталь — дверь и человек по другую сторону.",choices:[{id:"inspect-negative",label:"Осмотреть семейную фотографию и негатив",next:"negative",primary:true}]},
 "negative":{chapter:4,location:"КОМНАТА ЕЛЕНЫ",mood:"interior",caption:"ФОТОНЕГАТИВ · 17.01.1988",title:"Третья фигура",text:"<p>На семейной фотографии Павел и Елена стоят у подъезда. За их спинами — пустая лестничная площадка. На негативе видна ещё одна фигура в дверном проёме.</p><p>Лицо похоже на отражение Павла в лифте. Фигура стоит внутри квартиры, а не снаружи. Дата проявки — 17 января 1988 года.</p>",evidence:["negative"],note:"Негатив показывает третью фигуру в дверном проёме. Она похожа на Павла.",choices:[{id:"compare-fire-records",label:"Сопоставить три версии пожара",next:"fire-versions",primary:true}]},
 "fire-versions":{chapter:4,location:"КВАРТИРА №17",mood:"fire",caption:"ТРИ ВЕРСИИ · ОДНА НОЧЬ",title:"Кто закрыл дверь?",text:"<p>На столе лежат три документа. Официальный акт: причиной пожара стало короткое замыкание. Журнал жильцов: эвакуационная дверь была закрыта. Письмо Елены: дверь закрыли снаружи.</p><p>Ни один документ не объясняет, почему Павел помнит только дверь, почему его имя появляется в гостиничной книге и почему дом существует лишь после наступления темноты.</p><p>Можно принять официальную версию, довериться письму Елены или попытаться найти список жильцов за ночь пожара.</p>",note:"Сопоставь документы. Чтобы открыть дополнительный финал, найди кассету, письма и негатив — они позволяют восстановить личную версию событий.",choices:[]},
 "dawn-ending":{chapter:5,location:"ОКРАИНА СЕВЕРОГОРСКА",mood:"station",caption:"РАССВЕТ · 06:12",title:"Утро",ending:"morning",text:"<p>Павел выходит из дома с документами. На улице начинается серый рассвет. Дом исчезает, но на снегу остаётся прямоугольник сухой земли, словно здание стояло там десятилетиями.</p><p>Галина принимает бумаги и говорит, что никогда не видела Павла раньше. В её руках конверт Елены снова становится пустым.</p><p>В городе включают радио. Диктор сообщает, что дорогу открыли. Ни слова о доме №17 не звучит.</p><blockquote>Иногда достаточно уехать, чтобы сохранить вопрос. Ответ не всегда принадлежит живым.</blockquote>"},
 "stay-ending":{chapter:5,location:"КВАРТИРА №17",mood:"interior",caption:"ВРЕМЯ ОСТАНОВИЛОСЬ",title:"Остаться",ending:"stay",text:"<p>Павел возвращается в квартиру и оставляет дверь открытой. За ней слышны шаги Елены. Он не видит её, но на столе появляется вторая чашка с тёплым чаем.</p><p>Утром город не может найти дом. Между корпусами 14 и 16 снова стоит глухая стена. На снегу нет следов Павла.</p><p>В гостиничной книге строка с его фамилией выцвела. Строка Елены осталась.</p><blockquote>Дом не удерживает тех, кто хочет уйти. Только тех, кто однажды не смог выйти.</blockquote>"},
 "register":{chapter:5,location:"ПОДВАЛ ДОМА №17",mood:"fire",caption:"ЖУРНАЛ ЖИЛЬЦОВ · ПОСЛЕДНЯЯ СТРАНИЦА",title:"Павел Орлов, квартира 17",text:"<p>В подвале лежит журнал жильцов. В нём указано: «Орлов Павел — квартира 17 — выбыл 17.01.1988». В графе причины стоит «пожар».</p><p>Подпись похожа на почерк самого Павла. На последней странице есть пустая строка с сегодняшней датой. Бумага вокруг неё свежая, будто запись должны сделать в ближайшее время.</p>",evidence:["residentRegister"],note:"В журнале Павел числится выбывшим в день пожара. Подпись похожа на его собственную.",choices:[{id:"go-final-call",label:"Ответить на звонок в пустой диспетчерской",next:"final-call",primary:true}]},
 "final-call":{chapter:5,location:"ПУСТАЯ ДИСПЕТЧЕРСКАЯ",mood:"terminal",caption:"ВХОДЯЩИЙ ЗВОНОК · 02:17",title:"Последний вопрос Елены",text:"<p>Телефон звонит один раз. В трубке голос Елены: «Теперь ты помнишь дверь. Но помнишь ли, кто её закрыл?»</p><p>Павел может положить трубку или назвать имя. На листе перед ним проступает подпись из журнала ЖЭКа, но она всё ещё расплывается.</p>",choices:[]},
 "empty-ending":{chapter:5,location:"АВТОСТАНЦИЯ",mood:"station",caption:"РЕЙС · БЕЗ НОМЕРА",title:"Пустая строка",ending:"empty",text:"<p>Павел уезжает первым автобусом. В списке пассажиров его фамилия напечатана заранее. Напротив стоит дата следующей зимы.</p><p>На обороте билета — адрес дома №17. Водитель проверяет билет, кивает и говорит: «Вы опять опоздали».</p><p>За окном город постепенно исчезает в метели. На месте дома между корпусами виден свет в одном окне.</p><blockquote>В документах нет ошибки. Просто иногда одна и та же поездка повторяется для разных людей.</blockquote>"},
 "confession":{chapter:5,location:"ПОДЪЕЗД ДОМА №17",mood:"house",caption:"ДВЕРЬ КВАРТИРЫ · БЕЗ НОМЕРА",title:"Имя на двери",text:"<p>Когда Павел произносит имя, в подъезде загорается свет. На табличке квартиры вместо номера появляется фамилия «Орлов».</p><p>Из-за двери слышится голос Елены: «Теперь можно открыть». Ручка медленно опускается сама, но дверь остаётся закрытой.</p><p>Павел понимает, что может войти — или уйти, пока дверь ещё держит форму.</p>",choices:[{id:"open-door",label:"Открыть дверь и остаться",next:"stay-ending",primary:true},{id:"walk-away",label:"Отойти от двери и уехать",next:"empty-ending"}]}
};

let state = freshState();
let audio = null;
const SOUND_PREF_KEY = "wiw_house_sound_v2";
let soundEnabled = false;
let currentMood = "station";
let soundLevels = {ambience:0.72,effects:0.82};

function readSoundLevels(){
  try{
    const saved=JSON.parse(localStorage.getItem(SOUND_PREF_KEY)||"null");
    if(saved&&typeof saved==="object"){
      soundLevels.ambience=Math.max(0,Math.min(1,Number(saved.ambience??.72)));
      soundLevels.effects=Math.max(0,Math.min(1,Number(saved.effects??.82)));
    }
  }catch(_){}
}
function saveSoundLevels(){
  try{localStorage.setItem(SOUND_PREF_KEY,JSON.stringify(soundLevels));}catch(_){}
}
function setGain(param,value,context){
  param.setTargetAtTime(Math.max(.0001,value),context.currentTime,.25);
}
function createNoiseBuffer(context){
  const length=context.sampleRate*5;
  const buffer=context.createBuffer(1,length,context.sampleRate);
  const data=buffer.getChannelData(0);let last=0;
  for(let i=0;i<length;i++){const white=Math.random()*2-1;last=last*.985+white*.015;data[i]=last*2.8;}
  return buffer;
}
function setAmbientMood(mood){
  currentMood=mood||"station";
  if(!audio||!audio.context||audio.context.state!=="running")return;
  const profiles={
    station:{wind:.22,low:.035,room:.006},terminal:{wind:.16,low:.045,room:.009},
    room:{wind:.035,low:.025,room:.035},house:{wind:.09,low:.055,room:.018},
    wall:{wind:.2,low:.045,room:.004},interior:{wind:.018,low:.02,room:.045},
    fire:{wind:.012,low:.065,room:.025}
  };
  const p=profiles[currentMood]||profiles.station;
  setGain(audio.windGain.gain,p.wind*soundLevels.ambience,audio.context);
  setGain(audio.lowGain.gain,p.low*soundLevels.ambience,audio.context);
  setGain(audio.roomGain.gain,p.room*soundLevels.ambience,audio.context);
}
function applySoundLevels(){
  if(!audio)return;
  setAmbientMood(currentMood);
  setGain(audio.effectsGain.gain,soundLevels.effects,audio.context);
}
function startAudio(){
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx)throw new Error("Web Audio API недоступен");
  const context=new AudioCtx();
  const master=context.createGain();master.gain.value=.9;master.connect(context.destination);
  const ambienceGain=context.createGain();ambienceGain.gain.value=1;ambienceGain.connect(master);
  const effectsGain=context.createGain();effectsGain.gain.value=soundLevels.effects;effectsGain.connect(master);
  const windSource=context.createBufferSource();windSource.buffer=createNoiseBuffer(context);windSource.loop=true;
  const windFilter=context.createBiquadFilter();windFilter.type="lowpass";windFilter.frequency.value=680;windFilter.Q.value=.45;
  const windGain=context.createGain();windGain.gain.value=.0001;
  windSource.connect(windFilter);windFilter.connect(windGain);windGain.connect(ambienceGain);windSource.start();
  const lowOsc=context.createOscillator();lowOsc.type="sine";lowOsc.frequency.value=43;
  const lowGain=context.createGain();lowGain.gain.value=.0001;lowOsc.connect(lowGain);lowGain.connect(ambienceGain);lowOsc.start();
  const roomOsc=context.createOscillator();roomOsc.type="triangle";roomOsc.frequency.value=57;roomOsc.detune.value=-8;
  const roomGain=context.createGain();roomGain.gain.value=.0001;roomOsc.connect(roomGain);roomGain.connect(ambienceGain);roomOsc.start();
  audio={context,master,ambienceGain,effectsGain,windSource,windGain,lowOsc,lowGain,roomOsc,roomGain};
  return context.resume().then(()=>{applySoundLevels();});
}
function stopAudio(){
  if(!audio)return;
  const old=audio;audio=null;
  try{old.master.gain.setTargetAtTime(.0001,old.context.currentTime,.12);}catch(_){}
  window.setTimeout(()=>{try{old.context.close();}catch(_){}},500);
}
function tone(frequency,duration,wave="sine",volume=.06,delay=0,endFrequency=null){
  if(!audio||audio.context.state!=="running")return;
  const c=audio.context,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
  o.type=wave;o.frequency.setValueAtTime(frequency,t);
  if(endFrequency)o.frequency.exponentialRampToValueAtTime(Math.max(1,endFrequency),t+duration);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.001,volume),t+.025);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g);g.connect(audio.effectsGain);o.start(t);o.stop(t+duration+.03);
}
function noiseBurst(duration=.2,volume=.05,filterType="bandpass",frequency=900,delay=0){
  if(!audio||audio.context.state!=="running")return;
  const c=audio.context,t=c.currentTime+delay,src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
  src.buffer=createNoiseBuffer(c);filter.type=filterType;filter.frequency.value=frequency;filter.Q.value=.8;
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.02);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  src.connect(filter);filter.connect(gain);gain.connect(audio.effectsGain);src.start(t);src.stop(t+duration+.03);
}
function playSfx(frequency=440,duration=.12,wave="sine"){
  tone(frequency,duration,wave,.055);
}
function playFootsteps(count=3,pace=.43){
  if(!audio||audio.context.state!=="running")return;
  for(let i=0;i<count;i++){
    const d=i*pace,side=i%2;
    noiseBurst(.16,.035,"lowpass",side?175:235,d);
    noiseBurst(.045,.018,"highpass",1150,d+.012);
    tone(side?54:62,.19,"sine",.028,d,side?43:48);
    // A short wooden resonance makes each step feel like it lands on a real floor.
    tone(side?118:142,.12,"triangle",.012,d+.025,side?82:96);
  }
}
function playFloorCreak(){
  tone(178,.42,"sawtooth",.012,0,112);
  tone(91,.55,"triangle",.018,.04,66);
  noiseBurst(.32,.012,"bandpass",430,.06);
  tone(245,.18,"sine",.009,.28,185);
}
function playDoorCreak(){
  // Heavy latch, wood movement, then the hinge slowly settling.
  noiseBurst(.075,.05,"bandpass",780,0);
  tone(74,.2,"triangle",.055,.035,48);
  tone(310,1.05,"sawtooth",.018,.12,78);
  tone(156,.9,"triangle",.015,.16,61);
  noiseBurst(.72,.016,"bandpass",510,.18);
  noiseBurst(.12,.045,"lowpass",155,1.02);
}
function playBellStrike(delay=0){
  tone(1046,.48,"sine",.045,delay,1010);
  tone(1320,.58,"sine",.035,delay+.008,1270);
  tone(2093,.34,"sine",.014,delay+.015,2010);
  tone(520,.42,"triangle",.018,delay+.02,490);
  noiseBurst(.055,.012,"highpass",3600,delay);
}
function playPhoneRing(){
  // Old electromechanical double bell with a brief pause between rings.
  [0,1.05,3.15].forEach(d=>{
    playBellStrike(d);
    playBellStrike(d+.19);
    noiseBurst(.24,.009,"bandpass",1850,d+.03);
  });
}
function playCassetteHiss(){
  noiseBurst(2.2,.022,"highpass",3100);
  noiseBurst(1.8,.009,"bandpass",1250,.12);
  tone(58,1.9,"sine",.014,.08,54);
  tone(121,.7,"triangle",.008,.55,117);
  // Brief tape transport clicks.
  noiseBurst(.025,.025,"highpass",4200,.04);
  noiseBurst(.025,.022,"highpass",3900,1.72);
}
function playKnocks(){
  [0,.31,.62,1.18].forEach((d,i)=>{
    tone(i===3?78:96,.16,"triangle",.055,d,i===3?52:69);
    noiseBurst(.09,.032,"lowpass",i===3?260:410,d);
    tone(185,.08,"sine",.012,d+.025,130);
  });
}
function playSceneCue(id){
  if(!soundEnabled||!audio)return;
  const cues={
    arrival:()=>playFootsteps(2,.52),
    driver:()=>playFootsteps(2,.48),
    hotel:()=>playFootsteps(3,.5),
    "hotel-record":playFloorCreak,
    phone:playPhoneRing,
    entrance:playDoorCreak,
    mailbox:playKnocks,
    passage:()=>{playFootsteps(4,.39);window.setTimeout(playFloorCreak,520);},
    elevator:()=>{tone(148,.7,"sine",.035,0,92);noiseBurst(.5,.018,"bandpass",260,.12);tone(620,.09,"sine",.025,.76);},
    apartment:()=>{playFloorCreak();window.setTimeout(playDoorCreak,420);},
    cassette:playCassetteHiss,
    letters:()=>{noiseBurst(.55,.012,"highpass",2400);noiseBurst(.08,.018,"bandpass",720,.62);},
    negative:()=>{noiseBurst(.8,.014,"highpass",1900);tone(42,.9,"sine",.018,.08,36);},
    "final-call":()=>{playBellStrike(0);},
    "fire-versions":()=>{noiseBurst(1.8,.024,"lowpass",260);tone(68,1.2,"sine",.035,0,49);noiseBurst(.7,.014,"bandpass",680,.4);}
  };
  if(cues[id])window.setTimeout(cues[id],180);
}

function freshState(){
  return {version:1,scene:"arrival",visited:[],evidence:[],choices:{},flags:{},notes:[],ending:null,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
}
function safeState(raw){
  if(!raw || typeof raw!=="object" || Array.isArray(raw)) return null;
  if(!scenes[raw.scene]) return null;
  const validIds = new Set(Object.keys(evidence));
  const visited = Array.isArray(raw.visited) ? raw.visited.filter(id=>scenes[id]) : [];
  const found = Array.isArray(raw.evidence) ? [...new Set(raw.evidence.filter(id=>validIds.has(id)))] : [];
  const choices = raw.choices && typeof raw.choices==="object" && !Array.isArray(raw.choices) ? raw.choices : {};
  const flags = raw.flags && typeof raw.flags==="object" && !Array.isArray(raw.flags) ? raw.flags : {};
  const ending = ["morning","stay","empty"].includes(raw.ending) ? raw.ending : null;
  return {version:1,scene:raw.scene,visited:[...new Set(visited)],evidence:found,choices,flags,notes:Array.isArray(raw.notes)?raw.notes.filter(x=>typeof x==="string").slice(-20):[],ending,createdAt:raw.createdAt||new Date().toISOString(),updatedAt:raw.updatedAt||new Date().toISOString()};
}
function readLocal(){
  try{
    const direct = safeState(JSON.parse(localStorage.getItem(SAVE_KEY)||"null"));
    if(direct) return direct;
  }catch(error){console.warn("Could not read the case save:",error);}
  try{
    const worlds = JSON.parse(localStorage.getItem(WORLDS_KEY)||"[]");
    if(Array.isArray(worlds)){
      const saved = worlds.find(item=>item && String(item.id)===WORLD_ID && item.caseState);
      const restored = saved ? safeState(saved.caseState) : null;
      if(restored) return restored;
    }
  }catch(error){console.warn("Could not read the archive save:",error);}
  return null;
}
function worldRecord(){
  return {kind:"case-house",id:WORLD_ID,title:"Дом, которого нет",summary:"Мистическое расследование в Северогорске, январь 1996 года.",label:"002",updatedAt:state.updatedAt,createdAt:state.createdAt,caseState:JSON.parse(JSON.stringify(state)),caseId:"house-017"};
}
let cloudTimer = null;
function clearDeleteMarker(){try{const ids=JSON.parse(localStorage.getItem("wiw_deleted_world_ids_v1")||"[]");if(Array.isArray(ids)){const next=ids.filter(id=>String(id)!==WORLD_ID);localStorage.setItem("wiw_deleted_world_ids_v1",JSON.stringify(next));}}catch(_){}}
function markDeleteMarker(){try{const ids=JSON.parse(localStorage.getItem("wiw_deleted_world_ids_v1")||"[]");const next=Array.isArray(ids)?ids.map(String):[];if(!next.includes(WORLD_ID))next.push(WORLD_ID);localStorage.setItem("wiw_deleted_world_ids_v1",JSON.stringify(next.slice(-100)));}catch(_){}}
function persist(syncCloud=true){
  state.updatedAt = new Date().toISOString();
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(error){setStatus("Не удалось сохранить прогресс на устройстве.");console.error(error);}
  if(syncCloud) clearDeleteMarker();
  try{
    let worlds = JSON.parse(localStorage.getItem(WORLDS_KEY)||"[]");
    if(!Array.isArray(worlds)) worlds=[];
    const record = worldRecord();
    const index = worlds.findIndex(item=>item && String(item.id)===WORLD_ID);
    if(index>=0) worlds[index]=Object.assign({},worlds[index],record); else worlds.unshift(record);
    localStorage.setItem(WORLDS_KEY,JSON.stringify(worlds.slice(0,50)));
  }catch(error){console.warn("Archive save list unavailable:",error);}
  setStatus("Сохранено на этом устройстве · "+new Date(state.updatedAt).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}));
  if(syncCloud){if(cloudTimer) clearTimeout(cloudTimer);cloudTimer=setTimeout(saveCloud,1200);}
}
async function saveCloud(){
  if(!window.WIWCloud || typeof window.WIWCloud.saveWorld!=="function") return;
  try{
    const saved=await window.WIWCloud.saveWorld(worldRecord());
    if(saved) $("saveDescription").textContent="Локальная копия и облачное сохранение обновлены.";
  }catch(error){
    console.warn("Cloud save for case 002 unavailable:",error.message);
  }
}
function setStatus(message){const el=$("saveStatus");if(el)el.textContent=message;}
function playSfx(frequency=440,duration=.12,wave="sine"){
  if(!audio || !audio.context || audio.context.state!=="running") return;
  try{
    const context=audio.context,osc=context.createOscillator(),gain=context.createGain();
    osc.type=wave;osc.frequency.setValueAtTime(frequency,context.currentTime);
    gain.gain.setValueAtTime(.0001,context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.055,context.currentTime+.018);
    gain.gain.exponentialRampToValueAtTime(.0001,context.currentTime+duration);
    osc.connect(gain);gain.connect(audio.effectsGain);osc.start();osc.stop(context.currentTime+duration+.02);
  }catch(error){console.warn("Sound effect unavailable:",error);}
}
function addEvidence(id){
  if(evidence[id] && !state.evidence.includes(id)){state.evidence.push(id);tone(660,.2,"sine",.05);}
}
function addNote(note){
  if(note && !state.notes.includes(note)) state.notes.push(note);
}
function enterScene(id,syncCloud=true){
  if(!scenes[id]){console.error("Unknown story scene:",id);return;}
  state.scene=id;
  if(!state.visited.includes(id)) state.visited.push(id);
  const scene=scenes[id];
  (scene.evidence||[]).forEach(addEvidence);
  if(id==="dawn-ending") state.ending="morning";
  if(id==="stay-ending") state.ending="stay";
  if(id==="empty-ending") state.ending="empty";
  if(scene.note) addNote(scene.note);
  persist(syncCloud);
  render();
  playSceneCue(id);
  window.scrollTo({top:0,behavior:"smooth"});
}
function foundCount(ids){
  return ids.filter(id=>state.evidence.includes(id)).length;
}
function canOpenRegister(){
  const core=["cassette","letters","negative"].every(id=>state.evidence.includes(id));
  return state.evidence.length>=8 || core;
}
function getChoices(id){
  if(id==="apartment"){
    const inspected=state.flags.apartmentInspected||[];
    if(inspected.length<4) return [];
    return [
      {id:"play-cassette",label:"Включить магнитофон на кухне",note:"Теперь можно проверить запись",next:"cassette",primary:true},
      {id:"open-letters",label:"Прочитать письма Елены",note:"Сначала восстановить её версию событий",next:"letters"}
    ];
  }
  if(id==="phone") return [
    {id:"rhythm-right",label:"Три коротких удара · один длинный",note:"Повторить последовательность из телефонной трубки",next:"morning",primary:true},
    {id:"rhythm-wrong",label:"Два коротких удара · два длинных",note:"Попробовать другую последовательность",effect:"wrong-phone"}
  ];
  if(id==="address"){
    const enough=foundCount(["cityPlan","repairLog","utilityBill"])>=2;
    if(!enough){
      const missing=[];
      if(!state.evidence.includes("cityPlan")) missing.push({id:"back-plan",label:"Вернуться к планам микрорайона",next:"archive"});
      if(!state.evidence.includes("repairLog")) missing.push({id:"back-log",label:"Найти слесаря и журнал заявок",next:"mechanic"});
      if(!state.evidence.includes("utilityBill")) missing.push({id:"back-bill",label:"Проверить гостиничный почтовый ящик",next:"utility-mail"});
      return missing;
    }
    return [
      {id:"address-right",label:"Квартал 4 · дом 17 · квартира 17",note:"Совпадает с квитанцией и журналом ЖЭКа",next:"wall",primary:true},
      {id:"address-wrong",label:"Квартал 4 · дом 16 · квартира 17",note:"Проверить эту версию",effect:"wrong-address"}
    ];
  }
  if(id==="mailbox"){
    return [
      {id:"mailbox-right",label:"4 этаж · ящик №17",note:"Бирка 4/17 указывает на этаж и номер ящика",next:"elevator",primary:true},
      {id:"mailbox-wrong",label:"3 этаж · ящик №17",note:"Проверить другой этаж",effect:"wrong-mailbox"},
      {id:"mailbox-wrong-2",label:"4 этаж · ящик №16",note:"Проверить соседний ящик",effect:"wrong-mailbox"}
    ];
  }
  if(id==="fire-versions"){
    const choices=[
      {id:"official",label:"Принять официальную версию и покинуть дом",note:"Дело останется без окончательного ответа",next:"dawn-ending"},
      {id:"trust-elena",label:"Довериться письму Елены и остаться",note:"Память важнее документов",next:"stay-ending"}
    ];
    if(canOpenRegister()) choices.push({id:"seek-register",label:"Найти список жильцов за ночь пожара",note:"Открыта дополнительная цепочка улик",next:"register",primary:true});
    else choices.push({id:"locked-register",label:"Попытаться найти журнал жильцов",note:"Нужно больше материалов: кассета, письма и негатив либо 8 разных улик",effect:"locked-register"});
    return choices;
  }
  if(id==="final-call"){
    const mayName=state.evidence.includes("repairLog") && state.evidence.includes("letters");
    const choices=[{id:"hang-up",label:"Положить трубку и уехать",note:"Не отвечать на вопрос Елены",next:"empty-ending",primary:true}];
    if(mayName) choices.push({id:"say-name",label:"Назвать имя: Юрий Климов",note:"Его подпись стоит рядом со штампом о закрытии двери 4-П",next:"confession"});
    else choices.push({id:"name-locked",label:"Назвать имя",note:"Нужны журнал заявок ЖЭКа и письмо Елены",effect:"locked-name"});
    return choices;
  }
  return (scenes[id] && scenes[id].choices) || [];
}
function handleChoice(choice){
  playSfx(choice.effect?155:(choice.id.includes("right")?590:330),choice.effect?.22:.13,choice.effect?"triangle":"sine");
  if(choice.effect){
    if(choice.effect==="wrong-address") state.flags.addressAttempts=(state.flags.addressAttempts||0)+1;
    if(choice.effect==="wrong-mailbox") state.flags.mailboxAttempts=(state.flags.mailboxAttempts||0)+1;
    if(choice.effect==="locked-register") state.flags.lockedRegisterTried=true;
    if(choice.effect==="locked-name") state.flags.lockedNameTried=true;
    state.flags.lastEffect=choice.effect;
    persist();render();return;
  }
  state.choices[state.scene]=choice.id;
  if(choice.set) Object.assign(state.flags,choice.set);
  if(choice.next) enterScene(choice.next);
}
function renderExtra(id){
  const scene=scenes[id],extra=$("sceneExtra");
  extra.innerHTML="";
  if(id==="apartment"){
    const inspected=state.flags.apartmentInspected||[];
    const names={window:"Окно",table:"Стол и чашки",cabinet:"Шкаф",floor:"Следы на полу"};
    const panel=document.createElement("div");panel.className="house-inspection-panel";
    const head=document.createElement("div");head.className="house-inspection-head";
    head.innerHTML="<span>ОСМОТР КВАРТИРЫ</span><b>"+inspected.length+" / 4</b>";panel.appendChild(head);
    const progress=document.createElement("div");progress.className="house-inspection-progress";progress.innerHTML="<i style=\"width:"+Math.round(inspected.length/4*100)+"%\"></i>";panel.appendChild(progress);
    const detail=document.createElement("p");detail.className="house-inspection-detail";
    detail.textContent=state.flags.apartmentLastText||"Нажми на отмеченные предметы на изображении. Каждый осмотр добавит новую деталь в дело.";
    panel.appendChild(detail);
    const list=document.createElement("div");list.className="house-inspection-list";
    Object.entries(names).forEach(([key,name])=>{const item=document.createElement("span");item.className=inspected.includes(key)?"found":"";item.textContent=(inspected.includes(key)?"✓ ":"○ ")+name;list.appendChild(item);});
    panel.appendChild(list);extra.appendChild(panel);
    if(inspected.length<4)addInlineMessage(extra,"Осмотри все четыре объекта. Выбор дальнейшего действия откроется после полного осмотра.");
  }
  if(id==="phone"){
    const p=document.createElement("div");p.className="house-puzzle-status";
    p.innerHTML="<span>ЗВУКОВАЯ ПОСЛЕДОВАТЕЛЬНОСТЬ</span><b>ЗАПИСЬ ДОСТУПНА</b>";
    extra.appendChild(p);
  }
  if(id==="address"){
    const count=foundCount(["cityPlan","repairLog","utilityBill"]);
    const p=document.createElement("div");
    p.className="house-puzzle-status";
    p.innerHTML="<span>ПРОВЕРКА ДОКУМЕНТОВ</span><b>"+count+" / 3 источника найдено</b><div class='house-puzzle-dots'>"+[0,1,2].map((n)=>"<i class='"+(n<count?"found":"")+"'></i>").join("")+"</div>";
    extra.appendChild(p);
  }
  if(id==="mailbox"){
    const p=document.createElement("div");p.className="house-puzzle-status";
    p.innerHTML="<span>ОСМОТР ПОЧТОВЫХ ЯЩИКОВ</span><b>ВЫБЕРИ ВЕРСИЮ</b>";
    extra.appendChild(p);
  }
  if(id==="fire-versions" && !canOpenRegister()){
    addInlineMessage(extra,"Дополнительный материал пока закрыт. Осмотри кассету, письма, негатив и собери остальные документы.");
  }
  if(id==="final-call" && !(state.evidence.includes("repairLog") && state.evidence.includes("letters"))){
    addInlineMessage(extra,"Чтобы назвать имя, нужны запись слесаря и письмо Елены. Пока можно закончить расследование без этого ответа.");
  }
  if(state.flags.lastEffect==="locked-register" && id==="fire-versions") addInlineMessage(extra,"Журнал закрыт. Восстанови больше деталей той ночи: осмотри магнитофонную кассету, письма и фотонегатив.");
  if(state.flags.lastEffect==="locked-name" && id==="final-call") addInlineMessage(extra,"Голос ждёт. В твоих материалах пока недостаточно деталей, чтобы назвать имя.");
}
function addInlineMessage(parent,message){
  const div=document.createElement("div");div.className="house-inline-message";div.textContent=message;parent.appendChild(div);
}
function renderChoices(id){
  const container=$("sceneChoices");container.innerHTML="";
  const choices=getChoices(id);
  if(!choices.length) return;
  const label=document.createElement("div");label.className="house-choice-label";label.textContent="ТВОЁ РЕШЕНИЕ";container.appendChild(label);
  choices.forEach((choice,index)=>{
    const button=document.createElement("button");
    button.type="button";button.className="house-choice"+(choice.effect?" is-puzzle":"");
    const text=document.createElement("span");
    text.textContent=choice.label;
    button.appendChild(text);
    button.addEventListener("click",()=>handleChoice(choice));
    container.appendChild(button);
  });
}
function renderProgress(){
  const total=Object.keys(scenes).length;
  const completed=Math.min(total,state.visited.length);
  const percent=state.ending?100:Math.max(1,Math.round(completed/total*100));
  $("progressBar").style.width=percent+"%";
  $("progressLabel").textContent=percent+"% · "+(state.ending?"ФИНАЛ":"РАССЛЕДОВАНИЕ");
  const scene=scenes[state.scene];
  const chapter=chapters.find(item=>item.id===scene.chapter);
  $("chapterLabel").textContent=chapter ? chapter.title.toLocaleUpperCase("ru-RU") : "ДЕЛО №002";
}
function renderArt(scene){
  const art=$("sceneArt");
  const visualMood=state.scene==="wall"?"wall":(scene.mood||"station");
  setAmbientMood(visualMood);
  art.className="house-scene-art mood-"+visualMood;
  $("artCaption").textContent=scene.caption||"СЕВЕРОГОРСК · ЯНВАРЬ 1996";
  const code=String(scene.chapter).padStart(2,"0")+"/"+String(state.visited.length).padStart(2,"0");
  $("sceneCode").textContent="REC · 002/"+code;
  const labels={station:"Заснеженная улица северного города",terminal:"Старая автостанция",room:"Интерьер гостиницы",house:"Тёмный подъезд между домами",wall:"Глухая стена между корпусами",interior:"Квартира конца восьмидесятых",fire:"Архив после пожара"};
  art.setAttribute("aria-label",labels[visualMood]||"Северогорск, январь 1996 года");
  const photo=$("scenePhoto");
  const isApartmentInspection=state.scene==="apartment";
  const imageKey=Object.prototype.hasOwnProperty.call(sceneImageFiles,state.scene)?sceneImageFiles[state.scene]:null;
  const source=imageKey?(imageKey.startsWith("ev.")?imageData(imageKey):(imageKey.startsWith("assets/")?imageData("asset."+imageKey):imageData("loc."+imageKey))):"";
  if(photo){photo.hidden=isApartmentInspection||!source;photo.alt=labels[visualMood]||"Северогорск, январь 1996 года";if(source&&!isApartmentInspection)photo.src=source;else photo.removeAttribute("src");}
  art.classList.toggle("has-photo",!!source&&!isApartmentInspection);
  art.classList.toggle("is-inspection",isApartmentInspection);
  renderInspectionHotspots(isApartmentInspection);
}
const apartmentObjects={
  window:{label:"Окно",x:24,y:39,detail:"За стеклом нет двора. Только отражение комнаты — и силуэт, который стоит чуть позади Павла. Когда он отступает, силуэт остаётся на месте."},
  table:{label:"Стол и чашки",x:51,y:77,detail:"На столе две чашки. Одна покрыта пылью, вторая ещё тёплая. На блюдце заметен свежий влажный круг — кто-то пил чай совсем недавно."},
  cabinet:{label:"Шкаф",x:77,y:39,detail:"В нижнем ящике лежит обгоревший детский рисунок. На нём дом №17 и три фигуры у двери. Лицо одного человека зачёркнуто."},
  floor:{label:"Следы на полу",x:51,y:92,detail:"В пыли две дорожки следов: маленькие шаги идут к комнате, взрослые — от двери к кухне. Обратных следов нет. Значит, кто-то вошёл, но не вышел."}
};
function inspectApartmentObject(key){
  if(state.scene!=="apartment"||!apartmentObjects[key])return;
  const inspected=state.flags.apartmentInspected||(state.flags.apartmentInspected=[]);
  if(inspected.includes(key))return;
  inspected.push(key);
  state.flags.apartmentLastText=apartmentObjects[key].detail;
  if(key==="cabinet")addEvidence("drawing");
  addNote("Квартира №17 · "+apartmentObjects[key].label+": "+apartmentObjects[key].detail);
  if(inspected.length===4)addNote("Осмотр квартиры завершён. Теперь можно решить, с чего продолжить: с кассеты или писем Елены.");
  persist();render();
  if(soundEnabled&&audio){if(key==="cabinet")playDoorCreak();else if(key==="floor")playFootsteps(2,.3);else noiseBurst(.16,.012,"bandpass",key==="window"?1500:700);}
}
function renderInspectionHotspots(active){
  const layer=$("inspectionLayer");if(!layer)return;
  layer.innerHTML="";layer.hidden=!active;if(!active)return;
  const inspected=state.flags.apartmentInspected||[];
  Object.entries(apartmentObjects).forEach(([key,item])=>{
    const button=document.createElement("button");button.type="button";
    button.className="house-hotspot"+(inspected.includes(key)?" is-found":"");
    button.style.left=item.x+"%";button.style.top=item.y+"%";
    button.setAttribute("aria-label",(inspected.includes(key)?"Осмотрено: ":"Осмотреть: ")+item.label);
    button.innerHTML="<i></i><span>"+(inspected.includes(key)?"Осмотрено":"Осмотреть")+"</span>";
    button.disabled=inspected.includes(key);
    button.addEventListener("click",()=>inspectApartmentObject(key));
    layer.appendChild(button);
  });
}
function renderEvidence(){
  const list=$("evidenceList");list.innerHTML="";
  $("evidenceCount").textContent=String(state.evidence.length).padStart(2,"0");
  const recent=state.evidence.slice(-5).reverse();
  if(!recent.length){list.innerHTML="<div class='house-empty-evidence'>Пока ничего не найдено.</div>";}
  recent.forEach(id=>{
    const item=evidence[id];if(!item)return;
    const button=document.createElement("button");button.type="button";button.className="house-evidence-item";
    const source=imageData(item.image);
    button.innerHTML=(source?"<img class='house-evidence-thumb' src='"+source+"' alt='' loading='lazy'>":"<span class='house-evidence-icon'>"+escapeHtml(item.symbol)+"</span>")+"<span class='house-evidence-name'>"+escapeHtml(item.title)+"<small>"+escapeHtml(item.ref)+"</small></span>";
    button.addEventListener("click",()=>openEvidence(id));list.appendChild(button);
  });
}
function renderNotes(){
  const container=$("caseNotes");container.innerHTML="";
  const notes=state.notes.slice(-3).reverse();
  if(!notes.length){container.innerHTML="<p>Пока нет записей. Новые факты будут добавляться по мере расследования.</p>";return;}
  notes.forEach(note=>{const p=document.createElement("p");p.textContent=note;container.appendChild(p);});
}
function render(){
  const scene=scenes[state.scene]||scenes.arrival;
  $("sceneChapter").textContent="ГЛАВА "+["I","II","III","IV","V"][scene.chapter-1];
  $("sceneLocation").textContent=scene.location||"СЕВЕРОГОРСК";
  $("sceneTitle").textContent=scene.title;
  $("sceneText").innerHTML=scene.text;
  renderArt(scene);renderExtra(state.scene);renderChoices(state.scene);renderEvidence();renderNotes();renderProgress();
  $("continueButton").disabled=state.visited.length===0;
  if(scene.ending){
    const endingLabels={morning:"ФИНАЛ 01 · УТРО",stay:"ФИНАЛ 02 · ОСТАТЬСЯ",empty:"ФИНАЛ 03 · ПУСТАЯ СТРОКА"};
    const flag=$("progressLabel");flag.textContent="100% · "+endingLabels[scene.ending];
    $("saveDescription").textContent="Расследование завершено. Найдено улик: "+state.evidence.length+". Финал можно перечитать или начать новое прохождение.";
    $("sceneChoices").innerHTML="<div class='house-ending-actions'><a class='house-choice primary' href='archive.html'><span>Вернуться в архив</span><b>↗</b></a><button type='button' class='house-choice' id='replayEnding'><span>Пройти расследование заново</span><b>↻</b></button></div>";
    $("replayEnding").addEventListener("click",showRestart);
  }
}
function openEvidence(id){
  const item=evidence[id];if(!item)return;
  $("modalSymbol").textContent=item.symbol;$("modalRef").textContent=item.ref;
  const source=imageData(item.image),photo=$("modalImage");
  if(photo){photo.hidden=!source;photo.alt=item.title;if(source)photo.src=source;else photo.removeAttribute("src");}
  $("modalSymbol").hidden=!!source;
  $("modalEyebrow").textContent="УЛИКА · "+String(state.evidence.indexOf(id)+1).padStart(3,"0");
  $("modalTitle").textContent=item.title;$("modalDescription").textContent=item.short;$("modalDetail").textContent=item.detail;
  openModal("evidenceModal");
}
function renderJournal(){
  const grid=$("journalGrid");grid.innerHTML="";
  if(!state.evidence.length){grid.innerHTML="<div class='house-empty-evidence'>Материалы появятся здесь после обнаружения.</div>";return;}
  state.evidence.forEach((id,index)=>{
    const item=evidence[id];if(!item)return;
    const button=document.createElement("button");button.type="button";button.className="house-journal-card";
    const source=imageData(item.image);
    button.innerHTML=(source?"<img class='house-journal-thumb' src='"+source+"' alt='' loading='lazy'>":"")+"<b>"+escapeHtml(item.symbol)+" · "+escapeHtml(item.title)+"</b><span>"+escapeHtml(item.short)+"</span>";
    button.addEventListener("click",()=>openEvidence(id));grid.appendChild(button);
  });
}
function openModal(id){
  const modal=$(id);if(!modal)return;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
  const close=modal.querySelector("[data-close-modal]");if(close)close.focus();
}
function closeModals(){
  document.querySelectorAll(".house-modal.open").forEach(modal=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");});
  document.body.classList.remove("modal-open");
}
function showRestart(){$("restartConfirm").classList.add("open");$("restartConfirm").setAttribute("aria-hidden","false");}
function hideRestart(){$("restartConfirm").classList.remove("open");$("restartConfirm").setAttribute("aria-hidden","true");}
function restart(){
  try{localStorage.removeItem(SAVE_KEY);let worlds=JSON.parse(localStorage.getItem(WORLDS_KEY)||"[]");if(Array.isArray(worlds)){worlds=worlds.filter(item=>!item||String(item.id)!==WORLD_ID);localStorage.setItem(WORLDS_KEY,JSON.stringify(worlds));}}catch(error){console.warn("Could not clear previous case save:",error);}
  state=freshState();hideRestart();enterScene("arrival",false);markDeleteMarker();
  if(window.WIWCloud&&typeof window.WIWCloud.removeWorld==="function")window.WIWCloud.removeWorld(WORLD_ID).catch(error=>console.warn("Cloud reset cleanup deferred:",error.message));
  window.scrollTo({top:0,behavior:"smooth"});
}
function resume(){
  const loaded=readLocal();
  if(loaded){state=loaded;render();setStatus("Продолжено сохранение · "+new Date(state.updatedAt).toLocaleString("ru-RU"));return true;}
  return false;
}
function updateSoundButton(){
  const button=$("soundToggle");
  button.textContent=soundEnabled?"Звук: вкл.":"Звук: выкл.";
  button.setAttribute("aria-pressed",soundEnabled?"true":"false");
  button.removeAttribute("title");
}
function syncSoundControls(){
  const ambience=$("ambienceVolume"),effects=$("effectsVolume");
  if(ambience)ambience.value=String(Math.round(soundLevels.ambience*100));
  if(effects)effects.value=String(Math.round(soundLevels.effects*100));
  const a=$("ambienceValue"),e=$("effectsValue");
  if(a)a.textContent=Math.round(soundLevels.ambience*100)+"%";
  if(e)e.textContent=Math.round(soundLevels.effects*100)+"%";
}
function changeSoundLevel(type,value){
  soundLevels[type]=Math.max(0,Math.min(1,Number(value)/100));
  saveSoundLevels();applySoundLevels();syncSoundControls();
}
async function toggleSound(){
  const button=$("soundToggle");
  try{
    if(soundEnabled){soundEnabled=false;stopAudio();try{localStorage.setItem(SOUND_PREF_KEY,JSON.stringify({...soundLevels,enabled:false}));}catch(_){}updateSoundButton();return;}
    soundEnabled=true;
    if(!audio)await startAudio();else if(audio.context.state!=="running")await audio.context.resume();
    applySoundLevels();playSfx(520,.16,"sine");
    try{localStorage.setItem(SOUND_PREF_KEY,JSON.stringify({...soundLevels,enabled:true}));}catch(_){}
    updateSoundButton();
  }catch(error){
    soundEnabled=false;stopAudio();updateSoundButton();
    console.warn("Audio unavailable:",error);button.textContent="Звук недоступен";
  }
}


$("allEvidenceButton").addEventListener("click",()=>{renderJournal();openModal("journalModal");});
$("continueButton").addEventListener("click",()=>{if(!resume())setStatus("Сохранение пока не найдено.");});
$("restartButton").addEventListener("click",showRestart);
$("cancelRestart").addEventListener("click",hideRestart);
$("confirmRestart").addEventListener("click",restart);
$("soundToggle").addEventListener("click",toggleSound);
readSoundLevels();syncSoundControls();
$("ambienceVolume").addEventListener("input",event=>changeSoundLevel("ambience",event.target.value));
$("effectsVolume").addEventListener("input",event=>changeSoundLevel("effects",event.target.value));
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeModals));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){closeModals();hideRestart();}
});
const restored=readLocal();
if(restored){state=restored;render();setStatus("Продолжено сохранение · "+new Date(state.updatedAt).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}));}
else{state=freshState();enterScene("arrival");}
if(restored && !state.evidence.includes("letter")){addEvidence("letter");persist();render();}
soundEnabled=false;updateSoundButton();
})();