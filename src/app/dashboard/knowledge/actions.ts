"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/**
 * Knowledge Base writes.
 *
 * This page used to hold everything in `useState`: it had no persistence of any
 * kind, so a refresh lost the lot, while the copy on screen promised "orice
 * modificare se reflectă imediat". These are the writes that make that true.
 *
 * Every statement is scoped to the signed-in user's own business, and RLS
 * enforces that independently: the anon key cannot reach another tenant's rows
 * even if a query here forgot to filter.
 */

async function context() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Nu ești autentificat.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("business_id")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.business_id) throw new Error("Contul nu e legat de o afacere.");
  return { supabase, businessId: profile.business_id as string };
}

export type ActionResult = { ok: boolean; error?: string };

function fail(error: unknown): ActionResult {
  const message =
    error instanceof Error ? error.message : "Nu am putut salva. Încearcă din nou.";
  return { ok: false, error: message };
}

/* ------------------------------------------------------------------ hours */

export async function saveHours(hours: Record<string, string>): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const { error } = await supabase
      .from("kb_profile")
      .upsert(
        { business_id: businessId, hours, updated_at: new Date().toISOString() },
        { onConflict: "business_id" },
      );
    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function saveGreeting(
  greeting: string,
  escalationSla: string,
): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const { error } = await supabase.from("kb_profile").upsert(
      {
        business_id: businessId,
        greeting,
        escalation_sla: escalationSla,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "business_id" },
    );
    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* --------------------------------------------------------------- services */

export async function upsertService(input: {
  id?: string;
  name: string;
  description?: string;
  duration_min?: number | null;
  price_display?: string;
}): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const row = {
      business_id: businessId,
      name: input.name.trim(),
      description: input.description?.trim() || null,
      duration_min: input.duration_min ?? null,
      price_display: input.price_display?.trim() || null,
    };

    const { error } = input.id
      ? await supabase.from("kb_services").update(row).eq("id", input.id).eq("business_id", businessId)
      : await supabase.from("kb_services").insert(row);

    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteService(id: string): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const { error } = await supabase
      .from("kb_services")
      .delete()
      .eq("id", id)
      .eq("business_id", businessId);
    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------------------------------------------- faqs */

export async function upsertFaq(input: {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const row = {
      business_id: businessId,
      question: input.question.trim(),
      answer: input.answer.trim(),
      category: input.category?.trim() || null,
    };

    const { error } = input.id
      ? await supabase.from("kb_faqs").update(row).eq("id", input.id).eq("business_id", businessId)
      : await supabase.from("kb_faqs").insert(row);

    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteFaq(id: string): Promise<ActionResult> {
  try {
    const { supabase, businessId } = await context();
    const { error } = await supabase
      .from("kb_faqs")
      .delete()
      .eq("id", id)
      .eq("business_id", businessId);
    if (error) throw new Error(error.message);
    revalidatePath("/dashboard/knowledge");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
