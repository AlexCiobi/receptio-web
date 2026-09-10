import { session } from "@/lib/dashboard/session";
import { NotificariClient, type Notification } from "./NotificariClient";
import { formatDateTime } from "@/lib/dashboard/format";

export const dynamic = "force-dynamic";

/**
 * Notifications are the event log, told in Romanian.
 *
 * There is no separate notifications table: every one of these is a fact the
 * system already recorded in order to act on it. Inventing a second source of
 * truth for the same events is how the two drift apart.
 */
const TITLES: Record<string, { title: string; kind: Notification["kind"] }> = {
  "booking.created": { title: "Programare nouă", kind: "programare" },
  "booking.cancelled": { title: "Programare anulată", kind: "anulare" },
  "appointment.reminder_due": { title: "Reamintire trimisă", kind: "sistem" },
  "call.escalated": { title: "Un client are nevoie de cineva", kind: "escaladare" },
  "review.requested": { title: "Cerere de recenzie trimisă", kind: "recenzie" },
  "review.needs_human": { title: "Recenzie care așteaptă un răspuns scris de om", kind: "recenzie" },
};

export default async function NotificariPage() {
  const { supabase, businessId, business } = await session();

  const { data } = await supabase
    .from("events")
    .select("id, type, payload, created_at, seen_at")
    .eq("business_id", businessId)
    .in("type", Object.keys(TITLES))
    .order("created_at", { ascending: false })
    .limit(80);

  type Row = {
    id: string;
    type: string;
    payload: Record<string, string> | null;
    created_at: string;
    seen_at: string | null;
  };

  const rows = (data ?? []) as unknown as Row[];

  // Resolve the appointments these events point at, in one query rather than one
  // per notification.
  const appointmentIds = [
    ...new Set(rows.map((r) => r.payload?.appointment_id).filter(Boolean) as string[]),
  ];

  const detail = new Map<string, string>();
  if (appointmentIds.length > 0) {
    const { data: appointments } = await supabase
      .from("appointments")
      .select("id, starts_at, contacts(name), kb_services(name)")
      .in("id", appointmentIds);

    type Appt = {
      id: string;
      starts_at: string;
      contacts: { name: string | null } | null;
      kb_services: { name: string } | null;
    };

    for (const a of (appointments ?? []) as unknown as Appt[]) {
      const who = a.contacts?.name ?? "Un client";
      const what = a.kb_services?.name ? ` — ${a.kb_services.name}` : "";
      detail.set(a.id, `${who}, ${formatDateTime(a.starts_at, business.timezone)}${what}`);
    }
  }

  const notifications: Notification[] = rows.map((row) => {
    const meta = TITLES[row.type];
    const appointmentId = row.payload?.appointment_id;
    const fallback =
      row.type === "call.escalated"
        ? [row.payload?.reason, row.payload?.contact_phone].filter(Boolean).join(" · ")
        : "";
    return {
      id: row.id,
      kind: meta.kind,
      title: meta.title,
      message: (appointmentId ? detail.get(appointmentId) : "") || fallback || "",
      createdAt: row.created_at,
      seen: row.seen_at !== null,
    };
  });

  return <NotificariClient notifications={notifications} timezone={business.timezone} />;
}
