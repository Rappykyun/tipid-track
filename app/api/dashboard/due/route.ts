import { requireApiSession } from "@/lib/auth/api";
import { getDueSummary } from "@/lib/services/due-service";
import { fail, ok } from "@/lib/utils/api";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const session = await requireApiSession();
    const url = new URL(request.url);
    const windowDaysRaw = url.searchParams.get("windowDays");
    const windowDays = windowDaysRaw ? Number.parseInt(windowDaysRaw, 10) : 7;

    const summary = getDueSummary(session.storeId, windowDays);

    return ok(summary);
  } catch (error) {
    return fail(error);
  }
}
