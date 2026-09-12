import { session } from "@/lib/dashboard/session";
import { ProgramariClient, type Appointment, type Notice } from "./ProgramariClient";

export const dynamic = "force-dynamic";

/** Every appointment the receptionist made, across all three channels. */
export default async function ProgramariPage() {
  const { supabase, businessId, business } = await session();

  const [{ data }, { data: sent }, { data: reminders }] = await Promise.all([
    supabase
      .from("appointments")
      .select(
        "id, starts_at, created_at, status, source_channel, contact_id, contacts(name, phone), kb_services(name), kb_staff(name)",
      )
      .eq("business_id", businessId)
      .order("starts_at", { ascending: false })
      .limit(200),
    // What the customer was actually sent — the row `notify.reach` writes,
    // including the one that says nothing could be sent.
    supabase
      .from("outbound_messages")
      .select("contact_id, channel, subject, sent_at")
      .eq("business_id", businessId)
      .order("sent_at", { ascending: false })
      .limit(1000),
    supabase
      .from("events")
      .select("payload, due_at, processed_at")
      .eq("business_id", businessId)
      .eq("type", "appointment.reminder_due")
      .limit(1000),
  ]);

  type Row = {
    id: string;
    starts_at: string;
    created_at: string;
    status: string;
    source_channel: string | null;
    contact_id: string;
    contacts: { name: string | null; phone: string | null } | null;
    kb_services: { name: string } | null;
    kb_staff: { name: string } | null;
  };
  type Sent = { contact_id: string | null; channel: string; subject: string | null; sent_at: string };
  type Reminder = { payload: { appointment_id?: string } | string; due_at: string | null; processed_at: string | null };

  function appointmentIdOf(payload: Reminder["payload"]): string | undefined {
    // PostgREST hands jsonb back parsed; be tolerant of a string anyway.
    if (typeof payload === "string") {
      try {
        return (JSON.parse(payload) as { appointment_id?: string }).appointment_id;
      } catch {
        return undefined;
      }
    }
    return payload?.appointment_id;
  }

  /** The confirmation for this appointment: same person, sent in the minutes after it was made. */
  function confirmationFor(row: Row): Notice["confirmation"] {
    const made = new Date(row.created_at).getTime();
    const hit = ((sent ?? []) as Sent[]).find(
      (m) =>
        m.contact_id === row.contact_id &&
        (m.subject ?? "").startsWith("Confirmare") &&
        new Date(m.sent_at).getTime() >= made - 1000 &&
        new Date(m.sent_at).getTime() < made + 10 * 60 * 1000,
    );
    return hit ? { channel: hit.channel, at: hit.sent_at } : undefined;
  }

  function reminderFor(row: Row): Notice["reminder"] {
    const hit = ((reminders ?? []) as Reminder[]).find((r) => appointmentIdOf(r.payload) === row.id);
    if (!hit || !hit.due_at) return undefined;
    return { at: hit.due_at, sent: hit.processed_at !== null };
  }

  const appointments: Appointment[] = ((data ?? []) as unknown as Row[]).map((row) => ({
    id: row.id,
    client: row.contacts?.name ?? "Client fără nume",
    phone: row.contacts?.phone ?? "",
    service: row.kb_services?.name ?? "Serviciu nespecificat",
    staff: row.kb_staff?.name ?? "—",
    startsAt: row.starts_at,
    status: row.status,
    source: row.source_channel ?? "manual",
    notice: { confirmation: confirmationFor(row), reminder: reminderFor(row) },
  }));

  return <ProgramariClient appointments={appointments} timezone={business.timezone} />;
}
