"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CalendarCheck, Check, Phone } from "lucide-react";
import { VERTICALS } from "./verticals";
import { VERTICAL_SCENES } from "./verticalScenes";

const ACCENT = VERTICAL_SCENES.clinici.accent;
const SCRIPT = VERTICALS.clinici.script;
const line = (i: number) => {
  const s = SCRIPT[i];
  return "text2" in s ? `${s.text} ${s.text2}` : s.text;
};

/** The call, as the beats of one loop: ms from the start when each appears. */
const BEATS = [0, 1400, 2900, 4200, 5200, 6300];
const LOOP = 10000;
const LAST = BEATS.length - 1;

const BUBBLES = [
  { side: "user", text: line(1), at: 1 },
  { side: "ai", text: line(2), at: 2 },
  { side: "user", text: line(3), at: 3 },
] as const;

const SLOTS = [
  { time: "08:00", busy: "Control" },
  { time: "08:30", busy: null },
  { time: "09:00", busy: "Detartraj" },
];

/**
 * The clinic hero's visual, in place of the floating 3D props (29 Oct, his
 * ask: the tooth, cross and mirror looked dated). One evening call played as
 * a loop, from the same script as the rest of the clinic page: the call comes
 * in, the AI hears it is urgent, offers 08:30, the slot fills, the WhatsApp
 * confirmation goes out. Same card family as the home page's ChannelFlow.
 */
export default function ClinicLive() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const seen = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    seen.observe(node);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const play = () => {
      if (still) {
        timers.push(window.setTimeout(() => setStep(LAST), 0));
        return;
      }
      BEATS.forEach((ms, i) => timers.push(window.setTimeout(() => setStep(i), ms)));
      timers.push(window.setTimeout(play, LOOP));
    };
    play();
    return () => timers.forEach(clearTimeout);
  }, [live]);

  const shown = (n: number) =>
    `transition-all duration-500 ease-out ${
      step >= n ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
    }`;
  const booked = step >= 4;

  return (
    <div
      ref={root}
      className="clinic-live relative w-full max-w-[400px] overflow-hidden rounded-2xl border p-5"
      style={
        {
          "--accent": ACCENT,
          borderColor: "var(--border)",
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(94,234,212,0.08), transparent 70%), rgba(14,14,16,0.92)",
        } as React.CSSProperties
      }
    >
      <div className="flow-grid pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative flex flex-col gap-3">
        {/* who is answering */}
        <div className="flex items-center gap-2 text-[12px] text-[var(--text-dim)]">
          <span className="clinic-dot" aria-hidden />
          Recepționer AI, {VERTICALS.clinici.business}
        </div>

        {/* the call */}
        <div className="flow-card flex items-center gap-3 rounded-xl border px-3.5 py-3">
          <span className="clinic-call" data-ringing={step === 0 || undefined}>
            <Phone size={16} strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-[family-name:var(--font-bricolage)] text-[14.5px] font-semibold text-white">
                Apel primit, 21:40
              </span>
              <span
                className={`${shown(1)} inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium`}
                style={{ color: "#fca5a5", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.28)" }}
              >
                <AlertTriangle size={11} strokeWidth={2.2} />
                Urgență recunoscută
              </span>
            </div>
            <div className="mt-1 flex h-3 items-end gap-[3px]" aria-hidden>
              {Array.from({ length: 22 }, (_, i) => (
                <span
                  key={i}
                  className="clinic-bar"
                  style={
                    {
                      "--lo": "2px",
                      "--hi": `${4 + ((i * 7) % 9)}px`,
                      animationDelay: `${(i % 6) * 0.11}s`,
                      animationPlayState: step >= 1 && step < LAST ? "running" : "paused",
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* what is said */}
        <div className="flex flex-col gap-2">
          {BUBBLES.map((b) => (
            <div
              key={b.text}
              className={`${shown(b.at)} max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
                b.side === "ai" ? "rounded-tl-md text-white" : "rounded-tl-md text-[#D4D4D8]"
              }`}
              style={
                b.side === "ai"
                  ? { background: "rgba(94,234,212,0.1)", border: "1px solid rgba(94,234,212,0.25)" }
                  : { background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)" }
              }
            >
              <span className="mb-0.5 block text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-xdim)]">
                {b.side === "ai" ? "Recepționer AI" : "Pacient"}
              </span>
              {b.text}
            </div>
          ))}
        </div>

        {/* the diary */}
        <div className="flow-card rounded-xl border px-3.5 py-3">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-[var(--text-dim)]">
            <CalendarCheck size={14} strokeWidth={2} />
            Agenda de mâine
          </div>
          <div className="flex flex-col gap-1.5">
            {SLOTS.map((s) => {
              const isNew = s.busy === null;
              return (
                <div
                  key={s.time}
                  className="flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-all duration-500"
                  style={
                    isNew && booked
                      ? { background: "rgba(94,234,212,0.12)", boxShadow: "inset 0 0 0 1px rgba(94,234,212,0.45)" }
                      : { background: "rgba(255,255,255,0.03)" }
                  }
                >
                  <span className="w-11 font-medium tabular-nums text-white">{s.time}</span>
                  <span style={{ color: isNew && booked ? ACCENT : "var(--text-xdim)" }}>
                    {isNew ? (booked ? "Urgență, durere de măsea" : "Liber") : s.busy}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* the confirmation */}
        <div
          className={`${shown(5)} flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] text-white`}
          style={{ borderColor: "rgba(34,197,94,0.3)", background: "rgba(10,25,16,0.9)" }}
        >
          <Check size={15} strokeWidth={2.25} className="shrink-0 text-[var(--emerald)]" />
          Confirmare trimisă pe WhatsApp
        </div>
      </div>
    </div>
  );
}
