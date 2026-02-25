import crypto from "node:crypto";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const dbPath = process.env.DATABASE_URL?.trim()
  ? process.env.DATABASE_URL.startsWith("file:")
    ? process.env.DATABASE_URL.slice(5)
    : process.env.DATABASE_URL
  : path.join(process.cwd(), "data", "tipid-track.sqlite");

const db = new DatabaseSync(dbPath);
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA busy_timeout = 5000;");

function id(prefix) {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "")}`;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const existing = db.prepare("SELECT id FROM users WHERE email = ? LIMIT 1").get("demo@tipidtrack.ph");
if (existing) {
  console.log("Demo user already exists. Skipping seed.");
  db.close();
  process.exit(0);
}

const now = Date.now();
const userId = id("usr");
const storeId = id("store");

const run = db.prepare.bind(db);

db.exec("BEGIN IMMEDIATE;");
try {
  run("INSERT INTO users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)").run(
    userId,
    "demo@tipidtrack.ph",
    hashPassword("password123"),
    now
  );

  run("INSERT INTO stores (id, owner_user_id, store_name, currency, timezone, created_at) VALUES (?, ?, ?, 'PHP', 'Asia/Manila', ?)").run(
    storeId,
    userId,
    "Demo Sari-Sari Store",
    now
  );

  const c1 = id("cus");
  const c2 = id("cus");

  run("INSERT INTO customers (id, store_id, full_name, mobile, barangay, notes, balance_cents, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(
    c1,
    storeId,
    "Maria Dela Cruz",
    "09171234567",
    "Barangay Uno",
    "Regular buyer",
    18000,
    now
  );

  run("INSERT INTO customers (id, store_id, full_name, mobile, barangay, notes, balance_cents, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(
    c2,
    storeId,
    "Juan Reyes",
    "09179876543",
    "Barangay Dos",
    "Pays every Friday",
    7500,
    now
  );

  run("INSERT INTO transactions (id, store_id, customer_id, type, amount_cents, remaining_cents, due_date, transacted_at, notes, created_by_user_id, created_at) VALUES (?, ?, ?, 'PAUTANG', ?, ?, ?, ?, ?, ?, ?)").run(
    id("txn"),
    storeId,
    c1,
    20000,
    18000,
    now,
    now,
    "Bigas at delata",
    userId,
    now
  );

  run("INSERT INTO transactions (id, store_id, customer_id, type, amount_cents, remaining_cents, due_date, transacted_at, notes, created_by_user_id, created_at) VALUES (?, ?, ?, 'BAYAD', ?, NULL, NULL, ?, ?, ?, ?)").run(
    id("txn"),
    storeId,
    c1,
    2000,
    now,
    "Partial bayad",
    userId,
    now
  );

  run("INSERT INTO transactions (id, store_id, customer_id, type, amount_cents, remaining_cents, due_date, transacted_at, notes, created_by_user_id, created_at) VALUES (?, ?, ?, 'PAUTANG', ?, ?, ?, ?, ?, ?, ?)").run(
    id("txn"),
    storeId,
    c2,
    7500,
    7500,
    now,
    now,
    "Softdrinks at noodles",
    userId,
    now
  );

  db.exec("COMMIT;");
  console.log("Seed complete.");
  console.log("Demo login: demo@tipidtrack.ph / password123");
  db.close();
} catch (error) {
  db.exec("ROLLBACK;");
  db.close();
  throw error;
}
