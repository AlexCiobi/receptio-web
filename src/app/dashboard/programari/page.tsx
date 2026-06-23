"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";

const appointments = [
  { id: 1, client: "Maria Popescu", phone: "+40 721 345 678", service: "Consultație dentară", doctor: "Dr. Ionescu", date: "24 iun 2026", time: "10:00", status: "confirmed" as const, source: "Apel" },
  { id: 2, client: "Gabriela Stan", phone: "+40 711 223 445", service: "Urgență dentară", doctor: "Dr. Ionescu", date: "22 iun 2026", time: "16:00", status: "completed" as const, source: "Apel" },
  { id: 3, client: "Elena Dumitrescu", phone: "+40 745 998 201", service: "Control periodic", doctor: "Dr. Ionescu", date: "25 iun 2026", time: "15:00", status: "confirmed" as const, source: "Apel" },
  { id: 4, client: "Alexandru Radu", phone: "+40 755 102 334", service: "Consultație de rutină", doctor: "Dr. Popa", date: "26 iun 2026", time: "11:00", status: "confirmed" as const, source: "WhatsApp" },
  { id: 5, client: "Cristina Lazar", phone: "+40 755 667 889", service: "Consultație ortodonție", doctor: "Dr. Munteanu", date: "26 iun 2026", time: "10:00", status: "confirmed" as const, source: "Apel" },
  { id: 6, client: "Diana Stoica", phone: "+40 744 556 778", service: "Detartrare", doctor: "Dr. Ionescu", date: "27 iun 2026", time: "13:00", status: "confirmed" as const, source: "Chat" },
  { id: 7, client: "Ioana Marin", phone: "+40 788 321 556", service: "Igienizare profesională", doctor: "Dr. Popa", date: "28 iun 2026", time: "11:00", status: "confirmed" as const, source: "Chat" },
  { id: 8, client: "Mihai Georgescu", phone: "+40 766 887 221", service: "Consultație sensibilitate", doctor: "Dr. Munteanu", date: "23 iun 2026", time: "10:30", status: "confirmed" as const, source: "WhatsApp" },
  { id: 9, client: "Ana Enache", phone: "+40 722 334 556", service: "Albire dentară (ședința 1)", doctor: "Dr. Ionescu", date: "23 iun 2026", time: "14:00", status: "cancelled" as const, source: "Apel" },
  { id: 10, client: "Ion Marinescu", phone: "+40 762 445 310", service: "Control periodic", doctor: "Dr. Popa", date: "23 iun 2026", time: "09:30", status: "confirmed" as const, source: "Apel" },
];

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  confirmed: { bg: "rgba(34,197,94,0.1)", color: "#22c55e", label: "Confirmată" },
  completed: { bg: "rgba(129,140,248,0.1)", color: "#818cf8", label: "Finalizată" },
  cancelled: { bg: "rgba(248,113,113,0.1)", color: "#f87171", label: "Anulată" },
};

const sourceStyles: Record<string, { bg: string; color: string }> = {
  "Apel": { bg: "rgba(34,197,94,0.08)", color: "#22c55e" },
  "WhatsApp": { bg: "rgba(37,211,102,0.08)", color: "#25d366" },
  "Chat": { bg: "rgba(129,140,248,0.08)", color: "#818cf8" },
};

export default function ProgramariPage() {
  const [filter, setFilter] = useState<"all" | "confirmed" | "completed" | "cancelled">("all");
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? appointments : [];
  const filtered = filter === "all" ? data : data.filter((a) => a.status === filter);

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
                background: filter === val ? "rgba(124,58,237,0.15)" : "transparent",
                color: filter === val ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total programări", value: data.length.toString(), color: "var(--brand-light)" },
          { label: "Confirmate", value: data.filter((a) => a.status === "confirmed").length.toString(), color: "#22c55e" },
          { label: "Finalizate", value: data.filter((a) => a.status === "completed").length.toString(), color: "#818cf8" },
          { label: "Anulate", value: data.filter((a) => a.status === "cancelled").length.toString(), color: "#f87171" },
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

      {/* Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                {["Client", "Serviciu", "Doctor", "Data", "Ora", "Sursă", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: "var(--text-dim)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => {
                const st = statusStyles[a.status];
                const sr = sourceStyles[a.source];
                return (
                  <tr
                    key={a.id}
                    className="border-b transition-colors hover:bg-[rgba(124,58,237,0.03)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-white">{a.client}</p>
                      <p className="text-xs" style={{ color: "var(--text-xdim)" }}>{a.phone}</p>
                    </td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.service}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.doctor}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.date}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{a.time}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: sr.bg, color: sr.color }}
                      >
                        {a.source}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: st.bg, color: st.color }}
                      >
                        {st.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
