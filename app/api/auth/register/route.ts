import { registerOwner } from "@/lib/services/auth-service";
import { setSessionCookie } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/api";
import { parseBody } from "@/lib/utils/request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await parseBody(request);
    const session = await registerOwner({
      email: body.email ?? "",
      password: body.password ?? "",
      storeName: body.storeName ?? "",
    });

    await setSessionCookie(session.token, session.expiresAt);

    return ok({ success: true }, 201);
  } catch (error) {
    return fail(error);
  }
}
