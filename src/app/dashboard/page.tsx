"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { isDemo, useAuth } from "./auth";

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */

/* Conversations table */
const mockConversations = [
  { id: 1, time: "23 iun, 14:23", session: "vr_20260623_001", channel: "Voice", message: "Aș vrea să fac o programare...", response: "Sigur! Am locuri disponibile marți la 10:00...", status: "resolved" as const, caller: "+40 721 345 678" },
  { id: 2, time: "23 iun, 14:15", session: "wa_20260623_002", channel: "WhatsApp", message: "Bună, am o programare mâine...", response: "Am verificat. Da, putem muta la 11:00...", status: "resolved" as const, caller: "+40 755 102 334" },
  { id: 3, time: "23 iun, 13:51", session: "vr_20260623_003", channel: "Voice", message: "Cât costă o albire dentară?", response: "Albirea profesională costă 800 RON...", status: "info" as const, caller: "+40 733 112 890" },
  { id: 4, time: "23 iun, 13:45", session: "ch_20260623_004", channel: "Chat", message: "Aveți locuri în weekend?", response: "Da, sâmbăta între 09:00 și 14:00...", status: "resolved" as const, caller: "Chat visitor #412" },
  { id: 5, time: "23 iun, 12:08", session: "vr_20260623_005", channel: "Voice", message: "Vreau să mut programarea de luni...", response: "Putem reprograma miercuri la 15:00...", status: "resolved" as const, caller: "+40 745 998 201" },
  { id: 6, time: "23 iun, 11:50", session: "wa_20260623_006", channel: "WhatsApp", message: "Mulțumesc pentru confirmare!", response: "--", status: "closed" as const, caller: "+40 733 112 890" },
  { id: 7, time: "23 iun, 11:34", session: "vr_20260623_007", channel: "Voice", message: "Am o programare mâine, confirm...", response: "Programarea e confirmată, 23 iun, 09:30...", status: "resolved" as const, caller: "+40 762 445 310" },
  { id: 8, time: "23 iun, 10:15", session: "vr_20260623_008", channel: "Voice", message: "Am durere de măsea, e urgent...", response: "Am un loc disponibil azi la 16:00...", status: "escalated" as const, caller: "+40 711 223 445" },
  { id: 9, time: "23 iun, 10:05", session: "ch_20260623_009", channel: "Chat", message: "Cum mă pot programa pt detartrare?", response: "Avem locuri miercuri la 15:00, joi la 09:00...", status: "resolved" as const, caller: "Chat visitor #409" },
  { id: 10, time: "23 iun, 09:45", session: "vr_20260623_010", channel: "Voice", message: "(apel pierdut)", response: "--", status: "missed" as const, caller: "+40 722 111 333" },
  { id: 11, time: "23 iun, 09:15", session: "wa_20260623_011", channel: "WhatsApp", message: "Ce tratamente aveți pt sensibilitate?", response: "Oferim fluorură profesională (200 RON)...", status: "info" as const, caller: "+40 766 887 221" },
  { id: 12, time: "23 iun, 09:10", session: "vr_20260623_012", channel: "Voice", message: "Aveți servicii de ortodonție?", response: "Da, aparat metalic de la 3.500 RON...", status: "resolved" as const, caller: "+40 755 667 889" },
  { id: 13, time: "22 iun, 18:30", session: "wa_20260622_013", channel: "WhatsApp", message: "Pot plăti în rate?", response: "Da, oferim plată în rate prin BRD Finance...", status: "info" as const, caller: "+40 744 223 119" },
  { id: 14, time: "22 iun, 17:22", session: "vr_20260622_014", channel: "Voice", message: "Bună, vreau programare control...", response: "Am locuri joi la 10 sau vineri la 14...", status: "resolved" as const, caller: "+40 788 334 556" },
  { id: 15, time: "22 iun, 16:45", session: "ch_20260622_015", channel: "Chat", message: "Care sunt prețurile?", response: "Consultație 150 RON, detartrare 250 RON...", status: "info" as const, caller: "Chat visitor #401" },
  { id: 16, time: "22 iun, 15:10", session: "vr_20260622_016", channel: "Voice", message: "Anulează programarea de mâine...", response: "Am anulat programarea din 23 iun...", status: "resolved" as const, caller: "+40 711 556 778" },
  { id: 17, time: "22 iun, 14:20", session: "wa_20260622_017", channel: "WhatsApp", message: "La ce oră deschideți sâmbăta?", response: "Sâmbăta suntem deschiși 09:00-14:00...", status: "info" as const, caller: "+40 722 998 113" },
  { id: 18, time: "22 iun, 12:55", session: "vr_20260622_018", channel: "Voice", message: "Programare pt copilul meu, 8 ani...", response: "Sigur! Avem cabinet pediatric. Luni la 11?...", status: "resolved" as const, caller: "+40 733 445 221" },
];

