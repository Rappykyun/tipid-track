import { requireApiSession } from "@/lib/auth/api";
import { createTransaction } from "@/lib/services/transaction-service";
import { fail, ok } from "@/lib/utils/api";
import { parseBody } from "@/lib/utils/request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const session = await requireApiSession();
    const body = await parseBody(request);

    const transaction = createTransaction(session.storeId, session.userId, {
      customerId: body.customerId,
      type: body.type,
      amount: body.amount,
      dueDate: body.dueDate,
      notes: body.notes,
    });

    return ok({ transaction }, 201);
  } catch (error) {
    return fail(error);
  }
}
