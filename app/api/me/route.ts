import { requireApiSession } from "@/lib/auth/api";
import { fail, ok } from "@/lib/utils/api";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await requireApiSession();

    return ok({
      userId: session.userId,
      email: session.email,
      storeId: session.storeId,
      storeName: session.storeName,
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    return fail(error);
  }
}
