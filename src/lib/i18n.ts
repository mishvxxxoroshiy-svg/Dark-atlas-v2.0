import type { Locale } from "./types";

export const LOCALES: { id: Locale; label: string; short: string }[] = [
  { id: "ru", label: "Русский", short: "RU" },
  { id: "en", label: "English", short: "EN" },
  { id: "kk", label: "Қазақша", short: "KK" },
];

type Dict = {
  // nav / layout
  brandTagline: string;
  nav: { atlas: string; archive: string; investigations: string; community: string; ai: string; sources: string; admin: string; graph: string };
  ui: {
    search: string;
    searchPlaceholder: string;
    filters: string;
    layers: string;
    reset: string;
    close: string;
    all: string;
    categories: string;
    confidence: string;
    sources: string;
    related: string;
    timeline: string;
    facts: string;
    evidence: string;
    versions: string;
    contradictions: string;
    readMore: string;
    readArticle: string;
    openDossier: string;
    openCase: string;
    minutes: string;
    tags: string;
    language: string;
    signIn: string;
    signOut: string;
    signUp: string;
    profile: string;
    login: string;
    password: string;
    username: string;
    submit: string;
    cancel: string;
    loading: string;
    error: string;
    noResults: string;
    newDiscussion: string;
    discussions: string;
    replies: string;
    reactions: string;
    forumLead: string;
    threadTitle: string;
    threadBody: string;
    writeReply: string;
    reply: string;
    threadEmpty: string;
    authRequired: string;
    reportReason: string;
    confirmDelete: string;
    unpin: string;
    unlock: string;
    threadLocked: string;
    report: string;
    save: string;
    saved: string;
    copy: string;
    copied: string;
    status: string;
    role: string;
    backToArchive: string;
    backToInvestigations: string;
    archiveLead: string;
    countArticles: string;
    casesLead: string;
    caseActive: string;
    caseCold: string;
    caseResolved: string;
    confirmedLinks: string;
    probableLinks: string;
    graphLegend: string;
    graphLead: string;
    graphSelectNode: string;
    connections: string;
    linkedCases: string;
    linkConfirmed: string;
    linkProbable: string;
    kindPerson: string;
    kindOrg: string;
    kindPlace: string;
    kindEvent: string;
    kindDocument: string;
    kindInvestigation: string;
    kindLocation: string;
    coordinates: string;
    locations: string;
    country: string;
    year: string;
    period: string;
    category: string;
    askAi: string;
    askPlaceholder: string;
    aiModules: string;
    aiOfflineNote: string;
    aiProvider: string;
    aiNoKeys: string;
    aiError: string;
    aiConfigured: string;
    aiNotConfigured: string;
    aiBadQuestion: string;
    externalSearch: string;
    searchWikipedia: string;
    searchScholar: string;
    openOriginal: string;
    license: string;
    adminPanel: string;
    adminLead: string;
    aiLog: string;
    noAiLog: string;
    banAction: string;
    unbanAction: string;
    users: string;
    articlesAdmin: string;
    investigationsAdmin: string;
    forumAdmin: string;
    statusDraft: string;
    statusReview: string;
    statusPublished: string;
    statusRejected: string;
    statusArchived: string;
    overview: string;
    activeCases: string;
    markers: string;
    entities: string;
    documents: string;
    exploreMap: string;
    latestMaterials: string;
    heroLead: string;
    heroCta: string;
    heroCtaSecondary: string;
    sections: string;
    moderatorNote: string;
    reportSent: string;
    delete: string;
    pin: string;
    locked: string;
    banned: string;
    bannedNote: string;
    memberSince: string;
    savedItems: string;
    nothingSaved: string;
    adminOnly: string;
    aiDisclaimer: string;
  };
  categories: {
    "human-monsters": string;
    paranormal: string;
    unsolved: string;
    unknown: string;
    "dark-history": string;
    "human-mind": string;
    "secret-files": string;
    "forgotten-mysteries": string;
  };
  map: {
    title: string;
    subtitle: string;
    hint: string;
    heat: string;
    masks: string;
    regionLabels: string;
    activityZones: string;
    dossier: string;
    dossierEmpty: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    countShown: string;
    layer: string;
  };
};

