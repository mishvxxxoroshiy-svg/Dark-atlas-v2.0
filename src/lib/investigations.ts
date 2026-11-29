import type { Investigation } from "./types";

/**
 * Starter investigations. Facts and evidence are kept separate from theories;
 * each theory carries its own confidence. Sources are real and checkable.
 */
export const INVESTIGATIONS: Investigation[] = [
  {
    id: "inv-dyatlov",
    slug: "dyatlov-pass-1959",
    category: "unsolved",
    status: "active",
    period: "1959 — настоящее время",
    title: {
      ru: "Перевал Дятлова: хроника и версии",
      en: "Dyatlov Pass: chronology and theories",
    },
    summary: {
      ru: "В ночь на 2 февраля 1959 года группа Игоря Дятлова покинула палатку на склоне Холат-Сяхыл и погибла. Разбираем документированную хронологию, вещественные данные и основные версии.",
      en: "On the night of 1–2 February 1959, Igor Dyatlov's group left their tent on Kholat Syakhl and died. We lay out the documented timeline, evidence and main theories.",
    },
    facts: [
      {
        ru: "Группа из 9 туристов УПИ вышла на маршрут 23 января 1959 г.; последний дневник датирован 31 января.",
        en: "Nine UPI hikers started the route on 23 January 1959; the last diary entry is dated 31 January.",
      },
      {
        ru: "Палатка была найдена разрезанной изнутри; обувь и верхняя одежда частично остались в ней.",
        en: "The tent was found cut open from inside; boots and some outer clothing remained in it.",
      },
      {
        ru: "Следы группы вели вниз по склону к лесу в примерно 1,5 км; следов борьбы и чужих людей следствие не зафиксировало.",
        en: "Tracks led downhill to the forest about 1.5 km away; the inquiry recorded no signs of struggle or third parties.",
      },
      {
        ru: "Причины смерти: шестеро — переохлаждение; Дубинина, Золотарёв и Тибо-Бриньоль — тяжёлые травмы без внешних повреждений кожи.",
        en: "Cause of death: six from hypothermia; Dubinina, Zolotaryov and Thibault-Brignolles from severe internal injuries without external wounds.",
      },
      {
        ru: "1959 г. следствие прекратило дело «за отсутствием состава», назвав причиной стихийную силу.",
        en: "In 1959 the inquiry closed the case citing a 'compelling natural force'.",
      },
      {
        ru: "2021 г. — публикация модели лавины (Gaume & Puzrin, Communications Earth & Environment); 2020 г. — выводы prosecutors.ru о лавине.",
        en: "2021: an avalanche-slab model (Gaume & Puzrin); 2020: the Russian prosecutor's office concluded avalanche.",
      },
    ],
    evidence: [
      {
        ru: "Уголовное дело № 15 (частично рассекречено в 1990-х, оригинал — в архиве Генпрокуратуры).",
        en: "Criminal case No. 15 (partially declassified in the 1990s, held by the Prosecutor General's archive).",
      },
      {
        ru: "Дневники участников и фотоплёнка последнего дня, найденные с телами.",
        en: "Hikers' diaries and the final roll of film found with the bodies.",
      },
      {
        ru: "Судебно-медицинские акты Вожакова и Возрождённого с описанием травм.",
        en: "Forensic reports by Vozhakov and Vozrozhdenny describing the injuries.",
      },
    ],
    versions: [
      {
        title: { ru: "Снежная доска / лавина", en: "Snow slab / avalanche" },
        body: {
          ru: "Задержанная снежная плита сошла на склоне ~23°, где лавины формально «не ожидались». Объясняет разрез палатки (спешная эвакуация без обуви) и часть травм; критикуется за слабость следовой картины и низкий угол.",
          en: "A delayed snow slab released on a ~23° slope where avalanches were 'not expected'. Explains the cut tent and some injuries; criticized over the sparse track picture.",
        },
        confidence: "documented",
      },
      {
        title: { ru: "Katabatic wind («горная торнадо»)", en: "Katabatic wind" },
        body: {
          ru: "Гипотеза о мощном локальном ветре, заставившем группу покинуть палатку. Объясняет эвакуацию, но не объясняет тяжёлые травмы троих.",
          en: "A violent katabatic wind forced the group out; explains evacuation but not the severe injuries.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Преступление / силовое воздействие", en: "Third-party violence" },
        body: {
          ru: "Долго бытовавшая версия, не подтверждённая следствием: следов чужих людей, борьбы и изъятых ценностей не зафиксировано. Остается в списке для полноты картины, статус — не подтверждено.",
          en: "A long-standing theory not supported by the inquiry: no third-party tracks or robbery. Listed for completeness; unverified.",
        },
        confidence: "unverified",
      },
      {
        title: { ru: "Инфразвук / паника", en: "Infrasound / panic" },
        body: {
          ru: "Модель штормового ветра над гребнем, порождающего инфразвук и ощущение беспричинной тревоги (Kontorovich, 2019). Ни одной задокументированной проверке не поддаётся.",
          en: "Storm wind over the ridge generating infrasound and dread (Kontorovich, 2019); cannot be tested against records.",
        },
        confidence: "disputed",
      },
    ],
    contradictions: [
      {
        ru: "Угол склона в районе палатки в актах указан от 12° до 30° в разных источниках — это критично для лавинной версии.",
        en: "The slope angle at the tent varies from 12° to 30° across documents — critical for the avalanche theory.",
      },
      {
        ru: "Часть травм (переломы без повреждений кожи) в 1959 г. объясняли по-разному; современные биомеханики спорят о типе воздействия.",
        en: "The 1959 reports explain the closed fractures inconsistently; biomechanics still debate the mechanism.",
      },
    ],
    timeline: [
      { date: "1959-01-23", text: { ru: "Старт маршрута из Ивделя.", en: "Route start from Ivdel." }, kind: "event" },
      { date: "1959-02-01", text: { ru: "Последняя ночёвка на склоне; группа покидает палатку.", en: "Final camp on the slope; the group leaves the tent." }, kind: "event" },
      { date: "1959-02-26", text: { ru: "Найдены палатка и первые тела.", en: "Tent and first bodies discovered." }, kind: "evidence" },
      { date: "1959-05", text: { ru: "Найдены останки в овраге под насыпью снега.", en: "Remains found in a ravine under snow." }, kind: "evidence" },
      { date: "1959-05-28", text: { ru: "Дело прекращено «за отсутствием состава».", en: "Case closed for lack of corpus delicti." }, kind: "decision" },
      { date: "2019", text: { ru: "Возобновление проверки Генпрокуратурой.", en: "New prosecutorial review opened." }, kind: "decision" },
      { date: "2020", text: { ru: "Официальный вывод: лавина.", en: "Official conclusion: avalanche." }, kind: "decision" },
      { date: "2021", text: { ru: "Модель задержанной лавины в Communications Earth & Environment.", en: "Delayed-avalanche model in Communications Earth & Environment." }, kind: "evidence" },
    ],
    locationIds: ["loc-dyatlov"],
    entityIds: ["ent-dyatlov-igor", "ent-upi", "ent-sverdlovsk-region"],
    sources: [
      {
        label: "Communications Earth & Environment — Gaume & Puzrin (2021)",
        url: "https://www.nature.com/articles/s43247-020-00081-8",
      },
      {
        label: "Генпрокуратура РФ — материалы проверки (2020)",
        url: "https://epp.genproc.gov.ru/web/proc-74/activity/smi/news/press-release-56747",
      },
      {
        label: "OpenAlex — Dyatlov Pass research",
        url: "https://api.openalex.org/works?search=dyatlov%20pass",
      },
    ],
  },
  {
    id: "inv-asharshylyk",
    slug: "asharshylyk-kazakhstan",
    category: "dark-history",
    status: "active",
    period: "1929–1934",
    title: {
      ru: "Ашаршылык: голод в Казахстане",
      en: "Asharshylyk: the Kazakhstan famine",
    },
    summary: {
      ru: "Одна из самых тяжёлых демографических катастроф XX века и центральная тема современной казахстанской исторической памяти. Разделение фактов (переписи, отчёты) и оценок (юридическая квалификация).",
      en: "One of the 20th century's worst demographic catastrophes and a central theme of Kazakh historical memory. Facts from censuses are kept apart from legal assessments.",
    },
    facts: [
      {
        ru: "Перепись 1926 г. фиксировала в Казахской АССР ~6,2 млн человек; перепись 1937 г. — резкое сокращение.",
        en: "The 1926 census recorded ~6.2 million in the Kazakh ASSR; the 1937 census shows a sharp drop.",
      },
      {
        ru: "1929–1933 гг. — насильственная коллективизация и «малый Октябрь»: конфискация скота у кочевников (акт 1928 г.).",
        en: "1929–1933: forced collectivization and the 'Little October'; cattle confiscation decree of 1928.",
      },
      {
        ru: "Оценки демографов: прямые потери порядка 1,2–1,5 млн казахов; сотни тысяч мигрировали за пределы республики.",
        en: "Demographers estimate 1.2–1.5 million direct Kazakh losses plus mass migration.",
      },
      {
        ru: "В 2021 г. парламент Казахстана принял заявление о геноциде; официальные архивы частично рассекречены.",
        en: "In 2021 Kazakhstan's parliament declared it a genocide; archives are partially declassified.",
      },
    ],
    evidence: [
      {
        ru: "Материалы переписей 1926/1937/1939 гг. и фонда ЦСУ.",
        en: "1926/1937/1939 census materials of the Central Statistical Office.",
      },
      {
        ru: "Депеши и отчёты края в Москву (ГА РК, фонд 1137).",
        en: "Cable traffic between the region and Moscow (State Archive of Kazakhstan, fond 1137).",
      },
      {
        ru: "Публикации Cameron (SUNY Press, 2018) и Ohayon (CNRS) на материалах архивов.",
        en: "Cameron (SUNY Press, 2018) and Ohayon (CNRS) archive-based studies.",
      },
    ],
    versions: [
      {
        title: { ru: "Преднамеренная политика", en: "Deliberate policy" },
        body: {
          ru: "Позиция казахстанских историков и парламента: конфискация и запрет откочёвки были целенаправленными. Юридический статус — политическая оценка, продолжается работа исследователей.",
          en: "The position of Kazakh historians and parliament: confiscation and migration bans were intentional. Legally a political assessment.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Системный сбой сталинской модели", en: "Systemic Stalinist failure" },
        body: {
          ru: "Часть западных историков рассматривает голод как результат коллективизации в целом, без этнического намерения. Спор идёт вокруг документированных решений по кочевым регионам.",
          en: "Some Western historians see it as a byproduct of collectivization at large; the debate turns on documented regional decisions.",
        },
        confidence: "disputed",
      },
    ],
    contradictions: [
      {
        ru: "Расхождения в подсчётах потерь между переписью 1937 г. (засекреченной) и демографическими реконструкциями.",
        en: "Loss estimates diverge between the (once-secret) 1937 census and demographic reconstructions.",
      },
      {
        ru: "Часть архивов по кочевым маршрутам и беженцам остаётся недоступной или рассекречена фрагментарно.",
        en: "Some archives on nomad routes and refugees remain closed or partially declassified.",
      },
    ],
    timeline: [
      { date: "1928", text: { ru: "Конфискация имущества крупных баев.", en: "Confiscation of large cattle-holders' property." }, kind: "decision" },
      { date: "1929", text: { ru: "Начало сплошной коллективизации.", en: "Forced collectivization begins." }, kind: "decision" },
      { date: "1931", text: { ru: "Пик голода и массовая откочёвка.", en: "Famine peak and mass migration." }, kind: "event" },
      { date: "1933", text: { ru: "Продовольственная помощь и стабилизация.", en: "Food relief and stabilization." }, kind: "event" },
      { date: "1937", text: { ru: "Перепись фиксирует демографический провал.", en: "The census records the demographic collapse." }, kind: "evidence" },
      { date: "2021-05", text: { ru: "Заявление парламента РК о геноциде.", en: "Parliament's genocide declaration." }, kind: "decision" },
    ],
    locationIds: ["loc-almaty-famine", "loc-kgb-archive"],
    entityIds: ["ent-goloshchekin", "ent-kazakh-assr"],
    sources: [
      {
        label: "Cameron, The Hungry Steppe (SUNY Press, 2018)",
        url: "https://sunypress.edu/Books/T/The-Hungry-Steppe",
      },
      {
        label: "OpenAlex — Kazakh famine demography",
        url: "https://api.openalex.org/works?search=kazakhstan%20famine%20asharshylyk",
      },
      {
        label: "Wikipedia — Kazakh famine of 1930–1933",
        url: "https://en.wikipedia.org/wiki/Kazakh_famine_of_1930%E2%80%931933",
      },
    ],
  },
  {
    id: "inv-enfield",
    slug: "enfield-poltergeist",
    category: "paranormal",
    status: "cold",
    period: "1977–1979",
    title: {
      ru: "Энфилд: полтергейст под наблюдением",
      en: "Enfield: a poltergeist under observation",
    },
    summary: {
      ru: "Кейс, ставший полигоном для методологии: как отличить наблюдаемое событие от его интерпретации. Составляли протоколы, аудио, свидетельства — и часть из них оказалась мистификацией.",
      en: "A case that became a methodology drill: separating observed events from interpretation. Protocols and tape exist — and part of it was admitted hoaxing.",
    },
    facts: [
      {
        ru: "События в доме Ходжсонов (Энфилд, Лондон) с августа 1977 по 1979 г.; зафиксированы визиты полиции и прессы.",
        en: "Events at the Hodgson house (Enfield, London) from August 1977 to 1979; police and press visits are documented.",
      },
      {
        ru: "СПР (Society for Psychical Research) направила Maurice Grosse и Guy Lyon Playfair, вели дневники наблюдений.",
        en: "The SPR sent Maurice Grosse and Guy Lyon Playfair, who kept observation diaries.",
      },
      {
        ru: "Около 30–40 часов аудиозаписей; часть голосов связана с дочерью Джанет.",
        en: "Some 30–40 hours of tape; several 'voices' were traced to daughter Janet.",
      },
      {
        ru: "Джанет и Маргарет позже признали часть эпизодов инсценировкой; другие свидетели это отвергают.",
        en: "Janet and Margaret later admitted some episodes were staged; other witnesses dispute it.",
      },
    ],
    evidence: [
      {
        ru: "Аудиозаписи и дневники SPR (архив Кембриджа).",
        en: "SPR tapes and diaries (Cambridge archive).",
      },
      {
        ru: "Фотографии и репортажи Daily Mirror 1977–78 гг.",
        en: "Daily Mirror photographs and reports, 1977–78.",
      },
      {
        ru: "Отчёты полиции о посещениях дома.",
        en: "Police visit reports.",
      },
    ],
    versions: [
      {
        title: { ru: "Мистификация + групповая динамика", en: "Hoax plus family dynamics" },
        body: {
          ru: "Часть эпизодов инсценирована детьми в стрессовой семейной ситуации; объясняет признания и артефакты записи.",
          en: "Some episodes staged by children under family stress; matches the admissions and tape artifacts.",
        },
        confidence: "documented",
      },
      {
        title: { ru: "Наблюдаемые события без объяснения", en: "Unexplained residual events" },
        body: {
          ru: "Меньшая часть наблюдений (по свидетельствам сторонних очевидцев) не получила объяснения — статус остаётся спорным.",
          en: "A minority of third-party observations remain unexplained; still disputed.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Паранормальное явление", en: "A genuine paranormal event" },
        body: {
          ru: "Позиция части SPR-исследователей. Не имеет воспроизводимых подтверждений, поэтому в платформе классифицируется как неподтверждённое.",
          en: "Held by some SPR researchers; no reproducible confirmation, classified unverified.",
        },
        confidence: "unverified",
      },
    ],
    contradictions: [
      {
        ru: "Показания соседей и полицейских расходятся: одни видели перемещения предметов, другие — только семейные ссоры.",
        en: "Neighbour and police accounts diverge: some saw objects moving, others only quarrels.",
      },
      {
        ru: "Признания Джанет относятся к конкретным эпизодам и не охватывают весь период наблюдений.",
        en: "Janet's admissions cover specific episodes, not the whole period.",
      },
    ],
    timeline: [
      { date: "1977-08", text: { ru: "Первые звонки в полицию и прессу.", en: "First calls to police and press." }, kind: "event" },
      { date: "1977-09", text: { ru: "SPR начинает постоянное наблюдение.", en: "SPR begins continuous observation." }, kind: "search" },
      { date: "1977-12", text: { ru: "Пик публичности, Daily Mirror.", en: "Publicity peak, Daily Mirror." }, kind: "event" },
      { date: "1979", text: { ru: "Затухание событий; SPR публикует сводку.", en: "Events fade; SPR publishes a summary." }, kind: "decision" },
      { date: "2015+", text: { ru: "Признания участниц в интервью (Channel 4 и др.).", en: "Participants' admissions in interviews." }, kind: "evidence" },
    ],
    locationIds: ["loc-enfield"],
    entityIds: ["ent-spr"],
    sources: [
      {
        label: "BBC Archive — Enfield reporting",
        url: "https://www.bbc.co.uk/archive/enfield-poltergeist/zh7rd6f",
      },
      {
        label: "OpenAlex — Enfield poltergeist case studies",
        url: "https://api.openalex.org/works?search=enfield%20poltergeist",
      },
    ],
  },
  {
    id: "inv-ripper",
    slug: "whitechapel-1888",
    category: "human-monsters",
    status: "cold",
    period: "1888–1891",
    title: {
      ru: "Уайтчепл: анатомия дела «Джека-потрошителя»",
      en: "Whitechapel: anatomy of the Ripper file",
    },
    summary: {
      ru: "Классическое нераскрытое дело: 11 жертв в файлах Скотленд-Ярда, сотни версий и ни одного доказательства личности преступника. Учебное досье о том, как работают и ломаются исторические доказательства.",
      en: "The classic open case: 11 victims in Scotland Yard's files, hundreds of theories, no proof of identity. A study in how historical evidence works and fails.",
    },
    facts: [
      {
        ru: "В файлах полиции (MEPO 3/140) значатся 11 жертв «Whitechapel murders»; канонические пять — с августа по ноябрь 1888 г.",
        en: "Police files (MEPO 3/140) list 11 'Whitechapel murders' victims; the canonical five fall between August and November 1888.",
      },
      {
        ru: "Письмо «Dear Boss» (сентябрь 1888) дало прессе имя «Джек-потрошитель»; авторство письма не установлено.",
        en: "The 'Dear Boss' letter (September 1888) gave the press the name; its authorship is unknown.",
      },
      {
        ru: "Врачи-судмедэксперты того времени оставили противоречащие друг другу описания, что до сих пор мешает связать все случаи.",
        en: "Period forensic doctors left contradictory descriptions, still blocking case linkage.",
      },
      {
        ru: "Ни один подозреваемый не был предан суду; дело официально не закрыто.",
        en: "No suspect was ever tried; the case was never formally closed.",
      },
    ],
    evidence: [
      {
        ru: "Архив UK National Archives: MEPO 3/140, H Division papers.",
        en: "UK National Archives: MEPO 3/140, H Division papers.",
      },
      {
        ru: "Отчёты коронеров и газетные протоколы (Casebook archive).",
        en: "Coroners' reports and newspaper transcriptions (Casebook archive).",
      },
      {
        ru: "«Шаль Шоука» с предполагаемыми биопятнами — статус спорный, независимая проверка не завершена.",
        en: "The 'Shawl' with claimed bio-stains — disputed, no completed independent test.",
      },
    ],
    versions: [
      {
        title: { ru: "Местный житель с медицинскими навыками", en: "Local with medical skill" },
        body: {
          ru: "Историческая рабочая версия следствия; опирается на характер ран, но не подтверждается другими данными.",
          en: "The period working theory, based on wound character; unsupported by other data.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Аарон Косминский", en: "Aaron Kosminski" },
        body: {
          ru: "Подозреваемый полиции; в 2014–2019 гг. заявляли о ДНК-совпадении по шали. Методология и цепочка владения образцом оспорены журналом Nature и независимыми генетиками.",
          en: "A police suspect; 2014–2019 claims of DNA match via the shawl were contested in Nature and by independent geneticists.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Другие кандидаты (Мэйбрик, Чепмен и др.)", en: "Other candidates (Maybrick, Chapman...)" },
        body: {
          ru: "Сотни версий без доказательств; каждая опровергается хронологией или качеством источников.",
          en: "Hundreds of theories without evidence, refuted by chronology or source quality.",
        },
        confidence: "unverified",
      },
    ],
    contradictions: [
      {
        ru: "Судмедэксперты Браун и Филлипс расходятся в описании орудия и порядка ранений.",
        en: "Drs. Brown and Phillips disagree on the instrument and wound order.",
      },
      {
        ru: "ДНК-исследование шали не воспроизведено; происхождение образца нельзя проследить до 1888 г.",
        en: "The shawl DNA study is unreproduced; the artifact's chain of custody stops far from 1888.",
      },
    ],
    timeline: [
      { date: "1888-08-31", text: { ru: "Первое каноническое убийство (Мэри Энн Николс).", en: "First canonical murder (Mary Ann Nichols)." }, kind: "event" },
      { date: "1888-09-27", text: { ru: "Получено письмо «Dear Boss».", en: "'Dear Boss' letter received." }, kind: "evidence" },
      { date: "1888-09-30", text: { ru: "Двойное событие; записка на стене «Goulston St.».", en: "Double event; Goulston Street graffito." }, kind: "evidence" },
      { date: "1888-11-09", text: { ru: "Убийство Мэри Джейн Келли.", en: "Mary Jane Kelly murder." }, kind: "event" },
      { date: "1892", text: { ru: "Официальное прекращение активного расследования.", en: "Active investigation formally wound down." }, kind: "decision" },
    ],
    locationIds: ["loc-whitechapel"],
    entityIds: ["ent-metpolice", "ent-swinburn"],
    sources: [
      {
        label: "UK National Archives — MEPO 3/140",
        url: "https://discovery.nationalarchives.gov.uk/details/r/C11728",
      },
      {
        label: "Casebook: Jack the Ripper",
        url: "https://www.casebook.org/",
      },
      {
        label: "Nature — critique of shawl DNA claims",
        url: "https://www.nature.com/articles/d41586-019-00545-z",
      },
    ],
  },
];
