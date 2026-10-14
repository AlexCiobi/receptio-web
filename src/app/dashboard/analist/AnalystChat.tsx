"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { readEvents } from "@/lib/dashboard/sse";
import { DataTable } from "./DataTable";
import { ProposalsCard } from "./ProposalsCard";
import type { Message, ProposalsItem, TableItem, Thread, UiItem } from "./types";

const STARTERS = [
  "Care pacienți au venit cu cel puțin 50% mai rar în ultimele 3 luni?",
  "Cum au evoluat programările de la o lună la alta și pe ce canal vin?",
  "La ce ore și în ce zile sună lumea cel mai des? Pierdem apeluri?",
  "Ce servicii se programează cel mai des și la ce medic?",
];

type Event =
  | { type: "thread"; thread_id: string }
  | { type: "step"; text: string }
  | { type: "delta"; text: string }
  | { type: "table"; item: TableItem }
  | { type: "proposals"; item: ProposalsItem }
  | { type: "error"; text: string }
  | { type: "done"; message_id: string };

const md = {
  h1: (p: React.ComponentProps<"h1">) => <h3 className="text-base font-semibold text-white mt-4 mb-1.5" {...p} />,
  h2: (p: React.ComponentProps<"h2">) => <h3 className="text-base font-semibold text-white mt-4 mb-1.5" {...p} />,
  h3: (p: React.ComponentProps<"h3">) => <h4 className="text-sm font-semibold text-white mt-3 mb-1" {...p} />,
  p: (p: React.ComponentProps<"p">) => <p className="my-2 leading-relaxed" {...p} />,
  ul: (p: React.ComponentProps<"ul">) => <ul className="my-2 pl-5 list-disc flex flex-col gap-1" {...p} />,
  ol: (p: React.ComponentProps<"ol">) => <ol className="my-2 pl-5 list-decimal flex flex-col gap-1" {...p} />,
  strong: (p: React.ComponentProps<"strong">) => <strong className="font-semibold text-white" {...p} />,
  a: (p: React.ComponentProps<"a">) => <a className="underline" style={{ color: "var(--brand-light)" }} target="_blank" rel="noopener noreferrer" {...p} />,
  table: (p: React.ComponentProps<"table">) => (
    <div className="overflow-x-auto my-3"><table className="text-[13px] border-collapse" {...p} /></div>
  ),
  th: (p: React.ComponentProps<"th">) => <th className="text-left px-2 py-1 font-medium" style={{ borderBottom: "1px solid var(--border)", color: "var(--text-dim)" }} {...p} />,
  td: (p: React.ComponentProps<"td">) => <td className="px-2 py-1" style={{ borderBottom: "1px solid rgba(167,139,250,0.07)" }} {...p} />,
  code: (p: React.ComponentProps<"code">) => <code className="text-[12px] px-1 rounded" style={{ background: "rgba(255,255,255,0.06)" }} {...p} />,
};

/** The answer, with each `[[tabel:N]]` replaced by its table, where the Analyst put it. */
function Answer({ message, timezone, demo }: { message: Message; timezone: string; demo: boolean }) {
  const tables = new Map(message.ui.filter((u): u is TableItem => u.kind === "table").map((t) => [t.ref, t]));
  const used = new Set<number>();
  const parts = message.text.split(/\[\[tabel:(\d+)\]\]/);
  const out: React.ReactNode[] = [];
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      const table = tables.get(Number(part));
      if (table) {
        used.add(table.ref);
        out.push(<DataTable key={`t${i}`} table={table} timezone={timezone} />);
      }
    } else if (part.trim()) {
      out.push(
        <ReactMarkdown key={`m${i}`} remarkPlugins={[remarkGfm]} components={md}>
          {part}
        </ReactMarkdown>,
      );
    }
  });
  // A table the text forgot to place still belongs to the answer, after it.
  for (const table of tables.values()) {
    if (!used.has(table.ref) && !message.pending) out.push(<DataTable key={`u${table.ref}`} table={table} timezone={timezone} />);
  }
  for (const [k, item] of message.ui.entries()) {
    if (item.kind === "proposals") out.push(<ProposalsCard key={`p${k}`} item={item} demo={demo} />);
  }
  return <>{out}</>;
}

