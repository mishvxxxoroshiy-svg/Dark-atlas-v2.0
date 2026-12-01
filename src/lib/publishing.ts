import { ARTICLES } from "./articles";
import { INVESTIGATIONS } from "./investigations";
import { db } from "./store";
import type { ContentStatus } from "./store";
import type { Article, Investigation } from "./types";

export type PublicationStatus = ContentStatus["status"];

const DEFAULT_STATUS: PublicationStatus = "published";

export function publicationStatus(key: string): PublicationStatus {
  return db().contentStatus[key]?.status ?? DEFAULT_STATUS;
}

export function visibleArticles(): Article[] {
  return ARTICLES.filter((a) => publicationStatus(a.slug) === DEFAULT_STATUS);
}

export function visibleInvestigations(): Investigation[] {
  return INVESTIGATIONS.filter((i) => publicationStatus(i.slug) === DEFAULT_STATUS);
}
