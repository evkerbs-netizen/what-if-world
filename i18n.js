/* WHAT IF WORLD — lightweight interface localization */
(function () {
  const STORAGE_KEY = "wiw_language_v1";
  const LANGS = ["en", "ru", "es", "zh", "de", "fr"];
  const LABELS = { en: "English", ru: "Русский", es: "Español", zh: "中文", de: "Deutsch", fr: "Français" };
  const T = {
    ru: {
      "Explore Worlds":"Исследовать миры","My Worlds":"Мои миры","Compare":"Сравнить","Get Started ↗":"Начать ↗",
      "Home":"Главная","Timeline":"Хронология","Explore":"Исследовать","YOUR MULTIVERSE STARTS HERE":"ТВОЯ МУЛЬТИВСЕЛЕННАЯ НАЧИНАЕТСЯ ЗДЕСЬ",
      "One question.":"Один вопрос.","Infinite possibilities.":"Бесконечность возможностей.","Explore alternative realities, discover unexpected outcomes, and create a universe of your own.":"Исследуй альтернативные реальности, открывай неожиданные последствия и создавай собственную вселенную.",
      "What if...":"Что, если...","Enter a what if question":"Введите вопрос «Что, если…»","REALISTIC":"РЕАЛИСТИЧНЫЙ","CREATIVE":"ТВОРЧЕСКИЙ","HYBRID":"ГИБРИДНЫЙ",
      "Explore beyond the possible":"За пределами возможного","MULTIVERSE GENERATED":"МУЛЬТИВСЕЛЕННАЯ СОЗДАНА","Your alternate realities":"Твои альтернативные реальности","Choose a path to branch into another reality.":"Выбери путь, чтобы перейти в другую реальность.","Close ✕":"Закрыть ✕",
      "Explore Worlds":"Исследовать миры","Five gateways. Endless directions.":"Пять путей. Бесконечность направлений.","LIFE WORLD":"МИР ЖИЗНИ","Real choices. New paths.":"Настоящий выбор. Новые пути.",
      "HISTORY WORLD":"МИР ИСТОРИИ","Rewrite the past.":"Перепиши прошлое.","INFINITE WORLD":"БЕСКОНЕЧНЫЙ МИР","Beyond all limits.":"Без границ.","FUTURE WORLD":"МИР БУДУЩЕГО","Tomorrow, today.":"Завтра начинается сегодня.","BUSINESS WORLD":"МИР БИЗНЕСА","Explore new strategies.":"Исследуй новые стратегии.",
      "YOUR PERSONAL MAP":"ТВОЯ ЛИЧНАЯ КАРТА","My Multiverse":"Моя мультивселенная","A preview of connected alternative realities.":"Карта связанных альтернативных реальностей.","YOUR CHOICE":"ТВОЙ ВЫБОР","Your choice":"Твой выбор","First changes":"Первые перемены","New outcomes":"Новые результаты","New reality":"Новая реальность",
      "REALITIES AT A GLANCE":"ОБЗОР РЕАЛЬНОСТЕЙ","Compare Worlds":"Сравнить миры","Illustrative sample metrics — not predictions.":"Примерные показатели — не прогнозы.","Demo values are placeholders. Real scenarios will distinguish evidence, assumptions and uncertainty.":"Демонстрационные значения условны. В реальных сценариях будут разделяться факты, предположения и неопределённость.",
      "Choose this world ↗":"Выбрать этот мир ↗","Explore this world ↗":"Исследовать этот мир ↗","Enter a “What if” question first.":"Сначала введи вопрос «Что, если…».","Exploring three possible realities…":"Исследуем три возможные реальности…",
      "YOUR PERSONAL MULTIVERSE":"ТВОЯ ЛИЧНАЯ МУЛЬТИВСЕЛЕННАЯ","Return to a reality you saved and continue exploring its possibilities.":"Вернись к сохранённой реальности и продолжи исследовать её возможности.",
      "Your multiverse is waiting.":"Твоя мультивселенная ждёт.","Save your first world from its World Experience page and it will appear here.":"Сохрани первый мир на его странице — и он появится здесь.","Create a world ↗":"Создать мир ↗","Compare worlds ↗":"Сравнить миры ↗","← Explore":"← Исследовать",
      "WORLD EXPERIENCE":"ИССЛЕДОВАНИЕ МИРА","My Worlds":"Мои миры","← Multiverse":"← Мультивселенная","NO WORLD SELECTED":"МИР НЕ ВЫБРАН","Your next reality starts with a question.":"Следующая реальность начинается с вопроса.",
      "Return to the multiverse and choose one of your generated scenarios to explore it here.":"Вернись в мультивселенную и выбери сценарий, чтобы исследовать его здесь.","Explore the multiverse ↗":"Исследовать мультивселенную ↗",
      "YOUR WORLD AT A GLANCE":"ОБЗОР ТВОЕГО МИРА","Reality overview":"Обзор реальности","＋ Save world":"＋ Сохранить мир","Opportunity":"Возможность","Risk to watch":"Риск","Scenario confidence":"Уверенность сценария","Qualitative assessment, not a statistical probability.":"Качественная оценка, а не статистическая вероятность.",
      "POSSIBLE DEVELOPMENT":"ВОЗМОЖНОЕ РАЗВИТИЕ","Your timeline":"Твоя хронология","These are scenario milestones, not guaranteed future events.":"Это этапы сценария, а не гарантированные события будущего.",
      "WORLD EVENT ENGINE":"ГЕНЕРАТОР СОБЫТИЙ МИРА","What happens next?":"Что произойдёт дальше?","Generate a meaningful turning point in this simulated reality.":"Создай важный поворотный момент в этой смоделированной реальности.","✧ Generate event":"✧ Создать событие",
      "✦ The Event Engine is exploring what could happen next…":"✦ Генератор событий исследует возможное развитие…","Your world is waiting for its first turning point.":"Твой мир ждёт первого поворотного события.","Events are generated from this world's scenario and its previous events.":"События создаются на основе сценария мира и его предыдущих событий.",
      "Events and response options are AI-generated simulations, not predictions or instructions. You remain in control of every decision.":"События и варианты ответов созданы ИИ как симуляции, а не прогнозы или инструкции. Все решения остаются за тобой.",
      "THE NEXT CHAPTER":"СЛЕДУЮЩАЯ ГЛАВА","Your world is ready to explore":"Твой мир готов к исследованию","Your choices now shape this world's next chapter. Generate events, choose a response or write your own decision, then explore the simulated consequences.":"Теперь твой выбор формирует следующую главу мира. Создавай события, выбирай ответ или принимай собственное решение, а затем изучай смоделированные последствия.",
      "Explore another world ↗":"Исследовать другой мир ↗","MULTIVERSE ANALYTICS":"АНАЛИТИКА МУЛЬТИВСЕЛЕННОЙ","World Comparison":"Сравнение миров","Compare two saved realities, trace the decisions that separate them, and explore how their stories diverge.":"Сравни две сохранённые реальности, проследи решения, разделившие их, и изучи различия их историй.",
      "FIRST REALITY":"ПЕРВАЯ РЕАЛЬНОСТЬ","SECOND REALITY":"ВТОРАЯ РЕАЛЬНОСТЬ","Two saved worlds are needed":"Нужны два сохранённых мира","Save at least two realities in My Worlds to compare their timelines and decisions.":"Сохрани хотя бы две реальности в разделе «Мои миры», чтобы сравнить их хронологию и решения.","Create another world ↗":"Создать ещё один мир ↗",
      "Where the realities diverge":"Где реальности расходятся","OPPORTUNITY":"ВОЗМОЖНОСТЬ","RISK":"РИСК","DECISIONS":"РЕШЕНИЯ","EVENTS":"СОБЫТИЯ","BRANCH ORIGIN":"НАЧАЛО ВЕТВИ","EVENT & DECISION TIMELINE":"ХРОНОЛОГИЯ СОБЫТИЙ И РЕШЕНИЙ",
      "This comparison summarizes saved AI-generated simulations. It is not a factual forecast; differences depend on each world's recorded decisions and generated events.":"Это сравнение суммирует сохранённые симуляции ИИ. Это не фактический прогноз: различия зависят от решений и событий каждого мира.",
      "Choose this response":"Выбрать этот вариант","Or write your own decision":"Или напиши своё решение","I decide to…":"Я решаю…","Submit my decision ↗":"Отправить решение ↗","YOUR DECISION":"ТВОЁ РЕШЕНИЕ","Immediate outcome":"Ближайший результат","Long-term consequences":"Долгосрочные последствия","BENEFITS":"ПРЕИМУЩЕСТВА","COSTS & RISKS":"ЗАТРАТЫ И РИСКИ","Next possible development":"Возможное развитие","WORLD STATE UPDATE":"ОБНОВЛЕНИЕ СОСТОЯНИЯ МИРА","WHAT IF YOU HAD CHOSEN DIFFERENTLY?":"ЧТО, ЕСЛИ БЫ ТЫ ВЫБРАЛ ИНАЧЕ?","Create a separate reality from another response. This world will remain unchanged.":"Создай отдельную реальность из другого варианта. Этот мир останется без изменений.",
      "Save world":"Сохранить мир","Open world ↗":"Открыть мир ↗","Remove":"Удалить","Explore every possible reality":"Исследуй все возможные реальности",
      "Language":"Язык",
      "Not specified in this scenario.":"Не указано в этом сценарии.",
      "Not specified":"Не указано",
      "NEW REALITY":"НОВАЯ РЕАЛЬНОСТЬ",
      "NEW EVENT":"НОВОЕ СОБЫТИЕ",
      "SAVED":"СОХРАНЕНО",
      "World and its decisions saved on this device.":"Мир и его решения сохранены на этом устройстве.",
      "Could not save this world on this device.":"Не удалось сохранить мир на этом устройстве.",
      "Analyzing your decision…":"Анализируем твоё решение…",
      "Try again":"Повторить",
      "Your decision has shaped this world.":"Твоё решение изменило этот мир.",
      "Creating parallel reality…":"Создаём параллельную реальность…",
      "Parallel world created. Opening its timeline…":"Параллельный мир создан. Открываем его хронологию…",
      "Write your decision first.":"Сначала напиши своё решение.",
      "Generating…":"Создание…",
      "Generate event":"Создать событие",
      "Decision recorded":"Решение записано",
      "You decide":"Твой выбор",
      "POSSIBLE RESPONSES":"ВОЗМОЖНЫЕ ОТВЕТЫ",
      "WHY IT HAPPENED":"ПОЧЕМУ ЭТО ПРОИЗОШЛО",
      "WHAT IS AT STAKE":"ЧТО ПОСТАВЛЕНО НА КАРТУ",
      "TRADE-OFF: ":"КОМПРОМИСС: ",
      "OPTION ":"ВАРИАНТ ",
      "WORLD ":"МИР ",
      "PARALLEL REALITY":"ПАРАЛЛЕЛЬНАЯ РЕАЛЬНОСТЬ",
      "Untitled world":"Мир без названия",
      "No summary available.":"Описание отсутствует.",
      "Alternative response":"Альтернативный ответ",
      "No shared event identifier was found. These realities may have been created independently.":"Общий идентификатор события не найден. Возможно, эти реальности созданы независимо.",
      "No recorded choice":"Решение не записано",
      "No saved event history for this world yet.":"Для этого мира пока нет сохранённой истории событий.",
      "EVENTS · FIRST WORLD":"СОБЫТИЯ · ПЕРВЫЙ МИР",
      "EVENTS · SECOND WORLD":"СОБЫТИЯ · ВТОРОЙ МИР",
      "RECORDED DECISIONS":"ЗАПИСАННЫЕ РЕШЕНИЯ",
      "SAVED REALITY":"СОХРАНЁННАЯ РЕАЛЬНОСТЬ",
      "EVENT ":"СОБЫТИЕ "
    },
    es: {
      "Explore Worlds":"Explorar mundos","My Worlds":"Mis mundos","Compare":"Comparar","Get Started ↗":"Comenzar ↗","Home":"Inicio","Timeline":"Cronología","Explore":"Explorar",
      "YOUR MULTIVERSE STARTS HERE":"TU MULTIVERSO COMIENZA AQUÍ","One question.":"Una pregunta.","Infinite possibilities.":"Posibilidades infinitas.","Explore alternative realities, discover unexpected outcomes, and create a universe of your own.":"Explora realidades alternativas, descubre resultados inesperados y crea tu propio universo.",
      "What if...":"¿Y si...?","REALISTIC":"REALISTA","CREATIVE":"CREATIVO","HYBRID":"HÍBRIDO","Explore beyond the possible":"Más allá de lo posible","MULTIVERSE GENERATED":"MULTIVERSO GENERADO","Your alternate realities":"Tus realidades alternativas","Choose a path to branch into another reality.":"Elige un camino para entrar en otra realidad.","Close ✕":"Cerrar ✕",
      "Five gateways. Endless directions.":"Cinco puertas. Caminos infinitos.","LIFE WORLD":"MUNDO DE VIDA","Real choices. New paths.":"Decisiones reales. Nuevos caminos.","HISTORY WORLD":"MUNDO HISTÓRICO","Rewrite the past.":"Reescribe el pasado.","INFINITE WORLD":"MUNDO INFINITO","Beyond all limits.":"Más allá de todos los límites.","FUTURE WORLD":"MUNDO FUTURO","Tomorrow, today.":"El mañana, hoy.","BUSINESS WORLD":"MUNDO EMPRESARIAL","Explore new strategies.":"Explora nuevas estrategias.",
      "YOUR PERSONAL MAP":"TU MAPA PERSONAL","My Multiverse":"Mi multiverso","A preview of connected alternative realities.":"Una vista previa de realidades alternativas conectadas.","REALITIES AT A GLANCE":"REALIDADES DE UN VISTAZO","Compare Worlds":"Comparar mundos","Illustrative sample metrics — not predictions.":"Métricas ilustrativas, no predicciones.","YOUR PERSONAL MULTIVERSE":"TU MULTIVERSO PERSONAL","Return to a reality you saved and continue exploring its possibilities.":"Vuelve a una realidad guardada y sigue explorando sus posibilidades.",
      "Your multiverse is waiting.":"Tu multiverso te espera.","Save your first world from its World Experience page and it will appear here.":"Guarda tu primer mundo desde su página de experiencia y aparecerá aquí.","Create a world ↗":"Crear un mundo ↗","Compare worlds ↗":"Comparar mundos ↗","← Explore":"← Explorar",
      "WORLD EXPERIENCE":"EXPERIENCIA DEL MUNDO","← Multiverse":"← Multiverso","NO WORLD SELECTED":"NINGÚN MUNDO SELECCIONADO","Your next reality starts with a question.":"Tu próxima realidad comienza con una pregunta.","Return to the multiverse and choose one of your generated scenarios to explore it here.":"Vuelve al multiverso y elige un escenario generado para explorarlo aquí.","Explore the multiverse ↗":"Explorar el multiverso ↗",
      "YOUR WORLD AT A GLANCE":"TU MUNDO DE UN VISTAZO","Reality overview":"Resumen de la realidad","＋ Save world":"＋ Guardar mundo","Opportunity":"Oportunidad","Risk to watch":"Riesgo a vigilar","Scenario confidence":"Confianza del escenario","Qualitative assessment, not a statistical probability.":"Evaluación cualitativa, no una probabilidad estadística.",
      "POSSIBLE DEVELOPMENT":"DESARROLLO POSIBLE","Your timeline":"Tu cronología","These are scenario milestones, not guaranteed future events.":"Son hitos del escenario, no eventos futuros garantizados.","WORLD EVENT ENGINE":"MOTOR DE EVENTOS","What happens next?":"¿Qué sucede después?","Generate a meaningful turning point in this simulated reality.":"Genera un punto de inflexión significativo en esta realidad simulada.","✧ Generate event":"✧ Generar evento",
      "Your world is waiting for its first turning point.":"Tu mundo espera su primer punto de inflexión.","Events are generated from this world's scenario and its previous events.":"Los eventos se generan a partir del escenario y sus eventos anteriores.",
      "THE NEXT CHAPTER":"EL SIGUIENTE CAPÍTULO","Your world is ready to explore":"Tu mundo está listo para explorar","MULTIVERSE ANALYTICS":"ANALÍTICA DEL MULTIVERSO","World Comparison":"Comparación de mundos","Compare two saved realities, trace the decisions that separate them, and explore how their stories diverge.":"Compara dos realidades guardadas, sigue las decisiones que las separan y explora cómo divergen sus historias.",
      "FIRST REALITY":"PRIMERA REALIDAD","SECOND REALITY":"SEGUNDA REALIDAD","Two saved worlds are needed":"Se necesitan dos mundos guardados","Save at least two realities in My Worlds to compare their timelines and decisions.":"Guarda al menos dos realidades en Mis mundos para comparar sus cronologías y decisiones.","Create another world ↗":"Crear otro mundo ↗",
      "Where the realities diverge":"Dónde divergen las realidades","OPPORTUNITY":"OPORTUNIDAD","RISK":"RIESGO","DECISIONS":"DECISIONES","EVENTS":"EVENTOS","BRANCH ORIGIN":"ORIGEN DE LA RAMA","EVENT & DECISION TIMELINE":"CRONOLOGÍA DE EVENTOS Y DECISIONES","Language":"Idioma",
      "Not specified in this scenario.":"No especificado en este escenario.",
      "Not specified":"No especificado",
      "NEW REALITY":"NUEVA REALIDAD",
      "NEW EVENT":"NUEVO EVENTO",
      "SAVED":"GUARDADO",
      "World and its decisions saved on this device.":"El mundo y sus decisiones se guardaron en este dispositivo.",
      "Could not save this world on this device.":"No se pudo guardar este mundo en este dispositivo.",
      "Analyzing your decision…":"Analizando tu decisión…",
      "Try again":"Intentar de nuevo",
      "Your decision has shaped this world.":"Tu decisión ha dado forma a este mundo.",
      "Creating parallel reality…":"Creando realidad paralela…",
      "Parallel world created. Opening its timeline…":"Mundo paralelo creado. Abriendo su cronología…",
      "Write your decision first.":"Escribe tu decisión primero.",
      "Generating…":"Generando…",
      "Generate event":"Generar evento",
      "Decision recorded":"Decisión registrada",
      "You decide":"Tú decides",
      "POSSIBLE RESPONSES":"RESPUESTAS POSIBLES",
      "WHY IT HAPPENED":"POR QUÉ SUCEDIÓ",
      "WHAT IS AT STAKE":"QUÉ ESTÁ EN JUEGO",
      "TRADE-OFF: ":"COMPROMISO: ",
      "OPTION ":"OPCIÓN ",
      "WORLD ":"MUNDO ",
      "PARALLEL REALITY":"REALIDAD PARALELA",
      "Untitled world":"Mundo sin título",
      "No summary available.":"No hay resumen disponible.",
      "Alternative response":"Respuesta alternativa",
      "No recorded choice":"Sin decisión registrada",
      "No saved event history for this world yet.":"Este mundo aún no tiene un historial de eventos guardado.",
      "RECORDED DECISIONS":"DECISIONES REGISTRADAS",
      "SAVED REALITY":"REALIDAD GUARDADA",
      "EVENT ":"EVENTO "
    },
    zh: {
      "Explore Worlds":"探索世界","My Worlds":"我的世界","Compare":"比较","Get Started ↗":"开始 ↗","Home":"首页","Timeline":"时间线","Explore":"探索",
      "YOUR MULTIVERSE STARTS HERE":"你的多元宇宙由此开始","One question.":"一个问题。","Infinite possibilities.":"无限可能。","Explore alternative realities, discover unexpected outcomes, and create a universe of your own.":"探索平行现实，发现意想不到的结果，创造属于自己的宇宙。",
      "What if...":"如果……","REALISTIC":"现实","CREATIVE":"创意","HYBRID":"混合","Explore beyond the possible":"探索可能之外","MULTIVERSE GENERATED":"多元宇宙已生成","Your alternate realities":"你的平行现实","Choose a path to branch into another reality.":"选择一条道路，进入另一个现实。","Close ✕":"关闭 ✕",
      "Five gateways. Endless directions.":"五个入口，无限方向。","LIFE WORLD":"生活世界","Real choices. New paths.":"真实选择，全新道路。","HISTORY WORLD":"历史世界","Rewrite the past.":"改写过去。","INFINITE WORLD":"无限世界","Beyond all limits.":"超越一切限制。","FUTURE WORLD":"未来世界","Tomorrow, today.":"今天预见明天。","BUSINESS WORLD":"商业世界","Explore new strategies.":"探索新策略。",
      "YOUR PERSONAL MAP":"你的个人地图","My Multiverse":"我的多元宇宙","A preview of connected alternative realities.":"关联平行现实预览。","REALITIES AT A GLANCE":"现实概览","Compare Worlds":"比较世界","Illustrative sample metrics — not predictions.":"示例指标，仅供说明，并非预测。","YOUR PERSONAL MULTIVERSE":"你的个人多元宇宙",
      "Return to a reality you saved and continue exploring its possibilities.":"返回已保存的现实，继续探索其中的可能性。","Your multiverse is waiting.":"你的多元宇宙正在等待。","Create a world ↗":"创建世界 ↗","Compare worlds ↗":"比较世界 ↗","← Explore":"← 探索",
      "WORLD EXPERIENCE":"世界体验","← Multiverse":"← 多元宇宙","NO WORLD SELECTED":"未选择世界","Your next reality starts with a question.":"下一个现实始于一个问题。","Explore the multiverse ↗":"探索多元宇宙 ↗",
      "YOUR WORLD AT A GLANCE":"你的世界概览","Reality overview":"现实概览","＋ Save world":"＋ 保存世界","Opportunity":"机遇","Risk to watch":"风险提示","Scenario confidence":"情景可信度","POSSIBLE DEVELOPMENT":"可能的发展","Your timeline":"你的时间线","WORLD EVENT ENGINE":"世界事件引擎","What happens next?":"接下来会发生什么？","✧ Generate event":"✧ 生成事件",
      "THE NEXT CHAPTER":"下一篇章","Your world is ready to explore":"你的世界已准备好探索","MULTIVERSE ANALYTICS":"多元宇宙分析","World Comparison":"世界比较","FIRST REALITY":"第一个现实","SECOND REALITY":"第二个现实","Two saved worlds are needed":"需要两个已保存的世界","Create another world ↗":"创建另一个世界 ↗","Where the realities diverge":"现实分歧点","OPPORTUNITY":"机遇","RISK":"风险","DECISIONS":"决策","EVENTS":"事件","BRANCH ORIGIN":"分支起点","EVENT & DECISION TIMELINE":"事件与决策时间线","Language":"语言",
      "Not specified in this scenario.":"此情景中未指定。",
      "Not specified":"未指定",
      "NEW REALITY":"新现实",
      "NEW EVENT":"新事件",
      "SAVED":"已保存",
      "World and its decisions saved on this device.":"世界及其决策已保存在此设备上。",
      "Could not save this world on this device.":"无法在此设备上保存此世界。",
      "Analyzing your decision…":"正在分析你的决定…",
      "Try again":"重试",
      "Your decision has shaped this world.":"你的决定塑造了这个世界。",
      "Creating parallel reality…":"正在创建平行现实…",
      "Parallel world created. Opening its timeline…":"平行世界已创建。正在打开时间线…",
      "Write your decision first.":"请先写下你的决定。",
      "Generating…":"正在生成…",
      "Generate event":"生成事件",
      "Decision recorded":"已记录决策",
      "You decide":"由你决定",
      "POSSIBLE RESPONSES":"可能的回应",
      "WHY IT HAPPENED":"发生原因",
      "WHAT IS AT STAKE":"关键影响",
      "TRADE-OFF: ":"取舍：",
      "OPTION ":"选项 ",
      "WORLD ":"世界 ",
      "PARALLEL REALITY":"平行现实",
      "Untitled world":"未命名世界",
      "No summary available.":"暂无摘要。",
      "Alternative response":"替代回应",
      "No recorded choice":"未记录选择",
      "No saved event history for this world yet.":"此世界尚无已保存的事件历史。",
      "RECORDED DECISIONS":"已记录的决策",
      "SAVED REALITY":"已保存的现实",
      "EVENT ":"事件 "
    },
    de: {
      "Explore Worlds":"Welten entdecken","My Worlds":"Meine Welten","Compare":"Vergleichen","Get Started ↗":"Loslegen ↗","Home":"Startseite","Timeline":"Zeitstrahl","Explore":"Entdecken",
      "YOUR MULTIVERSE STARTS HERE":"DEIN MULTIVERSUM BEGINNT HIER","One question.":"Eine Frage.","Infinite possibilities.":"Unendliche Möglichkeiten.","Explore alternative realities, discover unexpected outcomes, and create a universe of your own.":"Entdecke alternative Realitäten, unerwartete Folgen und erschaffe dein eigenes Universum.",
      "What if...":"Was wäre, wenn …","REALISTIC":"REALISTISCH","CREATIVE":"KREATIV","HYBRID":"HYBRID","Explore beyond the possible":"Jenseits des Möglichen","MULTIVERSE GENERATED":"MULTIVERSUM ERSTELLT","Your alternate realities":"Deine alternativen Realitäten","Choose a path to branch into another reality.":"Wähle einen Weg in eine andere Realität.","Close ✕":"Schließen ✕",
      "Five gateways. Endless directions.":"Fünf Tore. Unendliche Wege.","LIFE WORLD":"LEBENSWELT","Real choices. New paths.":"Echte Entscheidungen. Neue Wege.","HISTORY WORLD":"GESCHICHTSWELT","Rewrite the past.":"Schreibe die Vergangenheit neu.","INFINITE WORLD":"UNENDLICHE WELT","Beyond all limits.":"Jenseits aller Grenzen.","FUTURE WORLD":"ZUKUNFTSWELT","Tomorrow, today.":"Morgen schon heute.","BUSINESS WORLD":"BUSINESSWELT","Explore new strategies.":"Entdecke neue Strategien.",
      "YOUR PERSONAL MAP":"DEINE PERSÖNLICHE KARTE","My Multiverse":"Mein Multiversum","A preview of connected alternative realities.":"Eine Vorschau verbundener alternativer Realitäten.","REALITIES AT A GLANCE":"REALITÄTEN IM ÜBERBLICK","Compare Worlds":"Welten vergleichen","Illustrative sample metrics — not predictions.":"Beispielwerte zur Veranschaulichung, keine Vorhersagen.","YOUR PERSONAL MULTIVERSE":"DEIN PERSÖNLICHES MULTIVERSUM",
      "Return to a reality you saved and continue exploring its possibilities.":"Kehre zu einer gespeicherten Realität zurück und erkunde ihre Möglichkeiten weiter.","Your multiverse is waiting.":"Dein Multiversum wartet.","Create a world ↗":"Welt erstellen ↗","Compare worlds ↗":"Welten vergleichen ↗","← Explore":"← Entdecken",
      "WORLD EXPERIENCE":"WELT ERLEBEN","← Multiverse":"← Multiversum","NO WORLD SELECTED":"KEINE WELT AUSGEWÄHLT","Your next reality starts with a question.":"Deine nächste Realität beginnt mit einer Frage.","Explore the multiverse ↗":"Multiversum entdecken ↗",
      "YOUR WORLD AT A GLANCE":"DEINE WELT IM ÜBERBLICK","Reality overview":"Realitätsübersicht","＋ Save world":"＋ Welt speichern","Opportunity":"Chance","Risk to watch":"Zu beachtendes Risiko","Scenario confidence":"Szenarioeinschätzung","POSSIBLE DEVELOPMENT":"MÖGLICHE ENTWICKLUNG","Your timeline":"Dein Zeitstrahl","WORLD EVENT ENGINE":"WELTEREIGNIS-ENGINE","What happens next?":"Was passiert als Nächstes?","✧ Generate event":"✧ Ereignis erzeugen",
      "THE NEXT CHAPTER":"DAS NÄCHSTE KAPITEL","Your world is ready to explore":"Deine Welt kann erkundet werden","MULTIVERSE ANALYTICS":"MULTIVERSUM-ANALYSE","World Comparison":"Weltenvergleich","FIRST REALITY":"ERSTE REALITÄT","SECOND REALITY":"ZWEITE REALITÄT","Two saved worlds are needed":"Zwei gespeicherte Welten erforderlich","Create another world ↗":"Weitere Welt erstellen ↗","Where the realities diverge":"Wo sich die Realitäten trennen","OPPORTUNITY":"CHANCE","RISK":"RISIKO","DECISIONS":"ENTSCHEIDUNGEN","EVENTS":"EREIGNISSE","BRANCH ORIGIN":"URSPRUNG DES ZWEIGS","EVENT & DECISION TIMELINE":"EREIGNIS- UND ENTSCHEIDUNGSZEITSTRAHL","Language":"Sprache",
      "Not specified in this scenario.":"In diesem Szenario nicht angegeben.",
      "Not specified":"Nicht angegeben",
      "NEW REALITY":"NEUE REALITÄT",
      "NEW EVENT":"NEUES EREIGNIS",
      "SAVED":"GESPEICHERT",
      "World and its decisions saved on this device.":"Welt und Entscheidungen wurden auf diesem Gerät gespeichert.",
      "Could not save this world on this device.":"Diese Welt konnte nicht auf diesem Gerät gespeichert werden.",
      "Analyzing your decision…":"Deine Entscheidung wird analysiert…",
      "Try again":"Erneut versuchen",
      "Your decision has shaped this world.":"Deine Entscheidung hat diese Welt geprägt.",
      "Creating parallel reality…":"Parallele Realität wird erstellt…",
      "Parallel world created. Opening its timeline…":"Parallelwelt erstellt. Zeitstrahl wird geöffnet…",
      "Write your decision first.":"Schreibe zuerst deine Entscheidung.",
      "Generating…":"Wird erstellt…",
      "Generate event":"Ereignis erzeugen",
      "Decision recorded":"Entscheidung gespeichert",
      "You decide":"Du entscheidest",
      "POSSIBLE RESPONSES":"MÖGLICHE ANTWORTEN",
      "WHY IT HAPPENED":"WARUM ES PASSIERT IST",
      "WHAT IS AT STAKE":"WAS AUF DEM SPIEL STEHT",
      "TRADE-OFF: ":"ABWÄGUNG: ",
      "OPTION ":"OPTION ",
      "WORLD ":"WELT ",
      "PARALLEL REALITY":"PARALLELE REALITÄT",
      "Untitled world":"Unbenannte Welt",
      "No summary available.":"Keine Zusammenfassung verfügbar.",
      "Alternative response":"Alternative Antwort",
      "No recorded choice":"Keine Entscheidung gespeichert",
      "No saved event history for this world yet.":"Für diese Welt ist noch kein Ereignisverlauf gespeichert.",
      "RECORDED DECISIONS":"GESPEICHERTE ENTSCHEIDUNGEN",
      "SAVED REALITY":"GESPEICHERTE REALITÄT",
      "EVENT ":"EREIGNIS "
    },
    fr: {
      "Explore Worlds":"Explorer les mondes","My Worlds":"Mes mondes","Compare":"Comparer","Get Started ↗":"Commencer ↗","Home":"Accueil","Timeline":"Chronologie","Explore":"Explorer",
      "YOUR MULTIVERSE STARTS HERE":"TON MULTIVERS COMMENCE ICI","One question.":"Une question.","Infinite possibilities.":"Des possibilités infinies.","Explore alternative realities, discover unexpected outcomes, and create a universe of your own.":"Explore des réalités alternatives, découvre des résultats inattendus et crée ton propre univers.",
      "What if...":"Et si…","REALISTIC":"RÉALISTE","CREATIVE":"CRÉATIF","HYBRID":"HYBRIDE","Explore beyond the possible":"Au-delà du possible","MULTIVERSE GENERATED":"MULTIVERS GÉNÉRÉ","Your alternate realities":"Tes réalités alternatives","Choose a path to branch into another reality.":"Choisis une voie pour accéder à une autre réalité.","Close ✕":"Fermer ✕",
      "Five gateways. Endless directions.":"Cinq portes. Des possibilités infinies.","LIFE WORLD":"MONDE DE LA VIE","Real choices. New paths.":"De vrais choix. De nouvelles voies.","HISTORY WORLD":"MONDE DE L’HISTOIRE","Rewrite the past.":"Réécris le passé.","INFINITE WORLD":"MONDE INFINI","Beyond all limits.":"Sans aucune limite.","FUTURE WORLD":"MONDE DU FUTUR","Tomorrow, today.":"Demain, dès aujourd’hui.","BUSINESS WORLD":"MONDE DES AFFAIRES","Explore new strategies.":"Explore de nouvelles stratégies.",
      "YOUR PERSONAL MAP":"TA CARTE PERSONNELLE","My Multiverse":"Mon multivers","A preview of connected alternative realities.":"Un aperçu de réalités alternatives connectées.","REALITIES AT A GLANCE":"APERÇU DES RÉALITÉS","Compare Worlds":"Comparer les mondes","Illustrative sample metrics — not predictions.":"Indicateurs illustratifs, pas des prédictions.","YOUR PERSONAL MULTIVERSE":"TON MULTIVERS PERSONNEL",
      "Return to a reality you saved and continue exploring its possibilities.":"Retourne à une réalité enregistrée et continue d’explorer ses possibilités.","Your multiverse is waiting.":"Ton multivers t’attend.","Create a world ↗":"Créer un monde ↗","Compare worlds ↗":"Comparer les mondes ↗","← Explore":"← Explorer",
      "WORLD EXPERIENCE":"EXPÉRIENCE DU MONDE","← Multiverse":"← Multivers","NO WORLD SELECTED":"AUCUN MONDE SÉLECTIONNÉ","Your next reality starts with a question.":"Ta prochaine réalité commence par une question.","Explore the multiverse ↗":"Explorer le multivers ↗",
      "YOUR WORLD AT A GLANCE":"TON MONDE EN UN COUP D’ŒIL","Reality overview":"Aperçu de la réalité","＋ Save world":"＋ Enregistrer le monde","Opportunity":"Opportunité","Risk to watch":"Risque à surveiller","Scenario confidence":"Fiabilité du scénario","POSSIBLE DEVELOPMENT":"ÉVOLUTION POSSIBLE","Your timeline":"Ta chronologie","WORLD EVENT ENGINE":"MOTEUR D’ÉVÉNEMENTS","What happens next?":"Que se passe-t-il ensuite ?","✧ Generate event":"✧ Générer un événement",
      "THE NEXT CHAPTER":"LE PROCHAIN CHAPITRE","Your world is ready to explore":"Ton monde est prêt à être exploré","MULTIVERSE ANALYTICS":"ANALYSE DU MULTIVERS","World Comparison":"Comparaison des mondes","FIRST REALITY":"PREMIÈRE RÉALITÉ","SECOND REALITY":"DEUXIÈME RÉALITÉ","Two saved worlds are needed":"Deux mondes enregistrés sont nécessaires","Create another world ↗":"Créer un autre monde ↗","Where the realities diverge":"Où les réalités divergent","OPPORTUNITY":"OPPORTUNITÉ","RISK":"RISQUE","DECISIONS":"DÉCISIONS","EVENTS":"ÉVÉNEMENTS","BRANCH ORIGIN":"ORIGINE DE LA BRANCHE","EVENT & DECISION TIMELINE":"CHRONOLOGIE DES ÉVÉNEMENTS ET DÉCISIONS","Language":"Langue",
      "Not specified in this scenario.":"Non précisé dans ce scénario.",
      "Not specified":"Non précisé",
      "NEW REALITY":"NOUVELLE RÉALITÉ",
      "NEW EVENT":"NOUVEL ÉVÉNEMENT",
      "SAVED":"ENREGISTRÉ",
      "World and its decisions saved on this device.":"Le monde et ses décisions ont été enregistrés sur cet appareil.",
      "Could not save this world on this device.":"Impossible d’enregistrer ce monde sur cet appareil.",
      "Analyzing your decision…":"Analyse de ta décision…",
      "Try again":"Réessayer",
      "Your decision has shaped this world.":"Ta décision a façonné ce monde.",
      "Creating parallel reality…":"Création d’une réalité parallèle…",
      "Parallel world created. Opening its timeline…":"Monde parallèle créé. Ouverture de sa chronologie…",
      "Write your decision first.":"Écris d’abord ta décision.",
      "Generating…":"Génération…",
      "Generate event":"Générer un événement",
      "Decision recorded":"Décision enregistrée",
      "You decide":"À toi de décider",
      "POSSIBLE RESPONSES":"RÉPONSES POSSIBLES",
      "WHY IT HAPPENED":"POURQUOI C’EST ARRIVÉ",
      "WHAT IS AT STAKE":"CE QUI EST EN JEU",
      "TRADE-OFF: ":"COMPROMIS : ",
      "OPTION ":"OPTION ",
      "WORLD ":"MONDE ",
      "PARALLEL REALITY":"RÉALITÉ PARALLÈLE",
      "Untitled world":"Monde sans titre",
      "No summary available.":"Aucun résumé disponible.",
      "Alternative response":"Réponse alternative",
      "No recorded choice":"Aucun choix enregistré",
      "No saved event history for this world yet.":"Aucun historique d’événements n’est encore enregistré pour ce monde.",
      "RECORDED DECISIONS":"DÉCISIONS ENREGISTRÉES",
      "SAVED REALITY":"RÉALITÉ ENREGISTRÉE",
      "EVENT ":"ÉVÉNEMENT "
    }
  };
  // Complete translations for labels rendered dynamically by saved-world and comparison views.
  Object.assign(T.ru, {
    "SAVED WORLD":"СОХРАНЁННЫЙ МИР","SAVED WORLDS":"СОХРАНЁННЫЕ МИРЫ","Open world ↗":"Открыть мир ↗","Remove":"Удалить",
    " · Parallel":" · Параллельный","BRANCH FROM · ":"ВЕТВЬ ОТ · ","YEAR 1 · ":"ГОД 1 · ",
    "Where the realities diverge":"Где реальности расходятся","First shared event: ":"Первое общее событие: ",
    "Recorded outcomes: ":"Зафиксированные результаты: "," versus ":" против ",
    "These realities are linked. The parallel branch split from ":"Эти реальности связаны. Параллельная ветвь отделилась от ",
    " at event ":" в событии ","No shared event identifier was found. These realities may have been created independently.":"Общий идентификатор события не найден. Возможно, эти реальности созданы независимо.",
    "No saved event history for this world yet.":"Для этого мира пока нет сохранённой истории событий."
  });
  Object.assign(T.es, {
    "SAVED WORLD":"MUNDO GUARDADO","SAVED WORLDS":"MUNDOS GUARDADOS","Open world ↗":"Abrir mundo ↗","Remove":"Eliminar",
    " · Parallel":" · Paralelo","BRANCH FROM · ":"RAMA DESDE · ","YEAR 1 · ":"AÑO 1 · ",
    "Where the realities diverge":"Dónde divergen las realidades","First shared event: ":"Primer evento compartido: ",
    "Recorded outcomes: ":"Resultados registrados: "," versus ":" frente a ",
    "These realities are linked. The parallel branch split from ":"Estas realidades están conectadas. La rama paralela se separó de ",
    " at event ":" en el evento ","No shared event identifier was found. These realities may have been created independently.":"No se encontró un identificador de evento compartido. Es posible que estas realidades se hayan creado de forma independiente.",
    "No saved event history for this world yet.":"Todavía no hay historial de eventos guardado para este mundo."
  });
  Object.assign(T.zh, {
    "SAVED WORLD":"已保存世界","SAVED WORLDS":"已保存世界","Open world ↗":"打开世界 ↗","Remove":"删除",
    " · Parallel":" · 平行世界","BRANCH FROM · ":"分支来源 · ","YEAR 1 · ":"第 1 年 · ",
    "Where the realities diverge":"现实分歧点","First shared event: ":"首个共同事件：",
    "Recorded outcomes: ":"已记录结果："," versus ":" 对比 ",
    "These realities are linked. The parallel branch split from ":"这些现实彼此关联。平行分支源自 ",
    " at event ":"，事件：","No shared event identifier was found. These realities may have been created independently.":"未找到共同事件标识。这些现实可能是独立创建的。",
    "No saved event history for this world yet.":"这个世界尚无已保存的事件记录。"
  });
  Object.assign(T.de, {
    "SAVED WORLD":"GESPEICHERTE WELT","SAVED WORLDS":"GESPEICHERTE WELTEN","Open world ↗":"Welt öffnen ↗","Remove":"Entfernen",
    " · Parallel":" · Parallel","BRANCH FROM · ":"ABZWEIGUNG VON · ","YEAR 1 · ":"JAHR 1 · ",
    "Where the realities diverge":"Wo die Realitäten auseinandergehen","First shared event: ":"Erstes gemeinsames Ereignis: ",
    "Recorded outcomes: ":"Aufgezeichnete Ergebnisse: "," versus ":" gegenüber ",
    "These realities are linked. The parallel branch split from ":"Diese Realitäten sind verbunden. Der Parallelzweig zweigte ab von ",
    " at event ":" beim Ereignis ","No shared event identifier was found. These realities may have been created independently.":"Es wurde keine gemeinsame Ereigniskennung gefunden. Diese Realitäten wurden möglicherweise unabhängig voneinander erstellt.",
    "No saved event history for this world yet.":"Für diese Welt ist noch kein Ereignisverlauf gespeichert."
  });
  Object.assign(T.fr, {
    "SAVED WORLD":"MONDE ENREGISTRÉ","SAVED WORLDS":"MONDES ENREGISTRÉS","Open world ↗":"Ouvrir le monde ↗","Remove":"Supprimer",
    " · Parallel":" · Parallèle","BRANCH FROM · ":"BRANCHE ISSUE DE · ","YEAR 1 · ":"ANNÉE 1 · ",
    "Where the realities diverge":"Où les réalités divergent","First shared event: ":"Premier événement commun : ",
    "Recorded outcomes: ":"Résultats enregistrés : "," versus ":" contre ",
    "These realities are linked. The parallel branch split from ":"Ces réalités sont liées. La branche parallèle s’est séparée de ",
    " at event ":" lors de l’événement ","No shared event identifier was found. These realities may have been created independently.":"Aucun identifiant d’événement commun n’a été trouvé. Ces réalités ont peut-être été créées indépendamment.",
    "No saved event history for this world yet.":"Aucun historique d’événements n’est encore enregistré pour ce monde."
  });


  // Account page translations (shared language preference across the site).
  Object.assign(T.ru, {"Language":"Язык","← Explore":"← К исследованию","YOUR PERSONAL MULTIVERSE":"ТВОЯ ЛИЧНАЯ МУЛЬТИВСЕЛЕННАЯ","Your Account — WHAT IF WORLD":"Аккаунт — WHAT IF WORLD","Your Account":"Твой аккаунт","Your":"Твой","Account":"Аккаунт","Create an account to keep your worlds connected to you.":"Создай аккаунт, чтобы твои миры были доступны на всех устройствах.","Sign in":"Войти","Create account":"Создать аккаунт","Email":"Электронная почта","Password":"Пароль","At least 8 characters":"Не менее 8 символов","you@example.com":"you@example.com","Display name (optional)":"Имя (необязательно)","Your name":"Твоё имя","Forgot password?":"Забыли пароль?","Your worlds are private to your account. Never share your password or secret keys.":"Твои миры доступны только тебе. Никому не сообщай пароль и секретные ключи.","Your account is ready. When cloud storage is configured, your saved worlds and event history can sync across your devices.":"Аккаунт готов. Сохранённые миры и история событий синхронизируются между устройствами при подключённом облачном хранилище.","Sign out":"Выйти","Go to My Worlds ↗":"Перейти к моим мирам ↗","WHAT IF WORLD · Explore Every Possibility":"WHAT IF WORLD · Исследуй все возможности","Create account ↗":"Создать аккаунт ↗","Sign in ↗":"Войти ↗","Update password ↗":"Обновить пароль ↗","Enter your new password":"Введите новый пароль","Enter a new password to finish account recovery.":"Введите новый пароль, чтобы завершить восстановление аккаунта.","Password updated. You can now sign in with your new password.":"Пароль обновлён. Теперь можно войти с новым паролем.","Account created. You are signed in.":"Аккаунт создан. Вы вошли в систему.","Registration started. Check your email and confirm your address before signing in.":"Регистрация началась. Проверьте почту и подтвердите адрес перед входом.","You are signed in.":"Вы вошли в систему.","Creating your account…":"Создаём аккаунт…","Signing in…":"Выполняется вход…","If this email is registered, a password reset link will be sent.":"Если этот адрес зарегистрирован, на него будет отправлена ссылка для сброса пароля.","Enter your email address first.":"Сначала введите адрес электронной почты.","Could not request a password reset.":"Не удалось запросить сброс пароля.","You have signed out.":"Вы вышли из системы.","The account library could not load. Refresh the page and try again.":"Не удалось загрузить библиотеку аккаунтов. Обновите страницу и попробуйте снова.","Account service is not configured yet.":"Сервис аккаунтов ещё не настроен.","Could not connect to the account service.":"Не удалось подключиться к сервису аккаунтов.","Something went wrong. Please try again.":"Что-то пошло не так. Попробуйте ещё раз.","Your account":"Ваш аккаунт"});
  Object.assign(T.es, {"Language":"Idioma","← Explore":"← Explorar","YOUR PERSONAL MULTIVERSE":"TU MULTIVERSO PERSONAL","Your Account — WHAT IF WORLD":"Tu cuenta — WHAT IF WORLD","Your Account":"Tu cuenta","Your":"Tu","Account":"Cuenta","Create an account to keep your worlds connected to you.":"Crea una cuenta para tener tus mundos siempre contigo.","Sign in":"Iniciar sesión","Create account":"Crear cuenta","Email":"Correo electrónico","Password":"Contraseña","At least 8 characters":"Al menos 8 caracteres","Display name (optional)":"Nombre para mostrar (opcional)","Your name":"Tu nombre","Forgot password?":"¿Olvidaste tu contraseña?","Your worlds are private to your account. Never share your password or secret keys.":"Tus mundos son privados. Nunca compartas tu contraseña ni claves secretas.","Your account is ready. When cloud storage is configured, your saved worlds and event history can sync across your devices.":"Tu cuenta está lista. Tus mundos e historial podrán sincronizarse entre dispositivos cuando el almacenamiento en la nube esté configurado.","Sign out":"Cerrar sesión","Go to My Worlds ↗":"Ir a Mis mundos ↗","WHAT IF WORLD · Explore Every Possibility":"WHAT IF WORLD · Explora todas las posibilidades","Create account ↗":"Crear cuenta ↗","Sign in ↗":"Iniciar sesión ↗","Update password ↗":"Actualizar contraseña ↗","Enter your new password":"Introduce tu nueva contraseña","Enter a new password to finish account recovery.":"Introduce una nueva contraseña para terminar la recuperación.","Password updated. You can now sign in with your new password.":"Contraseña actualizada. Ya puedes iniciar sesión.","Account created. You are signed in.":"Cuenta creada. Has iniciado sesión.","Registration started. Check your email and confirm your address before signing in.":"Registro iniciado. Revisa tu correo y confirma tu dirección antes de iniciar sesión.","You are signed in.":"Has iniciado sesión.","Creating your account…":"Creando tu cuenta…","Signing in…":"Iniciando sesión…","If this email is registered, a password reset link will be sent.":"Si este correo está registrado, recibirás un enlace para restablecer la contraseña.","Enter your email address first.":"Introduce primero tu correo electrónico.","Could not request a password reset.":"No se pudo solicitar el restablecimiento.","You have signed out.":"Has cerrado sesión.","The account library could not load. Refresh the page and try again.":"No se pudo cargar la biblioteca de cuentas. Actualiza la página e inténtalo de nuevo.","Account service is not configured yet.":"El servicio de cuentas aún no está configurado.","Could not connect to the account service.":"No se pudo conectar con el servicio de cuentas.","Something went wrong. Please try again.":"Algo salió mal. Inténtalo de nuevo.","Your account":"Tu cuenta"});
  Object.assign(T.zh, {"Language":"语言","← Explore":"← 返回探索","YOUR PERSONAL MULTIVERSE":"你的个人多元宇宙","Your Account — WHAT IF WORLD":"你的账户 — WHAT IF WORLD","Your Account":"你的账户","Your":"你的","Account":"账户","Create an account to keep your worlds connected to you.":"创建账户，让你的世界始终与你相连。","Sign in":"登录","Create account":"创建账户","Email":"电子邮箱","Password":"密码","At least 8 characters":"至少 8 个字符","Display name (optional)":"显示名称（选填）","Your name":"你的名字","Forgot password?":"忘记密码？","Your worlds are private to your account. Never share your password or secret keys.":"你的世界仅对你的账户开放。请勿分享密码或密钥。","Your account is ready. When cloud storage is configured, your saved worlds and event history can sync across your devices.":"账户已准备就绪。配置云存储后，保存的世界和事件记录即可在设备间同步。","Sign out":"退出登录","Go to My Worlds ↗":"前往我的世界 ↗","WHAT IF WORLD · Explore Every Possibility":"WHAT IF WORLD · 探索所有可能","Create account ↗":"创建账户 ↗","Sign in ↗":"登录 ↗","Update password ↗":"更新密码 ↗","Enter your new password":"输入新密码","Enter a new password to finish account recovery.":"请输入新密码以完成账户恢复。","Password updated. You can now sign in with your new password.":"密码已更新。现在可以使用新密码登录。","Account created. You are signed in.":"账户已创建并登录。","Registration started. Check your email and confirm your address before signing in.":"注册已开始。请检查邮箱并确认地址后再登录。","You are signed in.":"登录成功。","Creating your account…":"正在创建账户…","Signing in…":"正在登录…","If this email is registered, a password reset link will be sent.":"如果该邮箱已注册，我们将发送密码重置链接。","Enter your email address first.":"请先输入电子邮箱。","Could not request a password reset.":"无法请求重置密码。","You have signed out.":"已退出登录。","The account library could not load. Refresh the page and try again.":"无法加载账户库。请刷新页面后重试。","Account service is not configured yet.":"账户服务尚未配置。","Could not connect to the account service.":"无法连接到账户服务。","Something went wrong. Please try again.":"出现问题，请重试。","Your account":"你的账户"});
  Object.assign(T.de, {"Language":"Sprache","← Explore":"← Erkunden","YOUR PERSONAL MULTIVERSE":"DEIN PERSÖNLICHES MULTIVERSUM","Your Account — WHAT IF WORLD":"Dein Konto — WHAT IF WORLD","Your Account":"Dein Konto","Your":"Dein","Account":"Konto","Create an account to keep your worlds connected to you.":"Erstelle ein Konto, damit deine Welten mit dir verbunden bleiben.","Sign in":"Anmelden","Create account":"Konto erstellen","Email":"E-Mail","Password":"Passwort","At least 8 characters":"Mindestens 8 Zeichen","Display name (optional)":"Anzeigename (optional)","Your name":"Dein Name","Forgot password?":"Passwort vergessen?","Your worlds are private to your account. Never share your password or secret keys.":"Deine Welten sind privat. Teile niemals dein Passwort oder geheime Schlüssel.","Your account is ready. When cloud storage is configured, your saved worlds and event history can sync across your devices.":"Dein Konto ist bereit. Sobald der Cloud-Speicher eingerichtet ist, werden deine Welten und Ereignisse auf deinen Geräten synchronisiert.","Sign out":"Abmelden","Go to My Worlds ↗":"Zu meinen Welten ↗","WHAT IF WORLD · Explore Every Possibility":"WHAT IF WORLD · Entdecke alle Möglichkeiten","Create account ↗":"Konto erstellen ↗","Sign in ↗":"Anmelden ↗","Update password ↗":"Passwort aktualisieren ↗","Enter your new password":"Gib dein neues Passwort ein","Enter a new password to finish account recovery.":"Gib ein neues Passwort ein, um die Kontowiederherstellung abzuschließen.","Password updated. You can now sign in with your new password.":"Passwort aktualisiert. Du kannst dich jetzt anmelden.","Account created. You are signed in.":"Konto erstellt. Du bist angemeldet.","Registration started. Check your email and confirm your address before signing in.":"Registrierung gestartet. Prüfe deine E-Mails und bestätige deine Adresse vor der Anmeldung.","You are signed in.":"Du bist angemeldet.","Creating your account…":"Konto wird erstellt…","Signing in…":"Anmeldung läuft…","If this email is registered, a password reset link will be sent.":"Falls diese E-Mail registriert ist, wird ein Link zum Zurücksetzen gesendet.","Enter your email address first.":"Gib zuerst deine E-Mail-Adresse ein.","Could not request a password reset.":"Passwortzurücksetzung konnte nicht angefordert werden.","You have signed out.":"Du hast dich abgemeldet.","The account library could not load. Refresh the page and try again.":"Die Kontobibliothek konnte nicht geladen werden. Aktualisiere die Seite und versuche es erneut.","Account service is not configured yet.":"Der Kontodienst ist noch nicht eingerichtet.","Could not connect to the account service.":"Verbindung zum Kontodienst fehlgeschlagen.","Something went wrong. Please try again.":"Etwas ist schiefgelaufen. Bitte versuche es erneut.","Your account":"Dein Konto"});
  Object.assign(T.fr, {"Language":"Langue","← Explore":"← Explorer","YOUR PERSONAL MULTIVERSE":"TON MULTIVERS PERSONNEL","Your Account — WHAT IF WORLD":"Ton compte — WHAT IF WORLD","Your Account":"Ton compte","Your":"Ton","Account":"Compte","Create an account to keep your worlds connected to you.":"Crée un compte pour retrouver tes mondes sur tous tes appareils.","Sign in":"Se connecter","Create account":"Créer un compte","Email":"E-mail","Password":"Mot de passe","At least 8 characters":"Au moins 8 caractères","Display name (optional)":"Nom affiché (facultatif)","Your name":"Ton nom","Forgot password?":"Mot de passe oublié ?","Your worlds are private to your account. Never share your password or secret keys.":"Tes mondes sont privés. Ne partage jamais ton mot de passe ni tes clés secrètes.","Your account is ready. When cloud storage is configured, your saved worlds and event history can sync across your devices.":"Ton compte est prêt. Une fois le stockage cloud configuré, tes mondes et leur historique pourront se synchroniser entre tes appareils.","Sign out":"Se déconnecter","Go to My Worlds ↗":"Voir mes mondes ↗","WHAT IF WORLD · Explore Every Possibility":"WHAT IF WORLD · Explore toutes les possibilités","Create account ↗":"Créer un compte ↗","Sign in ↗":"Se connecter ↗","Update password ↗":"Mettre à jour le mot de passe ↗","Enter your new password":"Saisis ton nouveau mot de passe","Enter a new password to finish account recovery.":"Saisis un nouveau mot de passe pour terminer la récupération du compte.","Password updated. You can now sign in with your new password.":"Mot de passe mis à jour. Tu peux maintenant te connecter.","Account created. You are signed in.":"Compte créé. Tu es connecté.","Registration started. Check your email and confirm your address before signing in.":"Inscription commencée. Vérifie tes e-mails et confirme ton adresse avant de te connecter.","You are signed in.":"Tu es connecté.","Creating your account…":"Création du compte…","Signing in…":"Connexion…","If this email is registered, a password reset link will be sent.":"Si cette adresse est enregistrée, un lien de réinitialisation sera envoyé.","Enter your email address first.":"Saisis d’abord ton adresse e-mail.","Could not request a password reset.":"Impossible de demander la réinitialisation du mot de passe.","You have signed out.":"Tu es déconnecté.","The account library could not load. Refresh the page and try again.":"La bibliothèque de comptes n’a pas pu se charger. Actualise la page et réessaie.","Account service is not configured yet.":"Le service de compte n’est pas encore configuré.","Could not connect to the account service.":"Impossible de se connecter au service de compte.","Something went wrong. Please try again.":"Une erreur s’est produite. Réessaie.","Your account":"Ton compte"});

  const current = () => {
    const requested = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(requested)) {
      localStorage.setItem(STORAGE_KEY, requested);
      return requested;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
    return "en"; // English remains the first-visit default.
  };
  let language = current();
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  const normalize = s => String(s || "").replace(/\s+/g, " ").trim();
  function translateText(node) {
    if (!node || !node.nodeValue) return;
    const parent = node.parentElement;
    if (!parent || parent.closest("script,style,textarea,pre,code,[data-no-translate]")) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const base = originals.get(node);
    const original = normalize(base);
    const translated = language === "en" ? original : (T[language] && T[language][original]);
    if (translated) {
      const leading = base.match(/^\s*/)?.[0] || "";
      const trailing = base.match(/\s*$/)?.[0] || "";
      node.nodeValue = leading + translated + trailing;
    }
  }
  function walk(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node; while ((node = walker.nextNode())) translateText(node);
    if (root.nodeType === 1) {
      ["placeholder","aria-label","title"].forEach(attr => {
        if (root.hasAttribute(attr)) {
          let saved = attrOriginals.get(root);
          if (!saved) { saved = {}; attrOriginals.set(root, saved); }
          if (!(attr in saved)) saved[attr] = root.getAttribute(attr);
          const val = normalize(saved[attr]);
          const translated = language === "en" ? val : T[language]?.[val];
          if (translated) root.setAttribute(attr, translated);
        }
      });
    }
  }
  function apply() {
    document.documentElement.lang = language;
    walk(document.body);
    if (!window.__wiwBaseTitle) window.__wiwBaseTitle = document.title;
    const title = normalize(window.__wiwBaseTitle);
    const translatedTitle = language === "en" ? title : T[language]?.[title];
    if (translatedTitle) document.title = translatedTitle;
    const selector = document.getElementById("wiw-language");
    if (selector) selector.value = language;
  }
  function addSelector() {
    const header = document.querySelector("header");
    if (!header || document.getElementById("wiw-language")) return;
    const select = document.createElement("select");
    select.id = "wiw-language"; select.setAttribute("aria-label", "Language"); select.title = "Language";
    select.style.cssText = "margin-left:12px;max-width:122px;padding:8px 10px;border:1px solid #51477f;border-radius:12px;background:#11152e;color:#f7f8ff;font:600 12px system-ui;cursor:pointer";
    LANGS.forEach(code => { const option = document.createElement("option"); option.value = code; option.textContent = LABELS[code]; select.appendChild(option); });
    select.value = language;
    select.addEventListener("change", () => { language = select.value; localStorage.setItem(STORAGE_KEY, language); apply(); });
    header.appendChild(select);
  }
  function boot() { addSelector(); apply(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  const observer = new MutationObserver(records => records.forEach(record => {
    record.addedNodes.forEach(node => { if (node.nodeType === 3) translateText(node); else if (node.nodeType === 1) walk(node); });
  }));
  observer.observe(document.documentElement, { childList:true, subtree:true });
  window.WIW_I18N = { getLanguage: () => language, translate: key => language === "en" ? key : (T[language]?.[normalize(key)] || key), setLanguage: code => { if (LANGS.includes(code)) { language=code; localStorage.setItem(STORAGE_KEY,code); apply(); } } };
})();