"use server";

import { revalidatePath } from "next/cache";
import { session } from "@/lib/dashboard/session";

/** Mark one event as seen. */
export async function markSeen(id: string) {
  const { supabase, businessId } = await session();
  const { error } = await supabase
    .from("events")
    .update({ seen_at: new Date().toISOString() })
    .eq("business_id", businessId)
    .eq("id", id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/dashboard/notificari");
  return { ok: true };
}

export async function markAllSeen() {
  const { supabase, businessId } = await session();
  const { error } = await supabase
    .from("events")
    .update({ seen_at: new Date().toISOString() })
    .eq("business_id", businessId)
    .is("seen_at", null);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/dashboard/notificari");
  return { ok: true };
}
