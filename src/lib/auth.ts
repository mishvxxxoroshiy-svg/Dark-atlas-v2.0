import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { db, findUserById, findUserByName, publicUser, save } from "./store";
import type { StoredUser } from "./store";
import type { SessionUser } from "./auth-types";
import type { Role } from "./auth-types";

const COOKIE = "da-session";
const SECRET = process.env.AUTH_SECRET ?? "dark-atlas-dev-secret";

function sign(value: string): string {
  return createHmac("sha256", SECRET).update(value).digest("hex");
}

function makeToken(userId: string): string {
  const payload = `${userId}.${Date.now()}`;
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const payload = `${parts[0]}.${parts[1]}`;
  const expected = sign(payload);
  try {
    if (!timingSafeEqual(Buffer.from(parts[2]), Buffer.from(expected))) return null;
  } catch {
    return null;
  }
  return parts[0];
}

export async function currentUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  const userId = verifyToken(token);
  if (!userId) return null;
  const user = findUserById(userId);
  return user && !user.banned ? publicUser(user) : null;
}

export async function setSessionCookie(userId: string): Promise<void> {
  const store = await cookies();
  store.set(COOKIE, makeToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function registerUser(
  username: string,
  password: string
): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  const name = username.trim();
  if (name.length < 3 || name.length > 32) {
    return { ok: false, error: "username-length" };
  }
  if (!/^[\w.-]+$/.test(name)) return { ok: false, error: "username-chars" };
  if (password.length < 6) return { ok: false, error: "password-length" };
  if (findUserByName(name)) return { ok: false, error: "username-taken" };

  const first = db().users.length === 0;
  const user: StoredUser = {
    id: `u-${randomBytes(6).toString("hex")}`,
    username: name,
    passwordHash: await bcrypt.hash(password, 10),
    role: first ? "admin" : "member",
    createdAt: new Date().toISOString(),
    banned: false,
  };
  db().users.push(user);
  save();
  return { ok: true, user: publicUser(user) };
}

export async function verifyLogin(
  username: string,
  password: string
): Promise<SessionUser | null> {
  const user = findUserByName(username);
  if (!user || user.banned) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? publicUser(user) : null;
}

export function isAdmin(user: SessionUser | null): boolean {
  return user?.role === "admin";
}

export type { Role };
