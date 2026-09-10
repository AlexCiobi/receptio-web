import { session } from "@/lib/dashboard/session";
import { ContacteClient, type Contact } from "./ContacteClient";

export const dynamic = "force-dynamic";

/**
 * Everyone who has spoken to the receptionist.
 *
 * The counts come from the `contact_overview` view rather than from three
 * queries stitched together here; see migration 0004.
 */
export default async function ContactePage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("contact_overview")
    .select(
      "id, name, phone, email, do_not_call, total_calls, total_messages, last_contact, preferred_channel",
    )
    .eq("business_id", businessId)
    .order("last_contact", { ascending: false })
    .limit(500);

  type Row = {
    id: string;
    name: string | null;
    phone: string | null;
    email: string | null;
    do_not_call: boolean;
    total_calls: number;
    total_messages: number;
    last_contact: string;
    preferred_channel: string | null;
  };

  const contacts: Contact[] = ((data ?? []) as unknown as Row[]).map((row) => ({
    id: row.id,
    name: row.name ?? "Contact fără nume",
    phone: row.phone ?? "",
    email: row.email ?? "",
    doNotCall: row.do_not_call,
    totalCalls: row.total_calls,
    totalMessages: row.total_messages,
    lastContact: row.last_contact,
    channel: row.preferred_channel ?? "manual",
  }));

  return <ContacteClient contacts={contacts} timezone={business.timezone} />;
}
