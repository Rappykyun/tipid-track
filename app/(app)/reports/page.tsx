import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <section className="overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-[#e9d9f8] via-[#f0e6fb] to-white p-5 shadow-[0_12px_40px_rgba(31,17,40,0.1)] sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28a8]">Reports</p>
        <h2 className="mt-3 text-xl font-bold tracking-tight text-zinc-900">Export your ledger files</h2>
        <p className="mt-1.5 text-sm text-zinc-500">Download CSV para sa backup, audit, or sharing.</p>
      </section>

      <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/api/reports/export.csv?type=customers"
            className="group flex items-center gap-4 rounded-2xl border border-[#ece7f5]/80 bg-[#fdfcfe] p-4 transition hover:border-[#d9cde8] hover:bg-white hover:shadow-[0_4px_16px_rgba(31,17,40,0.06)]"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8] transition group-hover:bg-[#e8daf4]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-900">Customers CSV</p>
              <p className="mt-0.5 text-xs text-zinc-400">Export all customer records</p>
            </div>
          </Link>

          <Link
            href="/api/reports/export.csv?type=ledger"
            className="group flex items-center gap-4 rounded-2xl border border-[#ece7f5]/80 bg-[#fdfcfe] p-4 transition hover:border-[#d9cde8] hover:bg-white hover:shadow-[0_4px_16px_rgba(31,17,40,0.06)]"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#dcfce7] text-[#16a34a] transition group-hover:bg-[#bbf7d0]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-900">Ledger CSV</p>
              <p className="mt-0.5 text-xs text-zinc-400">Export full transaction history</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
