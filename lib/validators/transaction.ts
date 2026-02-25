import { AppError } from "@/lib/utils/errors";
import { parseAmountInputToCents } from "@/lib/utils/money";
import { dateInputToManilaDayStart } from "@/lib/utils/time";

export type TransactionType = "PAUTANG" | "BAYAD";

export type TransactionInput = {
  customerId: string;
  type: TransactionType;
  amountCents: number;
  dueDate: number | null;
  notes: string | null;
};

export function validateTransactionInput(input: {
  customerId?: string;
  type?: string;
  amount?: string;
  dueDate?: string;
  notes?: string;
}): TransactionInput {
  const customerId = input.customerId?.trim();
  if (!customerId) {
    throw new AppError("Pumili ng customer.", 400);
  }

  const type = input.type?.trim();
  if (type !== "PAUTANG" && type !== "BAYAD") {
    throw new AppError("Invalid transaction type.", 400);
  }

  const amountCents = parseAmountInputToCents(input.amount ?? "");
  const dueDateRaw = input.dueDate?.trim() ?? "";

  return {
    customerId,
    type,
    amountCents,
    dueDate: dueDateRaw ? dateInputToManilaDayStart(dueDateRaw) : null,
    notes: input.notes?.trim() ? input.notes.trim() : null,
  };
}
