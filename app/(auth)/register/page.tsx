import Link from "next/link";

import { registerAction } from "@/app/(auth)/actions";
import { FlashMessage } from "@/components/flash-message";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : undefined;

  return (
    <section className="rounded-3xl border border-white/60 bg-white/95 p-6 shadow-[0_16px_48px_rgba(31,17,40,0.08)] backdrop-blur-xl sm:p-7">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Register</h2>
      <p className="mt-1 text-sm text-zinc-500">Gawa ng bagong account para sa tindahan.</p>

      <div className="mt-4">
        <FlashMessage error={error} />
      </div>

      <form action={registerAction} className="mt-5 space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Pangalan ng Tindahan</span>
          <input name="storeName" required placeholder="e.g. Aling Nena's Store" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Email</span>
          <input name="email" type="email" required placeholder="you@email.com" />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Password (8+ chars)</span>
          <input name="password" type="password" required minLength={8} placeholder="Min. 8 characters" />
        </label>

        <button type="submit" className="mt-1 min-h-12 w-full rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.3)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)]">
          Gumawa ng Account
        </button>
      </form>

      <p className="mt-5 text-sm text-zinc-500">
        May account na?{" "}
        <Link href="/login" className="font-semibold text-[#6d28a8] transition hover:text-[#4a1a6b]">
          Login na.
        </Link>
      </p>
    </section>
  );
}
