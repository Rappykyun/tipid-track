import Link from "next/link";

import { requireSession } from "@/lib/auth/server";
import { listCustomers } from "@/lib/services/customer-service";
import { formatPhp } from "@/lib/utils/money";
import { CreateCustomerForm } from "@/components/create-customer-form";

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireSession();
  const params = await searchParams;

  const q = typeof params.q === "string" ? params.q : "";

  const customers = listCustomers(session.storeId, q);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
            <h2 className="text-lg font-bold tracking-tight text-zinc-900">My Customers</h2>
          </div>
          <span className="rounded-full bg-[#f3ecfa] px-3 py-1 text-xs font-bold text-[#6d28a8]">{customers.length}</span>
        </div>

        <form className="mt-4 flex gap-2" method="GET">
          <input name="q" defaultValue={q} placeholder="Search pangalan o mobile..." />
          <button type="submit" className="min-h-12 rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.3)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
        </form>

        <div className="mt-4 space-y-2">
          {customers.length === 0 ? (
            <p className="rounded-2xl bg-[#faf8fd] px-4 py-4 text-center text-sm text-zinc-400">Wala pang customer records.</p>
          ) : (
            customers.map((customer) => (
              <Link
                key={customer.id}
                href={`/customers/${customer.id}`}
                className="group flex items-center gap-3 rounded-2xl border border-[#ece7f5]/80 bg-[#fdfcfe] p-3.5 transition hover:border-[#d9cde8] hover:bg-white hover:shadow-[0_4px_16px_rgba(31,17,40,0.06)]"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e8daf4] to-[#f3ecfa] text-sm font-bold text-[#6d28a8]">
                  {customer.fullName.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-zinc-900">{customer.fullName}</p>
                    {customer.balanceCents > 0 && (
                      <span className="rounded-full bg-[#fff1f5] px-2 py-0.5 text-[10px] font-bold text-[#b91c4a]">May utang</span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between">
                    <p className="text-xs text-zinc-400">{customer.mobile ?? "No mobile"}</p>
                    <p className="text-sm font-bold text-[#6d28a8]">{formatPhp(customer.balanceCents)}</p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#dcfce7] text-[#16a34a]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
          </span>
          <h3 className="text-base font-bold text-zinc-900">Add New Customer</h3>
        </div>
        <p className="mt-2 text-sm text-zinc-500">Quick profile para madali ma-track ang utang.</p>

        <div className="mt-4">
          <CreateCustomerForm />
        </div>
      </section>
    </div>
  );
}
