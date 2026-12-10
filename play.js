(function(){
"use strict";
const $=id=>document.getElementById(id);
const KEY="zagranju_case_001_v1",SAVED="wiw_saved_worlds_v1",CASE_ID="case-last-train";
const chapters=[
 {name:"Глава I · Станция «Северная»",nodes:["intro","dispatch","log","radio","radioReverse","platform","platformDetail","platformBoard","signalPuzzle","signalFail"]},
 {name:"Глава II · Под землёй",nodes:["switchroom","photo","locker","tunnel","gatePuzzle","gateWrong","archiveEntry"]},
 {name:"Глава III · Поезд № 0",nodes:["manifest","visitor","visitorAnswer","carriage","conductor","passengers","sixthDoor","controlRoom"]},
 {name:"Глава IV · Обратный путь",nodes:["truth","finalChoice","endingPassenger","endingTunnel","endingProtocol"]}
];
const items={
 dutyLog:{name:"Журнал дежурного",desc:"Запись о составе № 0 и пометка о шестом вагоне.",detail:"На странице две одинаковые записи: одна восемнадцатилетней давности, вторая сегодняшняя. Чернила второй записи ещё не высохли.",image:"last-train/photos/10_duty_log.jpg",symbol:"▤"},
 radioTape:{name:"Запись радиопереговоров",desc:"Голос из шестого вагона произносит имя следователя.",detail:"В паузе между фразами слышен ритм: три коротких удара, один длинный, два коротких. На обратной стороне кассеты спрятано сообщение.",image:"last-train/photos/09_radio_recorder.jpg",symbol:"◖"},
 wetTicket:{name:"Мокрый билет",desc:"Билет на поезд № 0. На обороте — число 217.",detail:"Пункт назначения отсутствует. Под косым светом проявляется водяной знак с шестью силуэтами в окнах.",image:"last-train/photos/07_wet_ticket.jpg",symbol:"▱"},
 brassKey:{name:"Латунный ключ",desc:"Ключ с биркой «Технический тоннель».",detail:"На бородке ключа заметны свежие царапины. Он подходит к старому шкафу на техническом уровне.",image:"last-train/photos/08_brass_key.jpg",symbol:"⚿"},
 staffPhoto:{name:"Фотография смены",desc:"На снимке шестеро сотрудников. Лицо одного вырезано.",detail:"Пятеро работников смотрят в объектив. У шестого вырезано лицо, а металлическая бирка с номером сорвана.",image:"last-train/photos/11_staff_photo.jpg",symbol:"▧"},
 sealedManifest:{name:"Пассажирская ведомость",desc:"Ведомость с шестью фамилиями и одной пустой строкой.",detail:"В списке шесть пассажиров, но седьмая строка заполнена данными следователя. Время посадки — 02:17.",image:"last-train/photos/12_passenger_manifest.jpg",symbol:"▤"},
 conductorBadge:{name:"Значок проводника",desc:"Старый значок с выгравированной датой исчезновения.",detail:"Металл потемнел от времени. На обороте выбита дата исчезновения последнего состава и едва заметная цифра 6.",image:"last-train/photos/13_conductor_badge.jpg",symbol:"✥"}
};
let state={node:"intro",visited:[],items:[],flags:{},choices:{},started:false,finished:false,endingKey:null,updatedAt:null};
const scenes={
 intro:{chapter:0,label:"ВХОДЯЩЕЕ СООБЩЕНИЕ",title:"Поезд, которого не должно быть",text:"<p>В 02:17 дежурный станции «Северная» сообщил о прибытии пассажирского состава на четвёртый путь. Поезд остановился, двери открылись. Но в расписании нет ни одного ночного рейса.</p><p>Через семь минут дежурный исчез. Камеры наблюдения показали пустую платформу, а диспетчерская система зарегистрировала вызов с несуществующего номера.</p><p>Ты — независимый специалист по расследованию происшествий на железной дороге. Тебя вызвали неофициально: ровно восемнадцать лет назад на этой станции пропал поезд, и дело закрыли без объяснений.</p><p><strong>Твоя задача — восстановить события той ночи. Но сначала выясни, почему архив снова открыл старое дело.</strong></p>",choices:[{text:"Начать расследование",next:"dispatch",set:{started:true}}]},
 dispatch:{chapter:0,label:"ГЛАВА I · ДИСПЕТЧЕРСКАЯ",title:"Комната, в которой остановились часы",text:"<p>Дверь диспетчерской не заперта. Внутри пахнет мокрой бумагой и холодным металлом. Настенные часы остановились на 02:17. На столе — журнал смены, кассетный магнитофон и схема станции.</p><p>На пыльной поверхности заметны три свежих следа: прямоугольник от снятой фотографии, круг от чашки и длинная полоса, будто кто-то недавно вытаскивал тяжёлую папку.</p><p>Снаружи слышен глухой удар. Затем динамик произносит: «Следователь, не выходите на четвёртую платформу один».</p>",choices:[{text:"Изучить журнал дежурного",next:"log"},{text:"Прослушать кассету",next:"radio"},{text:"Выйти на платформу №4",next:"platform"}]},
 log:{chapter:0,label:"УЛИКА · БУМАЖНЫЙ АРХИВ",title:"Запись без отправления",text:"<p>В журнале за 02:17 есть запись о прибытии состава № 0. Номер зачёркнут красной линией, но чернила проступают сквозь бумагу. Рядом рукописная пометка: «Не учитывать шестой вагон».</p><p>Внизу страницы указана дата — ровно восемнадцать лет назад. На следующей странице та же запись повторена сегодняшним числом, хотя чернила ещё не высохли.</p><p>Ты замечаешь, что лист вырван не полностью. На корешке сохранились последние слова: «…если он снова спросит дорогу, не называйте конечную».</p>",gain:"dutyLog",choices:[{text:"Сфотографировать запись и вернуться",next:"dispatch",set:{logRead:true}}]},
 radio:{chapter:0,label:"УЛИКА · АУДИОАРХИВ",title:"Голос из шестого вагона",text:"<p>Сначала слышен обычный шум эфира. Затем голос диспетчера: «Северная, ответьте. Сколько человек вышло?» Другой голос отвечает: «Никто. Они всё ещё внутри».</p><p>Пауза длится ровно семнадцать секунд. Потом тот же голос произносит твоё имя — хотя ты не представлялся и не оставлял документов на станции.</p><p>В конце записи слышен стук: три коротких удара, один длинный, два коротких. На корпусе магнитофона карандашом написано: «Слушать на обратной стороне».</p>",gain:"radioTape",choices:[{text:"Сохранить запись и вернуться",next:"dispatch",set:{radioRead:true}},{text:"Перевернуть кассету и прослушать шёпот",next:"radioReverse",set:{radioRead:true}}]},
 radioReverse:{chapter:0,label:"СКРЫТАЯ ЗАПИСЬ",title:"Сообщение с другой стороны",text:"<p>На обратной стороне нет музыки. Только дыхание и тихий голос: «Если ты слышишь это, значит, дверь снова появилась. Не верь ведомости. В ней всегда на одного меньше».</p><p>Затем диктор диктует последовательность: «Два. Один. Семь. Не время — путь».</p><p>Ты записываешь числа на полях блокнота. Это может быть кодом, номером помещения или подсказкой к механизму.</p>",choices:[{text:"Вернуться в диспетчерскую",next:"dispatch",set:{reverseHeard:true}}]},
 platform:{chapter:0,label:"ОСМОТР · ПЛАТФОРМА №4",title:"Следы, которые обрываются",text:"<p>На платформе холоднее, чем на улице. Табло показывает прибытие состава № 0 через одну минуту, хотя электричество на станции отключено уже несколько часов.</p><p>На мокром бетоне видны следы нескольких человек. Они идут от края платформы к стене старого служебного тоннеля и внезапно обрываются. На стене висит новая табличка: «Путь закрыт 18 лет назад».</p><p>Под скамьёй что-то блестит. Из громкоговорителя доносится едва различимый шёпот: «Билет сохрани. Он помнит дорогу».</p>",choices:[{text:"Осмотреть предмет под скамьёй",next:"platformDetail"},{text:"Проверить табло прибытия",next:"platformBoard"},{text:"Вернуться в диспетчерскую",next:"dispatch"}]},
 platformDetail:{chapter:0,label:"УЛИКА · ПЛАТФОРМА",title:"Билет без пункта назначения",text:"<p>Это промокший билет старого образца. В графе отправления указана «Северная», а в графе прибытия — пустота. Номер поезда: 0. Время: 02:17.</p><p>На обороте выведено число 217 и короткая фраза: «Три удара — спроси. Один — молчи. Два — открой».</p><p>Бумага неожиданно тёплая. Когда ты подносишь её к свету, проступает водяной знак: шесть силуэтов в окнах вагона.</p>",gain:"wetTicket",choices:[{text:"Забрать билет и осмотреть табло",next:"platformBoard"}]},
 platformBoard:{chapter:0,label:"ПРОВЕРКА СИСТЕМЫ",title:"Табло показывает невозможное",text:"<p>Старое табло щёлкает и меняет строку. Теперь оно показывает: «Состав № 0 · путь 4 · отправление 02:17 · прибытие 02:17».</p><p>Под строкой мигает служебное сообщение: «Сигнал блокировки: 2–1–7». Внизу корпуса есть клавиатура из трёх кнопок. Она покрыта свежей пылью — будто кнопки нажимали совсем недавно.</p><p>Ты понимаешь, что числа с билета и кассеты относятся к одной системе.</p>",choices:[{text:"Ввести код 217",next:"signalPuzzle"},{text:"Вернуться к диспетчерской и сверить записи",next:"dispatch"}]},
 signalPuzzle:{chapter:0,label:"ЗАДАЧА · СИГНАЛЬНЫЙ ПОСТ",title:"Три числа — не время",text:"<p>На панели три кнопки. Рядом выгравировано: «Сначала путь, затем состав, затем дверь». В журнале указан путь №4, но на билете число 217. На кассете голос повторил: «Два. Один. Семь. Не время — путь».</p><p>Ты можешь попробовать трактовать код буквально или сопоставить его с последовательностью ударов на записи. Вспомни фразу на обороте билета: три коротких, один длинный, два коротких.</p>",choices:[{text:"Нажать 2 → 1 → 7",next:"switchroom",set:{signalSolved:true},gain:"brassKey"},{text:"Ввести 0 → 2 → 1",next:"signalFail"},{text:"Отказаться от панели и вернуться",next:"dispatch"}]},
 signalFail:{chapter:0,label:"ОШИБКА СИГНАЛА",title:"Станция отвечает",text:"<p>Панель издаёт низкий гул. Красная лампа вспыхивает, а табло на мгновение показывает твоё имя. Затем система сбрасывает ввод.</p><p>Из динамика звучит голос: «Не пытайся вспомнить то, чего ещё не было».</p><p>Ты замечаешь на боковой стороне панели схему из трёх стрелок. Последняя указывает вниз — к техническому помещению.</p>",choices:[{text:"Попробовать правильную последовательность 2 → 1 → 7",next:"switchroom",set:{signalSolved:true},gain:"brassKey"},{text:"Отойти от панели",next:"dispatch"}]},
 switchroom:{chapter:1,label:"ГЛАВА II · ТЕХНИЧЕСКИЙ УРОВЕНЬ",title:"Комната переключателей",text:"<p>За панелью открывается узкая дверь. Лестница ведёт в помещение, которого нет на современной схеме станции. На стене — ряды старых рубильников, каждый подписан названием исчезнувшего маршрута.</p><p>Один рубильник опущен. Под ним табличка: «Тоннель 6». Рядом висит фотография смены, но одно лицо аккуратно вырезано. На обороте подпись: «Последняя смена. Не все вернулись».</p><p>В углу стоит металлический шкаф. На замке видна царапина в форме полумесяца.</p>",choices:[{text:"Осмотреть фотографию",next:"photo",gain:"staffPhoto"},{text:"Открыть шкаф найденным ключом",next:"locker",requires:["brassKey"]},{text:"Вернуться наверх",next:"dispatch"}]},
 photo:{chapter:1,label:"УЛИКА · ФОТОГРАФИЯ",title:"Шестеро на снимке",text:"<p>На фотографии шестеро работников станции. Пятеро смотрят прямо в объектив. Шестой отвернулся, и именно его лицо вырезано из бумаги.</p><p>На форменной куртке у каждого виден номер. У пятерых номера от 1 до 5. На пустом месте остался след от металлической бирки — шестой номер был сорван.</p><p>На заднем плане видна дверь с табличкой «Архив прибытия». Её не должно быть на этом уровне.</p>",choices:[{text:"Забрать фотографию и открыть шкаф",next:"locker",gain:"staffPhoto",requires:["brassKey"]},{text:"Вернуться к переключателям",next:"switchroom"}]},
 locker:{chapter:1,label:"ТЕХНИЧЕСКИЙ ШКАФ",title:"Вещи пропавшей смены",text:"<p>Ключ поворачивается с трудом. В шкафу лежит фонарь, карта служебных тоннелей и пакет с шестью металлическими жетонами. На пяти выбиты фамилии. Шестой чистый, но на его обратной стороне процарапано: «Ты уже был здесь».</p><p>Под пакетом — записка: «Не открывайте дверь архива, пока не услышите три удара. Если услышите четыре — уходите».</p><p>Фонарь работает. На карте отмечен тоннель, который заканчивается за стеной старого багажного отделения.</p>",gain:"conductorBadge",choices:[{text:"Взять фонарь и карту, спуститься в тоннель",next:"tunnel",set:{hasMap:true}},{text:"Вернуться к переключателям",next:"switchroom"}]},
 tunnel:{chapter:1,label:"СЛУЖЕБНЫЙ ТОННЕЛЬ",title:"Путь под станцией",text:"<p>Тоннель узкий. Кабельные короба покрыты инеем, хотя трубы отопления горячие. На стенах мелом нанесены даты — все они совпадают с днями исчезновения людей на станции.</p><p>Через двадцать метров проход раздваивается. Слева слышно, как кто-то перелистывает бумаги. Справа доносится стук: три коротких удара, пауза, один длинный, затем два коротких.</p><p>На полу лежит кусок ткани с железнодорожной эмблемой. Следы ведут к двери с круглым замком.</p>",choices:[{text:"Идти на звук перелистываемых бумаг",next:"archiveEntry"},{text:"Проверить дверь с круглым замком",next:"gatePuzzle"},{text:"Вернуться к лестнице",next:"switchroom"}]},
 gatePuzzle:{chapter:1,label:"ЗАДАЧА · ЗАПЕЧАТАННАЯ ДВЕРЬ",title:"Стук вместо ключа",text:"<p>На двери нет ручки — только шесть металлических пластин. Рядом надпись: «Ответь так, как отвечали до тебя».</p><p>Ты вспоминаешь запись: три коротких удара, один длинный, два коротких. На пластинах можно воспроизвести ритм. Но если перепутать паузу, замок сбросит последовательность.</p>",choices:[{text:"3 коротких · 1 длинный · 2 коротких",next:"archiveEntry",set:{gateSolved:true}},{text:"2 коротких · 1 длинный · 3 коротких",next:"gateWrong"},{text:"Постучать четыре раза",next:"gateWrong"}]},
 gateWrong:{chapter:1,label:"ОШИБКА",title:"Четвёртый удар",text:"<p>После последнего удара за дверью кто-то повторяет его — на один раз больше. По тоннелю проходит холодная волна. На стене появляется свежая надпись: «Теперь он знает, что ты здесь».</p><p>Замок не открылся, но пластины вернулись в исходное положение.</p>",choices:[{text:"Повторить ритм из радиозаписи",next:"archiveEntry",set:{gateSolved:true}},{text:"Отойти от двери",next:"tunnel"}]},
 archiveEntry:{chapter:1,label:"ГЛАВА II · АРХИВ ПРИБЫТИЯ",title:"Папки, которых нет в каталоге",text:"<p>Комната архива освещена одной настольной лампой. На полках — папки с датами за последние восемнадцать лет. Все они пусты, кроме одной: «Состав № 0. Повторное прибытие».</p><p>Внутри лежит пассажирская ведомость. В ней шесть фамилий, но седьмая строка заполнена твоими данными. Дата рождения совпадает. В графе «место посадки» указана станция «Северная», а время — 02:17.</p><p>Под ведомостью — схема состава. Вагонов пять. Шестой отмечен пунктиром, будто он существует только при определённых условиях.</p>",gain:"sealedManifest",choices:[{text:"Изучить ведомость и сравнить фамилии",next:"manifest",set:{manifestSeen:true}},{text:"Осмотреть план состава",next:"carriage"},{text:"Вернуться в тоннель",next:"tunnel"}]},
 manifest:{chapter:2,label:"ГЛАВА III · ВЕДОМОСТЬ",title:"Шесть пассажиров и пустое место",text:"<p>Пять фамилий совпадают с жетонами из шкафа. Шестая строка принадлежит человеку с вырезанным лицом на фотографии. Седьмая — твоя.</p><p>Внизу ведомости есть подпись начальника станции. Чернила расплылись, но фамилия читается: «Воронцов». В графе примечаний: «Шестой вагон не перевозить. Он возвращает не тех».</p><p>Ты слышишь шаги в коридоре. Кто-то останавливается у двери и тихо произносит: «Наконец-то полный состав».</p>",choices:[{text:"Спрятать ведомость и выйти к составу",next:"carriage",set:{manifestSeen:true}},{text:"Остаться в архиве и дождаться посетителя",next:"visitor"}]},
 visitor:{chapter:2,label:"НЕЗВАНЫЙ ГОСТЬ",title:"Человек без отражения",text:"<p>Дверь открывается. На пороге стоит мужчина в форме начальника станции. Его лицо кажется знакомым, хотя ты никогда его не видел. На стекле шкафа отражается лампа, стеллажи и твоя фигура. Мужчины в отражении нет.</p><p>«Ты ищешь поезд, — говорит он. — Но поезд ищет пассажира. Ты можешь уйти сейчас, если отдашь билет».</p><p>Он протягивает руку. На запястье — часы, остановившиеся на 02:17.</p>",choices:[{text:"Отдать билет и потребовать объяснений",next:"carriage",set:{ticketGiven:true}},{text:"Отказаться и сохранить билет",next:"carriage",set:{refusedStranger:true}},{text:"Спросить о Воронцове",next:"visitorAnswer"}]},
 visitorAnswer:{chapter:2,label:"РАЗГОВОР",title:"Имя начальника",text:"<p>«Воронцов был последним, кто вышел из шестого вагона, — отвечает мужчина. — И первым, кто вернулся».</p><p>Он наклоняется ближе: «Ты уверен, что расследуешь исчезновение? Может быть, ты пытаешься вспомнить своё?»</p><p>Когда ты моргаешь, коридор пуст. На полу лежит ещё один жетон — с твоей фамилией.</p>",gain:"conductorBadge",choices:[{text:"Поднять жетон и идти к поезду",next:"carriage"}]},
 carriage:{chapter:2,label:"ОСМОТР СОСТАВА",title:"Пять вагонов вместо шести",text:"<p>Состав стоит на четвёртом пути. Пять вагонов освещены изнутри. За окнами видны пассажиры, но никто не двигается. На каждом окне написан номер, хотя снаружи вагоны пронумерованы иначе.</p><p>На двери первого вагона табличка «Прибытие». На втором — «Ожидание». На третьем — «Память». Четвёртый и пятый не имеют названий. За ними тянется темнота, в которой слышен звук сцепки.</p><p>У входа в поезд стоит проводник. Он смотрит на твой билет и говорит: «Вы опоздали на восемнадцать лет».</p>",choices:[{text:"Попросить проводника показать ведомость",next:"conductor"},{text:"Осмотреть окна и пассажиров",next:"passengers"},{text:"Пойти к сцепке шестого вагона",next:"sixthDoor"}]},
 conductor:{chapter:2,label:"РАЗГОВОР · ПРОВОДНИК",title:"Проверка билета",text:"<p>Проводник берёт билет двумя пальцами. «Этот билет выдали не на поезд. Его выдали на возвращение».</p><p>Он рассказывает, что восемнадцать лет назад состав остановился на станции, но никто не смог вспомнить, откуда он прибыл. Пять пассажиров вышли. Шестой остался внутри. Начальник станции приказал закрыть тоннель и уничтожить записи.</p><p>«А потом каждый год кто-то слышал стук. И каждый раз в ведомости появлялась новая строка».</p>",choices:[{text:"Спросить, кто такой шестой пассажир",next:"passengers"},{text:"Потребовать открыть шестой вагон",next:"sixthDoor"}]},
 passengers:{chapter:2,label:"ОСМОТР · ПАССАЖИРЫ",title:"Лица за стеклом",text:"<p>За окнами сидят люди в одежде разных лет. Один держит газету сегодняшнего дня. Другой прижимает к стеклу ладонь, на которой написана дата восемнадцатилетней давности.</p><p>В третьем вагоне ты видишь женщину с фотографией смены. Она указывает на вырезанное лицо, затем на тебя. Её губы складываются в слова: «Не он. Ты».</p><p>На стекле изнутри появляется запотевшая надпись: «Спроси, кто закрыл дверь».</p>",choices:[{text:"Вернуться к проводнику",next:"conductor"},{text:"Идти к шестому вагону",next:"sixthDoor"}]},
 sixthDoor:{chapter:2,label:"ЗАПЕЧАТАННЫЙ ВАГОН",title:"Дверь за пределом состава",text:"<p>За пятым вагоном нет сцепки. Только пустое пространство, уходящее в темноту. Но когда ты подносишь билет к стене, на металле проступает контур двери.</p><p>На ней шесть круглых углублений. Пять совпадают с жетонами пропавших работников. Шестое пустое. В центре надпись: «Пассажир должен назвать того, кто остался».</p><p>Изнутри доносится голос с кассеты: «Не называй моё имя. Назови своё».</p>",choices:[{text:"Вставить найденные жетоны и назвать себя",next:"controlRoom",set:{doorOpened:true}},{text:"Позвать проводника",next:"conductor"},{text:"Отступить и изучить ведомость ещё раз",next:"manifest"}]},
 controlRoom:{chapter:2,label:"ЗА ШЕСТОЙ ДВЕРЬЮ",title:"Комната управления составом",text:"<p>За дверью не вагон, а небольшая диспетчерская. На стене висит карта маршрута: линия начинается на станции «Северная» и заканчивается там же. В центре круга — дата сегодняшнего дня.</p><p>На столе лежит диктофон. На записи слышен твой голос: «Если я вернусь, не позволяйте мне открыть шестой вагон». Запись датирована завтрашним числом.</p><p>Рядом три рычага: «Остановить», «Отправить», «Открыть тоннель». На каждом следы пальцев — будто ими пользовались много раз.</p>",choices:[{text:"Прослушать запись до конца",next:"truth",set:{heardOwnVoice:true}},{text:"Осмотреть карту маршрута",next:"truth",set:{routeSeen:true}}]},
 truth:{chapter:3,label:"ГЛАВА IV · ПРАВДА",title:"Кто возвращается на станцию",text:"<p>На полной записи ты слышишь разговор двух людей. Один — начальник Воронцов. Второй — ты сам, но голос старше и усталей.</p><p>Восемнадцать лет назад поезд № 0 не исчез. Он прибыл, и шестой пассажир вышел на платформу. Им был молодой сотрудник станции, который пытался остановить эксперимент с маршрутом, замкнутым во времени. Воронцов закрыл дверь, чтобы состав не увёз остальных.</p><p>Но дверь не закрылась до конца. Каждый год поезд возвращался за недостающим пассажиром. Ведомость дописывала имя того, кто приближался к разгадке.</p><p>Ты находишь последнюю запись: «Если следователь дошёл сюда, значит, цикл можно разорвать. Но для этого кто-то должен остаться по ту сторону».</p>",choices:[{text:"Проверить, кто остался в шестом вагоне",next:"finalChoice"},{text:"Найти Воронцова и потребовать объяснений",next:"finalChoice"},{text:"Попытаться остановить состав",next:"finalChoice"}]},
 finalChoice:{chapter:3,label:"ПОСЛЕДНИЙ ВЫБОР",title:"Три способа закончить одну ночь",text:"<p>Ты возвращаешься к рычагам. За стеной слышны шаги пассажиров. На табло снова 02:17. У тебя есть три возможности, и каждая изменит судьбу людей внутри состава.</p><p>Ты можешь занять место шестого пассажира, открыть тоннель и выпустить всех, либо остановить поезд ценой правды, которая останется скрытой.</p><p><strong>Решение нельзя будет отменить в этом прохождении.</strong></p>",choices:[{text:"Занять место шестого пассажира",next:"endingPassenger",set:{ending:"passenger"}},{text:"Открыть тоннель и вывести пассажиров",next:"endingTunnel",set:{ending:"tunnel"}},{text:"Остановить состав и передать записи наружу",next:"endingProtocol",set:{ending:"protocol"}}]},
 endingPassenger:{chapter:3,endingKey:"passenger",label:"КОНЦОВКА I · ПАССАЖИР",title:"Место в шестом вагоне",ending:true,text:"<p>Ты входишь в шестой вагон. Внутри пусто, кроме одного человека у окна. Это ты — только старше на восемнадцать лет. Он не удивлён.</p><p>«Теперь я могу выйти», — говорит он. Ты понимаешь, что всё это время поезд возвращался не за пропавшими. Он возвращался за тем, кто должен был занять последнее место.</p><p>Двери закрываются. На станции часы впервые за восемнадцать лет начинают идти. В журнале появляется новая запись: «Состав № 0 отправлен. Пассажиров: 6».</p><p>Утром на пустой платформе находят твой фонарь. Он всё ещё горит.</p>"},
 endingTunnel:{chapter:3,endingKey:"tunnel",label:"КОНЦОВКА II · ОБРАТНЫЙ ПУТЬ",title:"Тоннель открыт",ending:true,text:"<p>Ты переводишь рычаг. Стена тоннеля расходится, и холодный воздух вырывается на платформу. Пассажиры выходят один за другим — люди, пропавшие в разные годы.</p><p>Последним появляется Воронцов. Он выглядит так же, как на старой фотографии. «Ты сделал то, чего я не смог», — говорит он.</p><p>Поезд растворяется в темноте. Но в ведомости остаётся седьмая строка с твоим именем. Цикл остановлен, однако кто-то должен помнить, что произошло.</p><p>Через неделю станцию закрывают. В архиве находят кассету с новой записью: «Если услышишь поезд — не отвечай».</p>"},
 endingProtocol:{chapter:3,endingKey:"protocol",label:"КОНЦОВКА III · ПРОТОКОЛ",title:"Дело закрыто",ending:true,text:"<p>Ты опускаешь рычаг «Остановить» и передаёшь записи в диспетчерскую службу. Состав замирает. Пассажиры исчезают из окон, а тоннель снова становится глухой стеной.</p><p>Через девять минут прибывает подкрепление. Камеры показывают пустую платформу и одного человека — тебя. В официальном отчёте пишут, что никакого поезда не было.</p><p>Воронцов исчезает вместе с архивом. Дело закрывают, но ты сохраняешь копию ведомости. На последней странице появляется новая строка: «Следующий состав — через год».</p><p>Ты уходишь со станции. За спиной раздаётся один короткий удар.</p>"}
};
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function chapterFor(node){return Number.isInteger(scenes[node]?.chapter)?scenes[node].chapter:0;}
function addItem(id){if(id&&!state.items.includes(id))state.items.push(id);}
function setWorldDeleteMarker(id,deleted){
 const markerKey="wiw_deleted_world_ids_v1";
 try{
  const raw=JSON.parse(localStorage.getItem(markerKey)||"[]");
  const ids=new Set(Array.isArray(raw)?raw.map(String):[]);
  if(deleted)ids.add(String(id));else ids.delete(String(id));
  localStorage.setItem(markerKey,JSON.stringify([...ids].slice(-100)));
 }catch(e){console.warn("Could not update cloud-delete marker",e);}
}
function save(){
 state.updatedAt=new Date().toISOString();
 try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
 try{
  const saved=JSON.parse(localStorage.getItem(SAVED)||"[]"),index=saved.findIndex(x=>x.id===CASE_ID);
  if(!state.started){
   if(index>=0)saved.splice(index,1);
   localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));
   setWorldDeleteMarker(CASE_ID,true);
   if(window.WIWCloud?.removeWorld)window.WIWCloud.removeWorld(CASE_ID).catch(e=>console.warn("Cloud delete deferred; it will be retried from My Worlds",e));
   if(typeof syncTeamProgress==="function")syncTeamProgress().catch(e=>console.warn("Team reset sync deferred",e));
   return;
  }
  setWorldDeleteMarker(CASE_ID,false);
  const entry={id:CASE_ID,kind:"case",caseId:"last-train",title:"Последний рейс",label:"№001",mode:"РАССЛЕДОВАНИЕ",summary:"Глава "+(chapterFor(state.node)+1)+" из 4 · найдено материалов: "+state.items.length,createdAt:index>=0?saved[index].createdAt:new Date().toISOString(),updatedAt:state.updatedAt,caseState:state,progress:state.finished?100:Math.min(99,Math.round(state.visited.length/Object.keys(scenes).length*100))};
  if(index>=0)saved[index]=entry;else saved.unshift(entry);
  localStorage.setItem(SAVED,JSON.stringify(saved.slice(0,50)));
  if(window.WIWCloud?.saveWorld)window.WIWCloud.saveWorld(entry).catch(e=>console.warn("Cloud save deferred",e));
  if(typeof syncTeamProgress==="function")syncTeamProgress().catch(e=>console.warn("Team progress sync deferred",e));
 }catch(e){console.warn("Save failed",e);}
}
function load(){
 try{
  const raw=JSON.parse(localStorage.getItem(KEY)||"null");
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return;
  const validItems=new Set(Object.keys(items));
  const validNodes=new Set(Object.keys(scenes));
  if(typeof raw.node==="string"){
   const legacyEndings={wagon:"endingPassenger",passenger:"endingPassenger",tunnel:"endingTunnel",report:"endingProtocol",protocol:"endingProtocol"};
   const node=validNodes.has(raw.node)?raw.node:(legacyEndings[raw.endingKey]||"intro");
   const safeItems=Array.isArray(raw.items)?raw.items.filter(id=>validItems.has(id)):[];
   const safeVisited=Array.isArray(raw.visited)?raw.visited.filter(id=>validNodes.has(id)):[];
   const safeFlags=raw.flags&&typeof raw.flags==="object"&&!Array.isArray(raw.flags)?raw.flags:{};
   const safeChoices=raw.choices&&typeof raw.choices==="object"&&!Array.isArray(raw.choices)?raw.choices:{};
   const endingByNode={endingPassenger:"passenger",endingTunnel:"tunnel",endingProtocol:"protocol"};
   const endingKey=endingByNode[node]||null;
   state={...state,...raw,node,items:[...new Set(safeItems)],visited:[...new Set(safeVisited)],flags:safeFlags,choices:safeChoices,started:!!raw.started,finished:!!endingKey&&!!raw.finished,endingKey:endingKey&&raw.finished?endingKey:null};
   if(state.finished&&!state.visited.includes(node))state.visited.push(node);
  }else if(raw.started){
   const legacyEndings={wagon:"endingPassenger",passenger:"endingPassenger",tunnel:"endingTunnel",report:"endingProtocol",protocol:"endingProtocol"};
   const endingNode=raw.finished?legacyEndings[raw.endingKey]:"signalPuzzle";
   state={...state,node:endingNode||"signalPuzzle",started:true,items:["dutyLog","radioTape","wetTicket"],flags:{logRead:true,radioRead:true},finished:!!endingNode,endingKey:endingNode==="endingPassenger"?"passenger":endingNode==="endingTunnel"?"tunnel":endingNode==="endingProtocol"?"protocol":null};
   state.visited=[state.node];
  }
 }catch(e){console.warn("Could not load save; starting safely without applying invalid data.",e);}
}
function render(){
 const scene=scenes[state.node]||scenes.intro,chapter=chapterFor(state.node);
 const visual=$("sceneVisual"),visualImage=$("sceneImage"),visualCaption=$("sceneCaption");
 const visualMap={
  intro:"last-train/photos/02_station_exterior.jpg",dispatch:"last-train/photos/03_dispatch_room.jpg",log:"last-train/photos/04_archive_room.jpg",radio:"last-train/photos/03_dispatch_room.jpg",radioReverse:"last-train/photos/03_dispatch_room.jpg",
  platform:"last-train/photos/01_train_platform.jpg",platformDetail:"last-train/photos/02_station_exterior.jpg",platformBoard:"last-train/photos/01_train_platform.jpg",signalPuzzle:"last-train/photos/03_dispatch_room.jpg",signalFail:"last-train/photos/03_dispatch_room.jpg",
  switchroom:"last-train/photos/05_underground_tunnel.jpg",photo:"last-train/photos/04_archive_room.jpg",locker:"last-train/photos/05_underground_tunnel.jpg",tunnel:"last-train/photos/05_underground_tunnel.jpg",gatePuzzle:"last-train/photos/05_underground_tunnel.jpg",gateWrong:"last-train/photos/05_underground_tunnel.jpg",archiveEntry:"last-train/photos/04_archive_room.jpg",
  manifest:"last-train/photos/12_passenger_manifest.jpg",visitor:"last-train/photos/06_passenger_carriage.jpg",visitorAnswer:"last-train/photos/06_passenger_carriage.jpg",carriage:"last-train/photos/06_passenger_carriage.jpg",conductor:"last-train/photos/06_passenger_carriage.jpg",passengers:"last-train/photos/06_passenger_carriage.jpg",sixthDoor:"last-train/photos/06_passenger_carriage.jpg",controlRoom:"last-train/photos/03_dispatch_room.jpg",truth:"last-train/photos/06_passenger_carriage.jpg",finalChoice:"last-train/photos/01_train_platform.jpg",
  endingPassenger:"last-train/photos/06_passenger_carriage.jpg",endingTunnel:"last-train/photos/05_underground_tunnel.jpg",endingProtocol:"last-train/photos/02_station_exterior.jpg"
 };
 const visualNames={"last-train/photos/01_train_platform.jpg":"СОСТАВ № 0 · ПЛАТФОРМА","last-train/photos/02_station_exterior.jpg":"СТАНЦИЯ «СЕВЕРНАЯ»","last-train/photos/03_dispatch_room.jpg":"ДИСПЕТЧЕРСКАЯ","last-train/photos/04_archive_room.jpg":"АРХИВ ПРИБЫТИЯ","last-train/photos/05_underground_tunnel.jpg":"ТЕХНИЧЕСКИЙ ТОННЕЛЬ","last-train/photos/06_passenger_carriage.jpg":"ВАГОН № 0","last-train/photos/12_passenger_manifest.jpg":"ПАССАЖИРСКАЯ ВЕДОМОСТЬ"};
 const imageFile=visualMap[state.node]||"last-train/photos/02_station_exterior.jpg";
 visualImage.src="assets/last-train/"+imageFile;
 visualImage.alt=visualNames[imageFile]+" · сцена расследования";
 visualCaption.textContent=visualNames[imageFile]+" · ДЕЛО №001";
 visual.hidden=false;
 $("sceneLabel").textContent=scene.label;$("sceneTitle").textContent=scene.title;$("sceneText").innerHTML=scene.text;
 $("sceneActions").innerHTML=(scene.ending?'<div class="eyebrow">КОНЕЦ РАССЛЕДОВАНИЯ</div><p>Ты можешь вернуться к развилке и увидеть другие варианты финала.</p><button class="choice" data-action="replayEnding">Посмотреть другую концовку ↗</button><a class="btn btn-primary" href="index.html">Вернуться в архив</a>':(scene.choices||[]).map((c,i)=>{
  const locked=c.requires&&!c.requires.every(x=>state.items.includes(x));
  return '<button class="choice" data-choice="'+i+'" '+(locked?'disabled':'')+'>'+esc(c.text)+(locked?' · нет нужной улики':' ↗')+'</button>';
 }).join(""));
 $("progressBar").style.width=(state.finished?100:Math.min(99,Math.round(state.visited.length/Object.keys(scenes).length*100)))+"%";
 $("chapterProgress").textContent="Глава "+(chapter+1)+" из 4 · посещено этапов: "+state.visited.length;
 $("caseHint").textContent=scene.ending?"Дело завершено. Все найденные материалы сохранены.":"Текущая глава: "+chapters[chapter].name;
 $("inventoryList").innerHTML=state.items.length?state.items.map(id=>'<button type="button" class="evidence-item evidence-button found" data-evidence="'+esc(id)+'"><b>'+esc(items[id]?.name||id)+'</b><span>'+esc(items[id]?.desc||"")+'</span><i>ОСМОТРЕТЬ ↗</i></button>').join(""):'<span class="micro">Пока пусто</span>';

}
function go(id,choice){
 const current=scenes[state.node],selected=current?.choices?.[choice];
 if(selected){
  if(selected.requires&&!selected.requires.every(x=>state.items.includes(x)))return;
  if(selected.set)Object.assign(state.flags,selected.set);
  if(selected.gain)addItem(selected.gain);
  if(selected.set?.ending){state.endingKey=selected.set.ending;state.finished=true;}
  state.choices[state.node]=choice;
 }
 state.node=id;state.started=true;
 if(!state.visited.includes(id))state.visited.push(id);
 const scene=scenes[id];if(scene?.gain)addItem(scene.gain);
 if(scene?.ending){state.finished=true;state.endingKey=scene.endingKey||state.endingKey||"protocol";}
 save();render();window.scrollTo({top:0,behavior:"smooth"});
}
function reset(){if(!confirm("Начать расследование заново? Текущий прогресс этого дела будет сброшен."))return;state={node:"intro",visited:[],items:[],flags:{},choices:{},started:false,finished:false,endingKey:null,updatedAt:null};try{localStorage.removeItem(KEY);}catch(e){}save();render();}
function openEvidence(id){
 const item=items[id];if(!item)return;
 let modal=$("evidenceModal");
 if(!modal){modal=document.createElement("div");modal.id="evidenceModal";modal.className="evidence-modal";modal.innerHTML='<div class="evidence-dialog" role="dialog" aria-modal="true" aria-labelledby="evidenceModalTitle"><button class="evidence-close" type="button" aria-label="Закрыть">×</button><div class="evidence-art"><img id="evidenceModalImage" alt=""><span id="evidenceModalSymbol"></span></div><div class="eyebrow">МАТЕРИАЛ ДЕЛА №001</div><h2 id="evidenceModalTitle"></h2><p id="evidenceModalDesc"></p><div class="evidence-detail" id="evidenceModalDetail"></div><button class="btn evidence-close-action" type="button">Закрыть досье</button></div>';document.body.appendChild(modal);}
 $("evidenceModalTitle").textContent=item.name;
 $("evidenceModalDesc").textContent=item.desc;
 $("evidenceModalDetail").textContent=item.detail||item.desc;
 $("evidenceModalImage").src="assets/last-train/"+(item.image||"archive.svg");
 $("evidenceModalImage").alt=item.name;
 $("evidenceModalSymbol").textContent=item.symbol||"◇";
 modal.classList.add("open");document.body.classList.add("modal-open");
 modal.querySelector(".evidence-close").focus();
}
function closeEvidence(){const modal=$("evidenceModal");if(modal){modal.classList.remove("open");document.body.classList.remove("modal-open");}}
document.addEventListener("click",e=>{
 const evidence=e.target.closest("[data-evidence]");
 if(evidence){openEvidence(evidence.dataset.evidence);return;}
 if(e.target.closest(".evidence-close")||e.target.classList.contains("evidence-modal")){closeEvidence();return;}
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.choice!==undefined){const scene=scenes[state.node],choice=scene?.choices?.[Number(b.dataset.choice)];if(choice)go(choice.next,Number(b.dataset.choice));}
 if(b.dataset.action==="replayEnding"){state.finished=false;state.endingKey=null;go("finalChoice");}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeEvidence();});
