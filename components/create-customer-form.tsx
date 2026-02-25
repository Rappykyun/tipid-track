"use client";

import { useActionState, useRef } from "react";

import { createCustomerAction, type ActionResult } from "@/app/(app)/actions";
import { FlashMessage } from "@/components/flash-message";

export function CreateCustomerForm() {
  const [state, action, isPending] = useActionState<ActionResult, FormData>(
    createCustomerAction,
    {},
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Reset form on success
  if (state.ok && formRef.current) {
    formRef.current.reset();
  }

  return (
    <>
      {(state.ok || state.error) && (
        <div className="mb-4">
          <FlashMessage ok={state.ok} error={state.error} />
        </div>
      )}
      <form ref={formRef} action={action} className="space-y-3">
        <input name="fullName" placeholder="Pangalan" required />
        <input name="mobile" placeholder="Mobile number" />
        <input name="barangay" placeholder="Barangay / Sitio" />
        <textarea name="notes" placeholder="Notes (optional)" rows={3} />
        <button
          type="submit"
          disabled={isPending}
          className="min-h-12 w-full rounded-2xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(45,16,62,0.3)] transition hover:shadow-[0_6px_20px_rgba(45,16,62,0.4)] disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Save Customer"}
        </button>
      </form>
    </>
  );
}
