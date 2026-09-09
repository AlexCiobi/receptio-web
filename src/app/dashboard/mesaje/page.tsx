"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";

const conversations = [
  {
    id: 1, from: "+40 721 345 678", name: "Maria Popescu", channel: "WhatsApp" as const,
    lastTime: "14:30", date: "22 iun 2026", unread: false,
    messages: [
      { role: "user" as const, text: "Bună ziua, am o programare mâine la 10. Se poate muta la 11?", time: "14:28" },
      { role: "ai" as const, text: "Bună ziua! Am verificat agenda. Da, putem muta programarea de mâine de la 10:00 la 11:00 la Dr. Ionescu. Confirmați modificarea?", time: "14:28" },
      { role: "user" as const, text: "Da, vă rog.", time: "14:29" },
      { role: "ai" as const, text: "Programarea a fost actualizată: marți, 23 iunie, ora 11:00, Dr. Ionescu. Vă așteptăm!", time: "14:30" },
    ],
  },
  {
    id: 2, from: "+40 755 102 334", name: "Alexandru Radu", channel: "WhatsApp" as const,
    lastTime: "13:45", date: "22 iun 2026", unread: false,
    messages: [
      { role: "user" as const, text: "Cât costă o consultație de rutină?", time: "13:42" },
      { role: "ai" as const, text: "Bună ziua! Consultația de rutină la Clinica DentPlus costă 150 RON și include examinare completă și recomandări de tratament. Doriți să programăm o consultație?", time: "13:42" },
      { role: "user" as const, text: "Da, aș vrea săptămâna viitoare dacă se poate.", time: "13:44" },
      { role: "ai" as const, text: "Desigur! Am locuri disponibile luni la 09:30, marți la 14:00 sau joi la 11:00. Care vă convine?", time: "13:44" },
      { role: "user" as const, text: "Joi la 11 e perfect.", time: "13:45" },
      { role: "ai" as const, text: "V-am programat joi, 26 iunie, ora 11:00, la Dr. Popa. Veți primi un mesaj de confirmare cu o zi înainte. O zi frumoasă!", time: "13:45" },
    ],
  },
  {
    id: 3, from: "+40 788 321 556", name: "Ioana Marin", channel: "Chat" as const,
    lastTime: "12:20", date: "22 iun 2026", unread: false,
    messages: [
      { role: "user" as const, text: "Aveți locuri disponibile în weekend?", time: "12:18" },
      { role: "ai" as const, text: "Bună ziua! Da, clinica este deschisă și sâmbăta între 09:00 și 14:00. Avem locuri disponibile sâmbăta viitoare la 09:30 și 11:00. Doriți să programăm?", time: "12:18" },
      { role: "user" as const, text: "Sâmbătă la 11 pentru o igienizare, vă rog.", time: "12:19" },
      { role: "ai" as const, text: "V-am programat sâmbătă, 28 iunie, ora 11:00, pentru igienizare profesională la Dr. Popa. Prețul este 300 RON. Veți primi un mesaj de confirmare. Vă așteptăm!", time: "12:20" },
    ],
  },
  {
    id: 4, from: "+40 733 112 890", name: "Andrei Vasile", channel: "WhatsApp" as const,
    lastTime: "11:50", date: "22 iun 2026", unread: true,
    messages: [
      { role: "user" as const, text: "Mulțumesc pentru confirmare!", time: "11:50" },
    ],
  },
  {
    id: 5, from: "+40 744 556 778", name: "Diana Stoica", channel: "Chat" as const,
    lastTime: "10:05", date: "22 iun 2026", unread: false,
    messages: [
      { role: "user" as const, text: "Bună, cum mă pot programa pentru o detartrare?", time: "10:02" },
      { role: "ai" as const, text: "Bună ziua! Puteți programa o detartrare direct aici sau telefonic. Avem locuri disponibile în această săptămână: miercuri la 15:00, joi la 09:00 sau vineri la 13:00. Care vă convine?", time: "10:02" },
      { role: "user" as const, text: "Vineri la 13 ar fi bine. Cât durează?", time: "10:04" },
      { role: "ai" as const, text: "Detartrarea durează aproximativ 45 de minute. V-am programat vineri, 27 iunie, ora 13:00, la Dr. Ionescu. Prețul este 250 RON. Vă rugăm să ajungeți cu 5 minute înainte.", time: "10:05" },
    ],
  },
  {
    id: 6, from: "+40 766 887 221", name: "Mihai Georgescu", channel: "WhatsApp" as const,
    lastTime: "09:15", date: "22 iun 2026", unread: false,
    messages: [
      { role: "user" as const, text: "Bună dimineața. Ce tratamente aveți pentru sensibilitate dentară?", time: "09:12" },
      { role: "ai" as const, text: "Bună dimineața! La Clinica DentPlus oferim mai multe opțiuni pentru sensibilitate dentară: aplicare de fluorură profesională (200 RON), sigilanți dentari (150 RON per dinte) și tratament cu laser (350 RON per ședință). Recomandăm o consultație inițială pentru a stabili tratamentul potrivit.", time: "09:13" },
      { role: "user" as const, text: "Aș vrea o consultație inițială, vă rog.", time: "09:14" },
      { role: "ai" as const, text: "V-am programat pentru o consultație luni, 23 iunie, ora 10:30, la Dr. Munteanu. Consultația costă 150 RON. Vă așteptăm!", time: "09:15" },
    ],
  },
];

