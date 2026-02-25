const MANILA_OFFSET_MS = 8 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export function nowMs(): number {
  return Date.now();
}

export function manilaDayStart(timestampMs: number): number {
  return Math.floor((timestampMs + MANILA_OFFSET_MS) / DAY_MS) * DAY_MS - MANILA_OFFSET_MS;
}

export function dateInputToManilaDayStart(dateInput: string): number {
  const trimmed = dateInput.trim();
  if (!trimmed) {
    throw new Error("Invalid date.");
  }

  const parsed = Date.parse(`${trimmed}T00:00:00+08:00`);
  if (Number.isNaN(parsed)) {
    throw new Error("Invalid date.");
  }

  return manilaDayStart(parsed);
}

export function classifyDueDate(dueDateMs: number, now = nowMs()): "OVERDUE" | "TODAY" | "UPCOMING" | "OUTSIDE" {
  const todayStart = manilaDayStart(now);
  const tomorrowStart = todayStart + DAY_MS;
  const windowEnd = todayStart + 7 * DAY_MS;

  if (dueDateMs < todayStart) {
    return "OVERDUE";
  }

  if (dueDateMs < tomorrowStart) {
    return "TODAY";
  }

  if (dueDateMs <= windowEnd) {
    return "UPCOMING";
  }

  return "OUTSIDE";
}

export function formatDateForUi(timestampMs: number | null): string {
  if (!timestampMs) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",
    timeZone: "Asia/Manila",
  }).format(new Date(timestampMs));
}
