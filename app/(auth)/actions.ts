"use server";

import { redirect } from "next/navigation";

import { clearSessionCookie, deleteSession, getSessionTokenFromCookie, setSessionCookie } from "@/lib/auth/session";
import { loginOwner, registerOwner } from "@/lib/services/auth-service";
import { asAppError } from "@/lib/utils/errors";

export async function registerAction(formData: FormData) {
  try {
    const session = await registerOwner({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      storeName: String(formData.get("storeName") ?? ""),
    });

    await setSessionCookie(session.token, session.expiresAt);
    redirect("/dashboard");
  } catch (error) {
    const appError = asAppError(error);
    redirect(`/register?error=${encodeURIComponent(appError.message)}`);
  }
}

export async function loginAction(formData: FormData) {
  try {
    const session = await loginOwner({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });

    await setSessionCookie(session.token, session.expiresAt);
    redirect("/dashboard");
  } catch (error) {
    const appError = asAppError(error);
    redirect(`/login?error=${encodeURIComponent(appError.message)}`);
  }
}

export async function logoutAction() {
  const token = await getSessionTokenFromCookie();
  if (token) {
    deleteSession(token);
  }

  await clearSessionCookie();
  redirect("/login");
}
