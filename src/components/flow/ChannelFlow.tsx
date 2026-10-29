"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Globe, MessageCircle, Phone, type LucideIcon } from "lucide-react";

const CHANNELS: { label: string; detail: string; Icon: LucideIcon }[] = [
  { label: "Telefon", detail: "Sună la 21:40", Icon: Phone },
  { label: "WhatsApp", detail: "„Aveți liber joi?”", Icon: MessageCircle },
  { label: "Chat pe site", detail: "Vizitator nou", Icon: Globe },
];

const OUTCOMES = [
  "Programare scrisă în calendar",
  "Confirmare trimisă pe WhatsApp",
  "Patronul anunțat dacă e urgent",
];

/** One message every STEP seconds, the channels taking turns. The keyframes
 *  live in globals.css (.flow-*); their timing comes from these numbers. */
const STEP = 1.5;
const CYCLE = STEP * CHANNELS.length;
/** A message reaches the core 40% into its trip (see flow-in). */
const ARRIVE = CYCLE * 0.4;

type Beams = { width: number; height: number; inputs: string[]; outputs: string[] };
type Point = [number, number];

/** A cubic curve that leaves and enters along the flow's direction. */
function curve([x1, y1]: Point, [x2, y2]: Point, horizontal: boolean) {
  if (horizontal) {
    const dx = (x2 - x1) * 0.55;
    return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
  }
  const dy = (y2 - y1) * 0.55;
  return `M${x1},${y1} C${x1},${y1 + dy} ${x2},${y2 - dy} ${x2},${y2}`;
}

const timing = (delay: number, duration: number): CSSProperties => ({
  animationDuration: `${duration}s`,
  animationDelay: `${delay}s`,
});

/**
 * Three channels feeding one core, then what the core does.
 *
 * Plain DOM and SVG since 29 Oct (it was a WebGL scene of rings and a
 * faceted ball): the channel cards match the outcome cards, the beams are
 * measured from the real cards so they always touch them, and on a phone the
 * whole thing turns vertical instead of shrinking to the core alone.
 */
