"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";

const weeklyData = [
  { day: "Lun", calls: 12, messages: 18, appointments: 5 },
  { day: "Mar", calls: 15, messages: 22, appointments: 8 },
  { day: "Mie", calls: 9, messages: 14, appointments: 3 },
  { day: "Joi", calls: 18, messages: 25, appointments: 10 },
  { day: "Vin", calls: 14, messages: 20, appointments: 7 },
  { day: "Sam", calls: 6, messages: 8, appointments: 2 },
  { day: "Dum", calls: 2, messages: 4, appointments: 0 },
];

const topServices = [
  { name: "Consultatie dentara", count: 24, pct: 32 },
  { name: "Control periodic", count: 18, pct: 24 },
  { name: "Detartrare", count: 14, pct: 19 },
  { name: "Albire dentara", count: 10, pct: 13 },
  { name: "Ortodontie", count: 9, pct: 12 },
];

const peakHours = [
  { hour: "08:00", value: 3 }, { hour: "09:00", value: 12 }, { hour: "10:00", value: 18 },
  { hour: "11:00", value: 15 }, { hour: "12:00", value: 8 }, { hour: "13:00", value: 14 },
  { hour: "14:00", value: 16 }, { hour: "15:00", value: 13 }, { hour: "16:00", value: 17 },
  { hour: "17:00", value: 10 }, { hour: "18:00", value: 5 }, { hour: "19:00", value: 2 },
];

export default function RapoartePage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const maxHour = Math.max(...peakHours.map((h) => h.value));

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Rapoarte</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Statistici detaliate despre activitatea receptionerului AI.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: period === p ? "rgba(124,58,237,0.15)" : "transparent",
                color: period === p ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {p === "7d" ? "7 zile" : p === "30d" ? "30 zile" : "90 zile"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Rata de raspuns", value: demo ? "96.8%" : "0%", color: "#22c55e", sub: demo ? "+2.1% vs luna trecuta" : "" },
          { label: "Timp mediu raspuns", value: demo ? "1.2s" : "0s", color: "var(--brand-light)", sub: demo ? "-0.3s vs luna trecuta" : "" },
          { label: "Programari create", value: demo ? "47" : "0", color: "#f59e0b", sub: demo ? "+12 vs luna trecuta" : "" },
          { label: "Escaladari la om", value: demo ? "3.2%" : "0%", color: "#f87171", sub: demo ? "-0.8% vs luna trecuta" : "" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
            {s.sub && <p className="text-[10px] mt-1" style={{ color: "rgba(34,197,94,0.8)" }}>{s.sub}</p>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Weekly bar chart */}
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Activitate saptamanala</h3>
          {demo ? (
            <div className="flex items-end gap-3 h-[200px]">
              {weeklyData.map((d) => {
                const max = 25;
                return (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col gap-0.5">
                      <div className="w-full rounded-t" style={{ height: `${(d.calls / max) * 150}px`, background: "rgba(34,197,94,0.6)" }} />
                      <div className="w-full" style={{ height: `${(d.messages / max) * 150}px`, background: "rgba(124,58,237,0.5)" }} />
                      <div className="w-full rounded-b" style={{ height: `${(d.appointments / max) * 150}px`, background: "rgba(245,158,11,0.5)" }} />
                    </div>
                    <span className="text-[10px]" style={{ color: "var(--text-xdim)" }}>{d.day}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-[200px] flex items-center justify-center">
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu exista date.</p>
            </div>
          )}
          <div className="flex items-center gap-4 mt-3">
            {[{ label: "Apeluri", color: "rgba(34,197,94,0.6)" }, { label: "Mesaje", color: "rgba(124,58,237,0.5)" }, { label: "Programari", color: "rgba(245,158,11,0.5)" }].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Peak hours heatmap */}
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Ore de varf</h3>
          {demo ? (
            <div className="flex flex-col gap-2">
              {peakHours.map((h) => (
                <div key={h.hour} className="flex items-center gap-3">
                  <span className="text-xs w-12 shrink-0" style={{ color: "var(--text-dim)" }}>{h.hour}</span>
                  <div className="flex-1 h-6 rounded-md overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div
                      className="h-full rounded-md transition-all"
                      style={{
                        width: `${(h.value / maxHour) * 100}%`,
                        background: h.value > 14 ? "rgba(124,58,237,0.5)" : h.value > 8 ? "rgba(124,58,237,0.3)" : "rgba(124,58,237,0.15)",
                      }}
                    />
                  </div>
                  <span className="text-xs w-6 text-right" style={{ color: "var(--text-dim)" }}>{h.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[200px] flex items-center justify-center">
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu exista date.</p>
            </div>
          )}
        </div>
      </div>

      {/* Top services */}
      <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Top servicii solicitate</h3>
        {demo ? (
          <div className="flex flex-col gap-3">
            {topServices.map((s, i) => (
              <div key={s.name} className="flex items-center gap-4">
                <span className="text-xs font-bold w-6 text-center" style={{ color: "var(--brand-light)" }}>#{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white">{s.name}</span>
                    <span className="text-xs" style={{ color: "var(--text-dim)" }}>{s.count} solicitari ({s.pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: "var(--brand)" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm py-8 text-center" style={{ color: "var(--text-dim)" }}>Nu exista date.</p>
        )}
      </div>
    </div>
  );
}
