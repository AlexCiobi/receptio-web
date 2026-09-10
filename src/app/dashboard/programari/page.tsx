import { session } from "@/lib/dashboard/session";
import { ProgramariClient, type Appointment } from "./ProgramariClient";

export const dynamic = "force-dynamic";

/** Every appointment the receptionist made, across all three channels. */
export default async function ProgramariPage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("appointments")
    .select(
      "id, starts_at, status, source_channel, contacts(name, phone), kb_services(name), kb_staff(name)",
    )
    .eq("business_id", businessId)
    .order("starts_at", { ascending: false })
    .limit(200);

  type Row = {
    id: string;
    starts_at: string;
    status: string;
    source_channel: string | null;
    contacts: { name: string | null; phone: string | null } | null;
    kb_services: { name: string } | null;
    kb_staff: { name: string } | null;
  };

  const appointments: Appointment[] = ((data ?? []) as unknown as Row[]).map((row) => ({
    id: row.id,
    client: row.contacts?.name ?? "Client fără nume",
    phone: row.contacts?.phone ?? "",
    service: row.kb_services?.name ?? "Serviciu nespecificat",
    staff: row.kb_staff?.name ?? "—",
    startsAt: row.starts_at,
    status: row.status,
    source: row.source_channel ?? "manual",
  }));

  return <ProgramariClient appointments={appointments} timezone={business.timezone} />;
}
