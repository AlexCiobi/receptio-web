import { session } from "@/lib/dashboard/session";
import { MesajeClient, type Conversation } from "./MesajeClient";

export const dynamic = "force-dynamic";

/**
 * WhatsApp and website conversations.
 *
 * Assistant turns that were pure tool calls have a null `text`; they are part
 * of the record but there is nothing to show for them, so they are dropped
 * before render rather than rendered as empty bubbles.
 */
export default async function MesajePage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("conversations")
    .select(
      "id, channel, external_key, last_active_at, escalated_at, contacts(name, phone), messages(id, role, text, created_at)",
    )
    .eq("business_id", businessId)
    .in("channel", ["whatsapp", "web"])
    .order("last_active_at", { ascending: false })
    .order("created_at", { referencedTable: "messages", ascending: true })
    .limit(50);

  type Row = {
    id: string;
    channel: string;
    external_key: string;
    last_active_at: string;
    escalated_at: string | null;
    contacts: { name: string | null; phone: string | null } | null;
    messages: { id: string; role: string; text: string | null; created_at: string }[];
  };

  const conversations: Conversation[] = ((data ?? []) as unknown as Row[])
    .map((row) => ({
      id: row.id,
      channel: row.channel,
      name: row.contacts?.name ?? (row.channel === "web" ? "Vizitator site" : "Contact necunoscut"),
      from: row.contacts?.phone ?? row.external_key,
      lastActiveAt: row.last_active_at,
      escalated: row.escalated_at !== null,
      messages: (row.messages ?? [])
        .filter((m) => (m.text ?? "").trim().length > 0)
        .map((m) => ({
          id: m.id,
          role: m.role === "user" ? ("user" as const) : ("ai" as const),
          text: m.text as string,
          createdAt: m.created_at,
        })),
    }))
    .filter((c) => c.messages.length > 0);

  return <MesajeClient conversations={conversations} timezone={business.timezone} />;
}
