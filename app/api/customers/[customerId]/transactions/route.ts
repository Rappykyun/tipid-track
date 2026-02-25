import { requireApiSession } from "@/lib/auth/api";
import { listCustomerTransactions } from "@/lib/services/transaction-service";
import { fail, ok } from "@/lib/utils/api";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ customerId: string }> }
) {
  try {
    const session = await requireApiSession();
    const { customerId } = await params;
    const url = new URL(request.url);

    const cursor = url.searchParams.get("cursor") ?? undefined;
    const limitRaw = url.searchParams.get("limit");
    const limit = limitRaw ? Number.parseInt(limitRaw, 10) : 20;

    const result = listCustomerTransactions(session.storeId, customerId, cursor, limit);

    return ok(result);
  } catch (error) {
    return fail(error);
  }
}
