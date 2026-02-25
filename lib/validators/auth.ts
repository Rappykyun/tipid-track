import { AppError } from "@/lib/utils/errors";

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function validateEmail(value: string): string {
  const email = normalizeEmail(value);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError("Invalid email address.", 400);
  }

  return email;
}

export function validatePassword(password: string): string {
  if (password.length < 8) {
    throw new AppError("Password must be at least 8 characters.", 400);
  }

  return password;
}

export function validateStoreName(value: string): string {
  const storeName = value.trim();
  if (!storeName) {
    throw new AppError("Kailangan ng pangalan ng tindahan.", 400);
  }

  return storeName;
}
