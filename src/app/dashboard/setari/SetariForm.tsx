"use client";

import { useState, useTransition } from "react";
import { Toast } from "../contact-modal";
import { saveBusiness } from "./actions";

type Business = {
  name: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  timezone: string;
  escalationPhone: string;
  escalationEmail: string;
};

const TIMEZONES = ["Europe/Bucharest", "Europe/Chisinau", "Europe/London", "UTC"];

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  hint,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue: string;
  type?: string;
  hint?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoCapitalize={type === "email" ? "none" : undefined}
        autoCorrect={type === "email" ? "off" : undefined}
        className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none transition-all duration-200 focus:ring-1 focus:ring-[rgba(255,255,255,0.3)]"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
      />
      {hint ? (
        <p className="text-[11px] mt-1.5" style={{ color: "var(--text-xdim)" }}>{hint}</p>
      ) : null}
    </div>
  );
}

export function SetariForm({
  business,
  account,
}: {
  business: Business;
  account: { displayName: string; username: string; role: string };
}) {
  const [pending, startTransition] = useTransition();
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  const submit = (form: FormData) => {
    setError("");
    startTransition(async () => {
      const result = await saveBusiness(form);
      if (result.ok) {
        setToast("Modificările au fost salvate");
        setTimeout(() => setToast(""), 2500);
      } else {
        setError(result.error ?? "Nu am putut salva.");
      }
    });
  };

  return (
    <div className="max-w-[800px] mx-auto">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Setări</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Datele afacerii și persoana de contact când recepționerul are nevoie de un om.
        </p>
      </div>

      {error ? (
        <div
          className="rounded-lg px-4 py-3 mb-5 text-sm"
          style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171" }}
        >
          {error}
        </div>
      ) : null}

      <form action={submit} className="flex flex-col gap-6">
        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
            Informații firmă
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Numele afacerii" name="name" defaultValue={business.name} />
            <Field label="Telefon" name="phone" defaultValue={business.phone} type="tel" />
            <Field label="Email" name="email" defaultValue={business.email} type="email" />
            <Field label="Website" name="website" defaultValue={business.website} placeholder="https://" />
            <Field label="Adresă" name="address" defaultValue={business.address} />
            <div>
              <label htmlFor="timezone" className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Fus orar
              </label>
              <select
                id="timezone"
                name="timezone"
                defaultValue={business.timezone}
                className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz} style={{ background: "#0A0A0B" }}>
                    {tz}
                  </option>
                ))}
              </select>
              <p className="text-[11px] mt-1.5" style={{ color: "var(--text-xdim)" }}>
                Toate orele din aplicație și din conversații se afișează în acest fus.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-1">
            Escaladare
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--text-dim)" }}>
            Când recepționerul nu poate rezolva o cerere, anunță aici. Lăsați gol și mesajul merge pe numărul afacerii.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Telefon pentru escaladări"
              name="escalation_phone"
              defaultValue={business.escalationPhone}
              type="tel"
              hint="Primește mesajul pe WhatsApp."
            />
            <Field
              label="Email pentru escaladări"
              name="escalation_email"
              defaultValue={business.escalationEmail}
              type="email"
            />
          </div>
        </section>

        {/* Deliberately read-only: these live in the Knowledge Base. */}
        <section
          className="rounded-xl p-6"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.036), transparent)", border: "1px solid rgba(255,255,255,0.09)" }}
        >
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-1">
            Programul, serviciile și modul de a vorbi
          </h2>
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>
            Se editează în Baza de cunoștințe, într-un singur loc, și se aplică imediat pe telefon, pe WhatsApp și în chatul de pe site.
          </p>
          <a
            href="/dashboard/knowledge"
            className="inline-block mt-4 px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.15)", color: "var(--brand-light)" }}
          >
            Deschide Baza de cunoștințe
          </a>
        </section>

        <section className="rounded-xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">Cont</h2>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <span style={{ color: "var(--text-dim)" }}>Nume afișat</span>
              <span className="text-white">{account.displayName}</span>
            </div>
            <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <span style={{ color: "var(--text-dim)" }}>Utilizator</span>
              <span className="text-white">{account.username}</span>
            </div>
            <div className="flex justify-between py-2">
              <span style={{ color: "var(--text-dim)" }}>Rol</span>
              <span className="text-white">{account.role === "owner" ? "Administrator" : "Coleg"}</span>
            </div>
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-[color:var(--on-brand)] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0"
            style={{
              background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
              boxShadow: "0 0 20px rgba(255,255,255,0.18)",
            }}
          >
            {pending ? "Se salvează..." : "Salvează modificările"}
          </button>
        </div>
      </form>

      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