/* Recent calls */
const mockRecentCalls = [
  { phone: "+40 721 345 678", time: "Lun 14:23", duration: "2:45", type: "inbound" as const },
  { phone: "+40 733 112 890", time: "Lun 13:51", duration: "1:32", type: "inbound" as const },
  { phone: "+40 745 998 201", time: "Lun 12:08", duration: "3:12", type: "inbound" as const },
  { phone: "+40 762 445 310", time: "Lun 11:34", duration: "0:48", type: "inbound" as const },
  { phone: "+40 711 223 445", time: "Lun 10:15", duration: "2:10", type: "inbound" as const },
  { phone: "+40 722 111 333", time: "Lun 09:45", duration: "0:00", type: "missed" as const },
  { phone: "+40 755 667 889", time: "Lun 09:10", duration: "1:55", type: "inbound" as const },
];

/* Weekly chart data per channel */
const mockWeeklyChart = {
  "7d": {
    labels: ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"],
    voice: [18, 24, 20, 28, 22, 12, 6],
    whatsapp: [15, 19, 17, 22, 18, 10, 8],
    chat: [9, 14, 12, 16, 13, 5, 3],
  },
  "30d": {
    labels: ["Săpt 1", "Săpt 2", "Săpt 3", "Săpt 4"],
    voice: [105, 128, 142, 165],
    whatsapp: [88, 102, 115, 130],
    chat: [52, 68, 75, 88],
  },
  "90d": {
    labels: ["Aprilie", "Mai", "Iunie"],
    voice: [380, 445, 520],
    whatsapp: [310, 368, 430],
    chat: [190, 237, 285],
  },
};

/* Channel distribution */
const mockChannelDist = {
  "7d": { voice: 130, whatsapp: 109, chat: 72 },
  "30d": { voice: 540, whatsapp: 435, chat: 283 },
  "90d": { voice: 1345, whatsapp: 1108, chat: 712 },
};

/* Stats */
const mockStats = {
  "7d": [
    { label: "Total conversații", value: "311", change: "+15%", color: "#a78bfa" },
    { label: "Apeluri vocale", value: "130", change: "+12%", color: "#22c55e" },
    { label: "Mesaje WhatsApp", value: "109", change: "+21%", color: "#25d366" },
    { label: "Chat pe site", value: "72", change: "+18%", color: "#818cf8" },
    { label: "Programări create", value: "124", change: "+11%", color: "#fbbf24" },
    { label: "Rata de răspuns", value: "98.3%", change: "+0.5%", color: "#22c55e" },
    { label: "Timp mediu răspuns", value: "1.6s", change: "-0.2s", color: "#c084fc" },
    { label: "Escaladări", value: "4", change: "-2", color: "#f87171" },
  ],
  "30d": [
    { label: "Total conversații", value: "1.258", change: "+19%", color: "#a78bfa" },
    { label: "Apeluri vocale", value: "540", change: "+14%", color: "#22c55e" },
    { label: "Mesaje WhatsApp", value: "435", change: "+23%", color: "#25d366" },
    { label: "Chat pe site", value: "283", change: "+16%", color: "#818cf8" },
    { label: "Programări create", value: "486", change: "+8%", color: "#fbbf24" },
    { label: "Rata de răspuns", value: "98.9%", change: "+0.3%", color: "#22c55e" },
    { label: "Timp mediu răspuns", value: "1.8s", change: "-0.3s", color: "#c084fc" },
    { label: "Escaladări", value: "12", change: "-5", color: "#f87171" },
  ],
  "90d": [
    { label: "Total conversații", value: "3.165", change: "+28%", color: "#a78bfa" },
    { label: "Apeluri vocale", value: "1.345", change: "+22%", color: "#22c55e" },
    { label: "Mesaje WhatsApp", value: "1.108", change: "+31%", color: "#25d366" },
    { label: "Chat pe site", value: "712", change: "+25%", color: "#818cf8" },
    { label: "Programări create", value: "1.342", change: "+18%", color: "#fbbf24" },
    { label: "Rata de răspuns", value: "98.7%", change: "+0.4%", color: "#22c55e" },
    { label: "Timp mediu răspuns", value: "1.9s", change: "-0.5s", color: "#c084fc" },
    { label: "Escaladări", value: "28", change: "-11", color: "#f87171" },
  ],
};

