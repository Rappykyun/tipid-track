"use client";

import { useActionState } from "react";

import { updateCustomerAction, type ActionResult } from "@/app/(app)/actions";
import { FlashMessage } from "@/components/flash-message";

export function UpdateCustomerForm({
  customerId,
  defaultValues,
}: {
  customerId: string;
  defaultValues: {
    fullName: string;
    mobile: string;
    barangay: string;
    notes: string;
  };
}) {
  const boundAction = updateCustomerAction.bind(null, customerId);
  const [state, action, isPending] = useActionState<ActionResult, FormData>(
    boundAction,
    {},
  );

  return (
    <>
      {(state.ok || state.error) && (
        <div className="mb-4">
          <FlashMessage ok={state.ok} error={state.error} />
        </div>
      )}
      <form action={action} className="space-y-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Pangalan</span>
          <input name="fullName" defaultValue={defaultValues.fullName} required />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Mobile</span>
          <input name="mobile" defaultValue={defaultValues.mobile} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Barangay / Sitio</span>
          <input name="barangay" defaultValue={defaultValues.barangay} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Notes</span>
          <textarea name="notes" defaultValue={defaultValues.notes} rows={3} />
        </label>
        <button
          type="submit"
          disabled={isPending}
          className="min-h-12 w-full rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.3)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)] disabled:opacity-60"
        >
          {isPending ? "Updating..." : "Update Customer"}
        </button>
      </form>
    </>
  );
}
