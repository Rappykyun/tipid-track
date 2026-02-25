import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

test("schema creates required tables", () => {
  const db = new DatabaseSync(":memory:");
  const schema = fs.readFileSync(path.join(process.cwd(), "lib", "db", "schema.sql"), "utf8");
  db.exec(schema);

  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
    .all()
    .map((row) => row.name);

  assert.ok(tables.includes("users"));
  assert.ok(tables.includes("stores"));
  assert.ok(tables.includes("customers"));
  assert.ok(tables.includes("transactions"));
  assert.ok(tables.includes("sessions"));
});
