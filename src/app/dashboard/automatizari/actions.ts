"use server";

import { revalidatePath } from "next/cache";
import { session } from "@/lib/dashboard/session";

/**
 * Turning an automation on is a real switch, not a label.
 *
 * The API's event handlers read `automations.enabled` before every send, so
 * flipping it here changes what happens to the next booking, with no deploy.
 */
export async function setEnabled(type: string, enabled: boolean) {
  const { supabase, businessId } = await session();
  const { data, error } = await supabase
    .from("automations")
    .update({ enabled })
    .eq("business_id", businessId)
    .eq("type", type)
    .select("type");

  if (error) return { ok: false, error: error.message };
  // An update that matched nothing is not a success. This is exactly how the
  // switch used to flip on screen while the row it was meant to change did not
  // exist; migration 0008 makes the row, and this makes the lie impossible.
  if (!data || data.length === 0) {
    return { ok: false, error: "Automatizarea nu există pentru acest cont." };
  }
  revalidatePath("/dashboard/automatizari");
  return { ok: true };
}

export async function setConfig(type: string, config: Record<string, unknown>) {
  const { supabase, businessId } = await session();
  const { data, error } = await supabase
    .from("automations")
    .update({ config })
    .eq("business_id", businessId)
    .eq("type", type)
    .select("type");

  if (error) return { ok: false, error: error.message };
  if (!data || data.length === 0) {
    return { ok: false, error: "Automatizarea nu există pentru acest cont." };
  }
  revalidatePath("/dashboard/automatizari");
  return { ok: true };
}

/** Where the review request sends people. Empty means the automation stays quiet. */
export async function setReviewUrl(url: string) {
  const { supabase, businessId } = await session();
  const clean = url.trim();
  if (clean && !/^https?:\/\//i.test(clean)) {
    return { ok: false, error: "Adresa trebuie să înceapă cu https://" };
  }
  const { data, error } = await supabase
    .from("businesses")
    .update({ review_url: clean || null })
    .eq("id", businessId)
    .select("id");

  if (error) return { ok: false, error: error.message };
  if (!data || data.length === 0) {
    return { ok: false, error: "Nu am putut salva adresa." };
  }
  revalidatePath("/dashboard/automatizari");
  return { ok: true };
}
