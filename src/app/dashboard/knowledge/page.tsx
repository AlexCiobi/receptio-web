import { createClient } from "@/lib/supabase/server";
import KnowledgeEditor from "./KnowledgeEditor";

export const dynamic = "force-dynamic";

/**
 * Loads the business's real Knowledge Base on the server.
 *
 * This is the single source of truth the WhatsApp and voice channels read from
 * too, so a price changed here is the price the receptionist quotes on the next
 * message — no restart, no redeploy.
 */
export default async function KnowledgePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("business_id, businesses(name)")
    .eq("id", user!.id)
    .maybeSingle();

  const businessId = profile?.business_id as string | undefined;

  if (!businessId) {
    return (
      <div className="rounded-2xl border p-8"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <h1 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold">
          Contul nu e legat de o afacere
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--text-dim)" }}>
          Scrie-ne și o conectăm noi.
        </p>
      </div>
    );
  }

  const [{ data: kbProfile }, { data: services }, { data: faqs }] = await Promise.all([
    supabase
      .from("kb_profile")
      .select("greeting, hours, escalation_sla, updated_at")
      .eq("business_id", businessId)
      .maybeSingle(),
    supabase
      .from("kb_services")
      .select("id, name, description, duration_min, price_display")
      .eq("business_id", businessId)
      .eq("active", true)
      .order("sort_order"),
    supabase
      .from("kb_faqs")
      .select("id, question, answer, category")
      .eq("business_id", businessId)
      .eq("active", true)
      .order("sort_order"),
  ]);

  return (
    <KnowledgeEditor
      businessName={(profile?.businesses as { name?: string } | null)?.name ?? ""}
      greeting={kbProfile?.greeting ?? ""}
      escalationSla={kbProfile?.escalation_sla ?? ""}
      hours={(kbProfile?.hours as Record<string, string>) ?? {}}
      updatedAt={kbProfile?.updated_at ?? null}
      services={services ?? []}
      faqs={faqs ?? []}
    />
  );
}
