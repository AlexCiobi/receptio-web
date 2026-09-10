import { session } from "@/lib/dashboard/session";
import { ApeluriClient, type Call } from "./ApeluriClient";

export const dynamic = "force-dynamic";

/**
 * Call history, read from `calls`.
 *
 * Rows are written by the Vapi `end-of-call-report` webhook. Until a business
 * has a phone number pointed at us there is nothing here, and the page says so
 * rather than showing a day of invented patients.
 */
export default async function ApeluriPage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("calls")
    .select(
      "id, from_number, transcript, summary, outcome, duration_s, direction, created_at, conversations(contacts(name))",
    )
    .eq("business_id", businessId)
    .order("created_at", { ascending: false })
    .limit(100);

  type Row = {
    id: string;
    from_number: string | null;
    transcript: string | null;
    summary: string | null;
    outcome: string | null;
    duration_s: number | null;
    direction: string | null;
    created_at: string;
    conversations: { contacts: { name: string | null } | null } | null;
  };

  const calls: Call[] = ((data ?? []) as unknown as Row[]).map((row) => ({
    id: row.id,
    caller: row.from_number ?? "Număr ascuns",
    name: row.conversations?.contacts?.name ?? "Apelant necunoscut",
    summary: row.summary ?? "",
    transcript: row.transcript ?? "",
    outcome: row.outcome ?? "",
    durationS: row.duration_s,
    direction: row.direction ?? "inbound",
    createdAt: row.created_at,
  }));

  return <ApeluriClient calls={calls} timezone={business.timezone} />;
}
