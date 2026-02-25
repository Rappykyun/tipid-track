import { requireApiSession } from "@/lib/auth/api";
import { createCustomer, listCustomers } from "@/lib/services/customer-service";
import { fail, ok } from "@/lib/utils/api";
import { parseBody } from "@/lib/utils/request";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const session = await requireApiSession();
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? "";

    const customers = listCustomers(session.storeId, q);
    return ok({ customers });
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireApiSession();
    const body = await parseBody(request);

    const customer = createCustomer(session.storeId, {
      fullName: body.fullName,
      mobile: body.mobile,
      barangay: body.barangay,
      notes: body.notes,
    });

    return ok({ customer }, 201);
  } catch (error) {
    return fail(error);
  }
}
