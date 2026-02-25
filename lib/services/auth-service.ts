import { getDb, runInTransaction } from "@/lib/db/client";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { createId } from "@/lib/utils/id";
import { nowMs } from "@/lib/utils/time";
import { AppError } from "@/lib/utils/errors";
import { validateEmail, validatePassword, validateStoreName } from "@/lib/validators/auth";

type UserRow = {
  id: string;
  email: string;
  passwordHash: string;
};

export async function registerOwner(input: {
  email: string;
  password: string;
  storeName: string;
}): Promise<{ token: string; expiresAt: number }> {
  const email = validateEmail(input.email);
  const password = validatePassword(input.password);
  const storeName = validateStoreName(input.storeName);

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ? LIMIT 1")
    .get(email) as { id: string } | undefined;

  if (existing) {
    throw new AppError("May account na gamit ang email na ito.", 409);
  }

  const userId = createId("usr");
  const storeId = createId("store");
  const passwordHash = await hashPassword(password);

  runInTransaction((tx) => {
    tx.prepare("INSERT INTO users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)").run(
      userId,
      email,
      passwordHash,
      nowMs()
    );

    tx.prepare(
      "INSERT INTO stores (id, owner_user_id, store_name, currency, timezone, created_at) VALUES (?, ?, ?, 'PHP', 'Asia/Manila', ?)"
    ).run(storeId, userId, storeName, nowMs());
  });

  return createSession(userId);
}

export async function loginOwner(input: {
  email: string;
  password: string;
}): Promise<{ token: string; expiresAt: number }> {
  const email = validateEmail(input.email);
  const password = validatePassword(input.password);

  const db = getDb();
  const user = db
    .prepare(
      "SELECT id, email, password_hash AS passwordHash FROM users WHERE email = ? LIMIT 1"
    )
    .get(email) as UserRow | undefined;

  if (!user) {
    throw new AppError("Invalid login credentials.", 401);
  }

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    throw new AppError("Invalid login credentials.", 401);
  }

  return createSession(user.id);
}
