"use client";

import { useState } from "react";
import { ContactModal, Toast } from "../contact-modal";

export type Integration = {
  id: string;
  name: string;
  description: string;
  category: string;
  connected: boolean;
  detail: string | null;
  whenMissing: string;
};

export function IntegrariClient({
  integrations,
  widgetKey,
  apiUrl,
}: {
  integrations: Integration[];
  widgetKey: string;
  apiUrl: string;
}) {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTitle, setContactTitle] = useState("");
  const [toast, setToast] = useState("");

  const snippet = `<script src="${apiUrl}/widget/embed.js" data-receptio-key="${widgetKey}" async></script>`;

  const connected = integrations.filter((i) => i.connected);
  const missing = integrations.filter((i) => !i.connected);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      showToast("Codul a fost copiat");
    } catch {
      showToast("Selectați codul și copiați-l manual");
    }
  };

  const requestSetup = (name: string) => {
    setContactTitle(`Conectare ${name}`);
    setContactOpen(true);
  };

  const card = (i: Integration) => (
    <div
      key={i.id}
      className="rounded-xl p-5 flex flex-col gap-3"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-white">{i.name}</p>
          <p className="text-[10px] mt-0.5" style={{ color: "var(--text-xdim)" }}>{i.category}</p>
        </div>
        <span
          className="text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
          style={{
            background: i.connected ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
            color: i.connected ? "#22c55e" : "var(--text-xdim)",
          }}
        >
          {i.connected ? "Conectat" : "Neconectat"}
        </span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "var(--text-dim)" }}>{i.description}</p>
      {i.connected && i.detail ? (
        <p className="text-[11px] font-mono truncate" style={{ color: "var(--text-xdim)" }}>{i.detail}</p>
      ) : null}
      {!i.connected ? (
        <>
          <p className="text-[11px]" style={{ color: "#f59e0b" }}>{i.whenMissing}</p>
          <button
            onClick={() => requestSetup(i.name)}
            className="mt-auto text-xs px-3 py-1.5 rounded-lg font-medium self-start transition-colors hover:bg-[rgba(255,255,255,0.12)]"
            style={{ background: "rgba(255,255,255,0.09)", color: "var(--brand-light)" }}
          >
            Cere configurarea
          </button>
        </>
      ) : null}
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Integrări</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Canalele prin care ajung clienții la recepționer și unde ajung programările.
        </p>
      </div>

      {connected.length > 0 ? (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-white mb-3">Conectate ({connected.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{connected.map(card)}</div>
        </div>
      ) : null}

      {missing.length > 0 ? (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-white mb-3">De configurat ({missing.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{missing.map(card)}</div>
        </div>
      ) : null}

      {/* The one integration a client can finish alone — once there is a host. */}
      {apiUrl ? (
      <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <h2 className="text-sm font-semibold text-white">Instalarea chatului pe site</h2>
        <p className="text-xs mt-1 mb-3" style={{ color: "var(--text-dim)" }}>
          Adăugați linia de mai jos înainte de <code>&lt;/body&gt;</code>. Nu trebuie schimbat nimic altceva.
        </p>
        <div
          className="rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto"
          style={{ background: "rgba(0,0,0,0.25)", border: "1px solid var(--border)", color: "var(--text-dim)" }}
        >
          {snippet}
        </div>
        <button
          onClick={copySnippet}
          className="mt-3 text-xs px-3 py-1.5 rounded-lg font-medium text-white"
          style={{ background: "var(--brand)" }}
        >
          Copiază codul
        </button>
      </div>
      ) : null}

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} title={contactTitle} />
      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
