import { getDb, runInTransaction } from "@/lib/db/client";
import { createId } from "@/lib/utils/id";
import { nowMs } from "@/lib/utils/time";
import { AppError } from "@/lib/utils/errors";
import { validateTransactionInput } from "@/lib/validators/transaction";

export type LedgerTransaction = {
  id: string;
  customerId: string;
  type: "PAUTANG" | "BAYAD";
  amountCents: number;
  remainingCents: number | null;
  dueDate: number | null;
  transactedAt: number;
  notes: string | null;
  createdAt: number;
};

type TransactionRow = {
  id: string;
  customerId: string;
  type: "PAUTANG" | "BAYAD";
  amountCents: number;
  remainingCents: number | null;
  dueDate: number | null;
  transactedAt: number;
  notes: string | null;
  createdAt: number;
};

type CustomerBalanceRow = {
  id: string;
  balanceCents: number;
};

function mapRow(row: TransactionRow): LedgerTransaction {
  return {
    id: row.id,
    customerId: row.customerId,
    type: row.type,
    amountCents: row.amountCents,
    remainingCents: row.remainingCents,
    dueDate: row.dueDate,
    transactedAt: row.transactedAt,
    notes: row.notes,
    createdAt: row.createdAt,
  };
}

export function createTransaction(
  storeId: string,
  userId: string,
  input: {
    customerId?: string;
    type?: string;
    amount?: string;
    dueDate?: string;
    notes?: string;
  }
): LedgerTransaction {
  const payload = validateTransactionInput(input);

  const transactionId = createId("txn");
  const ts = nowMs();

  runInTransaction((db) => {
    const customer = db
      .prepare(
        `SELECT id, balance_cents AS balanceCents
         FROM customers
         WHERE id = ? AND store_id = ? AND archived_at IS NULL
         LIMIT 1`
      )
      .get(payload.customerId, storeId) as CustomerBalanceRow | undefined;

    if (!customer) {
      throw new AppError("Customer not found.", 404);
    }

    if (payload.type === "BAYAD" && payload.amountCents > customer.balanceCents) {
      throw new AppError("Hindi puwedeng mas malaki ang bayad kaysa current utang.", 400);
    }

    if (payload.type === "BAYAD") {
      let paymentLeft = payload.amountCents;

      const openDebts = db
        .prepare(
          `SELECT id, remaining_cents AS remainingCents
           FROM transactions
           WHERE store_id = ?
             AND customer_id = ?
             AND type = 'PAUTANG'
             AND remaining_cents > 0
           ORDER BY COALESCE(due_date, transacted_at) ASC, created_at ASC`
        )
        .all(storeId, payload.customerId) as Array<{ id: string; remainingCents: number }>;

      for (const debt of openDebts) {
        if (paymentLeft <= 0) {
          break;
        }

        const reduceBy = Math.min(paymentLeft, debt.remainingCents);
        const nextRemaining = debt.remainingCents - reduceBy;

        db.prepare("UPDATE transactions SET remaining_cents = ? WHERE id = ?")
          .run(nextRemaining, debt.id);

        paymentLeft -= reduceBy;
      }

      if (paymentLeft > 0) {
        throw new AppError("May inconsistency sa ledger. I-check ang open pautang records.", 409);
      }
    }

    db.prepare(
      `INSERT INTO transactions (
        id, store_id, customer_id, type, amount_cents, remaining_cents, due_date,
        transacted_at, notes, created_by_user_id, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      transactionId,
      storeId,
      payload.customerId,
      payload.type,
      payload.amountCents,
      payload.type === "PAUTANG" ? payload.amountCents : null,
      payload.type === "PAUTANG" ? payload.dueDate : null,
      ts,
      payload.notes,
      userId,
      ts
    );

    const nextBalance =
      payload.type === "PAUTANG"
        ? customer.balanceCents + payload.amountCents
        : customer.balanceCents - payload.amountCents;

    db.prepare("UPDATE customers SET balance_cents = ? WHERE id = ? AND store_id = ?")
      .run(nextBalance, payload.customerId, storeId);
  });

  return getTransactionById(storeId, transactionId);
}

export function getTransactionById(storeId: string, transactionId: string): LedgerTransaction {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, customer_id AS customerId, type,
              amount_cents AS amountCents,
              remaining_cents AS remainingCents,
              due_date AS dueDate,
              transacted_at AS transactedAt,
              notes,
              created_at AS createdAt
       FROM transactions
       WHERE id = ? AND store_id = ?
       LIMIT 1`
    )
    .get(transactionId, storeId) as TransactionRow | undefined;

  if (!row) {
    throw new AppError("Transaction not found.", 404);
  }

  return mapRow(row);
}

export function listCustomerTransactions(
  storeId: string,
  customerId: string,
  cursor?: string,
  limit = 20
): { items: LedgerTransaction[]; nextCursor: string | null } {
  const offset = Number.parseInt(cursor ?? "0", 10);
  const safeOffset = Number.isFinite(offset) && offset >= 0 ? offset : 0;
  const safeLimit = Math.min(Math.max(limit, 1), 100);

  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, customer_id AS customerId, type,
              amount_cents AS amountCents,
              remaining_cents AS remainingCents,
              due_date AS dueDate,
              transacted_at AS transactedAt,
              notes,
              created_at AS createdAt
       FROM transactions
       WHERE store_id = ? AND customer_id = ?
       ORDER BY transacted_at DESC, created_at DESC
       LIMIT ? OFFSET ?`
    )
    .all(storeId, customerId, safeLimit, safeOffset) as TransactionRow[];

  return {
    items: rows.map(mapRow),
    nextCursor: rows.length === safeLimit ? String(safeOffset + safeLimit) : null,
  };
}

export function listAllTransactions(storeId: string): LedgerTransaction[] {
  const db = getDb();

  const rows = db
    .prepare(
      `SELECT id, customer_id AS customerId, type,
              amount_cents AS amountCents,
              remaining_cents AS remainingCents,
              due_date AS dueDate,
              transacted_at AS transactedAt,
              notes,
              created_at AS createdAt
       FROM transactions
       WHERE store_id = ?
       ORDER BY transacted_at DESC, created_at DESC`
    )
    .all(storeId) as TransactionRow[];

  return rows.map(mapRow);
}
