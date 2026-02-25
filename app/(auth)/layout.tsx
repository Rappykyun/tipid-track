import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/session";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCurrentSession();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-5xl items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-8">
      <section className="rounded-3xl border border-white/60 bg-gradient-to-br from-[#e9d9f8] via-[#f0e6fb] to-white p-7 shadow-[0_16px_48px_rgba(38,20,52,0.1)] sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] text-xs font-bold text-white shadow-[0_4px_12px_rgba(45,16,62,0.3)]">
            TT
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d28a8]">TipidTrack</p>
        </div>
        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-zinc-900">Utang Ledger para sa sari-sari store</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-500">Simple, mabilis, at Pinoy-friendly para sa daily singilan at records.</p>

        <div className="mt-6 grid gap-2.5 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 backdrop-blur">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </span>
            <span className="font-medium text-zinc-700">Track utang at bayad</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 backdrop-blur">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </span>
            <span className="font-medium text-zinc-700">Due reminders dashboard</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 backdrop-blur">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            </span>
            <span className="font-medium text-zinc-700">Customer ledger history</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 backdrop-blur">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </span>
            <span className="font-medium text-zinc-700">CSV backup export</span>
          </div>
        </div>
      </section>

      <section>
        {children}

        <div className="mt-5 text-center text-sm text-zinc-500">
          <Link href="/login" className="font-semibold text-[#6d28a8] transition hover:text-[#4a1a6b]">
            Login
          </Link>
          <span className="mx-3 text-zinc-300">|</span>
          <Link href="/register" className="font-semibold text-[#6d28a8] transition hover:text-[#4a1a6b]">
            Register
          </Link>
        </div>
      </section>
    </main>
  );
}
