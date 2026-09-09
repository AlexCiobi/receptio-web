"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  deleteFaq,
  deleteService,
  saveGreeting,
  saveHours,
  upsertFaq,
  upsertService,
  type ActionResult,
} from "./actions";

type Service = {
  id: string;
  name: string;
  description: string | null;
  duration_min: number | null;
  price_display: string | null;
};
type Faq = { id: string; question: string; answer: string; category: string | null };

const DAYS = ["Luni-Vineri", "Sâmbătă", "Duminică"];

export default function KnowledgeEditor({
  businessName,
  greeting: initialGreeting,
  escalationSla: initialSla,
  hours: initialHours,
  updatedAt,
  services,
  faqs,
}: {
  businessName: string;
  greeting: string;
  escalationSla: string;
  hours: Record<string, string>;
  updatedAt: string | null;
  services: Service[];
  faqs: Faq[];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [toast, setToast] = useState<{ text: string; bad?: boolean } | null>(null);

  const run = (fn: () => Promise<ActionResult>, okText: string) =>
    start(async () => {
      const res = await fn();
      setToast(
        res.ok ? { text: okText } : { text: res.error ?? "Eroare", bad: true },
      );
      if (res.ok) router.refresh();
      setTimeout(() => setToast(null), 3000);
    });

  return (
    <div className="pb-16">
      <header className="mb-8">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-semibold">
          Ce știe recepționerul
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--text-dim)" }}>
          {businessName}. Tot ce salvezi aici e folosit imediat la următorul apel
          sau mesaj. Recepționerul nu inventează nimic în afara acestor date.
        </p>
        {updatedAt && (
          <p className="mt-1 text-xs" style={{ color: "var(--text-xdim)" }}>
            Ultima modificare:{" "}
            {new Date(updatedAt).toLocaleString("ro-RO", {
              dateStyle: "short",
              timeStyle: "short",
            })}
          </p>
        )}
      </header>

      <Section title="Program" hint="Recepționerul nu propune ore în afara acestui program.">
        <HoursForm
          initial={initialHours}
          disabled={pending}
          onSave={(h) => run(() => saveHours(h), "Program salvat")}
        />
      </Section>

      <Section title="Salut și escaladare" hint="Primele cuvinte pe care le aude clientul.">
        <GreetingForm
          greeting={initialGreeting}
          sla={initialSla}
          disabled={pending}
          onSave={(g, s) => run(() => saveGreeting(g, s), "Salut salvat")}
        />
      </Section>

      <Section title="Servicii" hint="Prețurile de aici sunt cele pe care le spune la telefon.">
        <ServiceList
          services={services}
          disabled={pending}
          onSave={(s) => run(() => upsertService(s), "Serviciu salvat")}
          onDelete={(id) => run(() => deleteService(id), "Serviciu șters")}
        />
      </Section>

      <Section title="Întrebări frecvente" hint="Răspunsuri gata scrise, folosite cuvânt cu cuvânt.">
        <FaqList
          faqs={faqs}
          disabled={pending}
          onSave={(f) => run(() => upsertFaq(f), "Întrebare salvată")}
          onDelete={(id) => run(() => deleteFaq(id), "Întrebare ștearsă")}
        />
      </Section>

      {toast && (
        <div
          className="fixed bottom-6 right-6 z-50 rounded-xl px-5 py-3 text-sm"
          style={{
            background: toast.bad ? "rgba(248,113,113,0.14)" : "rgba(34,197,94,0.14)",
            border: `1px solid ${toast.bad ? "rgba(248,113,113,0.4)" : "rgba(34,197,94,0.4)"}`,
            color: toast.bad ? "#f87171" : "#22c55e",
          }}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------- bits */

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="mb-6 rounded-2xl border p-6"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <h2 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold">
        {title}
      </h2>
      <p className="mt-1 mb-5 text-[13px]" style={{ color: "var(--text-dim)" }}>
        {hint}
      </p>
      {children}
    </section>
  );
}

const input =
  "w-full rounded-lg px-3.5 py-2.5 text-sm text-white outline-none bg-[rgba(255,255,255,0.04)] border border-[var(--border)] focus:border-[var(--border-hover)]";
const button =
  "rounded-full bg-[var(--brand)] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-transform hover:scale-[1.03] disabled:opacity-50";
const ghost =
  "rounded-full border border-[var(--border)] px-4 py-2 text-[13px] text-[var(--text-dim)] hover:text-white disabled:opacity-50";

function HoursForm({
  initial,
  disabled,
  onSave,
}: {
  initial: Record<string, string>;
  disabled: boolean;
  onSave: (h: Record<string, string>) => void;
}) {
  const [hours, setHours] = useState<Record<string, string>>(() => {
    const base: Record<string, string> = {};
    DAYS.forEach((d) => (base[d] = initial[d] ?? ""));
    return { ...initial, ...base };
  });

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {DAYS.map((day) => (
          <label key={day} className="block">
            <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
              {day}
            </span>
            <input
              className={input}
              value={hours[day] ?? ""}
              placeholder="09:00-19:00 sau închis"
              onChange={(e) => setHours({ ...hours, [day]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <button className={`${button} mt-4`} disabled={disabled} onClick={() => onSave(hours)}>
        Salvează programul
      </button>
    </div>
  );
}

function GreetingForm({
  greeting,
  sla,
  disabled,
  onSave,
}: {
  greeting: string;
  sla: string;
  disabled: boolean;
  onSave: (g: string, s: string) => void;
}) {
  const [g, setG] = useState(greeting);
  const [s, setS] = useState(sla);

  return (
    <div className="grid gap-3">
      <label className="block">
        <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
          Salut
        </span>
        <input className={input} value={g} onChange={(e) => setG(e.target.value)} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
          Ce spune când preia un om
        </span>
        <input
          className={input}
          value={s}
          placeholder="revenim în 10-15 minute"
          onChange={(e) => setS(e.target.value)}
        />
      </label>
      <div>
        <button className={button} disabled={disabled} onClick={() => onSave(g, s)}>
          Salvează
        </button>
      </div>
    </div>
  );
}

function ServiceList({
  services,
  disabled,
  onSave,
  onDelete,
}: {
  services: Service[];
  disabled: boolean;
  onSave: (s: {
    id?: string;
    name: string;
    description?: string;
    duration_min?: number | null;
    price_display?: string;
  }) => void;
  onDelete: (id: string) => void;
}) {
  const [draft, setDraft] = useState({ name: "", price: "", minutes: "" });

  return (
    <div>
      <div className="mb-4 grid gap-2">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex flex-wrap items-center gap-3 rounded-xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
          >
            <span className="flex-1 min-w-[140px] text-sm">{s.name}</span>
            <span className="text-sm" style={{ color: "var(--text-dim)" }}>
              {s.duration_min ? `${s.duration_min} min` : "—"}
            </span>
            <span className="text-sm" style={{ color: "var(--brand-light)" }}>
              {s.price_display ?? "—"}
            </span>
            <button className={ghost} disabled={disabled} onClick={() => onDelete(s.id)}>
              Șterge
            </button>
          </div>
        ))}
        {services.length === 0 && (
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>
            Niciun serviciu încă. Adaugă primul mai jos.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <label className="flex-1 min-w-[180px]">
          <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
            Serviciu
          </span>
          <input
            className={input}
            value={draft.name}
            placeholder="Consultație"
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        </label>
        <label className="w-28">
          <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
            Minute
          </span>
          <input
            className={input}
            value={draft.minutes}
            inputMode="numeric"
            placeholder="30"
            onChange={(e) => setDraft({ ...draft, minutes: e.target.value })}
          />
        </label>
        <label className="w-36">
          <span className="mb-1.5 block text-xs" style={{ color: "var(--text-dim)" }}>
            Preț
          </span>
          <input
            className={input}
            value={draft.price}
            placeholder="200 RON"
            onChange={(e) => setDraft({ ...draft, price: e.target.value })}
          />
        </label>
        <button
          className={button}
          disabled={disabled || !draft.name.trim()}
          onClick={() => {
            onSave({
              name: draft.name,
              price_display: draft.price,
              duration_min: draft.minutes ? Number(draft.minutes) : null,
            });
            setDraft({ name: "", price: "", minutes: "" });
          }}
        >
          Adaugă
        </button>
      </div>
    </div>
  );
}

function FaqList({
  faqs,
  disabled,
  onSave,
  onDelete,
}: {
  faqs: Faq[];
  disabled: boolean;
  onSave: (f: { question: string; answer: string }) => void;
  onDelete: (id: string) => void;
}) {
  const [draft, setDraft] = useState({ q: "", a: "" });

  return (
    <div>
      <div className="mb-4 grid gap-2">
        {faqs.map((f) => (
          <div
            key={f.id}
            className="rounded-xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm">{f.question}</p>
                <p className="mt-1 text-[13px]" style={{ color: "var(--text-dim)" }}>
                  {f.answer}
                </p>
              </div>
              <button className={ghost} disabled={disabled} onClick={() => onDelete(f.id)}>
                Șterge
              </button>
            </div>
          </div>
        ))}
        {faqs.length === 0 && (
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>
            Nicio întrebare încă.
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <input
          className={input}
          value={draft.q}
          placeholder="Întrebare, ex. Acceptați plata cu cardul?"
          onChange={(e) => setDraft({ ...draft, q: e.target.value })}
        />
        <input
          className={input}
          value={draft.a}
          placeholder="Răspuns, ex. Da, acceptăm card și numerar."
          onChange={(e) => setDraft({ ...draft, a: e.target.value })}
        />
        <div>
          <button
            className={button}
            disabled={disabled || !draft.q.trim() || !draft.a.trim()}
            onClick={() => {
              onSave({ question: draft.q, answer: draft.a });
              setDraft({ q: "", a: "" });
            }}
          >
            Adaugă
          </button>
        </div>
      </div>
    </div>
  );
}
