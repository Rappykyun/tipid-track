import crypto from "node:crypto";
import { cookies } from "next/headers";

import { getDb } from "@/lib/db/client";
import { createId } from "@/lib/utils/id";
import { nowMs } from "@/lib/utils/time";

export const SESSION_COOKIE_NAME = "tipidtrack_session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

type SessionRow = {
  userId: string;
  email: string;
  storeId: string;
  storeName: string;
  expiresAt: number;
};

export type CurrentSession = {
  userId: string;
  email: string;
  storeId: string;
  storeName: string;
  expiresAt: number;
};

function tokenHash(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createSession(userId: string): { token: string; expiresAt: number } {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = nowMs() + SESSION_DURATION_MS;

  db.prepare(
    `INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?)`
  ).run(createId("sess"), userId, tokenHash(token), expiresAt, nowMs());

  return { token, expiresAt };
}

export function deleteSession(token: string): void {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash(token));
}

export async function setSessionCookie(token: string, expiresAt: number): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionTokenFromCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
}

export async function getCurrentSession(): Promise<CurrentSession | null> {
  const token = await getSessionTokenFromCookie();
  if (!token) {
    return null;
  }

  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(nowMs());

  const row = db.prepare(
    `SELECT s.user_id AS userId, u.email AS email, st.id AS storeId, st.store_name AS storeName, s.expires_at AS expiresAt
     FROM sessions s
     INNER JOIN users u ON u.id = s.user_id
     INNER JOIN stores st ON st.owner_user_id = u.id
     WHERE s.token_hash = ?
     LIMIT 1`
  ).get(tokenHash(token)) as SessionRow | undefined;

  if (!row || row.expiresAt <= nowMs()) {
    return null;
  }

  return {
    userId: row.userId,
    email: row.email,
    storeId: row.storeId,
    storeName: row.storeName,
    expiresAt: row.expiresAt,
  };
}
