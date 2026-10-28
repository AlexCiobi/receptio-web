"use client";

import { useState } from "react";
import { CHANNEL_LABEL, CHANNEL_STYLE } from "@/lib/dashboard/format";

export type Conversation = {
  id: string;
  time: string;
  who: string;
  channel: string;
  message: string;
  response: string;
  status: "resolved" | "escalated" | "open";
};

export type RecentCall = {
  id: string;
  phone: string;
  when: string;
  duration: string;
  missed: boolean;
  outbound: boolean;
};

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  resolved: { label: "Rezolvat", bg: "rgba(34,197,94,0.1)", color: "#22c55e" },
  escalated: { label: "Escaladat", bg: "rgba(251,191,36,0.1)", color: "#fbbf24" },
  open: { label: "Deschis", bg: "rgba(255,255,255,0.05)", color: "var(--text-dim)" },
};

const PERIOD_LABEL: Record<string, string> = {
  "7d": "7 zile",
  "30d": "30 zile",
  "90d": "90 zile",
};

function DonutChart({ data }: { data: { voice: number; whatsapp: number; web: number } }) {
  const total = data.voice + data.whatsapp + data.web;
  if (total === 0) {
    return (
      <div className="flex items-center justify-center h-[200px]">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="24" />
        </svg>
      </div>
    );
  }

  const r = 60;
  const circ = 2 * Math.PI * r;
  const segments = [
    { value: data.voice, color: "#22c55e" },
    { value: data.whatsapp, color: "#25d366" },
    { value: data.web, color: "#818cf8" },
  ];

  let offset = 0;
  const paths = segments.map((seg, i) => {
    const dash = (seg.value / total) * circ;
    const el = (
      <circle
        key={i}
        cx={80}
        cy={80}
        r={r}
        fill="none"
        stroke={seg.color}
        strokeWidth={24}
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeDashoffset={-offset}
        strokeLinecap="butt"
        style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
      />
    );
    offset += dash;
    return el;
  });

  return (
    <div className="flex items-center justify-center h-[200px] relative">
      <svg width="160" height="160" viewBox="0 0 160 160">{paths}</svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">{total}</span>
        <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>total</span>
      </div>
    </div>
  );
}

