"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";

import { createTransactionAction, type ActionResult } from "@/app/(app)/actions";
import { FlashMessage } from "@/components/flash-message";

export function CreateTransactionForm({
  customers,
  defaultCustomerId,
  defaultType,
}: {
  customers: Array<{ id: string; fullName: string }>;
  defaultCustomerId: string;
  defaultType: string;
}) {
  const [state, action, isPending] = useActionState<ActionResult, FormData>(
    createTransactionAction,
    {},
  );
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (state.ok && state.redirectTo && !hasRedirected.current) {
      hasRedirected.current = true;
      router.push(state.redirectTo);
    }
  }, [state, router]);

  return (
    <>
      <div className="mt-5 flex rounded-2xl border border-[#e7e0f2] bg-[#f8f5fc] p-1 text-sm font-semibold">
        <span className={`flex-1 rounded-xl px-3 py-2.5 text-center transition ${defaultType === "PAUTANG" ? "bg-white text-[#6d28a8] shadow-[0_2px_8px_rgba(109,40,168,0.1)]" : "text-zinc-400"}`}>Pautang</span>
        <span className={`flex-1 rounded-xl px-3 py-2.5 text-center transition ${defaultType === "BAYAD" ? "bg-white text-[#16a34a] shadow-[0_2px_8px_rgba(22,163,74,0.1)]" : "text-zinc-400"}`}>Bayad</span>
      </div>

      {state.error && (
        <div className="mt-4">
          <FlashMessage error={state.error} />
        </div>
      )}

      {state.ok && (
        <div className="mt-4">
          <FlashMessage ok={state.ok} />
        </div>
      )}

      <form action={action} className="mt-4 space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Customer</span>
          <select name="customerId" required defaultValue={defaultCustomerId}>
            <option value="" disabled>
              Pili ng customer
            </option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.fullName}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-zinc-700">Type</span>
            <select name="type" defaultValue={defaultType}>
              <option value="PAUTANG">Pautang</option>
              <option value="BAYAD">Bayad</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-zinc-700">Magkano</span>
            <input name="amount" inputMode="decimal" required placeholder="0.00" />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Due Date (optional)</span>
          <input name="dueDate" type="date" />
        </label>

        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-[#e7e0f2] bg-[#f8f5fc] px-3 py-1.5 text-[#6d28a8]">Ngayon</span>
          <span className="rounded-full border border-[#e7e0f2] bg-[#f8f5fc] px-3 py-1.5 text-[#6d28a8]">Bukas</span>
          <span className="rounded-full border border-[#e7e0f2] bg-[#f8f5fc] px-3 py-1.5 text-[#6d28a8]">Sa isang linggo</span>
        </div>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Notes</span>
          <textarea name="notes" rows={3} placeholder="Hal. sweldo sa Friday" />
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="min-h-12 w-full rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.3)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)] disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Save Transaction"}
        </button>
      </form>
    </>
  );
}