$("resetCase").addEventListener("click",reset);
const params=new URLSearchParams(location.search);
let teamRoomId=params.get("room");
let teamDb=null,teamUser=null,teamChannel=null,applyingRemote=false,teamReconnectTimer=null,teamReconnectDelay=1500,teamChannelGeneration=0;
function applyTeamProgress(row){
 if(!row||row.updated_by===teamUser?.id||!row.progress||typeof row.progress!=="object"||Array.isArray(row.progress))return;
 const remoteTime=Date.parse(row.updated_at||"")||0,localTime=Date.parse(state.updatedAt||"")||0;
 if(remoteTime&&localTime&&remoteTime<=localTime)return;
 const progress=row.progress;
 applyingRemote=true;
 state={...state,...progress,flags:progress.flags&&typeof progress.flags==="object"&&!Array.isArray(progress.flags)?progress.flags:{},choices:progress.choices&&typeof progress.choices==="object"&&!Array.isArray(progress.choices)?progress.choices:{},items:Array.isArray(progress.items)?progress.items:[],visited:Array.isArray(progress.visited)?progress.visited:[],updatedAt:row.updated_at||progress.updatedAt||state.updatedAt};
 if(!scenes[state.node])state.node="intro";
 try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
 render();
 applyingRemote=false;
}
async function syncTeamProgress(){
 if(!teamRoomId||!teamDb||!teamUser||applyingRemote)return;
 const payload={room_id:teamRoomId,progress:state,updated_by:teamUser.id,updated_at:new Date().toISOString()};
 const {error}=await teamDb.from("team_progress").upsert(payload,{onConflict:"room_id"});
 if(error)console.warn("Team progress sync failed:",error.message);
}
function scheduleTeamReconnect(){
 if(teamReconnectTimer||!teamRoomId||!teamDb)return;
 const delay=teamReconnectDelay;
 teamReconnectDelay=Math.min(teamReconnectDelay*2,30000);
 teamReconnectTimer=setTimeout(()=>{
  teamReconnectTimer=null;
  subscribeTeamProgress().catch(e=>console.warn("Team reconnect deferred:",e.message));
 },delay);
}
async function subscribeTeamProgress(){
 if(!teamDb||!teamRoomId)return;
 const generation=++teamChannelGeneration;
 if(teamChannel){try{await teamDb.removeChannel(teamChannel);}catch(_){}teamChannel=null;}
 const channel=teamDb.channel("play-team-"+teamRoomId+"-"+generation)
  .on("postgres_changes",{event:"*",schema:"public",table:"team_progress",filter:"room_id=eq."+teamRoomId},payload=>applyTeamProgress(payload.new))
  .subscribe(async status=>{
   if(generation!==teamChannelGeneration)return;
   if(status==="SUBSCRIBED"){
    teamReconnectDelay=1500;
    try{
     const {data,error}=await teamDb.from("team_progress").select("progress,updated_by,updated_at").eq("room_id",teamRoomId).maybeSingle();
     if(error)throw error;
     if(data)applyTeamProgress(data);
    }catch(e){console.warn("Team progress refresh failed:",e.message);}
   }else if(status==="CHANNEL_ERROR"||status==="TIMED_OUT"||status==="CLOSED"){
    console.warn("Team realtime connection lost:",status);
    scheduleTeamReconnect();
   }
  });
 teamChannel=channel;
}
async function startTeamSync(){
 if(!teamRoomId)return;
 const auth=await window.WIWCloud.signedInClient();
 if(!auth)throw new Error("Войди в аккаунт, чтобы открыть совместное расследование.");
 teamDb=auth.db;teamUser=auth.user;
 const {data:membership,error:mErr}=await teamDb.from("team_members").select("room_id").eq("room_id",teamRoomId).eq("user_id",teamUser.id).maybeSingle();
 if(mErr)throw mErr;
 if(!membership)throw new Error("У тебя нет доступа к этой комнате.");
 const {data:shared,error}=await teamDb.from("team_progress").select("progress,updated_by,updated_at").eq("room_id",teamRoomId).maybeSingle();
 if(error)throw error;
 if(shared)applyTeamProgress(shared);
 else await syncTeamProgress();
 await subscribeTeamProgress();
}
async function boot(){
 load();
 // Restore a cloud-only save, or prefer a newer cloud copy when signed in.
 try{
  if(window.WIWCloud?.listWorlds){
   const remoteWorlds=await window.WIWCloud.listWorlds();
   const remote=Array.isArray(remoteWorlds)?remoteWorlds.find(world=>String(world.id)===CASE_ID):null;
   const remoteState=remote?.caseState;
   if(remoteState&&typeof remoteState==="object"&&!Array.isArray(remoteState)){
    let localUpdated=0;
    try{const local=JSON.parse(localStorage.getItem(KEY)||"null");localUpdated=Date.parse(local?.updatedAt||0)||0;}catch(_){}
    const remoteUpdated=Date.parse(remote.updatedAt||remoteState.updatedAt||0)||0;
    if(!state.started||remoteUpdated>localUpdated){
     localStorage.setItem(KEY,JSON.stringify(remoteState));
     state={node:"intro",visited:[],items:[],flags:{},choices:{},started:false,finished:false,endingKey:null,updatedAt:null};
     load();
    }
   }
  }
 }catch(e){console.warn("Cloud save restore deferred; local progress remains available.",e.message);}
 try{await startTeamSync();}catch(e){console.warn("Team mode unavailable:",e.message);const banner=document.createElement("p");banner.className="team-sync-warning";banner.textContent=e.message;document.querySelector(".game-shell")?.prepend(banner);}
 if(!scenes[state.node])state.node="intro";
 if(state.started&&!state.visited.includes(state.node))state.visited.push(state.node);
 if(state.started)save();
 render();
}
boot();
window.addEventListener("beforeunload",()=>{if(teamReconnectTimer)clearTimeout(teamReconnectTimer);if(teamChannel&&teamDb)teamDb.removeChannel(teamChannel);});
})();