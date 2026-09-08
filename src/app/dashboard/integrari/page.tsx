"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";
import { ContactModal, Toast } from "../contact-modal";

const initialIntegrations = [
  { id: 1, name: "Google Calendar", description: "Sincronizare bidirectionala a programarilor cu Google Calendar", category: "Calendar", status: "conectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="17" rx="2" stroke="#4285f4" strokeWidth="1.5" /><path d="M3 9h18M8 2v4M16 2v4" stroke="#4285f4" strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="15" r="2" fill="#4285f4" /></svg> },
  { id: 2, name: "WhatsApp Business", description: "Primire si trimitere mesaje WhatsApp automat prin Meta Cloud API", category: "Mesagerie", status: "conectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 00-8.6 15l-1.3 4.3 4.4-1.3A10 10 0 1012 2z" stroke="#25d366" strokeWidth="1.5" /><path d="M9 10c.3-1 1-1.5 1.5-1.5s1 .5 1 1-.5 1.5-1.5 2v1M10.5 14.5h.01" stroke="#25d366" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { id: 3, name: "Vapi.ai", description: "Agent vocal AI pentru preluarea si initierea apelurilor telefonice", category: "Voce", status: "conectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M8 6v12M16 6v12M4 10v4M20 10v4" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { id: 4, name: "Google Business Profile", description: "Raspunsuri automate la recenzii Google", category: "Recenzii", status: "conectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3-1.1-6.5L.4 8.8l6.5-.9L12 2z" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" /></svg> },
  { id: 5, name: "Stripe", description: "Procesare plati online si gestionare abonamente", category: "Plati", status: "neconectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke="#635bff" strokeWidth="1.5" /><path d="M2 10h20" stroke="#635bff" strokeWidth="1.5" /><path d="M6 15h4" stroke="#635bff" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { id: 6, name: "SmartBill", description: "Facturare automata la finalizarea serviciilor", category: "Facturare", status: "neconectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="2" width="16" height="20" rx="2" stroke="#22c55e" strokeWidth="1.5" /><path d="M8 7h8M8 11h8M8 15h4" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { id: 7, name: "Twilio", description: "Trimitere SMS-uri de confirmare si notificari", category: "SMS", status: "conectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#f22f46" strokeWidth="1.5" /><circle cx="9" cy="9" r="1.5" fill="#f22f46" /><circle cx="15" cy="9" r="1.5" fill="#f22f46" /><circle cx="9" cy="15" r="1.5" fill="#f22f46" /><circle cx="15" cy="15" r="1.5" fill="#f22f46" /></svg> },
  { id: 8, name: "Slack", description: "Notificari in timp real in canalul echipei", category: "Notificari", status: "neconectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 10a2 2 0 110-4h4v4H6zM14 6a2 2 0 114 0v4h-4V6zM18 14a2 2 0 110 4h-4v-4h4zM10 18a2 2 0 11-4 0v-4h4v4z" stroke="#e01e5a" strokeWidth="1.5" /></svg> },
  { id: 9, name: "Zapier", description: "Conectare cu 5000+ aplicatii prin workflow-uri automate", category: "Automatizare", status: "neconectat" as const, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6" stroke="#ff4a00" strokeWidth="1.5" strokeLinecap="round" /></svg> },
];

export default function IntegrariPage() {
  const [demo, setDemo] = useState(false);
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTitle, setContactTitle] = useState("");
  const [toast, setToast] = useState("");
  const [configModal, setConfigModal] = useState<number | null>(null);
  const [disconnectConfirm, setDisconnectConfirm] = useState<number | null>(null);
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? integrations : [];
  const connected = data.filter((i) => i.status === "conectat");
  const available = data.filter((i) => i.status === "neconectat");
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const disconnect = (id: number) => {
    const item = integrations.find((i) => i.id === id);
    setIntegrations((prev) => prev.map((i) => i.id === id ? { ...i, status: "neconectat" as const } : i));
    setDisconnectConfirm(null);
    showToast(`${item?.name} deconectata`);
  };

  const connect = (id: number) => {
    setContactTitle(`Conectare ${integrations.find((i) => i.id === id)?.name}`);
    setContactOpen(true);
  };

  const activeConfig = configModal !== null ? integrations.find((i) => i.id === configModal) : null;

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Integrari</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>Conecteaza receptionerul AI cu instrumentele tale preferate.</p>
      </div>

      {/* Config modal */}
      {configModal !== null && activeConfig && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setConfigModal(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative rounded-2xl p-6 w-full max-w-md" style={{ background: "var(--surface)", border: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
            <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white mb-1">Configurare {activeConfig.name}</h3>
            <p className="text-xs mb-5" style={{ color: "var(--text-dim)" }}>{activeConfig.description}</p>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>API Key</label>
                <input type="password" defaultValue="sk-xxxx-xxxx-xxxx" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Webhook URL</label>
                <input type="text" defaultValue="https://api.recepta.ro/webhook/..." className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-white">Status</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>Conectat</span>
              </div>
            </div>
            <div className="flex gap-2 mt-5 justify-end">
              <button onClick={() => setConfigModal(null)} className="text-xs px-4 py-2 rounded-lg font-medium" style={{ color: "var(--text-dim)" }}>Inchide</button>
              <button onClick={() => { setConfigModal(null); showToast("Configuratie salvata"); }} className="text-xs px-4 py-2 rounded-lg font-medium text-white" style={{ background: "var(--brand)" }}>Salveaza</button>
            </div>
          </div>
        </div>
      )}

      {/* Disconnect confirm */}
      {disconnectConfirm !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setDisconnectConfirm(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative rounded-2xl p-6 w-full max-w-sm" style={{ background: "var(--surface)", border: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-white mb-2">Deconecteaza {integrations.find((i) => i.id === disconnectConfirm)?.name}?</h3>
            <p className="text-sm mb-4" style={{ color: "var(--text-dim)" }}>Integrarea va fi dezactivata si datele nu vor mai fi sincronizate.</p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setDisconnectConfirm(null)} className="text-xs px-4 py-2 rounded-lg font-medium" style={{ color: "var(--text-dim)" }}>Anuleaza</button>
              <button onClick={() => disconnect(disconnectConfirm)} className="text-xs px-4 py-2 rounded-lg font-medium text-white" style={{ background: "#f87171" }}>Deconecteaza</button>
            </div>
          </div>
        </div>
      )}

      {/* Connected */}
      {connected.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-white mb-3">Conectate ({connected.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {connected.map((i) => (
              <div key={i.id} className="rounded-xl p-5 flex flex-col gap-3" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.04)" }}>{i.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{i.name}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>Conectat</span>
                  </div>
                </div>
                <p className="text-xs" style={{ color: "var(--text-dim)" }}>{i.description}</p>
                <div className="flex items-center gap-2 mt-auto">
                  <button onClick={() => setConfigModal(i.id)} className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-[rgba(255,255,255,0.08)]" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-dim)" }}>Configureaza</button>
                  <button onClick={() => setDisconnectConfirm(i.id)} className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-[rgba(248,113,113,0.1)]" style={{ color: "#f87171" }}>Deconecteaza</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available */}
      {available.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-white mb-3">Disponibile ({available.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {available.map((i) => (
              <div key={i.id} className="rounded-xl p-5 flex flex-col gap-3" style={{ background: "var(--surface)", border: "1px solid var(--border)", opacity: 0.7 }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.04)" }}>{i.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{i.name}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-xdim)" }}>Neconectat</span>
                  </div>
                </div>
                <p className="text-xs" style={{ color: "var(--text-dim)" }}>{i.description}</p>
                <button onClick={() => connect(i.id)} className="mt-auto text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-[rgba(124,58,237,0.2)] self-start" style={{ background: "rgba(124,58,237,0.15)", color: "var(--brand-light)" }}>Conecteaza</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.length === 0 && (
        <div className="rounded-xl px-5 py-16 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu exista integrari disponibile.</p>
        </div>
      )}

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} title={contactTitle} />
      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
