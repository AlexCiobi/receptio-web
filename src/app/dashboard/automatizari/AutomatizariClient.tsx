"use client";

import { useState, useTransition } from "react";
import { relative } from "@/lib/dashboard/format";
import { setConfig, setEnabled, setReviewUrl } from "./actions";

export type Automation = {
  type: string;
  enabled: boolean;
  config: Record<string, unknown>;
  runs: number;
  lastRunAt: string | null;
};

/** What each switch actually does, in the words a clinic owner would use. */
const COPY: Record<
  string,
  { name: string; description: string; trigger: string; note?: string }
> = {
  booking_confirmation: {
    name: "Confirmare programare",
    description:
      "Trimite detaliile programării imediat ce a fost făcută, și anunță clientul dacă programarea e anulată.",
    trigger: "Imediat după programare",
  },
  appointment_reminder: {
    name: "Reamintire programare",
    description:
      "Un singur mesaj înainte de programare. Dacă între timp programarea e anulată, mesajul nu mai pleacă.",
    trigger: "Înainte de programare",
  },
  review_request: {
    name: "Cerere de recenzie",
    description:
      "După vizită, o singură dată la 90 de zile pentru aceeași persoană. Are nevoie de adresa paginii de recenzii.",
    trigger: "După vizită",
  },
  review_reply: {
    name: "Răspuns la recenzii",
    description:
      "Scrie un răspuns în stilul afacerii, din aceeași bază de cunoștințe. Recenziile de 3 stele sau mai puțin rămân întotdeauna pentru un om.",
    trigger: "La recenzie nouă",
  },
};

function Toggle({ on, onChange, busy }: { on: boolean; onChange: () => void; busy: boolean }) {
  return (
    <button
      onClick={onChange}
      disabled={busy}
      aria-pressed={on}
      className="relative w-11 h-6 rounded-full transition-colors shrink-0 disabled:opacity-50"
      style={{
        background: on ? "var(--brand)" : "rgba(255,255,255,0.12)",
        border: "1px solid var(--border)",
      }}
    >
      <span
        className="absolute top-[3px] w-4 h-4 rounded-full bg-white transition-all"
        style={{ left: on ? 24 : 3 }}
      />
    </button>
  );
}

