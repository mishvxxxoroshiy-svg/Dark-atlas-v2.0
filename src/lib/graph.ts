import type { GraphEntity, GraphLink } from "./types";

/**
 * Starter relationship graph. Every link is labelled with its evidential
 * status: "confirmed" (documented by records) or "probable" (inferred,
 * plausible, but not proven by a primary source).
 */
export const GRAPH_ENTITIES: GraphEntity[] = [
  {
    id: "ent-dyatlov-igor",
    kind: "person",
    name: { ru: "Игорь Дятлов", en: "Igor Dyatlov" },
    note: {
      ru: "Студент УПИ, руководитель погибшей группы.",
      en: "UPI student, leader of the group that died.",
    },
    years: "1936–1959",
  },
  {
    id: "ent-upi",
    kind: "org",
    name: { ru: "Уральский политехнический институт", en: "Ural Polytechnic Institute" },
    note: {
      ru: "Организация маршрута; владелец группы.",
      en: "Organizer of the route.",
    },
  },
  {
    id: "ent-sverdlovsk-region",
    kind: "place",
    name: { ru: "Свердловская область", en: "Sverdlovsk Oblast" },
    note: {
      ru: "Регион, где велись поиски и следствие.",
      en: "Region of the search and inquiry.",
    },
  },
  {
    id: "ent-goloshchekin",
    kind: "person",
    name: { ru: "Филипп Голощёкин", en: "Filipp Goloshchekin" },
    note: {
      ru: "Секретарь крайкома, инициатор «Малого Октября».",
      en: "Regional secretary, initiator of the 'Little October'.",
    },
    years: "1876–1941",
  },
  {
    id: "ent-kazakh-assr",
    kind: "place",
    name: { ru: "Казакская АССР", en: "Kazakh ASSR" },
    note: {
      ru: "Автономная республика, охваченная голодом 1931–1933 гг.",
      en: "Autonomous republic struck by the 1931–1933 famine.",
    },
  },
  {
    id: "ent-spr",
    kind: "org",
    name: { ru: "Общество психических исследований", en: "Society for Psychical Research" },
    note: {
      ru: "Вело наблюдение в Энфилде; архив хранит дневники.",
      en: "Ran the Enfield observation; archive holds the diaries.",
    },
    years: "1882–",
  },
  {
    id: "ent-metpolice",
    kind: "org",
    name: { ru: "Скотленд-Ярд", en: "Scotland Yard" },
    note: {
      ru: "Вело дело «Уайтчепл»; файлы MEPO 3/140.",
      en: "Ran the Whitechapel file; MEPO 3/140.",
    },
  },
  {
    id: "ent-swinburn",
    kind: "person",
    name: { ru: "Фредерик Эбберлайн", en: "Frederick Abberline" },
    note: {
      ru: "Ведущий сыщик Ярда по делам Ист-Энда.",
      en: "Yard's lead detective for the East End.",
    },
    years: "1843–1929",
  },
  {
    id: "ent-case15",
    kind: "document",
    name: { ru: "Уголовное дело № 15", en: "Criminal case No. 15" },
    note: {
      ru: "Дело о гибели группы Дятлова; частично рассекречено.",
      en: "The Dyatlov inquiry file; partially declassified.",
    },
    years: "1959",
  },
  {
    id: "ent-dear-boss",
    kind: "document",
    name: { ru: "Письмо «Dear Boss»", en: "'Dear Boss' letter" },
    note: {
      ru: "Письмо в Central News Agency, породившее имя «Джек-потрошитель».",
      en: "The letter that coined 'Jack the Ripper'.",
    },
    years: "1888",
  },
  {
    id: "ent-census-1937",
    kind: "document",
    name: { ru: "Перепись 1937 года", en: "The 1937 census" },
    note: {
      ru: "«Расстрельная» перепись: зафиксировала демографический провал.",
      en: "The census that recorded the demographic collapse.",
    },
    years: "1937",
  },
  {
    id: "ent-kholat",
    kind: "location",
    name: { ru: "Перевал Дятлова", en: "Dyatlov Pass" },
    note: {
      ru: "Склон Холат-Сяхыл, место гибели группы.",
      en: "The Kholat Syakhl slope where the group died.",
    },
  },
  {
    id: "ent-whitechapel",
    kind: "location",
    name: { ru: "Уайтчепл", en: "Whitechapel" },
    note: {
      ru: "Район Лондона, где произошли убийства 1888 г.",
      en: "The London district of the 1888 murders.",
    },
  },
  {
    id: "ent-hodgson-house",
    kind: "location",
    name: { ru: "Дом Ходжсонов, Грин-стрит", en: "The Hodgson house, Green Street" },
    note: {
      ru: "Адрес событий в Энфилде.",
      en: "The Enfield events address.",
    },
  },
];

export const GRAPH_LINKS: GraphLink[] = [
  // Dyatlov cluster
  { source: "ent-dyatlov-igor", target: "ent-upi", label: { ru: "студент", en: "student of" }, confidence: "confirmed" },
  { source: "ent-dyatlov-igor", target: "ent-kholat", label: { ru: "погиб", en: "died at" }, confidence: "confirmed" },
  { source: "ent-upi", target: "ent-sverdlovsk-region", label: { ru: "находится в", en: "located in" }, confidence: "confirmed" },
  { source: "ent-case15", target: "ent-kholat", label: { ru: "документирует", en: "documents" }, confidence: "confirmed" },
  { source: "ent-case15", target: "ent-dyatlov-igor", label: { ru: "фигурант", en: "names" }, confidence: "confirmed" },

  // Famine cluster
  { source: "ent-goloshchekin", target: "ent-kazakh-assr", label: { ru: "руководил", en: "governed" }, confidence: "confirmed" },
  { source: "ent-census-1937", target: "ent-kazakh-assr", label: { ru: "фиксирует потери", en: "records losses in" }, confidence: "confirmed" },
  { source: "ent-goloshchekin", target: "ent-census-1937", label: { ru: "не дожил до", en: "preceded" }, confidence: "probable" },

  // Enfield cluster
  { source: "ent-spr", target: "ent-hodgson-house", label: { ru: "наблюдала", en: "observed" }, confidence: "confirmed" },

  // Ripper cluster
  { source: "ent-metpolice", target: "ent-whitechapel", label: { ru: "расследовала", en: "investigated" }, confidence: "confirmed" },
  { source: "ent-swinburn", target: "ent-metpolice", label: { ru: "служил", en: "served in" }, confidence: "confirmed" },
  { source: "ent-dear-boss", target: "ent-whitechapel", label: { ru: "связано с", en: "linked to" }, confidence: "probable" },
];

export const GRAPH_ENTITY_BY_ID = new Map(GRAPH_ENTITIES.map((e) => [e.id, e]));
