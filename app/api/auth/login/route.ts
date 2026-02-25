import { loginOwner } from "@/lib/services/auth-service";
import { fail, ok } from "@/lib/utils/api";
import { parseBody } from "@/lib/utils/request";
import { setSessionCookie } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await parseBody(request);
    const session = await loginOwner({
      email: body.email ?? "",
      password: body.password ?? "",
    });

    await setSessionCookie(session.token, session.expiresAt);

    return ok({ success: true });
  } catch (error) {
    return fail(error);
  }
}
