"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { isDemo, useAuth } from "./auth";

/* ─────────────────────────────────────────────
   MOCK DATA (only shown on localhost)
───────────────────────────────────────────── */
const mockStats = {
  "7d": [
    { label: "Apeluri primite", value: "303", change: "+15%", period: "ultimele 7 zile" },
    { label: "Apeluri răspunse", value: "298", change: "98.3%", period: "rata de răspuns" },
    { label: "Mesaje primite", value: "847", change: "+21%", period: "ultimele 7 zile" },
    { label: "Mesaje trimise", value: "812", change: "+18%", period: "ultimele 7 zile" },
    { label: "Programări create", value: "124", change: "+11%", period: "ultimele 7 zile" },
    { label: "Timp mediu răspuns", value: "1.6s", change: "-0.2s", period: "față de săpt. trecută" },
  ],
  "30d": [
    { label: "Apeluri primite", value: "1.284", change: "+12%", period: "ultimele 30 zile" },
    { label: "Apeluri răspunse", value: "1.271", change: "98.9%", period: "rata de răspuns" },
    { label: "Mesaje primite", value: "3.847", change: "+23%", period: "ultimele 30 zile" },
    { label: "Mesaje trimise", value: "3.652", change: "+19%", period: "ultimele 30 zile" },
    { label: "Programări create", value: "486", change: "+8%", period: "ultimele 30 zile" },
    { label: "Timp mediu răspuns", value: "1.8s", change: "-0.3s", period: "față de luna trecută" },
  ],
  "90d": [
    { label: "Apeluri primite", value: "3.612", change: "+28%", period: "ultimele 90 zile" },
    { label: "Apeluri răspunse", value: "3.574", change: "98.9%", period: "rata de răspuns" },
    { label: "Mesaje primite", value: "10.934", change: "+34%", period: "ultimele 90 zile" },
    { label: "Mesaje trimise", value: "10.487", change: "+31%", period: "ultimele 90 zile" },
    { label: "Programări create", value: "1.342", change: "+22%", period: "ultimele 90 zile" },
    { label: "Timp mediu răspuns", value: "1.9s", change: "-0.5s", period: "față de trim. trecut" },
  ],
};

const emptyStats = [
  { label: "Apeluri primite", value: "0", change: "--", period: "nicio activitate" },
  { label: "Apeluri răspunse", value: "0", change: "--", period: "nicio activitate" },
  { label: "Mesaje primite", value: "0", change: "--", period: "nicio activitate" },
  { label: "Mesaje trimise", value: "0", change: "--", period: "nicio activitate" },
  { label: "Programări create", value: "0", change: "--", period: "nicio activitate" },
  { label: "Timp mediu răspuns", value: "--", change: "--", period: "nicio activitate" },
];

