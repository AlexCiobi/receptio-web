"use client";

import { useState } from "react";
import { ContactModal, Toast } from "../contact-modal";

export default function SetariPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [saved, setSaved] = useState(false);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const handleSave = () => {
    setSaved(true);
    showToast("Modificarile au fost salvate");
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[800px] mx-auto">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Setari</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>Configurati receptionerul AI pentru afacerea dumneavoastra.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Business info */}
        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Informatii firma</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Numele firmei", value: "Clinica DentPlus" },
              { label: "Domeniu", value: "Clinica dentara" },
              { label: "Telefon", value: "+40 21 345 6789" },
              { label: "Email", value: "contact@dentplus.ro" },
              { label: "Adresa", value: "Str. Victoriei 45, Bucuresti" },
              { label: "Website", value: "www.dentplus.ro" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>{f.label}</label>
                <input type="text" defaultValue={f.value} className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none transition-all duration-200 focus:ring-1 focus:ring-[rgba(124,58,237,0.5)]" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
              </div>
            ))}
          </div>
        </section>

        {/* Working hours */}
        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Program de lucru</h2>
          <div className="flex flex-col gap-3">
            {[
              { day: "Luni - Vineri", from: "08:00", to: "20:00" },
              { day: "Sambata", from: "09:00", to: "14:00" },
              { day: "Duminica", from: "", to: "" },
            ].map((s) => (
              <div key={s.day} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="text-sm text-white">{s.day}</span>
                {s.from ? (
                  <div className="flex items-center gap-2">
                    <input type="time" defaultValue={s.from} className="px-2 py-1 rounded-lg text-xs text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
                    <span className="text-xs" style={{ color: "var(--text-dim)" }}>-</span>
                    <input type="time" defaultValue={s.to} className="px-2 py-1 rounded-lg text-xs text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
                  </div>
                ) : (
                  <span className="text-sm" style={{ color: "#f87171" }}>Inchis</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Voice settings */}
        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Configurare voce</h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Limba principala</label>
              <select defaultValue="ro" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                <option value="ro">Romana</option>
                <option value="en">Engleza</option>
                <option value="auto">Autodetectare</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Tonul conversatiei</label>
              <select defaultValue="professional" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                <option value="professional">Profesional</option>
                <option value="friendly">Prietenos</option>
                <option value="formal">Formal</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Mesaj de intampinare</label>
              <textarea rows={3} defaultValue="Buna ziua, ati sunat la Clinica DentPlus. Cu ce va pot ajuta?" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
            </div>
          </div>
        </section>

        {/* Escalation */}
        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Escaladare</h2>
          <p className="text-xs mb-4" style={{ color: "var(--text-dim)" }}>Cand receptionerul AI nu poate rezolva o solicitare, transfera apelul sau trimite o notificare.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Numar de transfer</label>
              <input type="text" defaultValue="+40 721 000 111" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Email notificari</label>
              <input type="email" defaultValue="manager@dentplus.ro" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
            </div>
          </div>
        </section>

        {/* Plan info */}
        <section className="rounded-xl p-6" style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.08), transparent)", border: "1px solid rgba(124,58,237,0.2)" }}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-1">Pachetul Business</h2>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>Voice + WhatsApp + Chat + Recenzii + Email</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-xdim)" }}>Urmatoarea factura: 1 iulie 2026</p>
            </div>
            <button
              onClick={() => setContactOpen(true)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)", color: "var(--brand-light)" }}
            >
              Schimba pachetul
            </button>
          </div>
        </section>

        {/* Save */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: saved ? "#22c55e" : "linear-gradient(135deg, var(--brand), var(--brand-dark))",
              boxShadow: saved ? "0 0 20px rgba(34,197,94,0.3)" : "0 0 20px rgba(124,58,237,0.3)",
            }}
          >
            {saved ? "Salvat!" : "Salveaza modificarile"}
          </button>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} title="Schimba pachetul" />
      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
