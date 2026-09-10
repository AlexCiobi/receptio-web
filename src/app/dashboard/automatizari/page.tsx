import { session } from "@/lib/dashboard/session";
import { AutomatizariClient, type Automation } from "./AutomatizariClient";

export const dynamic = "force-dynamic";

/**
 * The four automations that exist, in the state each business left them.
 *
 * This page used to list ten, five of them "incluse în pachet" with invented
 * execution counts and five more sold behind a contact form. Nothing was wired
 * to anything. What follows is only what the event handlers can actually do.
 */
export default async function AutomatizariPage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("automations")
    .select("type, enabled, config, runs, last_run_at")
    .eq("business_id", businessId);

  type Row = {
    type: string;
    enabled: boolean;
    config: Record<string, unknown> | null;
    runs: number;
    last_run_at: string | null;
  };

  const rows = (data ?? []) as unknown as Row[];
  const byType = new Map(rows.map((r) => [r.type, r]));

  const automations: Automation[] = [
    "booking_confirmation",
    "appointment_reminder",
    "review_request",
    "review_reply",
  ].map((type) => {
    const row = byType.get(type);
    return {
      type,
      enabled: row?.enabled ?? false,
      config: row?.config ?? {},
      runs: row?.runs ?? 0,
      lastRunAt: row?.last_run_at ?? null,
    };
  });

  return (
    <AutomatizariClient
      automations={automations}
      reviewUrl={business.review_url ?? ""}
      timezone={business.timezone}
    />
  );
}
