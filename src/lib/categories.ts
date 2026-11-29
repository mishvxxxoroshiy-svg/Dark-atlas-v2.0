import type { Category, CategoryId } from "./types";

/** The eight research directions of DARK ATLAS. */
export const CATEGORIES: Category[] = [
  {
    id: "human-monsters",
    code: "HM-01",
    name: {
      ru: "Человеческие монстры",
      en: "Human Monsters",
      kk: "Адами құбыжықтар",
    },
    description: {
      ru: "Документированные преступники и серии преступлений: хроника, следствие, версии.",
      en: "Documented criminals and serial crimes: chronology, investigation, theories.",
      kk: "Құжатталған қылмыскерлер және көптеген қылмыстар: деректер, тергеу, нұсқалар.",
    },
    color: "#e5484d",
    glyph: "◀",
  },
  {
    id: "paranormal",
    code: "PN-02",
    name: { ru: "Паранормальное", en: "Paranormal", kk: "Паронормальді" },
    description: {
      ru: "Свидетельства и явления вне научного объяснения — с жёстким разделением фактов и легенд.",
      en: "Accounts and phenomena outside scientific explanation — facts kept apart from legend.",
      kk: "Ғылыми түсіндіруден тыс құбылыстар — фактілер мен аңыздар бөлінген.",
    },
    color: "#9e6ce0",
    glyph: "◈",
  },
  {
    id: "unsolved",
    code: "US-03",
    name: { ru: "Нераскрытое", en: "Unsolved", kk: "Шешілмеген" },
    description: {
      ru: "Дела без финала: пропавшие экспедиции, исчезновения, открытые вопросы следствия.",
      en: "Cases without an ending: lost expeditions, disappearances, open questions.",
      kk: "Соңы жоқ істер: жоғалған экспедициялар, көмескі жоғалыулар.",
    },
    color: "#f5a524",
    glyph: "◉",
  },
  {
    id: "unknown",
    code: "UN-04",
    name: { ru: "Необъяснимое", en: "Unknown", kk: "Түсіндірілмеген" },
    description: {
      ru: "События, которые наука пока не может объяснить однозначно.",
      en: "Events science cannot yet explain unambiguously.",
      kk: "Ғылым әлі бірмәнді түсіндіре алмаған оқиғалар.",
    },
    color: "#3dd6c3",
    glyph: "◎",
  },
  {
    id: "dark-history",
    code: "DH-05",
    name: { ru: "Тёмная история", en: "Dark History", kk: "Қара тарих" },
    description: {
      ru: "Подтверждённые страницы прошлого, о которых предпочитают молчать.",
      en: "Confirmed pages of the past that are usually left unspoken.",
      kk: "Өткеннің расталған, бірақ үнсіз қалдырылған беттері.",
    },
    color: "#9e2b38",
    glyph: "▮",
  },
  {
    id: "human-mind",
    code: "MD-06",
    name: { ru: "Разум человека", en: "Human Mind", kk: "Адам санасы" },
    description: {
      ru: "Психология экстремальных состояний, массовых явлений и поведения под давлением.",
      en: "Psychology of extreme states, crowd phenomena and behaviour under pressure.",
      kk: "Шектен тыс жағдайлар психологиясы және қысымдағы мінез-құлық.",
    },
    color: "#5b9df5",
    glyph: "◐",
  },
  {
    id: "secret-files",
    code: "SF-07",
    name: { ru: "Секретные файлы", en: "Secret Files", kk: "Құпия файлдар" },
    description: {
      ru: "Рассекреченные архивы, грифы и документы, изменившие картину событий.",
      en: "Declassified archives, stamps and documents that changed the picture.",
      kk: "Жарияланған мұрағаттар мен оқиғалар бейнесін өзгерткен құжаттар.",
    },
    color: "#eac54f",
    glyph: "▣",
  },
  {
    id: "forgotten-mysteries",
    code: "FM-08",
    name: {
      ru: "Забытые загадки",
      en: "Forgotten Mysteries",
      kk: "Ұмытылған жұмбақтар",
    },
    description: {
      ru: "Утраченные цивилизации, места и артефакты, выпавшие из учебников.",
      en: "Lost civilizations, places and artifacts that fell out of the textbooks.",
      kk: "Оқулықтардан түскен өркениеттер, орындар және артефактілер.",
    },
    color: "#8fbf6a",
    glyph: "⬡",
  },
];

const BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getCategory(id: CategoryId): Category {
  return BY_ID.get(id) ?? CATEGORIES[0];
}

export const CONFIDENCE_STYLE: Record<string, { label: { ru: string; en: string; kk?: string }; className: string }> = {
  confirmed: {
    label: { ru: "Подтверждено", en: "Confirmed", kk: "Расталған" },
    className: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  },
  documented: {
    label: { ru: "Документально", en: "Documented", kk: "Құжатталған" },
    className: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  },
  disputed: {
    label: { ru: "Спорно", en: "Disputed", kk: "Даулы" },
    className: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  },
  unverified: {
    label: { ru: "Непроверено", en: "Unverified", kk: "Тексерілмеген" },
    className: "border-zinc-500/40 bg-zinc-500/10 text-zinc-300",
  },
};