const ru: Dict = {
  brandTagline: "Атлас неизвестного",
  nav: {
    atlas: "Атлас",
    archive: "Архив",
    investigations: "Расследования",
    community: "Сообщество",
    ai: "AI",
    sources: "Источники",
    admin: "Админ",
    graph: "Граф",
  },
  ui: {
    search: "Поиск",
    searchPlaceholder: "Поиск по географии, людям, событиям…",
    filters: "Фильтры",
    layers: "Слои",
    reset: "Сбросить",
    close: "Закрыть",
    all: "Все",
    categories: "Категории",
    confidence: "Достоверность",
    sources: "Источники",
    related: "Связанное",
    timeline: "Хронология",
    facts: "Факты",
    evidence: "Вещдоки и документы",
    versions: "Версии",
    contradictions: "Противоречия",
    readMore: "Подробнее",
    readArticle: "Читать материал",
    openDossier: "Открыть досье",
    openCase: "Открыть дело",
    minutes: "мин чтения",
    tags: "Теги",
    language: "Язык",
    signIn: "Войти",
    signOut: "Выйти",
    signUp: "Регистрация",
    profile: "Профиль",
    login: "Логин",
    password: "Пароль",
    username: "Имя пользователя",
    submit: "Отправить",
    cancel: "Отмена",
    loading: "Загрузка…",
    error: "Ошибка",
    noResults: "Ничего не найдено",
    newDiscussion: "Новая тема",
    discussions: "Темы",
    replies: "Ответы",
    reactions: "Реакции",
    forumLead: "Форум платформы: обсуждение дел, версий и источников. Факты — отдельно от легенд.",
    threadTitle: "Заголовок темы",
    threadBody: "Сообщение",
    writeReply: "Ваш ответ",
    reply: "Ответить",
    threadEmpty: "Тем пока нет — начните первую",
    authRequired: "Войдите, чтобы создавать темы и отвечать",
    reportReason: "Причина жалобы",
    confirmDelete: "Удалить безвозвратно?",
    unpin: "Открепить",
    unlock: "Открыть тему",
    threadLocked: "Тема закрыта для новых ответов",
    report: "Жалоба",
    save: "В закладки",
    saved: "В закладках",
    copy: "Копировать",
    copied: "Скопировано",
    status: "Статус",
    role: "Роль",
    backToArchive: "Назад в архив",
    archiveLead: "Материалы и разборы платформы: каждый факт снабжён источником, каждая оценка — уровнем достоверности.",
    countArticles: "Материалов",
    casesLead: "Расследования, где факты отделены от версий, а каждая версия — от легенды.",
    caseActive: "Ведётся",
    caseCold: "Холодное",
    caseResolved: "Раскрыто",
    backToInvestigations: "К расследованиям",
    confirmedLinks: "Подтверждённые связи",
    probableLinks: "Предположительные связи",
    graphLegend: "Пунктир — предположение, сплошная — документированная связь",
    graphLead: "Сущности платформы и связи между ними: люди, организации, места и документы. Цвет — тип узла, стиль линии — статус связи.",
    graphSelectNode: "Выберите узел на схеме, чтобы увидеть его связи и связанные дела.",
    connections: "Связей",
    linkedCases: "Связанные дела",
    linkConfirmed: "подтверждено",
    linkProbable: "предположительно",
    kindPerson: "Персона",
    kindOrg: "Организация",
    kindPlace: "Место",
    kindEvent: "Событие",
    kindDocument: "Документ",
    kindInvestigation: "Расследование",
    kindLocation: "Точка на карте",
    coordinates: "Координаты",
    locations: "Места",
    country: "Страна",
    year: "Год",
    period: "Период",
    category: "Категория",
    askAi: "Спросить AI",
    askPlaceholder: "Задайте исследовательский вопрос…",
    aiModules: "Модули",
    aiOfflineNote: "AI работает без ключей: ответы недоступны, остальной сайт — да.",
    aiProvider: "Провайдер",
    aiNoKeys: "Ключи AI-провайдеров не настроены. Добавьте их в переменные окружения сервера (.env) — инструкция в AI-ДНЕВНИКЕ.",
    aiError: "Провайдер вернул ошибку. Попробуйте другого провайдера или повторите позже.",
    aiConfigured: "Готов",
    aiNotConfigured: "Нет ключа",
    aiBadQuestion: "Уточните вопрос: от 4 до 2000 символов.",
    externalSearch: "Внешние источники",
    searchWikipedia: "Википедия",
    searchScholar: "Научные работы",
    openOriginal: "Открыть оригинал",
    license: "Лицензия",
    adminPanel: "Административная панель",
    adminLead:
      "Управление платформой: роли и блокировки пользователей, статусы публикаций, модерация форума и журнал обращений к AI.",
    aiLog: "Журнал AI",
    noAiLog: "Обращений к AI пока не было",
    banAction: "Заблокировать",
    unbanAction: "Разблокировать",
    users: "Пользователи",
    articlesAdmin: "Статьи",
    investigationsAdmin: "Расследования",
    forumAdmin: "Форум",
    statusDraft: "Черновик",
    statusReview: "Проверка",
    statusPublished: "Опубликовано",
    statusRejected: "Отклонено",
    statusArchived: "Архивировано",
    overview: "Обзор",
    activeCases: "Активные дела",
    markers: "Метки",
    entities: "Сущности",
    documents: "Документы",
    exploreMap: "Открыть карту",
    latestMaterials: "Последние материалы",
    heroLead: "Интерактивная платформа расследований: карта мира, архив, досье и внешние источники — с явным разделением фактов и версий.",
    heroCta: "Открыть атлас",
    heroCtaSecondary: "Архив и расследования",
    sections: "Направления",
    moderatorNote: "Материал доступен после проверки модератором.",
    reportSent: "Жалоба отправлена модераторам",
    delete: "Удалить",
    pin: "Закрепить",
    locked: "Закрыто",
    banned: "Заблокирован",
    bannedNote: "Аккаунт заблокирован.",
    memberSince: "С нами с",
    savedItems: "Закладки",
    nothingSaved: "Пока ничего не сохранено",
    adminOnly: "Только для администраторов",
    aiDisclaimer: "AI-ответы могут содержать ошибки. Платформа помечает утверждения без подтверждения и всегда показывает источники.",
  },
  categories: {
    "human-monsters": "Человеческие монстры",
    paranormal: "Паранормальное",
    unsolved: "Нераскрытое",
    unknown: "Необъяснимое",
    "dark-history": "Тёмная история",
    "human-mind": "Разум человека",
    "secret-files": "Секретные файлы",
    "forgotten-mysteries": "Забытые загадки",
  },
  map: {
    title: "Карта мира",
    subtitle: "Объекты исследования по восьми направлениям",
    hint: "Нажмите на метку, чтобы открыть досье",
    heat: "Тепловые зоны",
    masks: "Гео-маски",
    regionLabels: "Названия регионов",
    activityZones: "Зоны активности",
    dossier: "Досье объекта",
    dossierEmpty: "Выберите метку на карте",
    zoomIn: "Приблизить",
    zoomOut: "Отдалить",
    resetView: "Сброс вида",
    countShown: "Показано объектов",
    layer: "слой",
  },
};

