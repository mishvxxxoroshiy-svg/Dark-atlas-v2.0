import type { Article } from "./types";

/**
 * Starter archive: substantive essays on real research topics.
 * Facts are sourced; demo/sample entries would be marked with a demo tag
 * (none are needed yet — all four are real, sourced topics).
 */
export const ARTICLES: Article[] = [
  {
    id: "art-verification",
    slug: "how-to-verify-a-historical-claim",
    category: "human-mind",
    date: "2024-11-02",
    readMinutes: 9,
    tags: ["методология", "источники", "скепсис"],
    title: {
      ru: "Как проверять историческое утверждение: протокол из шести шагов",
      en: "How to verify a historical claim: a six-step protocol",
    },
    excerpt: {
      ru: "Прежде чем назвать событие загадкой, нужно доказать, что оно произошло. Практический протокол проверки утверждений — от первоисточника до независимой репликации.",
      en: "Before calling an event a mystery, prove it happened. A practical verification protocol, from primary source to independent replication.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Почему большинство «загадок» умирает на первом шаге", en: "Why most 'mysteries' die at step one" },
      },
      {
        kind: "p",
        text: {
          ru: "Исследовательская практика показывает: значительная часть громких необъяснённых случаев не проходит базовую проверку существования. Событие пересказывается десятками изданий, но первоисточник — рапорт, протокол, запись прибора — либо отсутствует, либо говорит о другом. Поэтому первый шаг протокола всегда один: найти документ, а не пересказ.",
          en: "Practice shows many celebrated unexplained cases fail the existence test. An event is retold by dozens of outlets while the primary source — a report, protocol, instrument log — is missing or says something else. Step one is always the same: find the document, not the retelling.",
        },
      },
      {
        kind: "h",
        text: { ru: "Шесть шагов", en: "The six steps" },
      },
      {
        kind: "p",
        text: {
          ru: "1. Первоисточник. Найдите документ максимальной близости к событию: рапорт, протокол вскрытия, журнал приборов. 2. Цепочка владения. Кто и где хранил документ; были ли перерывы, копии, реставрации. 3. Независимость. Подтверждает ли событие источник, не связанный с первым. 4. Репликация. Если claim физический — можно ли его воспроизвести или наблюдать снова. 5. Альтернативы. Какое скучное объяснение покрывает те же факты. 6. Статус. Присвойте уровень: подтверждено, документально, спорно, не проверено — и не поднимайте его без новых данных.",
          en: "1. Primary source. Find the document closest to the event: a report, autopsy protocol, instrument log. 2. Chain of custody. Who kept it; were there gaps, copies, restorations. 3. Independence. Does an unrelated source confirm it. 4. Replication. For physical claims, can it be reproduced or observed again. 5. Alternatives. Which boring explanation covers the same facts. 6. Status. Assign a level: confirmed, documented, disputed, unverified — and never raise it without new data.",
        },
      },
      {
        kind: "h",
        text: { ru: "Кейс: карта Винланда", en: "Case: the Vinland Map" },
      },
      {
        kind: "p",
        text: {
          ru: "Полвека карта «предшествовала Колумбу» в каталоге Йельского университета. Анализ чернил 2021 года показал анатаз-пигмент XX века — и библиотека официально признала подделку. Урок: статус артефакта определяется химией и цепочкой владения, а не авторитетом хранителя.",
          en: "For half a century the map 'predated Columbus' in Yale's catalogue. A 2021 ink analysis found a 20th-century anatase pigment, and the library officially declared it fake. The lesson: an artifact's status is set by chemistry and custody, not by the keeper's authority.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-vinland-map"],
    sources: [
      {
        label: "Yale News — Vinland Map analysis conclusion (2021)",
        url: "https://news.yale.edu/2021/09/01/analysis-unlocks-vinland-map-mystery",
      },
    ],
  },
  {
    id: "art-tunguska",
    slug: "tunguska-a-century-of-hypotheses",
    category: "unknown",
    date: "2024-11-16",
    readMinutes: 11,
    tags: ["Тунгуска", "астроблемы", "научный метод"],
    title: {
      ru: "Тунгуска: столетие гипотез без кратера",
      en: "Tunguska: a century of hypotheses without a crater",
    },
    excerpt: {
      ru: "Взрыв 1908 года повалил лес на площади Большого Лондона, но не оставил воронки. Что известно документально и почему версии — от кометы до инопланетян — так неравноценны.",
      en: "The 1908 blast flattened forest the size of London but left no crater. What is documented, and why hypotheses from comet to aliens are not equal.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Что зафиксировано", en: "What is recorded" },
      },
      {
        kind: "p",
        text: {
          ru: "30 июня 1908 года в бассейне Подкаменной Тунгуски произошёл воздушный взрыв мощностью, по современным оценкам, 3–15 мегатонн. Сейсмографы по всему миру записали колебания; барографы зафиксировали волну, дважды обогнувшую планету. Эпицентр выжег и повалил около 80 млн деревьев веером от центра. Люди под наблюдением учёных не пострадали — регион был почти необитаем.",
          en: "On 30 June 1908 an air burst of 3–15 megatons (modern estimates) occurred over the Podkamennaya Tunguska basin. Seismographs worldwide recorded tremors; barographs traced a wave circling the planet twice. Some 80 million trees were flattened radially. Instrumented casualties: none — the region was near-uninhabited.",
        },
      },
      {
        kind: "h",
        text: { ru: "Почему нет кратера", en: "Why there is no crater" },
      },
      {
        kind: "p",
        text: {
          ru: "Современные модели входят в противоречие с ожиданием кратера только на первый взгляд: для каменного тела диаметром 50–80 м характерен воздушный взрыв на высоте 5–10 км. Расчёты (Boslough & Crawford, Sandia, 1997–2008) воспроизвели вывал леса без удара о землю. Это не «загадка без решения», а редкий класс событий, для которых кратер не ожидается.",
          en: "Modern models resolve the apparent paradox: a 50–80 m stony body airbursts at 5–10 km altitude. Sandia supercomputer runs (Boslough & Crawford) reproduced the tree fall without ground impact. It is not an unsolved mystery but a rare event class where no crater is expected.",
        },
      },
      {
        kind: "h",
        text: { ru: "Иерархия версий", en: "Ranking the theories" },
      },
      {
        kind: "p",
        text: {
          ru: "Метеороид или фрагмент кометы — документировано моделированием и физикой. Геомагнитная интерпретация (Козырев и др.) — не подтверждена. Техногенная катастрофа НЛО — не имеет ни одного первоисточника. Платформа хранит такие различия явно: уровень достоверности указан у каждой версии, а не «в среднем по легенде».",
          en: "Meteoroid or comet fragment: supported by modelling and physics. Geomagnetic interpretations: unconfirmed. UFO engineering: no primary source at all. The platform stores these differences explicitly — each theory carries its own confidence level.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-tunguska"],
    sources: [
      {
        label: "OpenAlex — Tunguska airburst modelling",
        url: "https://api.openalex.org/works?search=tunguska%20airburst%20modeling",
      },
    ],
  },
  {
    id: "art-cult-control",
    slug: "anatomy-of-information-control",
    category: "human-mind",
    date: "2024-12-01",
    readMinutes: 8,
    tags: ["психология", "культив", "Джонстаун"],
    title: {
      ru: "Анатомия контроля информации: что общего у культов и замкнутых групп",
      en: "The anatomy of information control: cults and closed groups",
    },
    excerpt: {
      ru: "Джонстаун, «Третья волна» и другие задокументированные случаи показывают механику: изоляция, усталость, язык группы. Разбор по пунктам — без мистики о «злом гении».",
      en: "Jonestown, the Third Wave and other documented cases share mechanics: isolation, fatigue, in-group language. A breakdown without mysticism.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Не «слабые люди», а условия", en: "Not 'weak people' but conditions" },
      },
      {
        kind: "p",
        text: {
          ru: "Анализ документированных случаев показывает устойчивый набор условий: физическая изоляция от внешних источников информации, хроническая усталость и недосып, унифицированный язык с терминами «свой/чужой», постоянный дефицит времени на решение и публичные обязательства. Каждый элемент по отдельности переносим; вместе они устойчиво воспроизводят конформность — что и показали контролируемые эксперименты эпохи Милгрэма и Аша.",
          en: "Documented cases share a stable set: physical isolation from outside information, chronic fatigue and sleep loss, in-group language, constant time pressure and public commitment. Each element is survivable alone; together they reliably produce conformity, as Milgram- and Asch-era experiments showed.",
        },
      },
      {
        kind: "h",
        text: { ru: "Кейс Джонстауна", en: "Case: Jonestown" },
      },
      {
        kind: "p",
        text: {
          ru: "Поселение в Гайане отрезало участников от семьи, денег и прессы; аудиозапись последнего дня фиксирует, как административный порядок и страх перед внешней «травлей» подавляли сомнения большинства. Материалы Конгресса США и архив SDSU позволяют восстановить последовательность решений — это редкий случай, когда культовое событие задокументировано звуком и бумагой, а не пересказом.",
          en: "The Guyana settlement cut members off from family, money and press; the last-day tape records administrative order and fear of outside persecution overriding doubt. US congressional materials and the SDSU archive reconstruct the decision sequence — a rare cult case documented by sound and paper.",
        },
      },
    ],
    confidence: "confirmed",
    locationIds: ["loc-jonestown", "loc-third-wave"],
    sources: [
      {
        label: "Alternative Considerations of Jonestown (SDSU library)",
        url: "https://jonestown.sdsu.edu/",
      },
      {
        label: "OpenAlex — conformity and obedience research",
        url: "https://api.openalex.org/works?search=conformity%20obedience%20information%20control",
      },
    ],
  },
  {
    id: "art-nomad-archive",
    slug: "archives-of-the-steppe",
    category: "dark-history",
    date: "2024-12-14",
    readMinutes: 10,
    tags: ["Казахстан", "архивы", "историография"],
    title: {
      ru: "Архивы Степи: как реконструируют демографию кочевых обществ",
      en: "Archives of the Steppe: reconstructing nomad demography",
    },
    excerpt: {
      ru: "Кочевые общества оставили мало переписей — и много ведомственных отчётов. Как историки восстанавливают численность и потери на примере Казахстана начала XX века.",
      en: "Nomadic societies left few censuses and many departmental reports. How historians reconstruct numbers, using early-20th-century Kazakhstan.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Проблема источников", en: "The source problem" },
      },
      {
        kind: "p",
        text: {
          ru: "Кочевое население слабо охватывалось имперскими переписями: маршруты сезонных перекочёвок не совпадали с административными границами, а скотоводы уклонялись от учёта как от фискального инструмента. Поэтому базовыми источниками становятся не только переписи 1897/1926/1937/1939 гг., но и отчёты переселенческих управлений, военно-учётные книги и церковные метрики в оседлых анклавах.",
          en: "Nomadic populations were poorly covered by imperial censuses: seasonal migration routes ignored administrative borders, and herders avoided enumeration as a fiscal tool. So the base sources include not only the 1897/1926/1937/1939 censuses but also resettlement-office reports, military registers and parish books in settled enclaves.",
        },
      },
      {
        kind: "h",
        text: { ru: "Метод обратных проекций", en: "Inverse projection" },
      },
      {
        kind: "p",
        text: {
          ru: "Демографы восстанавливают потери через сравнение «ожидаемой» кривой роста (по переписи 1926 г. и рождаемости) с фактической переписью 1937–1939 гг. Расхождения между реконструкциями (от 1,1 до 1,5 млн прямых потерь) связаны с допущениями о миграции: сколько людей ушло в Китай, Монголию и Среднюю Азию и вернулось. Каждая оценка — это модель с опубликованными допущениями, которые можно и нужно проверять.",
          en: "Demographers compare an 'expected' growth curve (1926 census and fertility) with the 1937–1939 reality. Estimate ranges (1.1–1.5 million direct losses) turn on migration assumptions: how many left for China, Mongolia and Central Asia, and returned. Each figure is a model with published assumptions you can — and should — check.",
        },
      },
      {
        kind: "h",
        text: { ru: "Что это даёт атласу", en: "What this gives the atlas" },
      },
      {
        kind: "p",
        text: {
          ru: "Для DARK ATLAS это образец класса задач, где «загадка» — не событие, а отсутствие данных. Карточка Ашаршылыка на карте ведёт к досье, где противоречия оценок разобраны явно — так работает честная историческая наука.",
          en: "For DARK ATLAS this is a model case where the 'mystery' is not an event but missing data. The map's Asharshylyk marker leads to a dossier where conflicting estimates are laid out openly — honest history at work.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-almaty-famine"],
    investigationId: "inv-asharshylyk",
    sources: [
      {
        label: "Cameron, The Hungry Steppe (SUNY Press, 2018)",
        url: "https://sunypress.edu/Books/T/The-Hungry-Steppe",
      },
      {
        label: "OpenAlex — Kazakh famine demography",
        url: "https://api.openalex.org/works?search=kazakhstan%20famine%20demography",
      },
    ],
  },
];

export const ARTICLE_BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));
