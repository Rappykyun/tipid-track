import { requireApiSession } from "@/lib/auth/api";
import { customersCsv, ledgerCsv } from "@/lib/services/report-service";
import { AppError } from "@/lib/utils/errors";
import { fail } from "@/lib/utils/api";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const session = await requireApiSession();
    const url = new URL(request.url);
    const type = url.searchParams.get("type") ?? "customers";

    if (type !== "customers" && type !== "ledger") {
      throw new AppError("Invalid report type.", 400);
    }

    const csv = type === "customers" ? customersCsv(session.storeId) : ledgerCsv(session.storeId);

    return new Response(csv, {
      status: 200,
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename=tipidtrack-${type}.csv`,
      },
    });
  } catch (error) {
    return fail(error);
  }
}