export default function MesajePage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [channelFilter, setChannelFilter] = useState<"all" | "WhatsApp" | "Chat">("all");
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? conversations : [];
  const filtered = channelFilter === "all" ? data : data.filter((c) => c.channel === channelFilter);
  const active = data.find((c) => c.id === selected);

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
          {([["all", "Toate"], ["WhatsApp", "WhatsApp"], ["Chat", "Chat"]] as const).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setChannelFilter(val)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: channelFilter === val ? "rgba(124,58,237,0.15)" : "transparent",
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
          {filtered.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelected(conv.id)}
              className="w-full px-5 py-4 flex items-center gap-3 text-left transition-all duration-200 border-b"
              style={{
                borderColor: "var(--border)",
                background: selected === conv.id ? "rgba(124,58,237,0.06)" : "transparent",
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                style={{
                  background: "rgba(124,58,237,0.12)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  color: "var(--brand-light)",
                }}
              >
                {conv.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white truncate">{conv.name}</p>
                  <span className="text-[10px] shrink-0 ml-2" style={{ color: "var(--text-xdim)" }}>
                    {conv.lastTime}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
                    style={{
                      background: conv.channel === "WhatsApp" ? "rgba(37,211,102,0.1)" : "rgba(129,140,248,0.1)",
                      color: conv.channel === "WhatsApp" ? "#25d366" : "#818cf8",
                    }}
                  >
                    {conv.channel}
                  </span>
                  <p className="text-xs truncate" style={{ color: "var(--text-dim)" }}>
                    {conv.messages[conv.messages.length - 1].text}
                  </p>
                </div>
              </div>
              {conv.unread && (
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: "var(--brand)" }} />
              )}
            </button>
          ))}
        </div>

        {/* Chat view */}
        <div className="flex flex-col max-h-[calc(100vh-160px)]" style={{ background: "rgba(27,20,64,0.45)" }}>
          {active ? (
            <>
              <div className="px-6 py-4 border-b flex items-center gap-3" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(124,58,237,0.2)",
                    color: "var(--brand-light)",
                  }}
                >
                  {active.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{active.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                    {active.from} · {active.channel} · {active.date}
                  </p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <div className="flex flex-col gap-3">
                  {active.messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className="max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed"
                        style={{
                          background: msg.role === "ai"
                            ? "rgba(124,58,237,0.08)"
                            : "rgba(255,255,255,0.06)",
                          border: msg.role === "ai"
                            ? "1px solid rgba(124,58,237,0.15)"
                            : "1px solid rgba(255,255,255,0.08)",
                          color: msg.role === "ai" ? "rgba(255,255,255,0.8)" : "var(--text-dim)",
                          borderBottomLeftRadius: msg.role === "ai" ? "4px" : undefined,
                          borderBottomRightRadius: msg.role === "user" ? "4px" : undefined,
                        }}
                      >
                        {msg.text}
                        <span className="block text-[10px] mt-1.5" style={{ opacity: 0.4 }}>
                          {msg.time}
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