export default function ChannelFlow() {
  const root = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const coreCol = useRef<HTMLDivElement>(null);
  const outList = useRef<HTMLDivElement>(null);
  const inputs = useRef<(HTMLDivElement | null)[]>([]);
  const outputs = useRef<(HTMLDivElement | null)[]>([]);
  const [beams, setBeams] = useState<Beams | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    const measure = () => {
      const box = node.getBoundingClientRect();
      const c = core.current?.getBoundingClientRect();
      const list = outList.current?.getBoundingClientRect();
      const col = coreCol.current?.getBoundingClientRect();
      if (!c || !list || !col) return;
      const horizontal = box.width >= 720;
      const at = (r: DOMRect, fx: number, fy: number): Point => [
        r.left - box.left + r.width * fx,
        r.top - box.top + r.height * fy,
      ];
      const spread = (i: number) => (i - 1) * (horizontal ? 0.16 : 0.22);

      const ins = inputs.current.map((el, i) => {
        if (!el) return "";
        const r = el.getBoundingClientRect();
        return horizontal
          ? curve(at(r, 1, 0.5), at(c, 0, 0.5 + spread(i)), true)
          : curve(at(r, 0.5, 1), at(c, 0.5 + spread(i), 0), false);
      });

      const outs = outputs.current.map((el, i) => {
        if (!el) return "";
        const r = el.getBoundingClientRect();
        return horizontal
          ? curve(at(c, 1, 0.5 + spread(i)), at(r, 0, 0.5), true)
          : // under the caption, so the wires do not cross it
            curve(at(col, 0.5 + spread(i) * 0.4, 1), at(list, 0.5 + spread(i) * 0.6, 0), false);
      });

      setBeams({ width: box.width, height: box.height, inputs: ins, outputs: outs });
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(node);

    // Animations run only while the section is on screen.
    const seen = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: "120px",
    });
    seen.observe(node);

    return () => {
      resize.disconnect();
      seen.disconnect();
    };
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
          ref={root}
          className={`flow-box relative overflow-hidden rounded-2xl border ${live ? "is-live" : ""}`}
          style={{
            borderColor: "var(--border)",
            background:
              "radial-gradient(ellipse 45% 55% at 50% 50%, rgba(255,255,255,0.07), transparent 70%), #0E0E10",
          }}
        >
          <div className="flow-grid pointer-events-none absolute inset-0" aria-hidden />

          {beams && (
            <svg
              className="pointer-events-none absolute inset-0"
              width={beams.width}
              height={beams.height}
              aria-hidden
            >
              {beams.inputs.map((d, i) => (
                <g key={`in${i}`}>
                  <path d={d} className="flow-wire" />
                  <path d={d} pathLength={100} className="flow-pulse flow-in" style={timing(i * STEP, CYCLE)} />
                </g>
              ))}
              {beams.outputs.map((d, i) => (
                <g key={`out${i}`}>
                  <path d={d} className="flow-wire" />
                  <path
                    d={d}
                    pathLength={100}
                    className="flow-pulse flow-out"
                    style={timing(ARRIVE + i * 0.08, STEP)}
                  />
                </g>
              ))}
            </svg>
          )}

          <div className="relative grid gap-14 px-5 py-8 md:grid-cols-[250px_1fr_250px] md:items-center md:gap-6 md:px-10 md:py-12">
            {/* channels */}
            <div className="grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-10">
              {CHANNELS.map(({ label, detail, Icon }, i) => (
                <div
                  key={label}
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  className="flow-card flex flex-col items-start gap-2 rounded-xl border px-3 py-3 md:flex-row md:items-center md:gap-3 md:px-3.5"
                >
                  <span className="flow-icon" style={timing(i * STEP, CYCLE)}>
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-[family-name:var(--font-bricolage)] text-[13px] font-semibold text-white md:text-[14.5px]">
                      {label}
                    </span>
                    <span className="hidden text-[12.5px] text-[var(--text-dim)] md:block">{detail}</span>
                  </span>
                </div>
              ))}
            </div>

            {/* the core */}
            <div ref={coreCol} className="flex flex-col items-center">
              <div className="relative">
                <span className="flow-halo" style={timing(ARRIVE, STEP)} aria-hidden />
                <div className="flow-ring">
                  <div
                    ref={core}
                    className="flow-core flex h-[104px] w-[104px] items-center justify-center md:h-[124px] md:w-[124px]"
                  >
                    {/* the Receptio mark, as in Logo.tsx */}
                    <svg viewBox="2 5 34 28" fill="none" className="h-11 w-11 text-white md:h-[52px] md:w-[52px]" aria-hidden>
                      <path d="M7.5 15.5a13.5 13.5 0 0 1 12-8" stroke="#A1A1AA" strokeWidth="2.6" strokeLinecap="round" />
                      <rect x="4" y="15" width="5" height="8" rx="2.5" fill="#A1A1AA" />
                      <path
                        d="M14 14.5a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4.2l-3.4 4.2a.6.6 0 0 1-1.05-.38V25.5H18a4 4 0 0 1-4-4v-7Z"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      <circle cx="20.5" cy="18" r="1.35" fill="currentColor" />
                      <circle cx="26.5" cy="18" r="1.35" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-5 text-center">
                <div className="font-[family-name:var(--font-bricolage)] text-[15px] font-semibold text-white">
                  Un singur creier
                </div>
                <div className="mt-0.5 text-[12.5px] text-[var(--text-xdim)]">aceleași date, toate canalele</div>
              </div>
            </div>

            {/* what it does */}
            <div ref={outList} className="grid gap-3">
              {OUTCOMES.map((row, i) => (
                <div
                  key={row}
                  ref={(el) => {
                    outputs.current[i] = el;
                  }}
                  className="flow-outcome flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] text-white"
                  style={timing(ARRIVE + STEP * 0.55 + i * 0.08, STEP)}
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
