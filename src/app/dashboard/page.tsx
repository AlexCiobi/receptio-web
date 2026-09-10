import { session } from "@/lib/dashboard/session";
import { OverviewClient, type Conversation, type RecentCall } from "./OverviewClient";
import { duration, formatDateTime } from "@/lib/dashboard/format";

export const dynamic = "force-dynamic";

const PERIODS: Record<string, number> = { "7d": 7, "30d": 30, "90d": 90 };

type Report = {
  days: { day: string; calls: number; messages: number; appointments: number }[];
  totals: { calls: number; messages: number; appointments: number; cancelled: number };
};

/**
 * The overview, entirely from the tenant's own rows.
 *
 * What this page showed before was eighteen invented conversations, seven
 * invented calls and eight KPIs with growth percentages, all switched on by a
 * hostname check. A dashboard that reports numbers nobody produced is worse
 * than an empty one: it teaches the owner not to trust the ones that are real.
 */
export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ perioada?: string }>;
}) {
  const { supabase, businessId, business, profile } = await session();
  const params = await searchParams;
  const period = params.perioada && PERIODS[params.perioada] ? params.perioada : "7d";
  const days = PERIODS[period];
  const since = new Date(Date.now() - days * 86400000).toISOString();

  const [reportResult, conversationRows, callRows, escalatedCount] = await Promise.all([
    supabase.rpc("dashboard_report", { p_business: businessId, p_days: days }),
    supabase
      .from("conversations")
      .select(
        "id, channel, external_key, last_active_at, escalated_at, contacts(name, phone), messages(role, text, created_at)",
      )
      .eq("business_id", businessId)
      .gte("last_active_at", since)
      .order("last_active_at", { ascending: false })
      .limit(60),
    supabase
      .from("calls")
      .select("id, from_number, duration_s, transcript, direction, created_at")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false })
      .limit(7),
    supabase
      .from("conversations")
      .select("id", { count: "exact", head: true })
      .eq("business_id", businessId)
      .gte("last_active_at", since)
      .not("escalated_at", "is", null),
  ]);

  const report = (reportResult.data ?? { days: [], totals: {} }) as Report;

  type ConversationRow = {
    id: string;
    channel: string;
    external_key: string;
    last_active_at: string;
    escalated_at: string | null;
    contacts: { name: string | null; phone: string | null } | null;
    messages: { role: string; text: string | null; created_at: string }[];
  };

  const conversations: Conversation[] = ((conversationRows.data ?? []) as unknown as ConversationRow[])
    .map((row) => {
      const said = (row.messages ?? []).filter((m) => (m.text ?? "").trim().length > 0);
      const asked = said.find((m) => m.role === "user");
      const answered = [...said].reverse().find((m) => m.role === "assistant");
      return {
        id: row.id,
        time: formatDateTime(row.last_active_at, business.timezone),
        who: row.contacts?.name ?? row.contacts?.phone ?? row.external_key,
        channel: row.channel,
        message: asked?.text ?? "",
        response: answered?.text ?? "",
        status: (row.escalated_at ? "escalated" : answered ? "resolved" : "open") as Conversation["status"],
      };
    })
    .filter((c) => c.message.length > 0);

  type CallRow = {
    id: string;
    from_number: string | null;
    duration_s: number | null;
    transcript: string | null;
    direction: string;
    created_at: string;
  };

  const calls: RecentCall[] = ((callRows.data ?? []) as unknown as CallRow[]).map((row) => ({
    id: row.id,
    phone: row.from_number ?? "Număr ascuns",
    when: formatDateTime(row.created_at, business.timezone),
    duration: duration(row.duration_s),
    missed: (row.transcript ?? "").trim().length === 0,
    outbound: row.direction === "outbound",
  }));

  // The channel mix is counted from the conversations themselves; calls are
  // their own channel and are not represented as conversations everywhere yet.
  const distribution = {
    voice: report.totals?.calls ?? 0,
    whatsapp: conversations.filter((c) => c.channel === "whatsapp").length,
    web: conversations.filter((c) => c.channel === "web").length,
  };

  return (
    <OverviewClient
      name={profile.display_name}
      period={period}
      series={report.days ?? []}
      totals={{
        calls: report.totals?.calls ?? 0,
        messages: report.totals?.messages ?? 0,
        appointments: report.totals?.appointments ?? 0,
        cancelled: report.totals?.cancelled ?? 0,
        escalated: escalatedCount.count ?? 0,
        conversations: conversations.length,
      }}
      distribution={distribution}
      conversations={conversations}
      calls={calls}
    />
  );
}
