import { requireApiSession } from "@/lib/auth/api";
import { getCustomerById, updateCustomer } from "@/lib/services/customer-service";
import { fail, ok } from "@/lib/utils/api";
import { parseBody } from "@/lib/utils/request";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ customerId: string }> }
) {
  try {
    const session = await requireApiSession();
    const { customerId } = await params;
    const customer = getCustomerById(session.storeId, customerId);

    return ok({ customer });
  } catch (error) {
    return fail(error);
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ customerId: string }> }
) {
  try {
    const session = await requireApiSession();
    const body = await parseBody(request);
    const { customerId } = await params;

    const customer = updateCustomer(session.storeId, customerId, {
      fullName: body.fullName,
      mobile: body.mobile,
      barangay: body.barangay,
      notes: body.notes,
    });

    return ok({ customer });
  } catch (error) {
    return fail(error);
  }
}
