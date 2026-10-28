"use client";

import { useState } from "react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { duration, formatDate, formatTime } from "@/lib/dashboard/format";

export type Call = {
  id: string;
  caller: string;
  name: string;
  summary: string;
  transcript: string;
  outcome: string;
  durationS: number | null;
  direction: string;
  createdAt: string;
};

type Line = { role: "ai" | "user"; text: string };

/**
 * Vapi hands back the transcript as one string with speaker prefixes.
 *
 * A line that carries no prefix is still worth showing — a transcript with an
 * unexpected shape should degrade to readable text, not vanish.
 */
function parseTranscript(raw: string): Line[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = /^(ai|assistant|bot|user|customer|human)\s*:\s*(.*)$/i.exec(line);
      if (!match) return { role: "ai" as const, text: line };
      const speaker = match[1].toLowerCase();
      const role = speaker === "user" || speaker === "customer" || speaker === "human" ? "user" : "ai";
      return { role: role as "ai" | "user", text: match[2] };
    })
    .filter((l) => l.text.length > 0);
}

/** A call with no transcript never reached the receptionist. */
function answered(call: Call): boolean {
  return call.transcript.trim().length > 0;
}

export function ApeluriClient({ calls, timezone }: { calls: Call[]; timezone: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "answered" | "missed">("all");

  const filtered =
    filter === "all"
      ? calls
      : calls.filter((c) => (filter === "answered" ? answered(c) : !answered(c)));
  const active = calls.find((c) => c.id === selected);
  const lines = active ? parseTranscript(active.transcript) : [];

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            Apeluri
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Istoricul complet al apelurilor preluate de recepționer.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {([["all", "Toate"], ["answered", "Răspunse"], ["missed", "Pierdute"]] as const).map(([val, label]) => (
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

      <div className="grid lg:grid-cols-[1fr,420px] gap-6">
        {/* Call list */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {filtered.length === 0 ? (
            <EmptyState
              title={calls.length === 0 ? "Niciun apel încă" : "Niciun apel în acest filtru"}
              hint={
                calls.length === 0
                  ? "Apelurile apar aici imediat ce un număr de telefon este direcționat către recepționer."
                  : "Schimbă filtrul pentru a vedea restul apelurilor."
              }
              action={calls.length === 0 ? { label: "Vezi integrările", href: "/dashboard/integrari" } : undefined}
            />
          ) : (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {filtered.map((call) => {
                const ok = answered(call);
                return (
                  <button
                    key={call.id}
                    onClick={() => setSelected(call.id)}
                    className="w-full px-5 py-4 flex items-center gap-4 text-left transition-all duration-200"
                    style={{
                      background: selected === call.id ? "rgba(255,255,255,0.036)" : "transparent",
                      borderLeft: selected === call.id ? "3px solid var(--brand)" : "3px solid transparent",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: ok ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
                        border: ok ? "1px solid rgba(34,197,94,0.15)" : "1px solid rgba(248,113,113,0.15)",
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                        <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke={ok ? "#22c55e" : "#f87171"} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        {ok ? null : <path d="M14 3l-8 8" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round" />}
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-white">{call.name}</p>
                        <span className="text-xs shrink-0 ml-2" style={{ color: "var(--text-xdim)" }}>
                          {formatTime(call.createdAt, timezone)}
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                        {call.caller}
                        {call.direction === "outbound" ? " · apel trimis" : ""}
                      </p>
                      {call.summary ? (
                        <p className="text-xs mt-1 truncate" style={{ color: "var(--text-dim)" }}>
                          {call.summary}
                        </p>
                      ) : null}
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs" style={{ color: "var(--text-xdim)" }}>
                        {duration(call.durationS)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Transcript panel */}
        <div
          className="rounded-xl overflow-hidden sticky top-8 self-start"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {active ? (
            <>
              <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
                    Transcript apel
                  </h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: answered(active) ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
                      color: answered(active) ? "#22c55e" : "#f87171",
                    }}
                  >
                    {answered(active) ? "Răspuns" : "Pierdut"}
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>
                  {active.name} · {active.caller} · {formatDate(active.createdAt, timezone)},{" "}
                  {formatTime(active.createdAt, timezone)} · {duration(active.durationS)}
                </p>
              </div>
              <div className="px-5 py-4 max-h-[500px] overflow-y-auto">
                {lines.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {lines.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}>
                        <div
                          className="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
                          style={{
                            background: msg.role === "ai" ? "rgba(255,255,255,0.048)" : "rgba(255,255,255,0.06)",
                            border: msg.role === "ai" ? "1px solid rgba(255,255,255,0.09)" : "1px solid rgba(255,255,255,0.08)",
                            color: msg.role === "ai" ? "var(--brand-light)" : "var(--text-dim)",
                            borderBottomLeftRadius: msg.role === "ai" ? "4px" : undefined,
                            borderBottomRightRadius: msg.role === "user" ? "4px" : undefined,
                          }}
                        >
                          <span className="text-[10px] font-semibold block mb-1" style={{ opacity: 0.6 }}>
                            {msg.role === "ai" ? "Recepționer AI" : "Client"}
                          </span>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-center py-8" style={{ color: "var(--text-dim)" }}>
                    Apelul s-a încheiat înainte de a fi preluat
                    {active.outcome ? ` (${active.outcome})` : ""}.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="px-5 py-16 text-center">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-4" style={{ opacity: 0.3 }}>
                <path d="M10 8h8l4 8-5 3a24 24 0 0012 12l3-5 8 4v8a4 4 0 01-4 4A36 36 0 016 12a4 4 0 014-4" stroke="var(--text-dim)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                Selectați un apel pentru a vedea transcriptul.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
