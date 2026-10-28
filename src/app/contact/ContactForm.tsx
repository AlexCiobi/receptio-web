"use client";

import { useState, FormEvent } from "react";

const inputClass =
  "w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border)] rounded-xl px-4 py-3 text-white placeholder-[var(--text-xdim)] focus:border-[var(--brand)] focus:outline-none transition";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate async send — replace with real API call when ready
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className="flex flex-col items-start gap-4 p-8 rounded-2xl h-full"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.2)",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M4.5 11.5l4.5 4.5 8.5-9"
              stroke="var(--emerald)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white">
          Mesaj trimis!
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
          Mulțumim că ne-ai contactat. Îți vom răspunde în cel mult 24 de ore lucrătoare.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-8 rounded-2xl"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--text-xdim)" }}>
          Nume
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="Numele tău"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--text-xdim)" }}>
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="adresa@ta.ro"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--text-xdim)" }}>
          Mesaj
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Scrie mesajul tău aici..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[color:var(--on-brand)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 mt-1"
        style={{
          background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
          boxShadow: "0 0 24px rgba(255,255,255,0.18)",
        }}
      >
        {loading ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <path d="M8 2a6 6 0 016 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Se trimite...
          </>
        ) : (
          <>
            Trimite mesaj
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
