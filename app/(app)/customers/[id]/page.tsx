import Link from "next/link";

import { requireSession } from "@/lib/auth/server";
import { getCustomerById } from "@/lib/services/customer-service";
import { listCustomerTransactions } from "@/lib/services/transaction-service";
import { formatPhp } from "@/lib/utils/money";
import { formatDateForUi } from "@/lib/utils/time";
import { UpdateCustomerForm } from "@/components/update-customer-form";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireSession();
  const { id } = await params;

  const customer = getCustomerById(session.storeId, id);
  const ledger = listCustomerTransactions(session.storeId, id, undefined, 50);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-white/60 bg-gradient-to-br from-[#e9d9f8] via-[#f0e6fb] to-white p-5 shadow-[0_12px_40px_rgba(51,24,75,0.1)] sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] text-lg font-bold text-white shadow-[0_4px_12px_rgba(45,16,62,0.3)]">
              {customer.fullName.charAt(0).toUpperCase()}
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-zinc-900">{customer.fullName}</h2>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                {customer.mobile && <span>{customer.mobile}</span>}
                {customer.mobile && customer.barangay && <span className="text-zinc-300">|</span>}
                {customer.barangay && <span>{customer.barangay}</span>}
                {!customer.mobile && !customer.barangay && <span>No contact info</span>}
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-2 backdrop-blur">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Balance</p>
            <p className="text-lg font-bold text-[#6d28a8]">{formatPhp(customer.balanceCents)}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/transactions/new?customerId=${customer.id}&type=PAUTANG`}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#7c294b] px-4 text-center text-sm font-semibold text-white shadow-[0_4px_14px_rgba(124,41,75,0.3)] transition hover:shadow-[0_6px_20px_rgba(124,41,75,0.4)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Pautang
          </Link>
          <Link
            href={`/transactions/new?customerId=${customer.id}&type=BAYAD`}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#16a34a] px-4 text-center text-sm font-semibold text-white shadow-[0_4px_14px_rgba(22,163,74,0.3)] transition hover:shadow-[0_6px_20px_rgba(22,163,74,0.4)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            Add Bayad
          </Link>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </span>
            <h3 className="text-base font-bold text-zinc-900">Edit Customer</h3>
          </div>
          <div className="mt-4">
            <UpdateCustomerForm
              customerId={customer.id}
              defaultValues={{
                fullName: customer.fullName,
                mobile: customer.mobile ?? "",
                barangay: customer.barangay ?? "",
                notes: customer.notes ?? "",
              }}
            />
          </div>
        </section>

        <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </span>
            <h3 className="text-base font-bold text-zinc-900">Ledger Timeline</h3>
          </div>

          <div className="mt-4 space-y-2">
            {ledger.items.length === 0 ? (
              <p className="rounded-2xl bg-[#faf8fd] px-4 py-4 text-center text-sm text-zinc-400">Wala pang transactions.</p>
            ) : (
              ledger.items.map((item) => {
                const isPautang = item.type === "PAUTANG";
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#ece7f5]/80 bg-[#fdfcfe] p-3.5 text-sm transition hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs ${isPautang ? "bg-[#fff1f5] text-[#b91c4a]" : "bg-[#dcfce7] text-[#16a34a]"}`}>
                          {isPautang ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                          ) : (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                          )}
                        </span>
                        <p className="font-semibold text-zinc-900">{isPautang ? "Pautang" : "Bayad"}</p>
                      </div>
                      <p className={`font-bold ${isPautang ? "text-[#b91c4a]" : "text-[#16a34a]"}`}>
                        {isPautang ? "+" : "-"}
                        {formatPhp(item.amountCents)}
                      </p>
                    </div>
                    <div className="mt-1.5 space-y-0.5 pl-[38px]">
                      <p className="text-xs text-zinc-400">{formatDateForUi(item.transactedAt)}</p>
                      {item.dueDate ? <p className="text-xs text-zinc-400">Due: {formatDateForUi(item.dueDate)}</p> : null}
                      {item.remainingCents !== null ? <p className="text-xs text-zinc-400">Remaining: {formatPhp(item.remainingCents)}</p> : null}
                      {item.notes ? <p className="text-xs text-zinc-600">{item.notes}</p> : null}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
