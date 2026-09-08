"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useScrollStage, usePrefersReducedMotion } from "./useScrollStage";

// WebGL never runs on the server, and keeping it out of the initial bundle
// means the headline paints before three.js is fetched.
const PhoneScene = dynamic(() => import("./PhoneScene"), { ssr: false });

/** Each layer of the phone stands for one thing the receptionist does. */
const STAGES = [
  {
    at: 0.0,
    part: "Apel primit",
    title: "Sună cineva la 21:40",
    body: "Nimeni nu e la recepție. Recepta răspunde de la primul apel, fără să sune în gol.",
  },
  {
    at: 0.28,
    part: "Microfon",
    title: "Aude",
    body: "Ascultă în română și engleză, inclusiv accente și zgomot de fundal.",
  },
  {
    at: 0.46,
    part: "Placă logică",
    title: "Înțelege",
    body: "Recunoaște ce vrea clientul: o programare, o întrebare, o anulare, o urgență.",
  },
  {
    at: 0.64,
    part: "Difuzor",
    title: "Răspunde",
    body: "Folosește doar datele afacerii tale. Nu inventează prețuri și nu promite ore libere care nu există.",
  },
  {
    at: 0.82,
    part: "Antenă",
    title: "Programează",
    body: "Scrie în calendar, trimite confirmarea pe WhatsApp și te anunță dacă e ceva de preluat de un om.",
  },
] as const;

function activeStage(progress: number) {
  let index = 0;
  for (let i = 0; i < STAGES.length; i++) {
    if (progress >= STAGES[i].at) index = i;
  }
  return index;
}

export default function HeroStage() {
  const { ref, progress } = useScrollStage<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const index = activeStage(progress);
  const stage = STAGES[index];

  return (
    <section ref={ref} className="relative h-[420vh]" aria-label="Cum funcționează Recepta">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1200px] grid-cols-1 items-center gap-4 px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Copy */}
          <div className="relative z-10 order-2 lg:order-1">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] text-[var(--text-dim)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
              Activ non-stop în România
            </p>

            <h1 className="font-[family-name:var(--font-bricolage)] text-[clamp(2.4rem,5.4vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Recepționerul AI
              <br />
              care răspunde
              <br />
              <span className="text-[var(--brand-light)]">non-stop</span>
            </h1>

            {/* The narration that tracks the phone opening. */}
            <div className="mt-9 min-h-[132px] max-w-[46ch]">
              <div key={stage.part} className="stage-in">
                <p className="mb-2.5 flex items-center gap-2.5 text-[13px] text-[var(--brand-light)]">
                  <span className="h-px w-7 bg-[var(--brand-light)] opacity-50" />
                  {stage.part}
                </p>
                <p className="font-[family-name:var(--font-bricolage)] text-2xl font-semibold">
                  {stage.title}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-dim)]">
                  {stage.body}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/demo"
                className="rounded-full bg-[var(--brand)] px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Solicită un demo
              </Link>
              <Link
                href="/proces"
                className="rounded-full border border-[var(--border)] px-7 py-3.5 text-[15px] text-[var(--text-dim)] transition-colors hover:border-[var(--border-hover)] hover:text-white"
              >
                Vezi cum funcționează
              </Link>
            </div>

            {/* Progress through the five stages. */}
            <div className="mt-10 flex gap-1.5" aria-hidden>
              {STAGES.map((s, i) => (
                <span
                  key={s.part}
                  className="h-[3px] w-9 rounded-full transition-colors duration-500"
                  style={{
                    background:
                      i <= index ? "var(--brand)" : "rgba(255,255,255,0.09)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* The object */}
          <div className="order-1 h-[46vh] w-full lg:order-2 lg:h-[86vh]">
            <PhoneScene progress={progress} reduced={reduced} />
          </div>
        </div>

        {!reduced && (
          <p className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[13px] text-[var(--text-xdim)]">
            <span className="scroll-hint h-4 w-px bg-[var(--text-xdim)]" />
            Derulează
          </p>
        )}
      </div>
    </section>
  );
}
