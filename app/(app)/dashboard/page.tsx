import Link from "next/link";

import { requireSession } from "@/lib/auth/server";
import { getDueSummary } from "@/lib/services/due-service";
import { formatPhp } from "@/lib/utils/money";
import { formatDateForUi } from "@/lib/utils/time";

function DueSectionIcon({ type }: { type: "overdue" | "today" | "upcoming" }) {
  if (type === "overdue") {
    return (
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fff1f5] text-[#b91c4a]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </span>
    );
  }
  if (type === "today") {
    return (
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </span>
    );
  }
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#dcfce7] text-[#16a34a]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
    </span>
  );
}

function DueSection({
  title,
  type,
  items,
  emptyLabel,
}: {
  title: string;
  type: "overdue" | "today" | "upcoming";
  items: Array<{
    customerId: string;
    customerName: string;
    mobile: string | null;
    remainingCents: number;
    dueDate: number;
  }>;
  emptyLabel: string;
}) {
  return (
    <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <DueSectionIcon type={type} />
          <h3 className="text-sm font-bold tracking-tight text-zinc-900">{title}</h3>
        </div>
        <span className="rounded-full bg-[#f3ecfa] px-2.5 py-1 text-[11px] font-bold text-[#6d28a8]">{items.length}</span>
      </div>

      <div className="space-y-2">
        {items.length === 0 ? (
          <p className="rounded-2xl bg-[#faf8fd] px-4 py-3.5 text-sm text-zinc-400">{emptyLabel}</p>
        ) : (
          items.map((item) => (
            <Link
              key={`${item.customerId}-${item.dueDate}`}
              href={`/customers/${item.customerId}`}
              className="group block rounded-2xl border border-[#ece7f5]/80 bg-[#fdfcfe] p-3.5 transition hover:border-[#d9cde8] hover:bg-white hover:shadow-[0_4px_16px_rgba(31,17,40,0.06)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e8daf4] to-[#f3ecfa] text-xs font-bold text-[#6d28a8]">
                    {item.customerName.charAt(0).toUpperCase()}
                  </span>
                  <p className="truncate text-sm font-semibold text-zinc-900">{item.customerName}</p>
                </div>
                <p className="text-sm font-bold text-[#6d28a8]">{formatPhp(item.remainingCents)}</p>
              </div>
              <p className="mt-1.5 pl-[42px] text-xs text-zinc-400">Due: {formatDateForUi(item.dueDate)}</p>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}

export default async function DashboardPage() {
  const session = await requireSession();
  const due = getDueSummary(session.storeId, 7);

  return (
    <>
      <section className="overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-[#e9d9f8] via-[#f0e6fb] to-white p-5 shadow-[0_12px_40px_rgba(51,24,75,0.1)] sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d28a8]">Koleksyon Snapshot</p>
        <h2 className="mt-3 text-xl font-bold leading-tight tracking-tight text-zinc-900">Track utang and bayad in one tap</h2>
        <p className="mt-1.5 text-sm text-zinc-500">Fast overview para hindi ka mahuli sa singil ngayong araw.</p>

        <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl border border-white/70 bg-white/80 px-3 py-3 backdrop-blur">
            <p className="text-[11px] font-medium text-zinc-400">Overdue</p>
            <p className="mt-1 text-sm font-bold text-[#b91c4a]">{formatPhp(due.totals.overdueCents)}</p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/85 px-3 py-3 backdrop-blur">
            <p className="text-[11px] font-medium text-zinc-400">Today</p>
            <p className="mt-1 text-sm font-bold text-[#6d28a8]">{formatPhp(due.totals.todayCents)}</p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 px-3 py-3 backdrop-blur">
            <p className="text-[11px] font-medium text-zinc-400">Upcoming</p>
            <p className="mt-1 text-sm font-bold text-[#16a34a]">{formatPhp(due.totals.upcomingCents)}</p>
          </div>
        </div>

        <Link
          href="/transactions/new"
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.35)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Bagong Entry
        </Link>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DueSection title="Overdue" type="overdue" items={due.overdue} emptyLabel="Walang overdue ngayon." />
        <DueSection title="Due Ngayon" type="today" items={due.today} emptyLabel="Walang due today." />
        <DueSection title="Upcoming 7 Days" type="upcoming" items={due.upcoming} emptyLabel="Walang upcoming dues." />
      </div>
    </>
  );
}