const statIcons = [
  <svg key="0" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  <svg key="1" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M6 11l4 4 7-8" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="11" cy="11" r="9" stroke="#a78bfa" strokeWidth="1.4" /></svg>,
  <svg key="2" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M3 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H9l-4 3v-3H5a2 2 0 01-2-2V5z" stroke="#818cf8" strokeWidth="1.4" strokeLinejoin="round" /></svg>,
  <svg key="3" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11l7-7 7 7M11 4v14" stroke="#c084fc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  <svg key="4" width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="4" width="16" height="14" rx="2" stroke="#fbbf24" strokeWidth="1.4" /><path d="M3 9h16M8 2v4M14 2v4" stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  <svg key="5" width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="9" stroke="#22c55e" strokeWidth="1.4" /><path d="M11 7v4l3 2" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];
const statColors = ["#22c55e", "#a78bfa", "#818cf8", "#c084fc", "#fbbf24", "#22c55e"];

const mockChart = {
  "7d": [
    { day: "Lun", calls: 42, messages: 98 },
    { day: "Mar", calls: 56, messages: 123 },
    { day: "Mie", calls: 48, messages: 105 },
    { day: "Joi", calls: 61, messages: 134 },
    { day: "Vin", calls: 53, messages: 118 },
    { day: "Sâm", calls: 28, messages: 67 },
    { day: "Dum", calls: 15, messages: 42 },
  ],
  "30d": [
    { day: "Săpt 1", calls: 245, messages: 580 },
    { day: "Săpt 2", calls: 298, messages: 650 },
    { day: "Săpt 3", calls: 312, messages: 720 },
    { day: "Săpt 4", calls: 429, messages: 897 },
  ],
  "90d": [
    { day: "Aprilie", calls: 980, messages: 2840 },
    { day: "Mai", calls: 1150, messages: 3560 },
    { day: "Iunie", calls: 1482, messages: 4534 },
  ],
};

const emptyChart = [
  { day: "Lun", calls: 0, messages: 0 },
  { day: "Mar", calls: 0, messages: 0 },
  { day: "Mie", calls: 0, messages: 0 },
  { day: "Joi", calls: 0, messages: 0 },
  { day: "Vin", calls: 0, messages: 0 },
  { day: "Sâm", calls: 0, messages: 0 },
  { day: "Dum", calls: 0, messages: 0 },
];

const mockCalls = [
  { id: 1, caller: "+40 721 345 678", time: "14:23", duration: "2:45", summary: "Programare consultație dentară, marți 10:00" },
  { id: 2, caller: "+40 733 112 890", time: "13:51", duration: "1:32", summary: "Întrebare despre prețuri albire dentară" },
  { id: 3, caller: "+40 745 998 201", time: "12:08", duration: "3:12", summary: "Reprogramare control, mutat de luni la miercuri 15:00" },
  { id: 4, caller: "+40 762 445 310", time: "11:34", duration: "0:48", summary: "Confirmare programare existentă" },
  { id: 5, caller: "+40 711 223 445", time: "10:15", duration: "2:10", summary: "Programare urgență, durere de măsea, azi 16:00" },
];

const mockMessages = [
  { id: 1, from: "+40 721 345 678", channel: "WhatsApp", time: "14:30", preview: "Bună ziua, am o programare mâine la 10. Se poate muta la 11?", replied: true },
  { id: 2, from: "+40 755 102 334", channel: "WhatsApp", time: "13:45", preview: "Cât costă o consultație de rutină?", replied: true },
  { id: 3, from: "+40 788 321 556", channel: "Chat", time: "12:20", preview: "Aveți locuri disponibile în weekend?", replied: true },
  { id: 4, from: "+40 733 112 890", channel: "WhatsApp", time: "11:50", preview: "Mulțumesc pentru confirmare!", replied: false },
  { id: 5, from: "+40 744 556 778", channel: "Chat", time: "10:05", preview: "Bună, cum mă pot programa pentru o detartrare?", replied: true },
];

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function DashboardPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d");
  const [demo, setDemo] = useState(false);
  const { user } = useAuth();

  useEffect(() => { setDemo(isDemo()); }, []);

  const stats = demo ? mockStats[period] : emptyStats;
  const chartData = demo ? mockChart[period] : emptyChart;
  const recentCalls = demo ? mockCalls : [];
  const recentMessages = demo ? mockMessages : [];
  const maxChart = Math.max(...chartData.map((d) => Math.max(d.calls, d.messages)), 1);

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white">
            Bună ziua, {user}
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            {demo ? "Iată ce s-a întâmplat în ultima perioadă." : "Nu există activitate încă. Recepționerul va începe să colecteze date imediat ce este activat."}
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

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: `linear-gradient(135deg, ${statColors[i]}06, transparent)`,
              border: `1px solid ${statColors[i]}15`,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${statColors[i]}10`, border: `1px solid ${statColors[i]}18` }}
              >
                {statIcons[i]}
              </div>
              {s.change !== "--" && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    color: "#22c55e",
                    background: "rgba(34,197,94,0.1)",
                  }}
                >
                  {s.change}
                </span>
              )}
            </div>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white mb-1">
              {s.value}
            </p>
            <p className="text-xs" style={{ color: "var(--text-dim)" }}>
              {s.label} · {s.period}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div
        className="rounded-xl p-6 mb-8"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white">
            Activitate {period === "7d" ? "ultimele 7 zile" : period === "30d" ? "ultimele 30 zile" : "ultimele 90 zile"}
          </h2>
          <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-dim)" }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--brand-light)" }} />
              Apeluri
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#818cf8" }} />
              Mesaje
            </span>
          </div>
        </div>
        <div className="flex items-end gap-3 h-[200px]">
          {chartData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center gap-1.5" style={{ height: "170px" }}>
                <div
                  className="w-[40%] rounded-t-md transition-all duration-500"
                  style={{
                    height: `${(d.calls / maxChart) * 100}%`,
                    background: demo ? "linear-gradient(180deg, var(--brand-light), var(--brand))" : "rgba(124,58,237,0.1)",
                    minHeight: "4px",
                  }}
                  title={`${d.calls} apeluri`}
                />
                <div
                  className="w-[40%] rounded-t-md transition-all duration-500"
                  style={{
                    height: `${(d.messages / maxChart) * 100}%`,
                    background: demo ? "linear-gradient(180deg, #818cf8, #6366f1)" : "rgba(129,140,248,0.1)",
                    minHeight: "4px",
                  }}
                  title={`${d.messages} mesaje`}
                />
              </div>
              <span className="text-xs" style={{ color: "var(--text-xdim)" }}>{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Two columns: Recent calls + Recent messages */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent calls */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
              Apeluri recente
            </h2>
            <Link href="/dashboard/apeluri" className="text-xs font-medium" style={{ color: "var(--brand-light)" }}>
              Vezi toate
            </Link>
          </div>
          {recentCalls.length > 0 ? (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {recentCalls.map((call) => (
                <div key={call.id} className="px-6 py-3.5 flex items-center gap-4 transition-colors hover:bg-[rgba(124,58,237,0.03)]">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.15)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-white">{call.caller}</p>
                      <span className="text-xs shrink-0" style={{ color: "var(--text-xdim)" }}>{call.time}</span>
                    </div>
                    <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-dim)" }}>{call.summary}</p>
                    <span className="text-[10px] mt-1 inline-block" style={{ color: "var(--text-xdim)" }}>Durată: {call.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3" style={{ opacity: 0.2 }}>
                <path d="M8 6h6l3 6-3.5 2.5a18 18 0 009 9L25 20l6 3v6a3 3 0 01-3 3A27 27 0 015 9a3 3 0 013-3" stroke="var(--text-dim)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu există apeluri încă.</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-xdim)" }}>Apelurile vor apărea aici automat.</p>
            </div>
          )}
        </div>

        {/* Recent messages */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
              Mesaje recente
            </h2>
            <Link href="/dashboard/mesaje" className="text-xs font-medium" style={{ color: "var(--brand-light)" }}>
              Vezi toate
            </Link>
          </div>
          {recentMessages.length > 0 ? (
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {recentMessages.map((msg) => (
                <div key={msg.id} className="px-6 py-3.5 flex items-center gap-4 transition-colors hover:bg-[rgba(124,58,237,0.03)]">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: msg.channel === "WhatsApp" ? "rgba(37,211,102,0.1)" : "rgba(129,140,248,0.1)",
                      border: msg.channel === "WhatsApp" ? "1px solid rgba(37,211,102,0.15)" : "1px solid rgba(129,140,248,0.15)",
                    }}
                  >
                    {msg.channel === "WhatsApp" ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1.5A6.5 6.5 0 001.5 8c0 1.14.3 2.22.82 3.15L1.5 14.5l3.35-.82A6.5 6.5 0 108 1.5z" stroke="#25d366" strokeWidth="1.2" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4a1.5 1.5 0 011.5-1.5h9A1.5 1.5 0 0114 4v6a1.5 1.5 0 01-1.5 1.5H6.5L4 13.5V11.5H3.5A1.5 1.5 0 012 10V4z" stroke="#818cf8" strokeWidth="1.2" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-white">{msg.from}</p>
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            background: msg.channel === "WhatsApp" ? "rgba(37,211,102,0.1)" : "rgba(129,140,248,0.1)",
                            color: msg.channel === "WhatsApp" ? "#25d366" : "#818cf8",
                          }}
                        >
                          {msg.channel}
                        </span>
                      </div>
                      <span className="text-xs shrink-0" style={{ color: "var(--text-xdim)" }}>{msg.time}</span>
                    </div>
                    <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-dim)" }}>{msg.preview}</p>
                    {msg.replied && (
                      <span className="text-[10px] mt-1 inline-flex items-center gap-1" style={{ color: "#22c55e" }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 3" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Răspuns trimis
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3" style={{ opacity: 0.2 }}>
                <path d="M5 10a4 4 0 014-4h22a4 4 0 014 4v14a4 4 0 01-4 4H16l-7 5v-5H9a4 4 0 01-4-4V10z" stroke="var(--text-dim)" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu există mesaje încă.</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-xdim)" }}>Mesajele vor apărea aici automat.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
