"use server";

import { revalidatePath } from "next/cache";
import { session } from "@/lib/dashboard/session";

export type SaveResult = { ok: boolean; error?: string };

/**
 * Business details.
 *
 * The column grants in migration 0007 are the real boundary: the anon key can
 * write these nine columns of its own row and nothing else, so a mistake here
 * cannot reach the WhatsApp token or a routing key.
 */
export async function saveBusiness(form: FormData): Promise<SaveResult> {
  const { supabase, businessId } = await session();

  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
  };

  const name = text("name");
  if (!name) return { ok: false, error: "Numele afacerii nu poate lipsi." };

  const email = text("email");
  if (email && !email.includes("@")) return { ok: false, error: "Adresa de email nu pare validă." };

  const escalationEmail = text("escalation_email");
  if (escalationEmail && !escalationEmail.includes("@")) {
    return { ok: false, error: "Emailul pentru escaladări nu pare valid." };
  }

  const { data, error } = await supabase
    .from("businesses")
    .update({
      name,
      phone: text("phone"),
      email,
      address: text("address"),
      website: text("website"),
      timezone: text("timezone") ?? "Europe/Bucharest",
      escalation_phone: text("escalation_phone"),
      escalation_email: escalationEmail,
    })
    .eq("id", businessId)
    .select("id");

  if (error) return { ok: false, error: error.message };
  // PostgREST reports an RLS refusal as zero rows updated, not as an error.
  // Without this check the form said "salvat" while the row was untouched.
  if (!data || data.length === 0) {
    return { ok: false, error: "Nu am putut salva. Reautentificați-vă și încercați din nou." };
  }
  revalidatePath("/dashboard/setari");
  return { ok: true };
}
