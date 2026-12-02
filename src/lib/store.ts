import fs from "node:fs";
import path from "node:path";
import type { Role, SessionUser } from "./auth-types";
import type { CategoryId, Confidence, GeoPoint, LocalizedText, SourceRef } from "./types";

/**
 * Simple durable JSON store. Works locally and on a Node host; on Cloudflare
 * Workers the same interface can be backed by D1 without touching call sites.
 */

const DATA_DIR = path.join(process.cwd(), "data");

export interface StoredUser extends SessionUser {
  passwordHash: string;
  bio?: string;
  banned?: boolean;
  /** ISO time of the user's last forum post — used for anti-spam rate limiting. */
  lastPostAt?: string;
}

export interface Thread {
  id: string;
  categoryId: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  pinned?: boolean;
  locked?: boolean;
  /** Optional link to platform material: "article:slug" or "investigation:slug". */
  linkedKey?: string;
  /** Author admits the thread contains unconfirmed versions — shown as a badge. */
  unverified?: boolean;
  replies: Reply[];
  reports: { by: string; reason: string; at: string }[];
}

export interface Reply {
  id: string;
  threadId: string;
  parentId?: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  reactions: { up: number; down: number };
  reactors: Record<string, "up" | "down">;
  reports: { by: string; reason: string; at: string }[];
  /** Optional evidence links attached by the author. */
  links?: { label: string; url: string }[];
}

export interface ContentStatus {
  status: "draft" | "review" | "published" | "rejected" | "archived";
  note?: string;
}

/* ── CMS ─────────────────────────────────────────────────────────────────── */

export type ContentKind = "article" | "investigation";
export type PubStatus = ContentStatus["status"];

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

export interface DraftData {
  title: LocalizedText;
  excerpt?: LocalizedText;
  summary?: LocalizedText;
  category: CategoryId;
  tags?: string[];
  date?: string;
  readMinutes?: number;
  cover?: MediaRef | null;
  seo?: { title?: string; description?: string };
  blocks?: EditorBlock[];
  facts?: LocalizedText[];
  evidence?: LocalizedText[];
  versions?: { title: LocalizedText; body: LocalizedText; confidence: Confidence }[];
  contradictions?: LocalizedText[];
  timeline?: { date: string; text: LocalizedText; kind: "event" | "evidence" | "decision" | "search" }[];
  extras?: InvestigationExtras;
  locationIds?: string[];
  investigationId?: string;
  sources?: SourceRef[];
}

export interface DraftDoc {
  key: string; // "article:slug" | "investigation:slug"
  kind: ContentKind;
  slug: string;
  overridesStatic: boolean;
  createdAt: string;
  updatedAt: string;
  updatedBy: string;
  updatedByName: string;
  status: PubStatus;
  data: DraftData;
}

export interface Revision {
  id: string;
  key: string;
  at: string;
  by: string;
  byName: string;
  label: "manual" | "autosave" | "restore" | "ai-apply" | "publish";
  data: DraftData;
}

export interface AuditEntry {
  id: string;
  at: string;
  by: string;
  byName: string;
  action: string;
  target: string;
  detail?: string;
}

export interface MediaItem extends MediaRef {
  id: string;
  title: string;
  addedBy: string;
  addedByName: string;
  addedAt: string;
}

/* ── Map edits ───────────────────────────────────────────────────────────── */

export interface LocationOverride {
  id: string;
  title?: LocalizedText;
  summary?: LocalizedText;
  statusNote?: LocalizedText;
  category?: CategoryId;
  coords?: GeoPoint;
  country?: string;
  year?: string;
  confidence?: Confidence;
  investigationIds?: string[];
  sources?: SourceRef[];
  image?: { src: string; credit: string };
  /** AI suggestions land as draft until an editor verifies coordinates. */
  status?: "draft" | "published";
  createdBy?: string;
  updatedBy?: string;
  updatedAt?: string;
}

/* ── User workspace ──────────────────────────────────────────────────────── */

export interface Bookmark {
  id: string;
  userId: string;
  key: string;
  kind: "article" | "investigation" | "location";
  title: string;
  href: string;
  at: string;
}

export interface ReadingEntry {
  id: string;
  userId: string;
  href: string;
  title: string;
  at: string;
}

export interface Note {
  id: string;
  userId: string;
  targetKey?: string;
  targetTitle?: string;
  text: string;
  at: string;
}

export interface Notice {
  id: string;
  userId: string;
  text: string;
  href?: string;
  at: string;
  read?: boolean;
}

export interface Subscription {
  email: string;
  locale: string;
  at: string;
}

interface DbShape {
  users: StoredUser[];
  threads: Thread[];
  contentStatus: Record<string, ContentStatus>;
  aiLog: { id: string; at: string; module: string; provider: string; ok: boolean }[];
  drafts: Record<string, DraftDoc>;
  revisions: Revision[];
  auditLog: AuditEntry[];
  media: MediaItem[];
  bookmarks: Bookmark[];
  readingHistory: ReadingEntry[];
  notes: Note[];
  notices: Notice[];
  subscriptions: Subscription[];
  locationOverrides: Record<string, LocationOverride>;
  views: Record<string, number>;
  reputation: Record<string, number>;
}

const EMPTY: DbShape = {
  users: [],
  threads: [],
  contentStatus: {},
  aiLog: [],
  drafts: {},
  revisions: [],
  auditLog: [],
  media: [],
  bookmarks: [],
  readingHistory: [],
  notes: [],
  notices: [],
  subscriptions: [],
  locationOverrides: {},
  views: {},
  reputation: {},
};

let cache: DbShape | null = null;

function dbPath(): string {
  return path.join(DATA_DIR, "db.json");
}

export function db(): DbShape {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(dbPath(), "utf8")) as Partial<DbShape>;
  } catch {
    cache = structuredClone(EMPTY);
  }
  for (const key of Object.keys(EMPTY) as (keyof DbShape)[]) {
    if (cache[key] === undefined || cache[key] === null) {
      cache[key] = structuredClone(EMPTY[key]);
    }
  }
  return cache;
}

export function save(): void {
  if (!cache) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(dbPath(), JSON.stringify(cache, null, 2), "utf8");
}

export function publicUser(u: StoredUser): SessionUser {
  return { id: u.id, username: u.username, role: u.role, createdAt: u.createdAt };
}

export function findUserByName(username: string): StoredUser | undefined {
  const name = username.trim().toLowerCase();
  return db().users.find((u) => u.username.toLowerCase() === name);
}

export function findUserById(id: string): StoredUser | undefined {
  return db().users.find((u) => u.id === id);
}

export function roleOf(role: string | undefined): Role {
  return role === "admin" || role === "moderator" || role === "editor" || role === "researcher"
    ? role
    : "member";
}

export function notify(userId: string, text: string, href?: string): void {
  const data = db();
  data.notices.push({
    id: `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    userId,
    text,
    href,
    at: new Date().toISOString(),
  });
}

export function audit(by: { id: string; username: string }, action: string, target: string, detail?: string): void {
  const data = db();
  data.auditLog.push({
    id: `a-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    at: new Date().toISOString(),
    by: by.id,
    byName: by.username,
    action,
    target,
    detail,
  });
}
