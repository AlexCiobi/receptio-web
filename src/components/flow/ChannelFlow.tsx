"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

// Only mount WebGL once the section is near the viewport.
const FlowScene = dynamic(() => import("./FlowScene"), { ssr: false });

const CHANNELS = [
  { label: "Telefon", detail: "Sună la 21:40" },
  { label: "WhatsApp", detail: "„Aveți liber joi?”" },
  { label: "Chat pe site", detail: "Vizitator nou" },
];

const OUTCOMES = [
  "Programare scrisă în calendar",
  "Confirmare trimisă pe WhatsApp",
  "Patronul anunțat dacă e urgent",
];

/**
 * Three channels feeding one core, as a live 3D scene.
 *
 * This replaced a pre-rendered video: a paused video showed a black frame, the
 * text inside it could not be selected or translated, and it could not respond
 * to the pointer. The labels here are real DOM over the canvas, so they stay
 * crisp and readable at any size.
 */
export default function ChannelFlow() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const node = wrap.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "220px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="mb-12 max-w-[52ch]">
          <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-tight tracking-[-0.02em]">
            Telefonul, WhatsApp și chat-ul ajung în același loc
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-dim)]">
            Nu sunt trei roboți diferiți care se contrazic. E un singur creier, cu
            aceleași date despre afacerea ta, indiferent pe unde te caută clientul.
          </p>
        </div>

        <div
          ref={wrap}
          className="relative overflow-hidden rounded-2xl border"
          style={{
            borderColor: "var(--border)",
            // Opaque on purpose: this section has its own 3D moment, and the
            // page-wide teardown running behind it would collide with it.
            background:
              "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(255,255,255,0.096), transparent 70%), #0E0E10",
          }}
        >
          <div className="relative aspect-[4/3] md:aspect-[16/9] w-full md:min-h-[420px]">
            {visible && (
              <div className="absolute inset-0">
                <FlowScene reduced={reduced} />
              </div>
            )}

            {/* Labels are DOM, not textures: crisp, selectable, translatable.
                Percentages match the emitters' world positions (y = +2, 0, -2
                across a 5.14-unit tall frustum). */}
            {/* On a phone the frame is too narrow for labels on both sides of
                the core; they move into a plain list under the scene. */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {CHANNELS.map((c, i) => (
                <div
                  key={c.label}
                  className="absolute left-[9%] max-w-[190px] -translate-y-1/2"
                  style={{ top: `${[12, 50, 88][i]}%` }}
                >
                  <div className="ml-11 font-[family-name:var(--font-bricolage)] text-[16px] font-semibold text-white">
                    {c.label}
                  </div>
                  <div className="ml-11 mt-0.5 text-[13px] text-[var(--text-dim)]">
                    {c.detail}
                  </div>
                </div>
              ))}

              <div className="absolute left-1/2 top-[74%] -translate-x-1/2 text-center">
                <div className="font-[family-name:var(--font-bricolage)] text-[15px] font-semibold text-white">
                  Un singur creier
                </div>
                <div className="mt-0.5 text-[12.5px] text-[var(--text-xdim)]">
                  aceleași date, toate canalele
                </div>
              </div>

              <div className="absolute right-[6%] top-1/2 flex -translate-y-1/2 flex-col items-end gap-3">
                {OUTCOMES.map((row) => (
                  <div
                    key={row}
                    className="flex max-w-[250px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] text-white"
                    style={{
                      borderColor: "rgba(34,197,94,0.24)",
                      background: "rgba(10,25,16,0.9)",
                    }}
                  >
                    <Check size={15} strokeWidth={2.25} className="shrink-0 text-[var(--emerald)]" />
                    {row}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 border-t px-5 py-6 md:hidden" style={{ borderColor: "var(--border)" }}>
            <div className="grid gap-3">
              {CHANNELS.map((c) => (
                <div key={c.label} className="flex items-baseline justify-between gap-3">
                  <span className="font-[family-name:var(--font-bricolage)] text-[15px] font-semibold text-white">
                    {c.label}
                  </span>
                  <span className="text-right text-[13px] text-[var(--text-dim)]">{c.detail}</span>
                </div>
              ))}
            </div>
            <div className="text-center text-[13px] text-[var(--text-xdim)]">
              <span className="font-semibold text-white">Un singur creier</span>, aceleași date, toate canalele
            </div>
            <div className="grid gap-2.5">
              {OUTCOMES.map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] text-white"
                  style={{ borderColor: "rgba(34,197,94,0.24)", background: "rgba(10,25,16,0.9)" }}
                >
                  <Check size={15} strokeWidth={2.25} className="shrink-0 text-[var(--emerald)]" />
                  {row}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
