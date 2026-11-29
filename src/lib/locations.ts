import type { MapLocation } from "./types";

/**
 * Starter research markers for the atlas. Every entry is a real place with
 * real coordinates; the "confidence" field states how much of the dossier is
 * documented. Sources point to encyclopedic or archival pages.
 */
export const LOCATIONS: MapLocation[] = [
  // ── HUMAN MONSTERS ──────────────────────────────────────────────────────
  {
    id: "loc-whitechapel",
    category: "human-monsters",
    coords: { lat: 51.5194, lng: -0.0723 },
    country: "United Kingdom",
    year: "1888",
    title: { ru: "Уайтчепл: «Джек-потрошитель»", en: "Whitechapel: Jack the Ripper" },
    summary: {
      ru: "Серия убийств в лондонском Ист-Энде, 1888. Преступник не установлен, дело остаётся эталоном нераскрытых серий.",
      en: "A series of murders in London's East End, 1888. The killer was never identified.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Факты убийств документированы; личность преступника — неизвестна.",
      en: "The murders are documented; the killer's identity is unknown.",
    },
    investigationIds: ["inv-ripper"],
    sources: [
      {
        label: "UK National Archives — Whitechapel murders files (MEPO 3/140)",
        url: "https://discovery.nationalarchives.gov.uk/details/r/C11728",
      },
      {
        label: "Casebook: Jack the Ripper — press reports",
        url: "https://www.casebook.org/press_reports/",
      },
    ],
  },
  {
    id: "loc-zodiac",
    category: "human-monsters",
    coords: { lat: 38.2975, lng: -122.2869 },
    country: "United States",
    year: "1968–1969",
    title: { ru: "Калифорния: «Зодиак»", en: "California: the Zodiac" },
    summary: {
      ru: "Неустановленный преступник атаковал в Северной Калифорнии и рассылал шифровки в газеты. Дело официально открыто.",
      en: "An unidentified attacker struck Northern California and mailed cipher letters to newspapers. Case still open.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Письма и шифровки хранятся в архивах правоохранительных органов.",
      en: "Letters and ciphers are preserved in law-enforcement archives.",
    },
    investigationIds: [],
    sources: [
      {
        label: "FBI Records Vault — Zodiac case files",
        url: "https://vault.fbi.gov/zodiac-killer",
      },
    ],
  },
  {
    id: "loc-rr-north",
    category: "human-monsters",
    coords: { lat: 51.9244, lng: 4.4777 },
    country: "Netherlands",
    year: "2001–2023",
    title: { ru: "Роттердам: дело Ричарда К.", en: "Rotterdam: the Richard K. case" },
    summary: {
      ru: "Многочисленные уголовные дела об агрессивных домогательствах в Нидерландах вызвали реформу судебного надзора. Пример системного сбоя, а не «монстра-одиночки».",
      en: "Repeated conviction failures in the Netherlands triggered judicial-reform debate: a systemic failure case.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Обсуждался в парламенте; политические последствия документированы.",
      en: "Debated in parliament; political fallout is documented.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — research on Dutch forensic psychiatry system failures",
        url: "https://api.openalex.org/works?search=dutch%20forensic%20psychiatry%20tbs%20recidivism",
      },
    ],
  },

  // ── PARANORMAL ──────────────────────────────────────────────────────────
  {
    id: "loc-enfield",
    category: "paranormal",
    coords: { lat: 51.6521, lng: -0.0812 },
    country: "United Kingdom",
    year: "1977–1979",
    title: { ru: "Энфилдский полтергейст", en: "The Enfield poltergeist" },
    summary: {
      ru: "Серия событий в лондонском пригороде: голоса, перемещения предметов. Часть свидетелей признавалась в мистификации — идеальный кейс для тренировки скепсиса.",
      en: "A suburban London household reported voices and moving objects; some accounts were later admitted hoaxes — a perfect skepticism drill.",
    },
    confidence: "disputed",
    statusNote: {
      ru: "Записи диктофона существуют; их интерпретация спорна.",
      en: "Tape recordings exist; their interpretation is disputed.",
    },
    investigationIds: ["inv-enfield"],
    sources: [
      {
        label: "BBC Archive — Enfield reporting",
        url: "https://www.bbc.co.uk/archive/enfield-poltergeist/zh7rd6f",
      },
    ],
  },
  {
    id: "loc-tunguska",
    category: "paranormal",
    coords: { lat: 60.886, lng: 101.894 },
    country: "Russia",
    year: "1908",
    title: { ru: "Тунгусский взрыв", en: "The Tunguska event" },
    summary: {
      ru: "Взрыв в сибирской тайге, поваливший ~2000 км² леса. Основная гипотеза — падение небесного тела; следа кратера не нашли. Поле притяжения альтернативных версий.",
      en: "An explosion flattened ~2000 km² of Siberian taiga; leading hypothesis is an air burst, but no crater was found.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Последствия взрыва изучены экспедициями; природа тела обсуждается.",
      en: "The aftermath was studied by expeditions; the nature of the body is debated.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Tunguska event research corpus",
        url: "https://api.openalex.org/works?search=tunguska%20event",
      },
    ],
  },
  {
    id: "loc-skinwalker",
    category: "paranormal",
    coords: { lat: 37.2972, lng: -109.8906 },
    country: "United States",
    year: "1996–",
    title: { ru: "Ранчо «Скинворкер»", en: "Skinwalker Ranch" },
    summary: {
      ru: "Частное ранчо в Юте, вокруг которого десятилетиями складываются рассказы о необъяснимом. Частные исследования не дали воспроизводимых результатов — показательный случай «исследования без данных».",
      en: "A Utah ranch wrapped in decades of reports; private studies produced no reproducible results.",
    },
    confidence: "unverified",
    statusNote: {
      ru: "Публикуемые материалы не проходили независимой проверки.",
      en: "Published materials have not passed independent verification.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Skinwalker Ranch / BAASS studies",
        url: "https://api.openalex.org/works?search=skinwalker%20ranch",
      },
    ],
  },

  // ── UNSOLVED ────────────────────────────────────────────────────────────
  {
    id: "loc-dyatlov",
    category: "unsolved",
    coords: { lat: 61.7539, lng: 59.4483 },
    country: "Russia",
    year: "1959",
    title: { ru: "Перевал Дятлова", en: "Dyatlov Pass" },
    summary: {
      ru: "Группа лыжников погибла на Северном Урале при обстоятельствах, которые следствие 1959 года назвало «стихийной силой, преодолеть которую люди были не в состоянии». В 2020-м официальная версия обновлена: лавина.",
      en: "Nine skiers died in the Northern Urals in 1959; the official explanation was later revised to an avalanche in 2020.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Материалы уголовного дела 1959 г. частично рассекречены.",
      en: "Parts of the 1959 case file are declassified.",
    },
    investigationIds: ["inv-dyatlov"],
    sources: [
      {
        label: "OpenAlex — Dyatlov Pass scientific studies",
        url: "https://api.openalex.org/works?search=dyatlov%20pass",
      },
    ],
  },
  {
    id: "loc-flannan",
    category: "unsolved",
    coords: { lat: 58.2883, lng: -7.5861 },
    country: "United Kingdom",
    year: "1900",
    title: { ru: "Маяк Фланнан", en: "Flannan Isles lighthouse" },
    summary: {
      ru: "Три смотрителя маяка исчезли с необитаемого острова у Шотландии. Записи в журнале оборваны; наиболее правдоподобная версия — унесены волной при ремонте оборудования.",
      en: "Three keepers vanished from a remote Scottish lighthouse in 1900; the likeliest version is swept away by a wave.",
    },
    confidence: "disputed",
    statusNote: {
      ru: "Журнал маяка хранится; последних записей о выходе смотрителей нет.",
      en: "The logbook survives; no record of the keepers leaving remains.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Northern Lighthouse Board — Flannan Isles history",
        url: "https://www.nlb.org.uk/lighthouse-library/flannan-isles/",
      },
    ],
  },
  {
    id: "loc-mh370",
    category: "unsolved",
    coords: { lat: -39.28, lng: 88.3 },
    country: "Indian Ocean",
    year: "2014",
    title: { ru: "Район поиска рейса MH370", en: "MH370 search area" },
    summary: {
      ru: "«Боинг» Malaysian Airlines пропал 8 марта 2014 г.; основной поиск шёл в южной части Индийского океана по расчётным дрейфам. Обломки находили, самолёт — нет.",
      en: "Flight MH370 vanished on 8 March 2014; debris washed ashore, the aircraft was never found.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Официальные отчёты ATSB и Malaysian ICAO annex опубликованы.",
      en: "Official ATSB and Malaysian reports are published.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Australian Transport Safety Bureau — MH370 reports",
        url: "https://www.atsb.gov.au/publications/investigation_reports/2014/aair/ae-2014-054/",
      },
    ],
  },
  {
    id: "loc-somerton",
    category: "unsolved",
    coords: { lat: -34.9167, lng: 138.5167 },
    country: "Australia",
    year: "1948",
    title: { ru: "Человек с Сомертона", en: "Somerton Man" },
    summary: {
      ru: "Неопознанное тело на пляже Аделаиды с запиской «Tamám Shud» в кармане. В 2022 году исследователи заявили об идентификации через генеалогию — вывод ещё проходит проверку.",
      en: "An unidentified body on Adelaide beach with a 'Tamám Shud' note; 2022 genealogy identification awaits confirmation.",
    },
    confidence: "disputed",
    statusNote: {
      ru: "Заявленная идентификация не подтверждена полицией официально.",
      en: "The claimed identification is not officially confirmed by police.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Somerton Man / Tamam Shud studies",
        url: "https://api.openalex.org/works?search=somerton%20man%20tamam%20shud",
      },
    ],
  },

  // ── UNKNOWN ─────────────────────────────────────────────────────────────
  {
    id: "loc-wow",
    category: "unknown",
    coords: { lat: 17.7492, lng: -64.7536 },
    country: "Puerto Rico (US)",
    year: "1977",
    title: { ru: "«Сигнал Wow!»", en: "The Wow! signal" },
    summary: {
      ru: "Узкополосный радиосигнал, зафиксированный «Биг Ир» 15 августа 1977 г. Повторно не зарегистрирован. Современные исследования связывают его с водородными облаками и магнетарами — гипотеза, не факт.",
      en: "A narrowband radio signal detected in 1977, never repeated; recent studies propose hydrogen-cloud maser hypotheses.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Сам сигнал документирован; его источник — открытый вопрос.",
      en: "The signal itself is documented; its source is open.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Big Ear Radio Observatory — Wow! signal page",
        url: "https://www.bigear.org/wow20th.htm",
      },
      {
        label: "OpenAlex — Wow! signal analyses",
        url: "https://api.openalex.org/works?search=wow%20signal%201420%20MHz",
      },
    ],
  },
  {
    id: "loc-hessdalen",
    category: "unknown",
    coords: { lat: 62.7794, lng: 11.2 },
    country: "Norway",
    year: "1981–",
    title: { ru: "Огни Хессдалена", en: "Hessdalen lights" },
    summary: {
      ru: "Регулярные световые явления в норвежской долине; единственная «аномалия» с постоянно работающей измерительной станцией. Рабочие гипотезы — от горения сульфидов до плазмы.",
      en: "Recurring lights in a Norwegian valley, the only 'anomaly' with a permanent measuring station; hypotheses range from sulfide combustion to plasma.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Явление фиксируется приборами; механизм до конца не установлен.",
      en: "Instrumentally observed; the mechanism is not fully established.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Hessdalen light phenomena studies",
        url: "https://api.openalex.org/works?search=hessdalen%20lights",
      },
    ],
  },
  {
    id: "loc-ball-lightning",
    category: "unknown",
    coords: { lat: 29.5248, lng: 106.5302 },
    country: "China",
    year: "2012",
    title: { ru: "Шаровая молния (Цзиньтань)", en: "Ball lightning (Jintan)" },
    summary: {
      ru: "Первое случайное спектральное наблюдение шаровой молнии на карте Китая подтвердило содержание кремния и железа — редкий случай, когда «необъяснимое» получило приборную запись.",
      en: "A chance 2012 spectral recording of ball lightning confirmed silicon and iron content — an anomaly caught by instruments.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Спектрограммы опубликованы в рецензируемом журнале.",
      en: "Spectra published in a peer-reviewed journal.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — ball lightning spectroscopy (Jintan 2012)",
        url: "https://api.openalex.org/works?search=ball%20lightning%20spectrum",
      },
    ],
  },

  // ── DARK HISTORY ────────────────────────────────────────────────────────
  {
    id: "loc-almaty-famine",
    category: "dark-history",
    coords: { lat: 43.222, lng: 76.8512 },
    country: "Kazakhstan",
    year: "1931–1933",
    title: { ru: "Голод в Казахстане (Ашаршылык)", en: "Kazakhstan famine (Asharshylyk)" },
    summary: {
      ru: "Массовый голод в Казахской АССР в результате насильственной коллективизации и конфискации скота. Признан парламентом РК как геноцид казахского народа (2021).",
      en: "Mass famine in the Kazakh ASSR caused by forced collectivization; recognized by Kazakhstan's parliament as genocide (2021).",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Демографические потери изучены; архивы КНР и РФ частично рассекречены.",
      en: "Demographic losses studied; archives partially declassified.",
    },
    investigationIds: ["inv-asharshylyk"],
    sources: [
      {
        label: "OpenAlex — Asharshylyk demographic studies",
        url: "https://api.openalex.org/works?search=kazakhstan%20famine%201931%201933",
      },
      {
        label: "Wikipedia — Kazakh famine of 1930–1933",
        url: "https://en.wikipedia.org/wiki/Kazakh_famine_of_1930%E2%80%931933",
      },
    ],
  },
  {
    id: "loc-nuremberg",
    category: "dark-history",
    coords: { lat: 49.4521, lng: 11.0767 },
    country: "Germany",
    year: "1945–1946",
    title: { ru: "Нюрнбергский процесс", en: "Nuremberg trials" },
    summary: {
      ru: "Международный трибунал над нацистским руководством. Определил само понятие «преступление против человечности» и стандарт доказывания, на который до сих пор опираются расследования.",
      en: "The international tribunal that defined 'crimes against humanity' and evidence standards still used today.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Полная стенограмма процесса опубликована.",
      en: "The full trial transcript is published.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Library of Congress — Nuremberg trials records",
        url: "https://www.loc.gov/collections/nuremberg-trials/",
      },
    ],
  },
  {
    id: "loc-unit-731",
    category: "dark-history",
    coords: { lat: 45.6667, lng: 126.6167 },
    country: "China",
    year: "1936–1945",
    title: { ru: "«Отряд 731», Пинфан", en: "Unit 731, Pingfang" },
    summary: {
      ru: "Секретная биологическая лаборатория японской армии. В обмен на данные её руководители избежали трибунала — пример сделки науки и правосудия.",
      en: "A secret Japanese army bioweapon complex; leaders were granted immunity for data — a deal between science and justice.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Здания комплекса сохранены как музей; документы частично рассекречены США.",
      en: "The site is a museum; US-held records partially declassified.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Wikipedia — Unit 731",
        url: "https://en.wikipedia.org/wiki/Unit_731",
      },
    ],
  },

  // ── HUMAN MIND ──────────────────────────────────────────────────────────
  {
    id: "loc-third-wave",
    category: "human-mind",
    coords: { lat: 37.4419, lng: -122.143 },
    country: "United States",
    year: "1967",
    title: { ru: "Эксперимент «Третья волна»", en: "The Third Wave experiment" },
    summary: {
      ru: "Учитель в Пало-Альто за пять дней построил в классе квази-фашистское движение. Описан самим участником; в 2024 часть деталей оспорена историками — показательный спор о памяти.",
      en: "A Palo Alto teacher built a quasi-fascist movement in five days; some details are now disputed by historians.",
    },
    confidence: "disputed",
    statusNote: {
      ru: "Главный источник — воспоминания организатора, а не независимый протокол.",
      en: "Main source is the organizer's recollections, not an independent protocol.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Wikipedia — The Third Wave",
        url: "https://en.wikipedia.org/wiki/The_Third_Wave_(experiment)",
      },
    ],
  },
  {
    id: "loc-milgram",
    category: "human-mind",
    coords: { lat: 41.3111, lng: -72.9267 },
    country: "United States",
    year: "1961–1963",
    title: { ru: "Эксперимент Милгрэма", en: "The Milgram experiment" },
    summary: {
      ru: "Йельская серия по повиновению авторитету: 65% доходили до «максимального удара». Критика методологии 2010-х снизила оценку доли — кейс для проверки утверждений.",
      en: "Yale obedience series: 65% went to 'maximum shock'; 2010s methodology critique lowered that estimate.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Оригинальные записи и архивные протоколы доступны.",
      en: "Original tapes and archived protocols are available.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Milgram obedience replications and critiques",
        url: "https://api.openalex.org/works?search=milgram%20obedience%20replication",
      },
    ],
  },
  {
    id: "loc-jonestown",
    category: "human-mind",
    coords: { lat: 5.6833, lng: -58.3 },
    country: "Guyana",
    year: "1978",
    title: { ru: "Джонстаун", en: "Jonestown" },
    summary: {
      ru: "Площадь «Народного храма»: 918 погибших, включая конгрессмена. Классическое досье о механизмах культовой изоляции и контроля информации.",
      en: "Peoples Temple settlement: 918 dead, including a congressman; a classic dossier on cult isolation and information control.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Аудио «конца джонстауна» и расследования Конгресса опубликованы.",
      en: "The 'Jonestown death tape' and congressional reports are published.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Alternative Considerations of Jonestown (SDSU)",
        url: "https://jonestown.sdsu.edu/",
      },
    ],
  },

  // ── SECRET FILES ────────────────────────────────────────────────────────
  {
    id: "loc-vinland-map",
    category: "secret-files",
    coords: { lat: 41.3083, lng: -72.9279 },
    country: "United States",
    year: "1957–2009",
    title: { ru: "«Карта Винланда»", en: "The Vinland Map" },
    summary: {
      ru: "Картографическая сенсация Йельского университета, «предшествующая Колумбу». В 2021 году анализ чернил окончательно подтвердил подделку XX века — учебный пример проверки утверждений.",
      en: "Yale's pre-Columbian 'sensation', conclusively shown in 2021 to be a 20th-century forgery.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Йель официально признал карту подделкой.",
      en: "Yale officially declared the map fake.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Yale News — Vinland Map analysis conclusion",
        url: "https://news.yale.edu/2021/09/01/analysis-unlocks-vinland-map-mystery",
      },
    ],
  },
  {
    id: "loc-kgb-archive",
    category: "secret-files",
    coords: { lat: 50.4501, lng: 30.5234 },
    country: "Ukraine",
    year: "1918–1991",
    title: { ru: "Отраслевой архив КГБ, Киев", en: "KGB branch archive, Kyiv" },
    summary: {
      ru: "Один из крупнейших доступных researchers архивов советских спецслужб. С 2015 года — ГА СБУ; уголовные дела реабилитированных доступны по запросу.",
      en: "One of the largest accessible Soviet security-service archives, open since 2015 as the SBU archive.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Фонды открыты; часть материалов всё ещё под ограничениями.",
      en: "Fonds are open; some records remain restricted.",
    },
    investigationIds: ["inv-asharshylyk"],
    sources: [
      {
        label: "ГА СБУ — Otraslevoy arkhiv KGB",
        url: "https://www.sbu.gov.ua/bodies/galuzevyi_derzhavnyi_arkhiv_sbu",
      },
    ],
  },
  {
    id: "loc-gouzenko",
    category: "secret-files",
    coords: { lat: 45.4215, lng: -75.6972 },
    country: "Canada",
    year: "1945",
    title: { ru: "Дело Гузенко", en: "The Gouzenko affair" },
    summary: {
      ru: "Шифровальщик советского посольства в Оттаве принёс материалы о разведсети — формальное начало холодной войны и один из первых «побегов с документами».",
      en: "A Soviet cipher clerk defected in Ottawa with spy-ring evidence — a formal start of the Cold War.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Рассекреченные документы Канады опубликованы библиотекой и архивом.",
      en: "Declassified Canadian records are published by LAC.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Library and Archives Canada — Igor Gouzenko collection",
        url: "https://www.bac-lac.gc.ca/eng/discover/politics-government/canadian-intelligence/Pages/gouzenko-affair.aspx",
      },
    ],
  },

  // ── FORGOTTEN MYSTERIES ─────────────────────────────────────────────────
  {
    id: "loc-gobekli",
    category: "forgotten-mysteries",
    coords: { lat: 37.2232, lng: 38.9222 },
    country: "Türkiye",
    year: "≈9500 BC",
    title: { ru: "Гёбекли-Тепе", en: "Göbekli Tepe" },
    summary: {
      ru: "Докерамический мегалитический комплекс возрастом 11 000 лет — старше сельского хозяйства и глиняной посуды. Меняет модель «сначала деревня, потом храм».",
      en: "An 11,000-year-old megalithic complex predating agriculture, reshaping the 'village first, temple later' model.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Раскопки и датировки опубликованы; интерпретация назначения спорна.",
      en: "Excavations and dating published; purpose interpretation is debated.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — Göbekli Tepe excavation reports",
        url: "https://api.openalex.org/works?search=g%C3%B6bekli%20tepe",
      },
    ],
  },
  {
    id: "loc-dieulafoy",
    category: "forgotten-mysteries",
    coords: { lat: 32.6478, lng: 51.2511 },
    country: "Iran",
    year: "≈580 BC",
    title: { ru: "Ападана Суз", en: "The Apadana of Susa" },
    summary: {
      ru: "Дворец Дария I с уникальным «архивом глиняных табличек» — администрирование империи в деталях. Большая часть документов ещё не переведена.",
      en: "Darius I's palace with a unique clay-tablet archive; most tablets remain untranslated.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Таблички хранятся в Лувре и в Иране; расшифровка продолжается.",
      en: "Tablets held at the Louvre and in Iran; decipherment ongoing.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Louvre — Persepolis and Susa collections",
        url: "https://collections.louvre.fr/en/ark:/53355/cl010112412",
      },
    ],
  },
  {
    id: "loc-nan-madol",
    category: "forgotten-mysteries",
    coords: { lat: 6.8453, lng: 158.1558 },
    country: "Micronesia",
    year: "≈ 8–12 c.",
    title: { ru: "Нан-Мадол", en: "Nan Madol" },
    summary: {
      ru: "«Венеция Тихого океана»: искусственные острова из базальтовых призм. Способы доставки камня до сих пор обсуждаются археологами.",
      en: "The 'Venice of the Pacific': artificial basalt islets; stone transport methods are still discussed.",
    },
    confidence: "documented",
    statusNote: {
      ru: "Объект ЮНЕСКО; механика строительства остаётся открытой.",
      en: "UNESCO site; construction mechanics remain open.",
    },
    investigationIds: [],
    sources: [
      {
        label: "UNESCO — Nan Madol",
        url: "https://whc.unesco.org/en/list/1503/",
      },
    ],
  },
  {
    id: "loc-derinkuyu",
    category: "forgotten-mysteries",
    coords: { lat: 38.3742, lng: 34.7342 },
    country: "Türkiye",
    year: "≈ 8–7 c. BC",
    title: { ru: "Деринкую", en: "Derinkuyu" },
    summary: {
      ru: "Подземный город на 20 000 человек в Каппадокии: 18 уровней, вентиляция, винодельни. Назначение и время начала строительства уточняются до сих пор.",
      en: "An underground city for 20,000 people in Cappadocia; origins and purpose are still being clarified.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Комплекс исследован и открыт для науки.",
      en: "The complex is explored and open to science.",
    },
    investigationIds: [],
    sources: [
      {
        label: "Wikipedia — Derinkuyu underground city",
        url: "https://en.wikipedia.org/wiki/Derinkuyu_underground_city",
      },
    ],
  },
  {
    id: "loc-l-anse",
    category: "forgotten-mysteries",
    coords: { lat: 48.475, lng: -68.4758 },
    country: "Canada",
    year: "≈1021 AD",
    title: { ru: "Л'Анс-о-Медоуз", en: "L'Anse aux Meadows" },
    summary: {
      ru: "Норманнское поселение в Канаде — первое европейское присутствие в Америке за 500 лет до Колумба. Датировка 1021 годом подтверждена годичными кольцами с солнечной вспышкой.",
      en: "A Norse settlement in Canada — European presence 500 years before Columbus, dated to 1021 by tree rings.",
    },
    confidence: "confirmed",
    statusNote: {
      ru: "Объект ЮНЕСКО; датировка Nature, 2021.",
      en: "UNESCO site; dating published in Nature, 2021.",
    },
    investigationIds: [],
    sources: [
      {
        label: "OpenAlex — L'Anse aux Meadows dendro-dating (Nature 2021)",
        url: "https://api.openalex.org/works?search=l'anse%20aux%20meadows%201021",
      },
    ],
  },
];

export const LOCATION_BY_ID = new Map(LOCATIONS.map((l) => [l.id, l]));
