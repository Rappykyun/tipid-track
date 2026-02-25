import { NextResponse } from "next/server";

import { asAppError } from "@/lib/utils/errors";

export function ok<T>(data: T, status = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function fail(error: unknown): NextResponse {
  const appError = asAppError(error);
  return NextResponse.json({ error: appError.message }, { status: appError.status });
}
