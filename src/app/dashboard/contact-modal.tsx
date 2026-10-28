"use client";

export function ContactModal({ open, onClose, title }: { open: boolean; onClose: () => void; title?: string }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative rounded-2xl p-6 w-full max-w-md"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-lg hover:bg-[rgba(255,255,255,0.05)]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="var(--text-dim)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="var(--brand-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white">
            {title || "Contactează-ne"}
          </h3>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Pentru modificări de plan, activări de module sau orice altă solicitare, contactează echipa noastră.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href="mailto:contact@receptio.ro"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
            style={{ background: "rgba(255,255,255,0.036)", border: "1px solid rgba(255,255,255,0.09)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.072)" }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="var(--brand-light)" strokeWidth="1.4" />
                <path d="M2 6l8 5 8-5" stroke="var(--brand-light)" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Email</p>
              <p className="text-xs" style={{ color: "var(--brand-light)" }}>contact@receptio.ro</p>
            </div>
          </a>

          <a
            href="tel:+40312345678"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
            style={{ background: "rgba(34,197,94,0.04)", border: "1px solid rgba(34,197,94,0.12)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(34,197,94,0.1)" }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Telefon</p>
              <p className="text-xs" style={{ color: "#22c55e" }}>+40 31 234 5678</p>
            </div>
          </a>

          <a
            href="https://wa.me/40312345678"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
            style={{ background: "rgba(37,211,102,0.04)", border: "1px solid rgba(37,211,102,0.12)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(37,211,102,0.1)" }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 1a9 9 0 00-7.74 13.5L1.1 18.4l3.96-1.15A9 9 0 1010 1z" stroke="#25d366" strokeWidth="1.4" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-white">WhatsApp</p>
              <p className="text-xs" style={{ color: "#25d366" }}>Scrie-ne pe WhatsApp</p>
            </div>
          </a>
        </div>

        <p className="text-[10px] text-center mt-4" style={{ color: "var(--text-xdim)" }}>
          Răspundem în maximum 24 de ore, în zilele lucrătoare.
        </p>
      </div>
    </div>
  );
}

export function Toast({ message, visible }: { message: string; visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] px-4 py-3 rounded-xl text-sm font-medium text-white animate-[fadeIn_0.2s_ease]"
      style={{ background: "rgba(34,197,94,0.9)", boxShadow: "0 4px 20px rgba(34,197,94,0.3)" }}
    >
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {message}
      </div>
    </div>
  );
}
