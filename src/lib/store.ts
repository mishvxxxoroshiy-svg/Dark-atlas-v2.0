import fs from "node:fs";
import path from "node:path";
import type { Role, SessionUser } from "./auth-types";

/**
 * Simple durable JSON store. Works locally and on a Node host; on Cloudflare
 * Workers the same interface can be backed by D1 without touching call sites.
 */

const DATA_DIR = path.join(process.cwd(), "data");

export interface StoredUser extends SessionUser {
  passwordHash: string;
  bio?: string;
  banned?: boolean;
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
}

export interface ContentStatus {
  status: "draft" | "review" | "published" | "rejected" | "archived";
  note?: string;
}

interface DbShape {
  users: StoredUser[];
  threads: Thread[];
  contentStatus: Record<string, ContentStatus>;
  aiLog: { id: string; at: string; module: string; provider: string; ok: boolean }[];
}

const EMPTY: DbShape = { users: [], threads: [], contentStatus: {}, aiLog: [] };

let cache: DbShape | null = null;

function dbPath(): string {
  return path.join(DATA_DIR, "db.json");
}

export function db(): DbShape {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(dbPath(), "utf8")) as DbShape;
  } catch {
    cache = structuredClone(EMPTY);
  }
  if (!cache.users) cache.users = [];
  if (!cache.threads) cache.threads = [];
  if (!cache.contentStatus) cache.contentStatus = {};
  if (!cache.aiLog) cache.aiLog = [];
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
