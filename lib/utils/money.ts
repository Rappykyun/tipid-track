import { AppError } from "@/lib/utils/errors";

export function parseAmountInputToCents(raw: string): number {
  const normalized = raw.replaceAll(",", "").trim();

  if (!normalized) {
    throw new AppError("Maglagay ng halaga.", 400);
  }

  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) {
    throw new AppError("Dapat mas mataas sa zero ang halaga.", 400);
  }

  const cents = Math.round(value * 100);
  if (cents <= 0) {
    throw new AppError("Invalid amount.", 400);
  }

  return cents;
}

export function formatPhp(cents: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}