function Steps({ steps, pending }: { steps: string[]; pending: boolean }) {
  if (!steps.length && !pending) return null;
  return (
    <ul className="mb-2 flex flex-col gap-1 text-xs" style={{ color: "var(--text-xdim)" }}>
      {steps.map((s, i) => (
        <li key={i} className="flex items-center gap-2">
          <span style={{ color: pending && i === steps.length - 1 ? "var(--brand-light)" : "#22c55e" }}>
            {pending && i === steps.length - 1 ? "◌" : "✓"}
          </span>
          {s}
        </li>
      ))}
      {pending && !steps.length ? (
        <li className="flex items-center gap-2"><span style={{ color: "var(--brand-light)" }}>◌</span>Mă uit peste date…</li>
      ) : null}
    </ul>
  );
}

function Rating({ message }: { message: Message }) {
  const [rating, setRating] = useState<number | null | undefined>(message.rating);
  if (!message.id || message.pending) return null;
  async function rate(value: 1 | -1) {
    setRating(value);
    await fetch("/api/analist/feedback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message_id: message.id, rating: value }),
    }).catch(() => undefined);
  }
  return (
    <div className="flex gap-1 mt-2">
      {([1, -1] as const).map((v) => (
        <button
          key={v}
          onClick={() => rate(v)}
          className="text-xs px-1.5 py-0.5 rounded"
          style={{ opacity: rating === v ? 1 : 0.45, background: rating === v ? "rgba(255,255,255,0.08)" : "transparent" }}
          title={v === 1 ? "Răspuns util" : "Răspuns slab"}
        >
          {v === 1 ? "👍" : "👎"}
        </button>
      ))}
    </div>
  );
}

