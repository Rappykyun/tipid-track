"use server";

import { revalidatePath } from "next/cache";

import { requireSession } from "@/lib/auth/server";
import { createCustomer, updateCustomer } from "@/lib/services/customer-service";
import { createTransaction } from "@/lib/services/transaction-service";
import { asAppError } from "@/lib/utils/errors";

export type ActionResult = {
  ok?: string;
  error?: string;
  redirectTo?: string;
};

export async function createCustomerAction(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireSession();

  try {
    createCustomer(session.storeId, {
      fullName: String(formData.get("fullName") ?? ""),
      mobile: String(formData.get("mobile") ?? ""),
      barangay: String(formData.get("barangay") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    });

    revalidatePath("/customers");
    return { ok: "Customer saved!" };
  } catch (error) {
    const appError = asAppError(error);
    return { error: appError.message };
  }
}

export async function updateCustomerAction(
  customerId: string,
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireSession();

  try {
    updateCustomer(session.storeId, customerId, {
      fullName: String(formData.get("fullName") ?? ""),
      mobile: String(formData.get("mobile") ?? ""),
      barangay: String(formData.get("barangay") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    });

    revalidatePath(`/customers/${customerId}`);
    revalidatePath("/customers");
    return { ok: "Customer updated!" };
  } catch (error) {
    const appError = asAppError(error);
    return { error: appError.message };
  }
}

export async function createTransactionAction(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireSession();

  const customerId = String(formData.get("customerId") ?? "");

  try {
    createTransaction(session.storeId, session.userId, {
      customerId,
      type: String(formData.get("type") ?? ""),
      amount: String(formData.get("amount") ?? ""),
      dueDate: String(formData.get("dueDate") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    });

    revalidatePath("/dashboard");
    revalidatePath(`/customers/${customerId}`);
    revalidatePath("/customers");
    return { ok: "Transaction saved!", redirectTo: `/customers/${customerId}` };
  } catch (error) {
    const appError = asAppError(error);
    return { error: appError.message };
  }
}
