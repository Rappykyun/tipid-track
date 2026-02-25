import { getDb } from "@/lib/db/client";

function escapeCsv(value: string | number | null): string {
  if (value === null || value === undefined) {
    return "";
  }

  const text = String(value);
  if (text.includes(",") || text.includes("\n") || text.includes("\"")) {
    return `"${text.replaceAll("\"", "\"\"")}"`;
  }

  return text;
}

function toCsv(headers: string[], rows: Array<Array<string | number | null>>): string {
  const lines = [headers.map(escapeCsv).join(",")];
  for (const row of rows) {
    lines.push(row.map(escapeCsv).join(","));
  }

  return `${lines.join("\n")}\n`;
}

export function customersCsv(storeId: string): string {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, full_name AS fullName, mobile, barangay, notes, balance_cents AS balanceCents, created_at AS createdAt
       FROM customers
       WHERE store_id = ? AND archived_at IS NULL
       ORDER BY full_name ASC`
    )
    .all(storeId) as Array<{
    id: string;
    fullName: string;
    mobile: string | null;
    barangay: string | null;
    notes: string | null;
    balanceCents: number;
    createdAt: number;
  }>;

  return toCsv(
    ["customer_id", "full_name", "mobile", "barangay", "notes", "balance_cents", "created_at"],
    rows.map((row) => [
      row.id,
      row.fullName,
      row.mobile,
      row.barangay,
      row.notes,
      row.balanceCents,
      row.createdAt,
    ])
  );
}

export function ledgerCsv(storeId: string): string {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT t.id AS transactionId,
              c.full_name AS customerName,
              t.type AS type,
              t.amount_cents AS amountCents,
              t.remaining_cents AS remainingCents,
              t.due_date AS dueDate,
              t.notes AS notes,
              t.transacted_at AS transactedAt,
              t.created_at AS createdAt
       FROM transactions t
       INNER JOIN customers c ON c.id = t.customer_id
       WHERE t.store_id = ?
       ORDER BY t.transacted_at DESC, t.created_at DESC`
    )
    .all(storeId) as Array<{
    transactionId: string;
    customerName: string;
    type: string;
    amountCents: number;
    remainingCents: number | null;
    dueDate: number | null;
    notes: string | null;
    transactedAt: number;
    createdAt: number;
  }>;

  return toCsv(
    [
      "transaction_id",
      "customer_name",
      "type",
      "amount_cents",
      "remaining_cents",
      "due_date",
      "notes",
      "transacted_at",
      "created_at",
    ],
    rows.map((row) => [
      row.transactionId,
      row.customerName,
      row.type,
      row.amountCents,
      row.remainingCents,
      row.dueDate,
      row.notes,
      row.transactedAt,
      row.createdAt,
    ])
  );
}