const emptyStats = [
  { label: "Total conversații", value: "0", change: "--", color: "#a78bfa" },
  { label: "Apeluri vocale", value: "0", change: "--", color: "#22c55e" },
  { label: "Mesaje WhatsApp", value: "0", change: "--", color: "#25d366" },
  { label: "Chat pe site", value: "0", change: "--", color: "#818cf8" },
  { label: "Programări create", value: "0", change: "--", color: "#fbbf24" },
  { label: "Rata de răspuns", value: "--", change: "--", color: "#22c55e" },
  { label: "Timp mediu răspuns", value: "--", change: "--", color: "#c084fc" },
  { label: "Escaladări", value: "0", change: "--", color: "#f87171" },
];

/* Status badge config */
const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  resolved: { label: "Rezolvat", bg: "rgba(34,197,94,0.1)", color: "#22c55e" },
  info: { label: "Info", bg: "rgba(129,140,248,0.1)", color: "#818cf8" },
  escalated: { label: "Escaladat", bg: "rgba(251,191,36,0.1)", color: "#fbbf24" },
  missed: { label: "Pierdut", bg: "rgba(248,113,113,0.1)", color: "#f87171" },
  closed: { label: "Închis", bg: "rgba(255,255,255,0.05)", color: "var(--text-dim)" },
};

const channelConfig: Record<string, { bg: string; color: string }> = {
  Voice: { bg: "rgba(34,197,94,0.1)", color: "#22c55e" },
  WhatsApp: { bg: "rgba(37,211,102,0.1)", color: "#25d366" },
  Chat: { bg: "rgba(129,140,248,0.1)", color: "#818cf8" },
};

