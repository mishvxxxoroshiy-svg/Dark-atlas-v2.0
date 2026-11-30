import type { LocalizedText } from "./types";

export interface ExternalApi {
  name: string;
  url: string;
  license: string;
  note: LocalizedText;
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
      kk: "Жалпы анықтама мақалалары. Сілтемелер Уикипедия түпнұсқасына апарады.",
    },
  },
  {
    name: "Crossref",
    url: "https://api.crossref.org",
    license: "Metadata: CC0 / publisher terms",
    note: {
      ru: "Научные публикации: DOI, авторы, журналы. Метаданные открыты.",
      en: "Scholarly publishing metadata: DOIs, authors, journals.",
      kk: "Ғылыми жарияланымдар: DOI, авторлар, журналдар. Метадеректер ашық.",
    },
  },
  {
    name: "OpenAlex",
    url: "https://docs.openalex.org",
    license: "CC0",
    note: {
      ru: "Индекс научных работ и связей между ними. Открытые данные.",
      en: "Index of scholarly works and their connections. Open data.",
      kk: "Ғылыми еңбектер мен олардың байланыстарының индексі. Ашық деректер.",
    },
  },
  {
    name: "Wikidata",
    url: "https://www.wikidata.org/wiki/Wikidata:Main_Page",
    license: "CC0",
    note: {
      ru: "Структурированные факты о людях, событиях и местах.",
      en: "Structured facts about people, events and places.",
      kk: "Адамдар, оқиғалар мен орындар туралы құрылымдық фактілер.",
    },
  },
  {
    name: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/Commons:Welcome",
    license: "per-file (CC BY / CC BY-SA / PD)",
    note: {
      ru: "Свободные изображения; лицензия указывается для каждого файла.",
      en: "Free images; licence is specified per file.",
      kk: "Еркін суреттер; лицензия әр файл үшін көрсетіледі.",
    },
  },
  {
    name: "Internet Archive",
    url: "https://archive.org/developers/advancedsearch.html",
    license: "per-item",
    note: {
      ru: "Оцифрованные документы и книги; права зависят от конкретного экземпляра.",
      en: "Digitized documents and books; rights depend on the item.",
      kk: "Цифрланған құжаттар мен кітаптар; құқықтар данаға байланысты.",
    },
  },
];
