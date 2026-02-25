import { AppError } from "@/lib/utils/errors";

function normalizeOptional(value?: string | null): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

export type CustomerInput = {
  fullName: string;
  mobile: string | null;
  barangay: string | null;
  notes: string | null;
};

export function validateCustomerInput(input: {
  fullName?: string;
  mobile?: string;
  barangay?: string;
  notes?: string;
}): CustomerInput {
  const fullName = input.fullName?.trim() ?? "";

  if (!fullName) {
    throw new AppError("Kailangan ng pangalan ng customer.", 400);
  }

  const mobile = normalizeOptional(input.mobile);
  if (mobile && !/^[+0-9\-\s]{7,20}$/.test(mobile)) {
    throw new AppError("Invalid mobile number.", 400);
  }

  return {
    fullName,
    mobile,
    barangay: normalizeOptional(input.barangay),
    notes: normalizeOptional(input.notes),
  };
}
