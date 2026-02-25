import { getDb } from "@/lib/db/client";
import { createId } from "@/lib/utils/id";
import { nowMs } from "@/lib/utils/time";
import { AppError } from "@/lib/utils/errors";
import { validateCustomerInput } from "@/lib/validators/customer";

export type Customer = {
  id: string;
  storeId: string;
  fullName: string;
  mobile: string | null;
  barangay: string | null;
  notes: string | null;
  balanceCents: number;
  createdAt: number;
  archivedAt: number | null;
};

type CustomerRow = {
  id: string;
  storeId: string;
  fullName: string;
  mobile: string | null;
  barangay: string | null;
  notes: string | null;
  balanceCents: number;
  createdAt: number;
  archivedAt: number | null;
};

function mapCustomer(row: CustomerRow): Customer {
  return {
    id: row.id,
    storeId: row.storeId,
    fullName: row.fullName,
    mobile: row.mobile,
    barangay: row.barangay,
    notes: row.notes,
    balanceCents: row.balanceCents,
    createdAt: row.createdAt,
    archivedAt: row.archivedAt,
  };
}

export function listCustomers(storeId: string, query?: string): Customer[] {
  const db = getDb();
  const q = query?.trim();

  const rows = q
    ? (db
        .prepare(
          `SELECT id, store_id AS storeId, full_name AS fullName, mobile, barangay, notes,
                  balance_cents AS balanceCents, created_at AS createdAt, archived_at AS archivedAt
           FROM customers
           WHERE store_id = ?
             AND archived_at IS NULL
             AND (full_name LIKE ? OR COALESCE(mobile, '') LIKE ?)
           ORDER BY full_name ASC`
        )
        .all(storeId, `%${q}%`, `%${q}%`) as CustomerRow[])
    : (db
        .prepare(
          `SELECT id, store_id AS storeId, full_name AS fullName, mobile, barangay, notes,
                  balance_cents AS balanceCents, created_at AS createdAt, archived_at AS archivedAt
           FROM customers
           WHERE store_id = ? AND archived_at IS NULL
           ORDER BY full_name ASC`
        )
        .all(storeId) as CustomerRow[]);

  return rows.map(mapCustomer);
}

export function getCustomerById(storeId: string, customerId: string): Customer {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, store_id AS storeId, full_name AS fullName, mobile, barangay, notes,
              balance_cents AS balanceCents, created_at AS createdAt, archived_at AS archivedAt
       FROM customers
       WHERE id = ? AND store_id = ?
       LIMIT 1`
    )
    .get(customerId, storeId) as CustomerRow | undefined;

  if (!row) {
    throw new AppError("Customer not found.", 404);
  }

  return mapCustomer(row);
}

export function createCustomer(
  storeId: string,
  input: {
    fullName?: string;
    mobile?: string;
    barangay?: string;
    notes?: string;
  }
): Customer {
  const values = validateCustomerInput(input);
  const db = getDb();
  const customerId = createId("cus");

  db.prepare(
    `INSERT INTO customers (id, store_id, full_name, mobile, barangay, notes, balance_cents, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 0, ?)`
  ).run(
    customerId,
    storeId,
    values.fullName,
    values.mobile,
    values.barangay,
    values.notes,
    nowMs()
  );

  return getCustomerById(storeId, customerId);
}

export function updateCustomer(
  storeId: string,
  customerId: string,
  input: {
    fullName?: string;
    mobile?: string;
    barangay?: string;
    notes?: string;
  }
): Customer {
  const values = validateCustomerInput(input);
  getCustomerById(storeId, customerId);

  const db = getDb();
  db.prepare(
    `UPDATE customers
     SET full_name = ?, mobile = ?, barangay = ?, notes = ?
     WHERE id = ? AND store_id = ?`
  ).run(values.fullName, values.mobile, values.barangay, values.notes, customerId, storeId);

  return getCustomerById(storeId, customerId);
}
