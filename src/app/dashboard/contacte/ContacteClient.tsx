"use client";

import { useState } from "react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { CHANNEL_LABEL, CHANNEL_STYLE, formatDate } from "@/lib/dashboard/format";

export type Contact = {
  id: string;
  name: string;
  phone: string;
  email: string;
  doNotCall: boolean;
  totalCalls: number;
  totalMessages: number;
  lastContact: string;
  channel: string;
};

/** Active means they have been in touch in the last 90 days. */
const ACTIVE_DAYS = 90;

function isActive(iso: string): boolean {
  return Date.now() - new Date(iso).getTime() < ACTIVE_DAYS * 86400000;
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ContacteClient({ contacts, timezone }: { contacts: Contact[]; timezone: string }) {
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const filtered = term
    ? contacts.filter(
        (c) => c.name.toLowerCase().includes(term) || c.phone.includes(term) || c.email.toLowerCase().includes(term),
      )
    : contacts;

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Contacte</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Toate persoanele care au interacționat cu recepționerul.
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
              placeholder="Caută contact..."
              className="pl-9 pr-4 py-2 rounded-lg text-sm bg-transparent outline-none"
              style={{ border: "1px solid var(--border)", color: "var(--text-dim)", width: 220 }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total contacte", value: contacts.length, color: "var(--brand-light)" },
          { label: "Contacte active", value: contacts.filter((c) => isActive(c.lastContact)).length, color: "#22c55e" },
          { label: "Total apeluri", value: contacts.reduce((s, c) => s + c.totalCalls, 0), color: "#818cf8" },
          { label: "Total mesaje", value: contacts.reduce((s, c) => s + c.totalMessages, 0), color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        {filtered.length === 0 ? (
          <EmptyState
            title={contacts.length === 0 ? "Niciun contact încă" : "Niciun rezultat"}
            hint={
              contacts.length === 0
                ? "Un contact se creează singur din primul apel sau mesaj primit."
                : "Încearcă alt nume sau alt număr de telefon."
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                  {["Nume", "Telefon", "Email", "Canal preferat", "Apeluri", "Mesaje", "Ultima interacțiune", "Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: "var(--text-dim)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const ch = CHANNEL_STYLE[c.channel] ?? CHANNEL_STYLE.manual;
                  const active = isActive(c.lastContact);
                  return (
                    <tr key={c.id} className="border-b transition-colors hover:bg-[rgba(255,255,255,0.018)]" style={{ borderColor: "var(--border)" }}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                            style={{ background: "rgba(255,255,255,0.072)", border: "1px solid rgba(255,255,255,0.12)", color: "var(--brand-light)" }}
                          >
                            {initials(c.name)}
                          </div>
                          <span className="font-medium text-white">{c.name}</span>
                          {c.doNotCall ? (
                            <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(248,113,113,0.1)", color: "#f87171" }}>
                              nu sunați
                            </span>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{c.phone || "—"}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{c.email || "—"}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>
                          {CHANNEL_LABEL[c.channel] ?? c.channel}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-center" style={{ color: "var(--text-dim)" }}>{c.totalCalls}</td>
                      <td className="px-5 py-3.5 text-center" style={{ color: "var(--text-dim)" }}>{c.totalMessages}</td>
                      <td className="px-5 py-3.5" style={{ color: "var(--text-dim)" }}>{formatDate(c.lastContact, timezone)}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className="text-xs px-2.5 py-1 rounded-full font-medium"
                          style={{
                            background: active ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
                            color: active ? "#22c55e" : "var(--text-dim)",
                          }}
                        >
                          {active ? "Activ" : "Inactiv"}
                        </span>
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
