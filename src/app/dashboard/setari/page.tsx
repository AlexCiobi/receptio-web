"use client";

export default function SetariPage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
          Setări
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Configurați recepționerul AI pentru afacerea dumneavoastră.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Business info */}
        <section
          className="rounded-xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
            Informații firmă
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Numele firmei", value: "Clinica DentPlus" },
              { label: "Domeniu", value: "Clinică dentară" },
              { label: "Telefon", value: "+40 21 345 6789" },
              { label: "Email", value: "contact@dentplus.ro" },
              { label: "Adresă", value: "Str. Victoriei 45, București" },
              { label: "Website", value: "www.dentplus.ro" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                  {f.label}
                </label>
                <input
                  type="text"
                  defaultValue={f.value}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none transition-all duration-200 focus:ring-1"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border)",
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Working hours */}
        <section
          className="rounded-xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
            Program de lucru
          </h2>
          <div className="flex flex-col gap-3">
            {[
              { day: "Luni - Vineri", hours: "08:00 - 20:00" },
              { day: "Sâmbătă", hours: "09:00 - 14:00" },
              { day: "Duminică", hours: "Închis" },
            ].map((s) => (
              <div key={s.day} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="text-sm text-white">{s.day}</span>
                <span className="text-sm" style={{ color: "var(--text-dim)" }}>{s.hours}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Voice settings */}
        <section
          className="rounded-xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
            Configurare voce
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Limba principală
              </label>
              <select
                defaultValue="ro"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              >
                <option value="ro">Română</option>
                <option value="en">Engleză</option>
                <option value="auto">Autodetectare</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Tonul conversației
              </label>
              <select
                defaultValue="professional"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              >
                <option value="professional">Profesional</option>
                <option value="friendly">Prietenos</option>
                <option value="formal">Formal</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Mesaj de întâmpinare
              </label>
              <textarea
                rows={3}
                defaultValue="Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none resize-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              />
            </div>
          </div>
        </section>

        {/* Escalation */}
        <section
          className="rounded-xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
            Escaladare
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--text-dim)" }}>
            Când recepționerul AI nu poate rezolva o solicitare, transferă apelul sau trimite o notificare.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Număr de transfer
              </label>
              <input
                type="text"
                defaultValue="+40 721 000 111"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Email notificări
              </label>
              <input
                type="email"
                defaultValue="manager@dentplus.ro"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              />
            </div>
          </div>
        </section>

        {/* Plan info */}
        <section
          className="rounded-xl p-6"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.08), transparent)",
            border: "1px solid rgba(124,58,237,0.2)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-1">
                Pachetul Business
              </h2>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                Voice + WhatsApp + Chat · 990 RON/lună
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-xdim)" }}>
                Următoarea factură: 1 iulie 2026
              </p>
            </div>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "rgba(124,58,237,0.12)",
                border: "1px solid rgba(124,58,237,0.3)",
                color: "var(--brand-light)",
              }}
            >
              Schimbă pachetul
            </button>
          </div>
        </section>

        {/* Save */}
        <div className="flex justify-end">
          <button
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
              boxShadow: "0 0 20px rgba(124,58,237,0.3)",
            }}
          >
            Salvează modificările
          </button>
        </div>
      </div>
    </div>
  );
}
