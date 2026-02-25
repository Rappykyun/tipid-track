import { AppError } from "@/lib/utils/errors";
import { getCurrentSession } from "@/lib/auth/session";

export async function requireApiSession() {
  const session = await getCurrentSession();

  if (!session) {
    throw new AppError("Unauthorized", 401);
  }

  return session;
}
