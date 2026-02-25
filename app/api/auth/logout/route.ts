import { clearSessionCookie, deleteSession, getSessionTokenFromCookie } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/api";

export const runtime = "nodejs";

export async function POST() {
  try {
    const token = await getSessionTokenFromCookie();
    if (token) {
      deleteSession(token);
    }

    await clearSessionCookie();

    return ok({ success: true });
  } catch (error) {
    return fail(error);
  }
}