const en: Dict = {
  brandTagline: "Atlas of the unknown",
  nav: {
    atlas: "Atlas",
    archive: "Archive",
    investigations: "Investigations",
    community: "Community",
    ai: "AI",
    sources: "Sources",
    admin: "Admin",
    graph: "Graph",
  },
  ui: {
    search: "Search",
    searchPlaceholder: "Search geography, people, events…",
    filters: "Filters",
    layers: "Layers",
    reset: "Reset",
    close: "Close",
    all: "All",
    categories: "Categories",
    confidence: "Confidence",
    sources: "Sources",
    related: "Related",
    timeline: "Timeline",
    facts: "Facts",
    evidence: "Evidence & documents",
    versions: "Theories",
    contradictions: "Contradictions",
    readMore: "Read more",
    readArticle: "Read the article",
    openDossier: "Open dossier",
    openCase: "Open case",
    minutes: "min read",
    tags: "Tags",
    language: "Language",
    signIn: "Sign in",
    signOut: "Sign out",
    signUp: "Sign up",
    profile: "Profile",
    login: "Login",
    password: "Password",
    username: "Username",
    submit: "Submit",
    cancel: "Cancel",
    loading: "Loading…",
    error: "Error",
    noResults: "Nothing found",
    newDiscussion: "New discussion",
    discussions: "Discussions",
    replies: "Replies",
    reactions: "Reactions",
    forumLead: "Platform forum: discuss cases, theories and sources. Facts kept apart from legend.",
    threadTitle: "Thread title",
    threadBody: "Message",
    writeReply: "Your reply",
    reply: "Reply",
    threadEmpty: "No threads yet — start the first one",
    authRequired: "Sign in to create threads and reply",
    reportReason: "Reason for the report",
    confirmDelete: "Delete permanently?",
    unpin: "Unpin",
    unlock: "Unlock thread",
    threadLocked: "Thread is locked — new replies are disabled",
    report: "Report",
    save: "Bookmark",
    saved: "Bookmarked",
    copy: "Copy",
    copied: "Copied",
    status: "Status",
    role: "Role",
    backToArchive: "Back to archive",
    archiveLead: "Essays and breakdowns from the platform: every fact sourced, every claim graded.",
    countArticles: "Articles",
    casesLead: "Investigations where facts are separated from theories — and theories from legend.",
    caseActive: "Active",
    caseCold: "Cold",
    caseResolved: "Resolved",
    backToInvestigations: "Back to investigations",
    confirmedLinks: "Confirmed links",
    probableLinks: "Probable links",
    graphLegend: "Dashed — probable, solid — documented link",
    graphLead: "Platform entities and their links: people, organizations, places and documents. Color is the node type, line style is the evidential status.",
    graphSelectNode: "Select a node on the diagram to see its connections and related cases.",
    connections: "Connections",
    linkedCases: "Related cases",
    linkConfirmed: "confirmed",
    linkProbable: "probable",
    kindPerson: "Person",
    kindOrg: "Organization",
    kindPlace: "Place",
    kindEvent: "Event",
    kindDocument: "Document",
    kindInvestigation: "Investigation",
    kindLocation: "Map point",
    coordinates: "Coordinates",
    locations: "Places",
    country: "Country",
    year: "Year",
    period: "Period",
    category: "Category",
    askAi: "Ask AI",
    askPlaceholder: "Ask a research question…",
    aiModules: "Modules",
    aiOfflineNote: "AI runs keyless: answers unavailable, the rest of the site works.",
    aiProvider: "Provider",
    aiNoKeys: "AI provider keys are not configured. Add them to server environment variables (.env) — see the AI journal.",
    aiError: "The provider returned an error. Try another provider or retry later.",
    aiConfigured: "Ready",
    aiNotConfigured: "No key",
    aiBadQuestion: "Refine the question: 4 to 2000 characters.",
    externalSearch: "External sources",
    searchWikipedia: "Wikipedia",
    searchScholar: "Scholarly works",
    openOriginal: "Open original",
    license: "License",
    adminPanel: "Administration",
    adminLead:
      "Platform management: user roles and bans, publication statuses, forum moderation and the AI request journal.",
    aiLog: "AI log",
    noAiLog: "No AI requests yet",
    banAction: "Ban",
    unbanAction: "Unban",
    users: "Users",
    articlesAdmin: "Articles",
    investigationsAdmin: "Investigations",
    forumAdmin: "Forum",
    statusDraft: "Draft",
    statusReview: "Review",
    statusPublished: "Published",
    statusRejected: "Rejected",
    statusArchived: "Archived",
    overview: "Overview",
    activeCases: "Active cases",
    markers: "Markers",
    entities: "Entities",
    documents: "Documents",
    exploreMap: "Open the map",
    latestMaterials: "Latest materials",
    heroLead: "An interactive research platform: world map, archive, dossiers and external sources — with facts explicitly separated from theories.",
    heroCta: "Open the atlas",
    heroCtaSecondary: "Archive & investigations",
    sections: "Directions",
    moderatorNote: "Material becomes visible after moderator approval.",
    reportSent: "Report sent to moderators",
    delete: "Delete",
    pin: "Pin",
    locked: "Locked",
    banned: "Banned",
    bannedNote: "This account is banned.",
    memberSince: "Member since",
    savedItems: "Bookmarks",
    nothingSaved: "Nothing saved yet",
    adminOnly: "Administrators only",
    aiDisclaimer: "AI answers may contain errors. The platform marks unverified claims and always shows sources.",
  },
  categories: {
    "human-monsters": "Human Monsters",
    paranormal: "Paranormal",
    unsolved: "Unsolved",
    unknown: "Unknown",
    "dark-history": "Dark History",
    "human-mind": "Human Mind",
    "secret-files": "Secret Files",
    "forgotten-mysteries": "Forgotten Mysteries",
  },
  map: {
    title: "World map",
    subtitle: "Research objects across eight directions",
    hint: "Click a marker to open its dossier",
    heat: "Heat zones",
    masks: "Geo masks",
    regionLabels: "Region names",
    activityZones: "Activity zones",
    dossier: "Object dossier",
    dossierEmpty: "Select a marker on the map",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetView: "Reset view",
    countShown: "Objects shown",
    layer: "layer",
  },
};

