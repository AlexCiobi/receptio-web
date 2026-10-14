"use client";

import { useState } from "react";
import type { ApplyResult, Proposal, ProposalsItem } from "./types";

type Decision = "approve" | "reject";

const DONE: Record<string, { label: string; color: string }> = {
  sent: { label: "Trimis pe WhatsApp", color: "#22c55e" },
  manual: { label: "De trimis din WhatsApp-ul tău", color: "#f59e0b" },
  approved: { label: "Aprobat · cont demo, nu se trimite", color: "#a78bfa" },
  rejected: { label: "Respins", color: "#7E769A" },
  failed: { label: "Nu s-a putut trimite", color: "#f87171" },
};

/** wa.me wants the country code and digits only (same rule as the API). */
function waLink(phone: string | null, text: string): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 10) digits = "4" + digits;
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function ProposalsCard({ item, demo }: { item: ProposalsItem; demo: boolean }) {
  const [proposals, setProposals] = useState<Proposal[]>(item.items);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, ApplyResult>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = proposals.filter((p) => p.status === "pending" && !results[p.id]);
  const decided = open.filter((p) => decisions[p.id]);
  const approved = decided.filter((p) => decisions[p.id] === "approve").length;

  function decideAll(d: Decision) {
    setDecisions((prev) => ({ ...prev, ...Object.fromEntries(open.map((p) => [p.id, d])) }));
  }

  async function apply() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/analist/proposals/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          decisions: decided.map((p) => ({ id: p.id, approve: decisions[p.id] === "approve", text: texts[p.id] ?? p.text })),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { results: ApplyResult[] };
      setResults((prev) => ({ ...prev, ...Object.fromEntries(data.results.map((r) => [r.id, r])) }));
      setProposals((prev) =>
        prev.map((p) => {
          const r = data.results.find((x) => x.id === p.id);
          return r ? { ...p, status: r.status as Proposal["status"], text: texts[p.id] ?? p.text } : p;
        }),
      );
    } catch {
      setError("Decizia nu s-a putut aplica. Încearcă din nou.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="my-4 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(124,58,237,0.35)", background: "rgba(124,58,237,0.06)" }}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
        <p className="text-sm font-semibold text-white">✉ {proposals.length} mesaje WhatsApp de aprobat</p>
        {open.length ? (
          <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}>
            așteaptă decizia
          </span>
        ) : (
          <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.12)", color: "#22c55e" }}>
            decis
          </span>
        )}
      </div>
      {open.length ? (
        <p className="px-4 pt-3 text-xs" style={{ color: "var(--text-dim)" }}>
          Citește fiecare mesaj, modifică-l dacă vrei, apoi alege Aprobă sau Respinge și apasă „Aplică decizia”. Nu pleacă nimic până atunci.
          {demo ? " Cont demo: mesajele aprobate nu se trimit nimănui." : " Unde clientul ți-a scris în ultimele 24 de ore, mesajul pleacă de pe numărul firmei; altfel primești un buton să-l trimiți din WhatsApp-ul tău."}
        </p>
      ) : null}
      <ol className="px-4 py-3 flex flex-col gap-3">
        {proposals.map((p, k) => {
          const decision = decisions[p.id];
          const final = p.status !== "pending" ? p.status : results[p.id]?.status;
          const text = texts[p.id] ?? p.text;
          const link = results[p.id]?.link ?? (final === "manual" && !demo ? waLink(p.contact_phone, text) : null);
          return (
            <li key={p.id} className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm text-white font-medium">
                  M{k + 1} · {p.contact_name ?? "Client fără nume"}
                  <span className="font-normal text-xs ml-2" style={{ color: "var(--text-xdim)" }}>{p.contact_phone}</span>
                </p>
                {p.reason ? <p className="text-[11px]" style={{ color: "var(--text-xdim)" }}>{p.reason}</p> : null}
              </div>
              {final ? (
                <p className="text-sm mt-2 whitespace-pre-wrap" style={{ color: "var(--text-dim)" }}>{text}</p>
              ) : (
                <textarea
                  value={text}
                  onChange={(e) => setTexts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                  rows={3}
                  className="w-full mt-2 text-sm rounded-md px-2.5 py-2 bg-transparent outline-none resize-y"
                  style={{ border: "1px solid var(--border)", color: "var(--text)" }}
                />
              )}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {final ? (
                  <>
                    <span className="text-xs font-medium" style={{ color: DONE[final]?.color ?? "var(--text-dim)" }}>
                      {DONE[final]?.label ?? final}
                    </span>
                    {results[p.id]?.note && final !== "approved" ? (
                      <span className="text-xs" style={{ color: "var(--text-xdim)" }}>{results[p.id]?.note}</span>
                    ) : null}
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs px-3 py-1 rounded-md font-medium"
                        style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.3)" }}
                      >
                        Trimite din WhatsApp
                      </a>
                    ) : null}
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setDecisions((prev) => ({ ...prev, [p.id]: "approve" }))}
                      className="text-xs px-3 py-1 rounded-md"
                      style={{
                        background: decision === "approve" ? "rgba(34,197,94,0.2)" : "transparent",
                        border: `1px solid ${decision === "approve" ? "rgba(34,197,94,0.5)" : "var(--border)"}`,
                        color: decision === "approve" ? "#22c55e" : "var(--text-dim)",
                      }}
                    >
                      ✓ Aprobă
                    </button>
                    <button
                      onClick={() => setDecisions((prev) => ({ ...prev, [p.id]: "reject" }))}
                      className="text-xs px-3 py-1 rounded-md"
                      style={{
                        background: decision === "reject" ? "rgba(248,113,113,0.15)" : "transparent",
                        border: `1px solid ${decision === "reject" ? "rgba(248,113,113,0.45)" : "var(--border)"}`,
                        color: decision === "reject" ? "#f87171" : "var(--text-dim)",
                      }}
                    >
                      ✕ Respinge
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {open.length ? (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="flex gap-3 text-xs" style={{ color: "var(--text-dim)" }}>
            <button onClick={() => decideAll("approve")} className="hover:text-white">Aprobă toate</button>
            <button onClick={() => decideAll("reject")} className="hover:text-white">Respinge toate</button>
          </div>
          <div className="flex items-center gap-3">
            {error ? <span className="text-xs" style={{ color: "#f87171" }}>{error}</span> : null}
            <button
              onClick={apply}
              disabled={!decided.length || busy}
              className="text-sm px-4 py-1.5 rounded-lg font-medium text-white disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }}
            >
              {busy ? "Aplic…" : `Aplică decizia${decided.length ? ` (${approved} aprobate, ${decided.length - approved} respinse)` : ""}`}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
