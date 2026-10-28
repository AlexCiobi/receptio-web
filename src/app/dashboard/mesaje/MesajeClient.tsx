"use client";

import { useState } from "react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { CHANNEL_LABEL, CHANNEL_STYLE, formatDate, formatTime } from "@/lib/dashboard/format";

export type Message = { id: string; role: "user" | "ai"; text: string; createdAt: string };

export type Conversation = {
  id: string;
  channel: string;
  name: string;
  from: string;
  lastActiveAt: string;
  escalated: boolean;
  messages: Message[];
};

function initials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function MesajeClient({
  conversations,
  timezone,
}: {
  conversations: Conversation[];
  timezone: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [channelFilter, setChannelFilter] = useState<"all" | "whatsapp" | "web">("all");

  const filtered =
    channelFilter === "all" ? conversations : conversations.filter((c) => c.channel === channelFilter);
  const active = conversations.find((c) => c.id === selected);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            Mesaje
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Conversații WhatsApp și Chat de pe site.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {([["all", "Toate"], ["whatsapp", "WhatsApp"], ["web", "Chat"]] as const).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setChannelFilter(val)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: channelFilter === val ? "rgba(255,255,255,0.09)" : "transparent",
                color: channelFilter === val ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[380px,1fr] gap-0 rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
        {/* Conversation list */}
        <div className="border-r overflow-y-auto max-h-[calc(100vh-160px)]" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
          {filtered.length === 0 ? (
            <EmptyState
              title={conversations.length === 0 ? "Nicio conversație încă" : "Niciun rezultat"}
              hint={
                conversations.length === 0
                  ? "Mesajele de pe WhatsApp și din chatul de pe site apar aici, în aceeași listă."
                  : "Schimbă filtrul pentru a vedea restul conversațiilor."
              }
              action={
                conversations.length === 0
                  ? { label: "Vezi integrările", href: "/dashboard/integrari" }
                  : undefined
              }
            />
          ) : (
            filtered.map((conv) => {
              const last = conv.messages[conv.messages.length - 1];
              const style = CHANNEL_STYLE[conv.channel] ?? CHANNEL_STYLE.manual;
              return (
                <button
                  key={conv.id}
                  onClick={() => setSelected(conv.id)}
                  className="w-full px-5 py-4 flex items-center gap-3 text-left transition-all duration-200 border-b"
                  style={{
                    borderColor: "var(--border)",
                    background: selected === conv.id ? "rgba(255,255,255,0.036)" : "transparent",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                    style={{
                      background: "rgba(255,255,255,0.072)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "var(--brand-light)",
                    }}
                  >
                    {initials(conv.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-white truncate">{conv.name}</p>
                      <span className="text-[10px] shrink-0 ml-2" style={{ color: "var(--text-xdim)" }}>
                        {formatTime(conv.lastActiveAt, timezone)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className="text-[9px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
                        style={{ background: style.bg, color: style.color }}
                      >
                        {CHANNEL_LABEL[conv.channel] ?? conv.channel}
                      </span>
                      <p className="text-xs truncate" style={{ color: "var(--text-dim)" }}>
                        {last.text}
                      </p>
                    </div>
                  </div>
                  {conv.escalated ? (
                    <span
                      className="text-[9px] px-1.5 py-0.5 rounded-full shrink-0 font-medium"
                      style={{ background: "rgba(245,158,11,0.12)", color: "#f59e0b" }}
                    >
                      preluat
                    </span>
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        {/* Chat view */}
        <div className="flex flex-col max-h-[calc(100vh-160px)]" style={{ background: "rgba(10,10,11,0.45)" }}>
          {active ? (
            <>
              <div className="px-6 py-4 border-b flex items-center gap-3" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: "rgba(255,255,255,0.072)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--brand-light)",
                  }}
                >
                  {initials(active.name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{active.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                    {active.from} · {CHANNEL_LABEL[active.channel] ?? active.channel} ·{" "}
                    {formatDate(active.lastActiveAt, timezone)}
                  </p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <div className="flex flex-col gap-3">
                  {active.messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}>
                      <div
                        className="max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed"
                        style={{
                          background: msg.role === "ai" ? "rgba(255,255,255,0.048)" : "rgba(255,255,255,0.06)",
                          border: msg.role === "ai" ? "1px solid rgba(255,255,255,0.09)" : "1px solid rgba(255,255,255,0.08)",
                          color: msg.role === "ai" ? "rgba(255,255,255,0.8)" : "var(--text-dim)",
                          borderBottomLeftRadius: msg.role === "ai" ? "4px" : undefined,
                          borderBottomRightRadius: msg.role === "user" ? "4px" : undefined,
                        }}
                      >
                        {msg.text}
                        <span className="block text-[10px] mt-1.5" style={{ opacity: 0.4 }}>
                          {formatTime(msg.createdAt, timezone)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                Selectați o conversație.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
