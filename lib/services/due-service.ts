import { getDb } from "@/lib/db/client";
import { manilaDayStart } from "@/lib/utils/time";

const DAY_MS = 24 * 60 * 60 * 1000;

type DueRow = {
  transactionId: string;
  customerId: string;
  customerName: string;
  mobile: string | null;
  remainingCents: number;
  dueDate: number;
};

export type DueItem = {
  transactionId: string;
  customerId: string;
  customerName: string;
  mobile: string | null;
  remainingCents: number;
  dueDate: number;
};

export type DueSummary = {
  today: DueItem[];
  overdue: DueItem[];
  upcoming: DueItem[];
  totals: {
    todayCents: number;
    overdueCents: number;
    upcomingCents: number;
  };
};

export function getDueSummary(storeId: string, windowDays = 7): DueSummary {
  const now = Date.now();
  const todayStart = manilaDayStart(now);
  const tomorrowStart = todayStart + DAY_MS;
  const cappedWindowDays = Math.min(Math.max(windowDays, 1), 30);
  const maxDue = todayStart + cappedWindowDays * DAY_MS;

  const db = getDb();
  const rows = db
    .prepare(
      `SELECT t.id AS transactionId,
              t.customer_id AS customerId,
              c.full_name AS customerName,
              c.mobile AS mobile,
              t.remaining_cents AS remainingCents,
              t.due_date AS dueDate
       FROM transactions t
       INNER JOIN customers c ON c.id = t.customer_id
       WHERE t.store_id = ?
         AND t.type = 'PAUTANG'
         AND t.remaining_cents > 0
         AND t.due_date IS NOT NULL
         AND t.due_date <= ?
       ORDER BY t.due_date ASC, c.full_name ASC`
    )
    .all(storeId, maxDue) as DueRow[];

  const today: DueItem[] = [];
  const overdue: DueItem[] = [];
  const upcoming: DueItem[] = [];

  let todayCents = 0;
  let overdueCents = 0;
  let upcomingCents = 0;

  for (const row of rows) {
    const item: DueItem = {
      transactionId: row.transactionId,
      customerId: row.customerId,
      customerName: row.customerName,
      mobile: row.mobile,
      remainingCents: row.remainingCents,
      dueDate: row.dueDate,
    };

    if (row.dueDate < todayStart) {
      overdue.push(item);
      overdueCents += row.remainingCents;
      continue;
    }

    if (row.dueDate < tomorrowStart) {
      today.push(item);
      todayCents += row.remainingCents;
      continue;
    }

    upcoming.push(item);
    upcomingCents += row.remainingCents;
  }

  return {
    today,
    overdue,
    upcoming,
    totals: {
      todayCents,
      overdueCents,
      upcomingCents,
    },
  };
}