/* ─────────────────────────────────────────────
   DONUT CHART COMPONENT
───────────────────────────────────────────── */
function DonutChart({ data }: { data: { voice: number; whatsapp: number; chat: number } }) {
  const total = data.voice + data.whatsapp + data.chat;
  if (total === 0) {
    return (
      <div className="flex items-center justify-center h-[200px]">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="24" />
        </svg>
      </div>
    );
  }

  const r = 60, cx = 80, cy = 80, sw = 24;
  const circ = 2 * Math.PI * r;
  const segments = [
    { value: data.voice, color: "#22c55e" },
    { value: data.whatsapp, color: "#25d366" },
    { value: data.chat, color: "#818cf8" },
  ];

  let offset = 0;
  const paths = segments.map((seg, i) => {
    const pct = seg.value / total;
    const dash = pct * circ;
    const gap = circ - dash;
    const el = (
      <circle
        key={i}
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={seg.color}
        strokeWidth={sw}
        strokeDasharray={`${dash} ${gap}`}
        strokeDashoffset={-offset}
        strokeLinecap="round"
        style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
      />
    );
    offset += dash;
    return el;
  });

  return (
    <div className="flex items-center justify-center h-[200px] relative">
      <svg width="160" height="160" viewBox="0 0 160 160">
        {paths}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">{total}</span>
        <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>total</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   AREA CHART COMPONENT
───────────────────────────────────────────── */
function AreaChart({ labels, datasets }: { labels: string[]; datasets: { data: number[]; color: string; label: string }[] }) {
  const allValues = datasets.flatMap((d) => d.data);
  const max = Math.max(...allValues, 1);
  const w = 100, h = 50;
  const padX = 0, padY = 2;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  const toPath = (data: number[]) => {
    const points = data.map((v, i) => ({
      x: padX + (i / (data.length - 1)) * innerW,
      y: padY + innerH - (v / max) * innerH,
    }));
    // Smooth curve
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpx1 = prev.x + (curr.x - prev.x) * 0.4;
      const cpx2 = curr.x - (curr.x - prev.x) * 0.4;
      d += ` C${cpx1},${prev.y} ${cpx2},${curr.y} ${curr.x},${curr.y}`;
    }
    return { line: d, points };
  };

  const toArea = (line: string, points: { x: number; y: number }[]) => {
    return `${line} L${points[points.length - 1].x},${h} L${points[0].x},${h} Z`;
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
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
          <line key={pct} x1={padX} x2={w - padX} y1={padY + innerH * (1 - pct)} y2={padY + innerH * (1 - pct)} stroke="rgba(255,255,255,0.04)" strokeWidth="0.15" />
        ))}
        {datasets.map((ds, i) => {
          const { line, points } = toPath(ds.data);
          return (
            <g key={i}>
              <path d={toArea(line, points)} fill={`url(#ag${i})`} />
              <path d={line} fill="none" stroke={ds.color} strokeWidth="0.5" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      <div className="flex justify-between px-1 mt-1">
        {labels.map((l) => (
          <span key={l} className="text-[10px]" style={{ color: "var(--text-xdim)" }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function DashboardPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d");
  const [demo, setDemo] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { profile } = useAuth();
  const user = profile?.displayName ?? "";
  const perPage = 8;

  useEffect(() => { setDemo(isDemo()); }, []);

  const stats = demo ? mockStats[period] : emptyStats;
  const chartD = demo ? mockWeeklyChart[period] : { labels: ["Lun","Mar","Mie","Joi","Vin","Sâm","Dum"], voice: [0,0,0,0,0,0,0], whatsapp: [0,0,0,0,0,0,0], chat: [0,0,0,0,0,0,0] };
  const distD = demo ? mockChannelDist[period] : { voice: 0, whatsapp: 0, chat: 0 };
  const allConvos = demo ? mockConversations : [];
  const recentCalls = demo ? mockRecentCalls : [];

  const filteredConvos = search
    ? allConvos.filter((c) =>
        c.message.toLowerCase().includes(search.toLowerCase()) ||
        c.caller.toLowerCase().includes(search.toLowerCase()) ||
        c.session.includes(search)
      )
    : allConvos;

  const totalPages = Math.max(1, Math.ceil(filteredConvos.length / perPage));
  const paged = filteredConvos.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            {demo
              ? `Bine ați revenit, ${user}. Iată activitatea recentă.`
              : `Bine ați revenit, ${user}. Nu există activitate încă.`}
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => { setPeriod(p); setPage(1); }}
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

      {/* Stats grid - 4 cols */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl px-4 py-4 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-medium" style={{ color: "var(--text-dim)" }}>{s.label}</span>
              {s.change !== "--" && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ color: s.color, background: `${s.color}12` }}>
                  {s.change}
                </span>
              )}
            </div>
            <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Main grid: Conversations table + Recent calls */}
      <div className="grid lg:grid-cols-[1fr,300px] gap-5 mb-6">
        {/* Conversations table */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {/* Search */}
          <div className="px-5 py-3 border-b flex items-center gap-3" style={{ borderColor: "var(--border)" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.3 }}>
              <circle cx="7" cy="7" r="5" stroke="var(--text-dim)" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="var(--text-dim)" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Caută conversații, programări..."
              className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[var(--text-xdim)]"
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                  {["TIMP", "SESIUNE", "CANAL", "MESAJ", "RĂSPUNS", "STATUS"].map((h) => (
                    <th key={h} className="text-left px-4 py-2.5 font-semibold tracking-wider" style={{ color: "var(--text-xdim)", fontSize: "10px" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.length > 0 ? paged.map((c) => {
                  const st = statusConfig[c.status];
                  const ch = channelConfig[c.channel];
                  return (
                    <tr key={c.id} className="border-b transition-colors hover:bg-[rgba(124,58,237,0.03)] cursor-pointer" style={{ borderColor: "var(--border)" }}>
                      <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--text-dim)" }}>{c.time}</td>
                      <td className="px-4 py-3">
                        <code className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-dim)" }}>
                          {c.session}
                        </code>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>
                          {c.channel}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-[180px]">
                        <p className="truncate text-white" style={{ fontSize: "12px" }}>&ldquo;{c.message}&rdquo;</p>
                      </td>
                      <td className="px-4 py-3 max-w-[200px]">
                        <p className="truncate" style={{ color: "var(--text-dim)", fontSize: "12px" }}>&ldquo;{c.response}&rdquo;</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: st.bg, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                    </tr>
                  );
                }) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm" style={{ color: "var(--text-dim)" }}>
                      Nu există conversații încă.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredConvos.length > 0 && (
            <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
              <span className="text-[11px]" style={{ color: "var(--text-xdim)" }}>
                {(page - 1) * perPage + 1} - {Math.min(page * perPage, filteredConvos.length)} din {filteredConvos.length} conversații
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-2.5 py-1 rounded text-xs font-medium transition-colors disabled:opacity-30"
                  style={{ color: "var(--text-dim)", background: "rgba(255,255,255,0.03)" }}
                >
                  Anterior
                </button>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-2.5 py-1 rounded text-xs font-medium transition-colors disabled:opacity-30"
                  style={{ color: "var(--text-dim)", background: "rgba(255,255,255,0.03)" }}
                >
                  Următor
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Recent Calls sidebar */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="text-xs font-semibold text-white tracking-wide">APELURI RECENTE</h3>
          </div>
          {recentCalls.length > 0 ? (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {recentCalls.map((call, i) => (
                <div key={i} className="px-4 py-3 flex items-center gap-3 transition-colors hover:bg-[rgba(124,58,237,0.03)] cursor-pointer">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: call.type === "missed" ? "rgba(248,113,113,0.1)" : "rgba(34,197,94,0.1)",
                      border: call.type === "missed" ? "1px solid rgba(248,113,113,0.15)" : "1px solid rgba(34,197,94,0.15)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3"
                        stroke={call.type === "missed" ? "#f87171" : "#22c55e"}
                        strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">{call.phone}</p>
                    <p className="text-[10px]" style={{ color: "var(--text-xdim)" }}>
                      {call.time} · {call.duration === "0:00" ? "Pierdut" : call.duration}
                    </p>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{
                      background: call.type === "missed" ? "rgba(248,113,113,0.1)" : "rgba(129,140,248,0.08)",
                      color: call.type === "missed" ? "#f87171" : "#818cf8",
                    }}
                  >
                    {call.type === "missed" ? "Pierdut" : "Info"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-xs" style={{ color: "var(--text-dim)" }}>Nu există apeluri încă.</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom row: Area chart + Donut chart */}
      <div className="grid lg:grid-cols-[1fr,360px] gap-5">
        {/* Conversations this period - area chart */}
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white">
              Conversații {period === "7d" ? "săptămâna aceasta" : period === "30d" ? "luna aceasta" : "ultimele 3 luni"}
            </h3>
            <div className="flex items-center gap-3">
              {[
                { label: "Apeluri", color: "#22c55e" },
                { label: "WhatsApp", color: "#25d366" },
                { label: "Chat", color: "#818cf8" },
              ].map((l) => (
                <span key={l.label} className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-dim)" }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
          <AreaChart
            labels={chartD.labels}
            datasets={[
              { data: chartD.voice, color: "#22c55e", label: "Voice" },
              { data: chartD.whatsapp, color: "#25d366", label: "WhatsApp" },
              { data: chartD.chat, color: "#818cf8", label: "Chat" },
            ]}
          />
        </div>

        {/* Channel distribution - donut */}
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white mb-4">
            Distribuție pe canale
          </h3>
          <DonutChart data={distD} />
          <div className="flex items-center justify-center gap-5 mt-4">
            {[
              { label: "Apeluri", color: "#22c55e", value: distD.voice },
              { label: "WhatsApp", color: "#25d366", value: distD.whatsapp },
              { label: "Chat", color: "#818cf8", value: distD.chat },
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
