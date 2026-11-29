export interface ExternalApi {
  name: string;
  url: string;
  license: string;
  note: { ru: string; en: string; kk?: string };
}

/**
 * Free, keyless external research APIs used by the platform.
 * Attribution and original links are always preserved.
 */
export const EXTERNAL_APIS: ExternalApi[] = [
  {
    name: "Wikipedia API",
    url: "https://www.mediawiki.org/wiki/API:REST_API",
    license: "CC BY-SA 4.0",
    note: {
      ru: "Общие справочные статьи. Ссылки ведут на оригинал Википедии.",
      en: "General reference articles. Links point to the original Wikipedia page.",
    },
  },
  {
    name: "Crossref",
    url: "https://api.crossref.org",
    license: "Metadata: CC0 / publisher terms",
    note: {
      ru: "Научные публикации: DOI, авторы, журналы. Метаданные открыты.",
      en: "Scholarly publishing metadata: DOIs, authors, journals.",
    },
  },
  {
    name: "OpenAlex",
    url: "https://docs.openalex.org",
    license: "CC0",
    note: {
      ru: "Индекс научных работ и связей между ними. Открытые данные.",
      en: "Index of scholarly works and their connections. Open data.",
    },
  },
  {
    name: "Wikidata",
    url: "https://www.wikidata.org/wiki/Wikidata:Main_Page",
    license: "CC0",
    note: {
      ru: "Структурированные факты о людях, событиях и местах.",
      en: "Structured facts about people, events and places.",
    },
  },
  {
    name: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/Commons:Welcome",
    license: "per-file (CC BY / CC BY-SA / PD)",
    note: {
      ru: "Свободные изображения; лицензия указывается для каждого файла.",
      en: "Free images; licence is specified per file.",
    },
  },
  {
    name: "Internet Archive",
    url: "https://archive.org/developers/advancedsearch.html",
    license: "per-item",
    note: {
      ru: "Оцифрованные документы и книги; права зависят от конкретного экземпляра.",
      en: "Digitized documents and books; rights depend on the item.",
    },
  },
];