function AreaChart({
  labels,
  datasets,
}: {
  labels: string[];
  datasets: { data: number[]; color: string }[];
}) {
  const max = Math.max(...datasets.flatMap((d) => d.data), 1);
  const w = 100;
  const h = 50;
  const padY = 2;
  const innerH = h - padY * 2;

  const toPath = (data: number[]) => {
    if (data.length === 0) return { line: "", points: [] as { x: number; y: number }[] };
    const points = data.map((v, i) => ({
      x: data.length === 1 ? w / 2 : (i / (data.length - 1)) * w,
      y: padY + innerH - (v / max) * innerH,
    }));
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      d += ` C${prev.x + (curr.x - prev.x) * 0.4},${prev.y} ${curr.x - (curr.x - prev.x) * 0.4},${curr.y} ${curr.x},${curr.y}`;
    }
    return { line: d, points };
  };

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h + 8}`} className="w-full h-[200px]" preserveAspectRatio="none">
        <defs>
          {datasets.map((ds, i) => (
            <linearGradient key={i} id={`ag${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ds.color} stopOpacity="0.25" />
              <stop offset="100%" stopColor={ds.color} stopOpacity="0.02" />
            </linearGradient>
          ))}
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
          <line
            key={pct}
            x1={0}
            x2={w}
            y1={padY + innerH * (1 - pct)}
            y2={padY + innerH * (1 - pct)}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="0.15"
          />
        ))}
        {datasets.map((ds, i) => {
          const { line, points } = toPath(ds.data);
          if (points.length === 0) return null;
          return (
            <g key={i}>
              <path
                d={`${line} L${points[points.length - 1].x},${h} L${points[0].x},${h} Z`}
                fill={`url(#ag${i})`}
              />
              <path d={line} fill="none" stroke={ds.color} strokeWidth="0.5" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      <div className="flex justify-between px-1 mt-1">
        {labels.map((l, i) => (
          <span key={i} className="text-[10px]" style={{ color: "var(--text-xdim)" }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export function OverviewClient({
  name,
  period,
  series,
  totals,
  distribution,
  conversations,
  calls,
}: {
  name: string;
  period: string;
  series: { day: string; calls: number; messages: number; appointments: number }[];
  totals: {
    calls: number;
    messages: number;
    appointments: number;
    cancelled: number;
    escalated: number;
    conversations: number;
  };
  distribution: { voice: number; whatsapp: number; web: number };
  conversations: Conversation[];
  calls: RecentCall[];
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const term = search.trim().toLowerCase();
  const filtered = term
    ? conversations.filter(
        (c) => c.message.toLowerCase().includes(term) || c.who.toLowerCase().includes(term),
      )
    : conversations;

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, totalPages);
  const paged = filtered.slice((current - 1) * perPage, current * perPage);

  const busy = totals.calls + totals.messages + totals.appointments > 0;

  const stats = [
    { label: "Apeluri preluate", value: totals.calls, color: "#22c55e" },
    { label: "Mesaje primite", value: totals.messages, color: "#25d366" },
    { label: "Programări create", value: totals.appointments, color: "#fbbf24" },
    { label: "Programări anulate", value: totals.cancelled, color: "#f87171" },
    { label: "Conversații", value: totals.conversations, color: "#A1A1AA" },
    { label: "Escaladări la om", value: totals.escalated, color: "#f59e0b" },
  ];

  // Only label every few points, or a 90-day chart becomes a smear of dates.
  const step = Math.max(1, Math.ceil(series.length / 7));
  const labels = series
    .filter((_, i) => i % step === 0)
    .map((d) =>
      new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short" }).format(new Date(d.day)),
    );

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            {busy
              ? `Bine ați revenit, ${name}. Iată activitatea recentă.`
              : `Bine ați revenit, ${name}. Nu există activitate în această perioadă.`}
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {Object.keys(PERIOD_LABEL).map((p) => (
            <a
              key={p}
              href={`/dashboard?perioada=${p}`}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: period === p ? "rgba(255,255,255,0.09)" : "transparent",
                color: period === p ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {PERIOD_LABEL[p]}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl px-4 py-4 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <span className="text-[11px] font-medium block mb-2" style={{ color: "var(--text-dim)" }}>
              {s.label}
            </span>
            <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr,300px] gap-5 mb-6">
        {/* Conversations */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="px-5 py-3 border-b flex items-center gap-3" style={{ borderColor: "var(--border)" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.3 }}>
              <circle cx="7" cy="7" r="5" stroke="var(--text-dim)" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="var(--text-dim)" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Caută în conversații..."
              className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[var(--text-xdim)]"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                  {["TIMP", "CINE", "CANAL", "A ÎNTREBAT", "AM RĂSPUNS", "STATUS"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-semibold tracking-wider"
                      style={{ color: "var(--text-xdim)", fontSize: "10px" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.length > 0 ? (
                  paged.map((c) => {
                    const st = statusConfig[c.status];
                    const ch = CHANNEL_STYLE[c.channel] ?? CHANNEL_STYLE.manual;
                    return (
                      <tr
                        key={c.id}
                        className="border-b transition-colors hover:bg-[rgba(255,255,255,0.018)]"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--text-dim)" }}>{c.time}</td>
                        <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--text-dim)" }}>{c.who}</td>
                        <td className="px-4 py-3">
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>
                            {CHANNEL_LABEL[c.channel] ?? c.channel}
                          </span>
                        </td>
                        <td className="px-4 py-3 max-w-[180px]">
                          <p className="truncate text-white" style={{ fontSize: "12px" }}>
                            &ldquo;{c.message}&rdquo;
                          </p>
                        </td>
                        <td className="px-4 py-3 max-w-[200px]">
                          <p className="truncate" style={{ color: "var(--text-dim)", fontSize: "12px" }}>
                            {c.response ? `“${c.response}”` : "—"}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: st.bg, color: st.color }}>
                            {st.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm" style={{ color: "var(--text-dim)" }}>
                      {conversations.length === 0
                        ? "Nicio conversație în această perioadă."
                        : "Niciun rezultat pentru căutarea asta."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filtered.length > perPage ? (
            <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
              <span className="text-[11px]" style={{ color: "var(--text-xdim)" }}>
                {(current - 1) * perPage + 1} - {Math.min(current * perPage, filtered.length)} din {filtered.length}
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setPage(Math.max(1, current - 1))}
                  disabled={current === 1}
                  className="px-2.5 py-1 rounded text-xs font-medium transition-colors disabled:opacity-30"
                  style={{ color: "var(--text-dim)", background: "rgba(255,255,255,0.03)" }}
                >
                  Anterior
                </button>
                <button
                  onClick={() => setPage(Math.min(totalPages, current + 1))}
                  disabled={current === totalPages}
                  className="px-2.5 py-1 rounded text-xs font-medium transition-colors disabled:opacity-30"
                  style={{ color: "var(--text-dim)", background: "rgba(255,255,255,0.03)" }}
                >
                  Următor
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Recent calls */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="text-xs font-semibold text-white tracking-wide">APELURI RECENTE</h3>
          </div>
          {calls.length > 0 ? (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {calls.map((call) => (
                <a
                  key={call.id}
                  href="/dashboard/apeluri"
                  className="px-4 py-3 flex items-center gap-3 transition-colors hover:bg-[rgba(255,255,255,0.018)]"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: call.missed ? "rgba(248,113,113,0.1)" : "rgba(34,197,94,0.1)",
                      border: call.missed ? "1px solid rgba(248,113,113,0.15)" : "1px solid rgba(34,197,94,0.15)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3"
                        stroke={call.missed ? "#f87171" : "#22c55e"}
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{call.phone}</p>
                    <p className="text-[10px]" style={{ color: "var(--text-xdim)" }}>
                      {call.when} · {call.missed ? "Pierdut" : call.duration}
                    </p>
                  </div>
                  {call.outbound ? (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                      style={{ background: "rgba(129,140,248,0.08)", color: "#818cf8" }}
                    >
                      Trimis
                    </span>
                  ) : null}
                </a>
              ))}
            </div>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-xs" style={{ color: "var(--text-dim)" }}>Niciun apel încă.</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,360px] gap-5">
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white">
              Activitate, ultimele {PERIOD_LABEL[period]}
            </h3>
            <div className="flex items-center gap-3">
              {[
                { label: "Apeluri", color: "#22c55e" },
                { label: "Mesaje", color: "#25d366" },
                { label: "Programări", color: "#fbbf24" },
              ].map((l) => (
                <span key={l.label} className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-dim)" }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
          <AreaChart
            labels={labels}
            datasets={[
              { data: series.map((d) => d.calls), color: "#22c55e" },
              { data: series.map((d) => d.messages), color: "#25d366" },
              { data: series.map((d) => d.appointments), color: "#fbbf24" },
            ]}
          />
        </div>

        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white mb-4">
            Distribuție pe canale
          </h3>
          <DonutChart data={distribution} />
          <div className="flex items-center justify-center gap-5 mt-4">
            {[
              { label: "Apeluri", color: "#22c55e", value: distribution.voice },
              { label: "WhatsApp", color: "#25d366", value: distribution.whatsapp },
              { label: "Chat", color: "#818cf8", value: distribution.web },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                <span className="text-[11px]" style={{ color: "var(--text-dim)" }}>{l.label}</span>
                <span className="text-[11px] font-semibold text-white">{l.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
