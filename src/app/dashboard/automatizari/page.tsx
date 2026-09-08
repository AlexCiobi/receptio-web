"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";
import { ContactModal } from "../contact-modal";

const included = [
  { id: 1, name: "Confirmare programare", description: "SMS de confirmare automat cu 24h inainte de programare", channel: "SMS", trigger: "24h inainte", executions: 142 },
  { id: 2, name: "Reminder programare", description: "Reminder WhatsApp cu 2h inainte de programare", channel: "WhatsApp", trigger: "2h inainte", executions: 138 },
  { id: 3, name: "Follow-up dupa consultatie", description: "Mesaj automat de follow-up la 3 zile dupa consultatie", channel: "WhatsApp", trigger: "3 zile dupa", executions: 67 },
  { id: 4, name: "Notificare apel pierdut", description: "Notificare pe email cand un apel este pierdut", channel: "Email", trigger: "Imediat", executions: 23 },
  { id: 5, name: "Raport zilnic", description: "Raport zilnic cu sumar activitate trimis pe email", channel: "Email", trigger: "Zilnic, 20:00", executions: 30 },
];

const available = [
  { id: 6, name: "Cerere recenzie Google", description: "Solicita automat recenzie Google dupa finalizarea serviciului", channel: "SMS" },
  { id: 7, name: "Reactivare client inactiv", description: "Mesaj catre clientii care nu au mai revenit de 3 luni", channel: "WhatsApp" },
  { id: 8, name: "Urare zi de nastere", description: "Mesaj personalizat de zi de nastere catre clienti", channel: "WhatsApp" },
  { id: 9, name: "Oferta periodica", description: "Trimite oferte promotionale lunare catre baza de clienti", channel: "Email" },
  { id: 10, name: "Confirmare plata", description: "Confirmare automata dupa procesarea platii", channel: "SMS" },
];

const channelColors: Record<string, { bg: string; color: string }> = {
  SMS: { bg: "rgba(245,158,11,0.08)", color: "#f59e0b" },
  WhatsApp: { bg: "rgba(37,211,102,0.08)", color: "#25d366" },
  Email: { bg: "rgba(129,140,248,0.08)", color: "#818cf8" },
};

export default function AutomatizariPage() {
  const [demo, setDemo] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const incl = demo ? included : [];
  const avail = demo ? available : [];

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Automatizari</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>Automatizarile incluse in pachetul tau si cele disponibile pentru achizitie.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Incluse in pachet", value: incl.length.toString(), color: "#22c55e" },
          { label: "Disponibile", value: avail.length.toString(), color: "var(--brand-light)" },
          { label: "Total executii", value: incl.reduce((s, a) => s + a.executions, 0).toString(), color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Included */}
      <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: "#22c55e" }} />
        Incluse in pachetul Business ({incl.length})
      </h2>
      <div className="flex flex-col gap-3 mb-8">
        {incl.map((a) => {
          const ch = channelColors[a.channel];
          return (
            <div key={a.id} className="rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.12)" }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M5 10l3.5 3.5L15 7" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{a.name}</p>
                  <p className="text-xs truncate" style={{ color: "var(--text-dim)" }}>{a.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>{a.channel}</span>
                <span className="text-xs" style={{ color: "var(--text-xdim)" }}>{a.trigger}</span>
                <span className="text-xs" style={{ color: "var(--text-dim)" }}>{a.executions} executii</span>
                <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>Activ</span>
              </div>
            </div>
          );
        })}
        {incl.length === 0 && (
          <div className="rounded-xl px-5 py-12 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu exista automatizari active.</p>
          </div>
        )}
      </div>

      {/* Available for purchase */}
      <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: "var(--brand)" }} />
        Disponibile pentru achizitie ({avail.length})
      </h2>
      <div className="flex flex-col gap-3">
        {avail.map((a) => {
          const ch = channelColors[a.channel];
          return (
            <div key={a.id} className="rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4" style={{ background: "var(--surface)", border: "1px solid var(--border)", opacity: 0.7 }}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.12)" }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="var(--brand-light)" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{a.name}</p>
                  <p className="text-xs truncate" style={{ color: "var(--text-dim)" }}>{a.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: ch.bg, color: ch.color }}>{a.channel}</span>
                <button
                  onClick={() => setContactOpen(true)}
                  className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all hover:-translate-y-0.5"
                  style={{ background: "rgba(124,58,237,0.15)", color: "var(--brand-light)" }}
                >
                  Contacteaza pentru activare
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} title="Activeaza automatizare" />
    </div>
  );
}
