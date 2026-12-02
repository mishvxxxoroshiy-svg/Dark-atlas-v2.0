/**
 * Core domain types of the DARK ATLAS platform.
 *
 * Localization policy:
 *  - Interface texts: fully localized (ru / en / kk) in src/lib/i18n.ts
 *  - Research content: localized titles and summaries (ru / en), Kazakh falls
 *    back to Russian through the helpers below. This is an honest trade-off:
 *    source research is written in ru/en, and we never machine-translate facts.
 */

export type Locale = "ru" | "en" | "kk";

export type LocalizedText = { ru: string; en: string; kk?: string };

/** How well a statement is supported. This is central to the project brief. */
export type Confidence = "confirmed" | "documented" | "disputed" | "unverified";

export type EntityKind =
  | "person"
  | "org"
  | "place"
  | "event"
  | "document"
  | "investigation"
  | "location";

export const ENTITY_KINDS: EntityKind[] = [
  "person",
  "org",
  "place",
  "event",
  "document",
  "investigation",
  "location",
];

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface SourceRef {
  label: string;
  url: string;
  license?: string;
}

/* ── CMS building blocks ─────────────────────────────────────────────────── */

export type EditorBlock =
  | { id: string; kind: "p" | "h" | "quote"; text: LocalizedText }
  | { id: string; kind: "list"; items: LocalizedText[] }
  | { id: string; kind: "table"; head: string[]; rows: string[][] }
  | {
      id: string;
      kind: "image";
      src: string;
      alt?: string;
      caption?: LocalizedText;
      credit?: string;
      license?: string;
      originUrl?: string;
    };

export interface MediaRef {
  src: string;
  thumb?: string;
  alt?: string;
  caption?: LocalizedText;
  credit?: string;
  license?: string;
  originUrl?: string;
}

export interface InvestigationExtras {
  documents?: LocalizedText[];
  testimonies?: LocalizedText[];
  science?: LocalizedText[];
  hypotheses?: LocalizedText[];
  conclusion?: LocalizedText[];
}

export interface MapLocation {
  id: string;
  category: CategoryId;
  coords: GeoPoint;
  country: string;
  year: string;
  title: LocalizedText;
  summary: LocalizedText;
  confidence: Confidence;
  /** Short line shown on hover in the map dossier. */
  statusNote: LocalizedText;
  investigationIds: string[];
  image?: { src: string; credit: string };
  sources: SourceRef[];
}

export interface Theory {
  title: LocalizedText;
  body: LocalizedText;
  confidence: Confidence;
}

export interface TimelineEntry {
  date: string;
  text: LocalizedText;
  kind: "event" | "evidence" | "decision" | "search";
}

export interface Investigation {
  id: string;
  slug: string;
  category: CategoryId;
  status: "active" | "cold" | "resolved";
  period: string;
  title: LocalizedText;
  summary: LocalizedText;
  /** Documented backbone of the case — facts first. */
  facts: LocalizedText[];
  /** Surviving physical/ documentary evidence. */
  evidence: LocalizedText[];
  versions: Theory[];
  contradictions: LocalizedText[];
  timeline: TimelineEntry[];
  locationIds: string[];
  entityIds: string[];
  sources: SourceRef[];
}

export interface Article {
  id: string;
  slug: string;
  category: CategoryId;
  date: string;
  readMinutes: number;
  tags: string[];
  title: LocalizedText;
  excerpt: LocalizedText;
  /** Block-based content: heading or paragraph. */
  blocks: Array<{ kind: "p" | "h"; text: LocalizedText }>;
  confidence: Confidence;
  locationIds: string[];
  investigationId?: string;
  sources: SourceRef[];
}

export interface GraphEntity {
  id: string;
  kind: EntityKind;
  name: LocalizedText;
  note: LocalizedText;
  years?: string;
}

export interface GraphLink {
  source: string;
  target: string;
  label: LocalizedText;
  confidence: "confirmed" | "probable";
}

export type CategoryId =
  | "human-monsters"
  | "paranormal"
  | "unsolved"
  | "unknown"
  | "dark-history"
  | "human-mind"
  | "secret-files"
  | "forgotten-mysteries";

export interface Category {
  id: CategoryId;
  code: string;
  name: LocalizedText;
  description: LocalizedText;
  color: string;
  glyph: string;
}

export function pick(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.ru;
}