export function AutomatizariClient({
  automations,
  reviewUrl,
  timezone,
}: {
  automations: Automation[];
  reviewUrl: string;
  timezone: string;
}) {
  const [pending, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const [url, setUrl] = useState(reviewUrl);
  const [error, setError] = useState("");

  const active = automations.filter((a) => a.enabled).length;
  const totalRuns = automations.reduce((s, a) => s + a.runs, 0);

  const toggle = (a: Automation) => {
    setBusy(a.type);
    setError("");
    startTransition(async () => {
      const result = await setEnabled(a.type, !a.enabled);
      if (!result.ok) setError(result.error ?? "Nu am putut salva.");
      setBusy(null);
    });
  };

  const saveNumber = (type: string, key: string, value: number, config: Record<string, unknown>) => {
    setBusy(type);
    startTransition(async () => {
      const result = await setConfig(type, { ...config, [key]: value });
      if (!result.ok) setError(result.error ?? "Nu am putut salva.");
      setBusy(null);
    });
  };

  const saveUrl = () => {
    setBusy("review_url");
    setError("");
    startTransition(async () => {
      const result = await setReviewUrl(url);
      if (!result.ok) setError(result.error ?? "Nu am putut salva.");
      setBusy(null);
    });
  };

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
          Automatizări
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Ce face recepționerul singur, după ce a închis conversația. Fiecare pornește oprită.
        </p>
      </div>

      {error ? (
        <div
          className="rounded-lg px-4 py-3 mb-4 text-sm"
          style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171" }}
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Active", value: active, color: "#22c55e" },
          { label: "Disponibile", value: automations.length, color: "var(--brand-light)" },
          { label: "Mesaje trimise", value: totalRuns, color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {automations.map((a) => {
          const copy = COPY[a.type];
          const working = pending && busy === a.type;
          const hoursBefore = Number(a.config.hours_before ?? 24);
          const autoPublish = Boolean(a.config.auto_publish);
          const missingUrl = a.type === "review_request" && !url.trim();

          return (
            <div
              key={a.type}
              className="rounded-xl px-5 py-4"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <p className="text-sm font-medium text-white">{copy.name}</p>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                      style={{
                        background: a.enabled ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
                        color: a.enabled ? "#22c55e" : "var(--text-xdim)",
                      }}
                    >
                      {a.enabled ? "activă" : "oprită"}
                    </span>
                  </div>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-dim)" }}>
                    {copy.description}
                  </p>
                  <p className="text-[11px] mt-2" style={{ color: "var(--text-xdim)" }}>
                    {copy.trigger} · {a.runs} {a.runs === 1 ? "rulare" : "rulări"}
                    {a.lastRunAt ? ` · ultima ${relative(a.lastRunAt, timezone)}` : ""}
                  </p>
                </div>
                <Toggle on={a.enabled} onChange={() => toggle(a)} busy={working} />
              </div>

              {/* Per-automation settings, shown only when the switch is on. */}
              {a.enabled && a.type === "appointment_reminder" ? (
                <div className="mt-4 pt-4 border-t flex items-center gap-3" style={{ borderColor: "var(--border)" }}>
                  <label className="text-xs" style={{ color: "var(--text-dim)" }}>
                    Trimite cu
                  </label>
                  <select
                    value={hoursBefore}
                    onChange={(e) => saveNumber(a.type, "hours_before", Number(e.target.value), a.config)}
                    className="px-2.5 py-1.5 rounded-lg text-xs text-white outline-none"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}
                  >
                    {[2, 4, 12, 24, 48].map((h) => (
                      <option key={h} value={h} style={{ background: "#0A0A0B" }}>
                        {h} ore
                      </option>
                    ))}
                  </select>
                  <span className="text-xs" style={{ color: "var(--text-dim)" }}>înainte</span>
                </div>
              ) : null}

              {a.enabled && a.type === "review_request" ? (
                <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                  <label className="text-xs block mb-1.5" style={{ color: "var(--text-dim)" }}>
                    Adresa paginii de recenzii
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://g.page/r/..."
                      className="flex-1 px-3 py-2 rounded-lg text-sm text-white outline-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}
                    />
                    <button
                      onClick={saveUrl}
                      disabled={pending && busy === "review_url"}
                      className="text-xs px-4 py-2 rounded-lg font-medium text-white disabled:opacity-50"
                      style={{ background: "var(--brand)" }}
                    >
                      Salvează
                    </button>
                  </div>
                  {missingUrl ? (
                    <p className="text-[11px] mt-2" style={{ color: "#f59e0b" }}>
                      Fără această adresă automatizarea rămâne tăcută, chiar dacă e pornită.
                    </p>
                  ) : null}
                </div>
              ) : null}

              {a.enabled && a.type === "review_reply" ? (
                <div className="mt-4 pt-4 border-t flex items-center justify-between gap-4" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <p className="text-xs text-white">Publică singur răspunsurile la recenziile de 4 și 5 stele</p>
                    <p className="text-[11px] mt-0.5" style={{ color: "var(--text-xdim)" }}>
                      Oprit, fiecare răspuns rămâne ciornă până îl aprobați.
                    </p>
                  </div>
                  <Toggle
                    on={autoPublish}
                    busy={working}
                    onChange={() => {
                      setBusy(a.type);
                      startTransition(async () => {
                        const result = await setConfig(a.type, { ...a.config, auto_publish: !autoPublish });
                        if (!result.ok) setError(result.error ?? "Nu am putut salva.");
                        setBusy(null);
                      });
                    }}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
