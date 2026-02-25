import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const DEFAULT_LOCAL_DB = path.join(process.cwd(), "data", "tipid-track.sqlite");

const globalForDb = globalThis as typeof globalThis & {
  __tipidTrackDb?: DatabaseSync;
  __tipidTrackSchemaReady?: boolean;
};

function resolveDbPath(): string {
  const raw = process.env.DATABASE_URL?.trim();

  if (!raw) {
    return DEFAULT_LOCAL_DB;
  }

  if (raw.startsWith("file:")) {
    return raw.slice("file:".length);
  }

  return raw;
}

function ensureDirectory(filePath: string): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
}

function applySchema(db: DatabaseSync): void {
  if (globalForDb.__tipidTrackSchemaReady) {
    return;
  }

  const schemaPath = path.join(process.cwd(), "lib", "db", "schema.sql");
  const schemaSql = fs.readFileSync(schemaPath, "utf8");

  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(schemaSql);

  globalForDb.__tipidTrackSchemaReady = true;
}

export function getDb(): DatabaseSync {
  if (!globalForDb.__tipidTrackDb) {
    const dbPath = resolveDbPath();
    ensureDirectory(dbPath);
    globalForDb.__tipidTrackDb = new DatabaseSync(dbPath);
  }

  applySchema(globalForDb.__tipidTrackDb);

  return globalForDb.__tipidTrackDb;
}

export function runInTransaction<T>(fn: (db: DatabaseSync) => T): T {
  const db = getDb();

  db.exec("BEGIN IMMEDIATE;");
  try {
    const result = fn(db);
    db.exec("COMMIT;");
    return result;
  } catch (error) {
    db.exec("ROLLBACK;");
    throw error;
  }
}
