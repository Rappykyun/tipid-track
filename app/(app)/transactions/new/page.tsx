import { requireSession } from "@/lib/auth/server";
import { listCustomers } from "@/lib/services/customer-service";
import { CreateTransactionForm } from "@/components/create-transaction-form";

export default async function NewTransactionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireSession();
  const params = await searchParams;

  const selectedCustomerId = typeof params.customerId === "string" ? params.customerId : "";
  const defaultType = params.type === "BAYAD" ? "BAYAD" : "PAUTANG";

  const customers = listCustomers(session.storeId);

  return (
    <section className="mx-auto w-full max-w-2xl rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_8px_32px_rgba(31,17,40,0.06)] backdrop-blur sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ecfa] text-[#6d28a8]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-zinc-900">Create Entry</h2>
          <p className="text-sm text-zinc-500">Mag-record ng pautang o bayad sa ilang segundo.</p>
        </div>
      </div>

      <CreateTransactionForm
        customers={customers.map((c) => ({ id: c.id, fullName: c.fullName }))}
        defaultCustomerId={selectedCustomerId}
        defaultType={defaultType}
      />
    </section>
  );
}