const kk: Dict = {
  brandTagline: "Беймділік атласы",
  nav: {
    atlas: "Атлас",
    archive: "Мұрағат",
    investigations: "Тергеулер",
    community: "Қауымдастық",
    ai: "AI",
    sources: "Дереккөздер",
    admin: "Әкімші",
    graph: "Граф",
  },
  ui: {
    search: "Іздеу",
    searchPlaceholder: "География, адамдар, оқиғалар бойынша іздеу…",
    filters: "Сүзгілер",
    layers: "Қабаттар",
    reset: "Қалпына келтіру",
    close: "Жабу",
    all: "Барлығы",
    categories: "Санаттар",
    confidence: "Дәлелдік деңгейі",
    sources: "Дереккөздер",
    related: "Байланысты",
    timeline: "Хронология",
    facts: "Фактілер",
    evidence: "Дәлелдер мен құжаттар",
    versions: "Нұсқалар",
    contradictions: "Қайшылықтар",
    readMore: "Толығырақ",
    readArticle: "Материалды оқу",
    openDossier: "Сақшаны ашу",
    openCase: "Істі ашу",
    minutes: "мин оқу",
    tags: "Тегтер",
    language: "Тіл",
    signIn: "Кіру",
    signOut: "Шығу",
    signUp: "Тіркелу",
    profile: "Профиль",
    login: "Логин",
    password: "Құпиясөз",
    username: "Пайдаланушы аты",
    submit: "Жіберу",
    cancel: "Болдырмау",
    loading: "Жүктелуде…",
    error: "Қате",
    noResults: "Ештеңе табылмады",
    newDiscussion: "Жаңа тақырып",
    discussions: "Тақырыптар",
    replies: "Жауаптар",
    reactions: "Реакциялар",
    forumLead: "Платформа форумы: істер, нұсқалар және дереккөздер талқысы. Фактілер аңыздардан бөлек.",
    threadTitle: "Тақырып атауы",
    threadBody: "Хабарлама",
    writeReply: "Сіздің жауабыңыз",
    reply: "Жауап беру",
    threadEmpty: "Әзірге тақырып жоқ — біріншісін бастаңыз",
    authRequired: "Тақырыптар жасау және жауап беру үшін кіріңіз",
    reportReason: "Шағым себебі",
    confirmDelete: "Жазбаны қайтарымсыз жою керек пе?",
    unpin: "Бекітуді алу",
    unlock: "Тақырыпты ашу",
    threadLocked: "Тақырып жабық — жаңа жауаптар жоқ",
    report: "Шағым",
    save: "Бөбелге",
    saved: "Сақталды",
    copy: "Көшіру",
    copied: "Көшірілді",
    status: "Күй",
    role: "Рөл",
    backToArchive: "Мұрағатқа оралу",
    archiveLead: "Платформаның материалдары мен талдаулары: әр факт дереккөзбен, әр баға дәлелдеме деңгейімен.",
    countArticles: "Материалдар",
    casesLead: "Факттар нұсқалардан бөлінген тергеулер.",
    caseActive: "Жүріп жатыр",
    caseCold: "Суық",
    caseResolved: "Ашылған",
    backToInvestigations: "Тергеулерге",
    confirmedLinks: "Расталған байланыстар",
    probableLinks: "Болжамды байланыстар",
    graphLegend: "Үзік сызық — болжам, тұтас — құжатталған байланыс",
    graphLead: "Платформа нысандары мен олардың байланыстары: адамдар, ұйымдар, орындар және құжаттар.",
    graphSelectNode: "Байланыстары мен істерін көру үшін схемадан торап таңдаңыз.",
    connections: "Байланыстар",
    linkedCases: "Байланысты істер",
    linkConfirmed: "расталды",
    linkProbable: "болжамды",
    kindPerson: "Тұлға",
    kindOrg: "Ұйым",
    kindPlace: "Орын",
    kindEvent: "Оқиға",
    kindDocument: "Құжат",
    kindInvestigation: "Тергеу",
    kindLocation: "Карта нүктесі",
    coordinates: "Координаттар",
    locations: "Орындар",
    country: "Ел",
    year: "Жыл",
    period: "Кезең",
    category: "Санат",
    askAi: "AI-дан сұрау",
    askPlaceholder: "Зерттеу сұрағын қойыңыз…",
    aiModules: "Модульдер",
    aiOfflineNote: "AI кілтсіз жұмыс істейді: жауаптар жоқ, сайттың қалғаны істейді.",
    aiProvider: "Провайдер",
    aiNoKeys: "AI провайдер кілттері орнатылмаған. Оларды сервер орта айнымалыларына (.env) қосыңыз.",
    aiError: "Провайдер қате қайтарды. Басқа провайдерді таңдап көріңіз.",
    aiConfigured: "Дайын",
    aiNotConfigured: "Кілт жоқ",
    aiBadQuestion: "Сұрақты нақтылаңыз: 4–2000 таңба.",
    externalSearch: "Сыртқы дереккөздер",
    searchWikipedia: "Уикипедия",
    searchScholar: "Ғылыми еңбектер",
    openOriginal: "Түпнұсқаны ашу",
    license: "Лицензия",
    adminPanel: "Әкімшілік панелі",
    adminLead:
      "Платформаны басқару: пайдаланушы рөлдері мен бұғаттаулар, жарияланым күйлері, форум модерациясы және AI сұраулар журналы.",
    aiLog: "AI журналы",
    noAiLog: "AI сұраулары әзірше жоқ",
    banAction: "Бұғаттау",
    unbanAction: "Бұғаттан шығару",
    users: "Пайдаланушылар",
    articlesAdmin: "Мақалалар",
    investigationsAdmin: "Тергеулер",
    forumAdmin: "Форум",
    statusDraft: "Жоба",
    statusReview: "Тексеру",
    statusPublished: "Жарияланды",
    statusRejected: "Қабылданбады",
    statusArchived: "Мұрағатталды",
    overview: "Шолу",
    activeCases: "Белсенді істер",
    markers: "Белгілер",
    entities: "Субъектілер",
    documents: "Құжаттар",
    exploreMap: "Картаны ашу",
    latestMaterials: "Соңғы материалдар",
    heroLead: "Зерттеудің интерактивтік платформасы: әлем картасы, мұрағат, сақшалар және сыртқы дереккөздер — фактілер мен нұсқалар анық бөлінген.",
    heroCta: "Атласты ашу",
    heroCtaSecondary: "Мұрағат пен тергеулер",
    sections: "Бағыттар",
    moderatorNote: "Материал модератор тексергеннен кейін көрінеді.",
    reportSent: "Шағым модераторларға жіберілді",
    delete: "Жою",
    pin: "Жабыстыру",
    locked: "Жабық",
    banned: "Бұғатталған",
    bannedNote: "Аккаунт жабылып тұр.",
    memberSince: "Азамат болған",
    savedItems: "Бөбелдер",
    nothingSaved: "Әзірге ештеңе сақталмады",
    adminOnly: "Тек әкімшілерге",
    aiDisclaimer: "AI жауаптарында қате болуы мүмкін. Платформа расталмаған тұжырымдарды белгілейді.",
  },
  categories: {
    "human-monsters": "Адами құбыжықтар",
    paranormal: "Паронормальді",
    unsolved: "Шешілмеген",
    unknown: "Түсіндірілмеген",
    "dark-history": "Қара тарих",
    "human-mind": "Адам санасы",
    "secret-files": "Құпия файлдар",
    "forgotten-mysteries": "Ұмытылған жұмбақтар",
  },
  map: {
    title: "Әлем картасы",
    subtitle: "Сегіз бағыт бойынша зерттеу нысандары",
    hint: "Досьені ашу үшін белгіні басыңыз",
    heat: "Жылу аймақтары",
    masks: "Гео-маскалар",
    regionLabels: "Аймақ атаулары",
    activityZones: "Белсенділік аймақтары",
    dossier: "Нысан сақшасы",
    dossierEmpty: "Картадан белгі таңдаңыз",
    zoomIn: "Үлкейту",
    zoomOut: "Кішірейту",
    resetView: "Көріністі қалпына келтіру",
    countShown: "Көрсетілген нысандар",
    layer: "қабат",
  },
};

const DICTS: Record<Locale, Dict> = { ru, en, kk };

export function dict(locale: Locale): Dict {
  return DICTS[locale] ?? ru;
}

export function normalizeLocale(value: string | undefined | null): Locale {
  return value === "en" || value === "kk" ? value : "ru";
}
