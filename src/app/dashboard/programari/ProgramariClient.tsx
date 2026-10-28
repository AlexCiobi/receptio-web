"use client";

import { useState } from "react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { CHANNEL_LABEL, CHANNEL_STYLE, formatDate, formatTime } from "@/lib/dashboard/format";

/** Whether the customer was told — read from what was actually sent, never assumed. */
export type Notice = {
  confirmation?: { channel: string; at: string };
  reminder?: { at: string; sent: boolean };
};

export type Appointment = {
  id: string;
  client: string;
  phone: string;
  service: string;
  staff: string;
  startsAt: string;
  status: string;
  source: string;
  notice: Notice;
};

function NoticeCell({ notice, timezone }: { notice: Notice; timezone: string }) {
  const { confirmation, reminder } = notice;
  if (!confirmation && !reminder) {
    return <span className="text-xs" style={{ color: "var(--text-xdim)" }}>—</span>;
  }
  return (
    <div className="flex flex-col gap-0.5 text-xs">
      {confirmation &&
        (confirmation.channel === "none" ? (
          <span style={{ color: "#f59e0b" }}>Fără număr — n-a putut fi anunțat</span>
        ) : (
          <span style={{ color: "#22c55e" }}>
            Confirmare · {CHANNEL_LABEL[confirmation.channel] ?? confirmation.channel},{" "}
            {formatTime(confirmation.at, timezone)}
          </span>
        ))}
      {reminder && (
        <span style={{ color: reminder.sent ? "#22c55e" : "var(--text-dim)" }}>
          Reamintire · {reminder.sent ? "trimisă" : "programată"} {formatDate(reminder.at, timezone)},{" "}
          {formatTime(reminder.at, timezone)}
        </span>
      )}
    </div>
  );
}

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  confirmed: { bg: "rgba(34,197,94,0.1)", color: "#22c55e", label: "Confirmată" },
  completed: { bg: "rgba(129,140,248,0.1)", color: "#818cf8", label: "Finalizată" },
  cancelled: { bg: "rgba(248,113,113,0.1)", color: "#f87171", label: "Anulată" },
  no_show: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b", label: "Neprezentat" },
};

export function ProgramariClient({
  appointments,
  timezone,
}: {
  appointments: Appointment[];
  timezone: string;
}) {
  const [filter, setFilter] = useState<"all" | "confirmed" | "completed" | "cancelled">("all");
  const filtered = filter === "all" ? appointments : appointments.filter((a) => a.status === filter);

  const count = (status: string) => appointments.filter((a) => a.status === status).length;

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            Programări
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Toate programările create automat de recepționer.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {([["all", "Toate"], ["confirmed", "Confirmate"], ["completed", "Finalizate"], ["cancelled", "Anulate"]] as const).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: filter === val ? "rgba(255,255,255,0.09)" : "transparent",
                color: filter === val ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total programări", value: appointments.length, color: "var(--brand-light)" },
          { label: "Confirmate", value: count("confirmed"), color: "#22c55e" },
          { label: "Finalizate", value: count("completed"), color: "#818cf8" },
          { label: "Anulate", value: count("cancelled"), color: "#f87171" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl px-5 py-4"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        {filtered.length === 0 ? (
          <EmptyState
            title={appointments.length === 0 ? "Nicio programare încă" : "Nicio programare în acest filtru"}
            hint={
              appointments.length === 0
                ? "Programările apar aici pe măsură ce recepționerul le face, indiferent de canal. Verifică întâi programul și serviciile din Baza de cunoștințe."
                : "Schimbă filtrul pentru a vedea restul programărilor."
            }
            action={
              appointments.length === 0
                ? { label: "Baza de cunoștințe", href: "/dashboard/knowledge" }
                : undefined
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                  {["Client", "Serviciu", "Coleg", "Data", "Ora", "Sursă", "Status", "Client anunțat"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: "var(--text-dim)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => {
                  const st = statusStyles[a.status] ?? {
                    bg: "rgba(255,255,255,0.06)",
                    color: "var(--text-dim)",
                    label: a.status,
                  };
                  const sr = CHANNEL_STYLE[a.source] ?? CHANNEL_STYLE.manual;
                  return (
                    <tr
                      key={a.id}
                      className="border-b transition-colors hover:bg-[rgba(255,255,255,0.018)]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-white">{a.client}</p>
                        <p className="text-xs" style={{ color: "var(--text-xdim)" }}>{a.phone}</p>
                      </td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.service}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.staff}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{formatDate(a.startsAt, timezone)}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{formatTime(a.startsAt, timezone)}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: sr.bg, color: sr.color }}>
                          {CHANNEL_LABEL[a.source] ?? a.source}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: st.bg, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <NoticeCell notice={a.notice} timezone={timezone} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
