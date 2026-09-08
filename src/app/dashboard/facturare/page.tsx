"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";
import { ContactModal, Toast } from "../contact-modal";

const currentPlan = {
  name: "Business",
  price: "1.400",
  period: "luna",
  modules: ["Voice AI", "WhatsApp", "Chat pe site", "Recenzii Google", "Email"],
  nextBilling: "1 iul 2026",
  startDate: "1 mai 2026",
};

const invoices = [
  { id: "RCP-2026-003", date: "1 iun 2026", amount: "1.400 RON", status: "platita" as const },
  { id: "RCP-2026-002", date: "1 mai 2026", amount: "1.400 RON", status: "platita" as const },
  { id: "RCP-2026-001", date: "1 apr 2026", amount: "990 RON", status: "platita" as const },
];

const usage = [
  { label: "Apeluri voice", used: 342, limit: 500, unit: "minute" },
  { label: "Mesaje WhatsApp", used: 1240, limit: 2000, unit: "mesaje" },
  { label: "Conversatii chat", used: 87, limit: 500, unit: "sesiuni" },
  { label: "Raspunsuri recenzii", used: 14, limit: 50, unit: "raspunsuri" },
];

export default function FacturarePage() {
  const [demo, setDemo] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTitle, setContactTitle] = useState("");
  const [toast, setToast] = useState("");
  useEffect(() => { setDemo(isDemo()); }, []);

  const showContact = (title: string) => { setContactTitle(title); setContactOpen(true); };
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Facturare</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Planul activ, facturi si utilizare.
        </p>
      </div>

      {/* Current plan */}
      <div className="rounded-xl p-6 mb-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white">Pachet {demo ? currentPlan.name : "---"}</h2>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>Activ</span>
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>
              {demo ? `Activ din ${currentPlan.startDate}. Urmatoarea facturare: ${currentPlan.nextBilling}` : "Niciun plan activ"}
            </p>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-[family-name:var(--font-bricolage)] text-3xl font-bold" style={{ color: "var(--brand-light)" }}>
              {demo ? currentPlan.price : "0"}
            </span>
            <span className="text-sm" style={{ color: "var(--text-dim)" }}>RON/{demo ? currentPlan.period : "luna"}</span>
          </div>
        </div>
        {demo && (
          <div className="flex flex-wrap gap-2">
            {currentPlan.modules.map((m) => (
              <span key={m} className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "rgba(124,58,237,0.1)", color: "var(--brand-light)", border: "1px solid rgba(124,58,237,0.15)" }}>
                {m}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2 mt-5">
          <button onClick={() => showContact("Upgrade plan")} className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:-translate-y-0.5" style={{ background: "var(--brand)", color: "#fff" }}>
            Upgrade plan
          </button>
          <button onClick={() => showContact("Schimba planul")} className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-dim)" }}>
            Schimba planul
          </button>
        </div>
      </div>

      {/* Usage */}
      {demo && (
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Utilizare luna curenta</h2>
          <div className="flex flex-col gap-4">
            {usage.map((u) => {
              const pct = Math.round((u.used / u.limit) * 100);
              return (
                <div key={u.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-white">{u.label}</span>
                    <span className="text-xs" style={{ color: pct > 80 ? "#f59e0b" : "var(--text-dim)" }}>
                      {u.used} / {u.limit} {u.unit} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: pct > 90 ? "#f87171" : pct > 70 ? "#f59e0b" : "var(--brand)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Invoices */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">Istoric facturi</h2>
        </div>
        {demo ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                {["Nr. factura", "Data", "Suma", "Status", ""].map((h) => (
                  <th key={h} className="text-left px-6 py-3 text-xs font-semibold" style={{ color: "var(--text-dim)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b transition-colors hover:bg-[rgba(124,58,237,0.03)]" style={{ borderColor: "var(--border)" }}>
                  <td className="px-6 py-3.5 font-medium text-white">{inv.id}</td>
                  <td className="px-6 py-3.5" style={{ color: "var(--text-dim)" }}>{inv.date}</td>
                  <td className="px-6 py-3.5 font-medium text-white">{inv.amount}</td>
                  <td className="px-6 py-3.5">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>Platita</span>
                  </td>
                  <td className="px-6 py-3.5">
                    <button onClick={() => showToast(`Factura ${inv.id} descarcata`)} className="text-xs font-medium transition-colors hover:underline" style={{ color: "var(--brand-light)" }}>
                      Descarca PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="px-6 py-12 text-center">
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nu exista facturi.</p>
          </div>
        )}
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} title={contactTitle} />
      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
