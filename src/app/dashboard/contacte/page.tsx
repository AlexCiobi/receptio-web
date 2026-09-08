"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";

const contacts = [
  { id: 1, name: "Maria Popescu", phone: "+40 721 345 678", email: "maria.popescu@email.ro", channel: "Voice" as const, totalCalls: 4, totalMessages: 2, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 2, name: "Alexandru Radu", phone: "+40 755 102 334", email: "alex.radu@email.ro", channel: "WhatsApp" as const, totalCalls: 1, totalMessages: 5, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 3, name: "Elena Dumitrescu", phone: "+40 745 998 201", email: "elena.d@email.ro", channel: "Voice" as const, totalCalls: 3, totalMessages: 0, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 4, name: "Gabriela Stan", phone: "+40 711 223 445", email: "gabi.stan@email.ro", channel: "Voice" as const, totalCalls: 2, totalMessages: 1, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 5, name: "Cristina Lazar", phone: "+40 755 667 889", email: "cristina.l@email.ro", channel: "Voice" as const, totalCalls: 1, totalMessages: 0, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 6, name: "Diana Stoica", phone: "+40 744 556 778", email: "diana.s@email.ro", channel: "Chat" as const, totalCalls: 0, totalMessages: 4, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 7, name: "Ioana Marin", phone: "+40 788 321 556", email: "ioana.m@email.ro", channel: "Chat" as const, totalCalls: 0, totalMessages: 3, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 8, name: "Mihai Georgescu", phone: "+40 766 887 221", email: "mihai.g@email.ro", channel: "WhatsApp" as const, totalCalls: 1, totalMessages: 6, lastContact: "22 iun 2026", status: "activ" as const },
  { id: 9, name: "Andrei Vasile", phone: "+40 733 112 890", email: "andrei.v@email.ro", channel: "WhatsApp" as const, totalCalls: 2, totalMessages: 1, lastContact: "22 iun 2026", status: "inactiv" as const },
  { id: 10, name: "Ion Marinescu", phone: "+40 762 445 310", email: "ion.m@email.ro", channel: "Voice" as const, totalCalls: 1, totalMessages: 0, lastContact: "23 iun 2026", status: "activ" as const },
  { id: 11, name: "Ana Enache", phone: "+40 722 334 556", email: "ana.e@email.ro", channel: "Voice" as const, totalCalls: 1, totalMessages: 0, lastContact: "23 iun 2026", status: "inactiv" as const },
  { id: 12, name: "Florin Dragomir", phone: "+40 741 998 332", email: "florin.d@email.ro", channel: "Chat" as const, totalCalls: 0, totalMessages: 2, lastContact: "21 iun 2026", status: "activ" as const },
];

const channelStyles: Record<string, { bg: string; color: string }> = {
  Voice: { bg: "rgba(34,197,94,0.08)", color: "#22c55e" },
  WhatsApp: { bg: "rgba(37,211,102,0.08)", color: "#25d366" },
  Chat: { bg: "rgba(129,140,248,0.08)", color: "#818cf8" },
};

export default function ContactePage() {
  const [search, setSearch] = useState("");
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? contacts : [];
  const filtered = search
    ? data.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search))
    : data;

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Contacte</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Toate persoanele care au interactionat cu receptionerul AI.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-xdim)" }}>
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cauta contact..."
              className="pl-9 pr-4 py-2 rounded-lg text-sm bg-transparent outline-none"
              style={{ border: "1px solid var(--border)", color: "var(--text-dim)", width: 220 }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total contacte", value: data.length.toString(), color: "var(--brand-light)" },
          { label: "Contacte active", value: data.filter((c) => c.status === "activ").length.toString(), color: "#22c55e" },
          { label: "Total apeluri", value: data.reduce((s, c) => s + c.totalCalls, 0).toString(), color: "#818cf8" },
          { label: "Total mesaje", value: data.reduce((s, c) => s + c.totalMessages, 0).toString(), color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                {["Nume", "Telefon", "Email", "Canal preferat", "Apeluri", "Mesaje", "Ultima interactiune", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: "var(--text-dim)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const ch = channelStyles[c.channel];
                return (
                  <tr key={c.id} className="border-b transition-colors hover:bg-[rgba(124,58,237,0.03)]" style={{ borderColor: "var(--border)" }}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                          style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.2)", color: "var(--brand-light)" }}
                        >
                          {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <span className="font-medium text-white">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{c.phone}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{c.email}</td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>{c.channel}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center" style={{ color: "var(--text-dim)" }}>{c.totalCalls}</td>
                    <td className="px-5 py-3.5 text-center" style={{ color: "var(--text-dim)" }}>{c.totalMessages}</td>
                    <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{c.lastContact}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: c.status === "activ" ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
                          color: c.status === "activ" ? "#22c55e" : "#f87171",
                        }}
                      >
                        {c.status === "activ" ? "Activ" : "Inactiv"}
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
