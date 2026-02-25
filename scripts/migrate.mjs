import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const databaseUrl = process.env.DATABASE_URL?.trim();
const dbPath = databaseUrl
  ? databaseUrl.startsWith("file:")
    ? databaseUrl.slice(5)
    : databaseUrl
  : path.join(process.cwd(), "data", "tipid-track.sqlite");

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
const schema = fs.readFileSync(path.join(process.cwd(), "lib", "db", "schema.sql"), "utf8");

db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA busy_timeout = 5000;");
db.exec("PRAGMA foreign_keys = ON;");
db.exec(schema);

console.log(`Migration complete for ${dbPath}`);
db.close();