export function AnalystChat({ businessName, timezone, demo }: { businessName: string; timezone: string; demo: boolean }) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  const loadThreads = useCallback(async () => {
    const res = await fetch("/api/analist/threads", { cache: "no-store" }).catch(() => null);
    if (res?.ok) setThreads(((await res.json()) as { threads: Thread[] }).threads);
  }, []);

  useEffect(() => {
    let live = true;
    fetch("/api/analist/threads", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<{ threads: Thread[] }>) : null))
      .then((d) => {
        if (live && d) setThreads(d.threads);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  async function open(id: string) {
    if (busy) return;
    setThreadId(id);
    setLoading(true);
    const res = await fetch(`/api/analist/threads/${id}`, { cache: "no-store" }).catch(() => null);
    setLoading(false);
    if (res?.ok) setMessages(((await res.json()) as { messages: Message[] }).messages);
  }

  function fresh() {
    if (busy) return;
    setThreadId(null);
    setMessages([]);
  }

  function patchLast(update: (m: Message) => Message) {
    setMessages((prev) => [...prev.slice(0, -1), update(prev[prev.length - 1])]);
  }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    setMessages((prev) => [
      ...prev,
      { role: "user", text, ui: [] },
      { role: "assistant", text: "", ui: [], steps: [], pending: true },
    ]);
    try {
      const res = await fetch("/api/analist/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: text, thread_id: threadId }),
      });
      if (!res.ok) throw new Error(String(res.status));
      for await (const event of readEvents<Event>(res)) {
        if (event.type === "thread") setThreadId(event.thread_id);
        else if (event.type === "step") patchLast((m) => ({ ...m, steps: [...(m.steps ?? []), event.text] }));
        else if (event.type === "delta") patchLast((m) => ({ ...m, text: m.text + event.text }));
        else if (event.type === "table" || event.type === "proposals") patchLast((m) => ({ ...m, ui: [...m.ui, event.item as UiItem] }));
        else if (event.type === "error") patchLast((m) => ({ ...m, error: event.text }));
        else if (event.type === "done") patchLast((m) => ({ ...m, id: event.message_id, pending: false }));
      }
    } catch {
      patchLast((m) => ({ ...m, error: "Analistul nu a putut răspunde acum. Încearcă din nou peste un minut." }));
    } finally {
      patchLast((m) => ({ ...m, pending: false }));
      setBusy(false);
      loadThreads();
    }
  }

  return (
    <div className="max-w-[1400px] mx-auto flex gap-6 h-[calc(100vh-7rem)] md:h-[calc(100vh-4rem)]">
      {/* Conversations */}
      <aside className="hidden lg:flex flex-col w-[250px] shrink-0">
        <button
          onClick={fresh}
          className="mb-3 text-sm px-3 py-2 rounded-lg font-medium text-white text-left"
          style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)" }}
        >
          + Întrebare nouă
        </button>
        <p className="text-[11px] uppercase tracking-wide mb-2 px-1" style={{ color: "var(--text-xdim)" }}>Discuții</p>
        <div className="flex-1 overflow-y-auto flex flex-col gap-0.5">
          {threads.length === 0 ? (
            <p className="text-xs px-1" style={{ color: "var(--text-xdim)" }}>Încă nicio discuție.</p>
          ) : (
            threads.map((t) => (
              <button
                key={t.id}
                onClick={() => open(t.id)}
                className="text-left text-[13px] px-3 py-2 rounded-lg truncate"
                style={{
                  color: t.id === threadId ? "#fff" : "var(--text-dim)",
                  background: t.id === threadId ? "rgba(124,58,237,0.12)" : "transparent",
                }}
                title={t.title}
              >
                {t.title}
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Chat */}
      <section className="flex-1 min-w-0 flex flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="min-w-0 flex-1 basis-[280px]">
            <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Analist</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-dim)" }}>
              Întreabă orice despre datele {businessName}. Răspunde din programări, apeluri, mesaje și clienți.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {demo ? (
              <span className="text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap" style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}>
                cont demo · date inventate
              </span>
            ) : null}
            {threads.length ? (
              <select
                value={threadId ?? ""}
                onChange={(e) => (e.target.value ? open(e.target.value) : fresh())}
                className="lg:hidden text-xs px-2 py-1.5 rounded-lg bg-transparent max-w-[160px]"
                style={{ border: "1px solid var(--border)", color: "var(--text-dim)" }}
                aria-label="Discuții"
              >
                <option value="">Întrebare nouă</option>
                {threads.map((t) => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
            ) : null}
            {threadId && !threads.length ? (
              <button onClick={fresh} className="lg:hidden text-xs px-3 py-1.5 rounded-lg whitespace-nowrap" style={{ border: "1px solid var(--border)", color: "var(--text-dim)" }}>
                Nouă
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto rounded-xl px-4 md:px-6 py-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {loading ? (
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>Se încarcă discuția…</p>
          ) : messages.length === 0 ? (
            <div className="max-w-[640px] mx-auto pt-8">
              <p className="text-white font-medium">Ce vrei să afli?</p>
              <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
                Analistul caută în datele firmei, face calculele, îți arată tabelele și îți spune ce ar face. Te poate ajuta și să le scrii
                clienților; nimic nu pleacă fără aprobarea ta.
              </p>
              <div className="grid sm:grid-cols-2 gap-2 mt-5">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => ask(s)}
                    className="text-left text-sm px-3.5 py-3 rounded-lg transition-colors hover:bg-[rgba(167,139,250,0.09)]"
                    style={{ border: "1px solid var(--border)", color: "var(--text-dim)" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-[920px] mx-auto flex flex-col gap-5">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="self-end max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm text-white" style={{ background: "rgba(124,58,237,0.25)" }}>
                    {m.text}
                  </div>
                ) : (
                  <div key={i} className="text-sm" style={{ color: "var(--text)" }}>
                    <Steps steps={m.steps ?? []} pending={!!m.pending} />
                    <Answer message={m} timezone={timezone} demo={demo} />
                    {m.error ? <p className="text-sm mt-2" style={{ color: "#f87171" }}>{m.error}</p> : null}
                    <Rating message={m} />
                  </div>
                ),
              )}
              <div ref={bottom} />
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="mt-3 flex gap-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            rows={2}
            placeholder={busy ? "Analistul lucrează…" : "Scrie o întrebare…"}
            disabled={busy}
            className="flex-1 resize-none rounded-xl px-4 py-3 text-sm bg-transparent outline-none disabled:opacity-60"
            style={{ border: "1px solid var(--border)", color: "var(--text)", background: "var(--surface)" }}
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="px-5 rounded-xl text-sm font-medium text-white disabled:opacity-40"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }}
          >
            Trimite
          </button>
        </form>
      </section>
    </div>
  );
}
