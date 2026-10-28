"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────
   STEP DATA (no JSX icons — built inline)
───────────────────────────────────────────── */
const steps = [
  {
    num: "01",
    title: "Discuție inițială",
    subtitle: "Înțelegem afacerea ta",
    duration: "30 min",
    color: "#A1A1AA",
    description:
      "Totul începe cu o conversație scurtă în care aflăm exact cum funcționează afacerea ta. Ce servicii oferi, cum arată o zi tipică, ce întrebări primești cel mai des de la clienți.",
    details: [
      "Analizăm fluxul curent de apeluri și programări",
      "Identificăm întrebările frecvente ale clienților tăi",
      "Stabilim serviciile, prețurile și programul de lucru",
      "Definim regulile de escaladare (când transferă AI-ul la tine)",
      "Alegem modulele potrivite (Voice, WhatsApp, Chat)",
    ],
    deliverable: "Brief complet cu toate informațiile necesare pentru configurare.",
    iconPath: "M24 18a2 2 0 01-2 2H10l-4 4V8a2 2 0 012-2h14a2 2 0 012 2z",
    iconPath2: "M11 11h10M11 15h6",
  },
  {
    num: "02",
    title: "Configurare AI",
    subtitle: "Adaptăm recepționerul pe specificul afacerii",
    duration: "24-48h",
    color: "#E4E4E7",
    description:
      "Echipa noastră configurează AI-ul cu toate detaliile afacerii: servicii, prețuri, FAQ-uri, program, tonul vocii. Recepționerul învață să comunice exact cum ar comunica cel mai bun recepționer al dumneavoastră.",
    details: [
      "Creăm baza de cunoștințe personalizată (FAQ, servicii, prețuri)",
      "Configurăm vocea și tonul conversației în limba română",
      "Setăm integrările: calendar, WhatsApp, widget chat",
      "Definim scenariile de conversație pentru fiecare tip de apel",
      "Programăm regulile de business (disponibilitate, durată servicii)",
    ],
    deliverable: "Recepționerul configurat complet, gata de testare.",
    iconPath: "M16 6v3M16 23v3M6 16h3M23 16h3",
    iconCircle: true,
  },
  {
    num: "03",
    title: "Testare și ajustare",
    subtitle: "Verificăm totul împreună",
    duration: "1-2 zile",
    color: "#818cf8",
    description:
      "Înainte de lansare, testăm recepționerul împreună cu dumneavoastră. Simulăm apeluri reale, verificăm răspunsurile și ajustăm orice detaliu până când totul funcționează impecabil.",
    details: [
      "Simulăm scenarii reale de apeluri și mesaje",
      "Verifici răspunsurile AI și propui ajustări",
      "Testăm fluxul complet: apel, programare, confirmare SMS",
      "Ajustăm tonul, formulările și regulile după feedback-ul tău",
      "Validăm integrarea cu calendarul și sistemele tale existente",
    ],
    deliverable: "Recepționerul testat, aprobat, pregătit pentru lansare.",
    iconPath: "M11 16l3.5 3.5L21 12",
    iconRect: true,
  },
  {
    num: "04",
    title: "Live, non-stop",
    subtitle: "Recepționerul preia tot, tu te relaxezi",
    duration: "24/7",
    color: "#22c55e",
    description:
      "De acum înainte, fiecare apel e preluat, fiecare mesaj primește răspuns și fiecare programare se face automat. Tu primești un dashboard unde vezi totul în timp real.",
    details: [
      "Recepționerul preia apelurile și mesajele imediat ce e activat",
      "Dashboard live cu toate conversațiile, programările și metricile",
      "Notificări instant pentru situații care necesită atenția ta",
      "Rapoarte săptămânale cu performanța AI-ului",
      "Suport continuu și ajustări oricând ai nevoie",
    ],
    deliverable: "Recepționer AI activ non-stop, cu monitorizare și suport inclus.",
    iconPath: "M16 10v6l4 3",
    iconCircleFull: true,
  },
];

/* ─────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────── */
function AnimatedNum({ value, visible }: { value: string; visible: boolean }) {
  return (
    <span
      className="font-[family-name:var(--font-bricolage)] text-[4rem] md:text-[5rem] font-black leading-none transition-all duration-700"
      style={{
        color: "transparent",
        WebkitTextStroke: visible ? "1.5px rgba(255,255,255,0.2)" : "1.5px rgba(255,255,255,0)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.8)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {value}
    </span>
  );
}

/* ─────────────────────────────────────────────
   STEP CARD
───────────────────────────────────────────── */
function StepCard({ step, index, visible }: { step: typeof steps[0]; index: number; visible: boolean }) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative grid md:grid-cols-[1fr_80px_1fr] gap-0 md:gap-8 items-start">
      {/* Large number — left or right depending on even/odd */}
      <div
        className={`hidden md:flex items-start justify-end pt-2 ${isEven ? "order-1" : "order-3 !justify-start"}`}
      >
        <AnimatedNum value={step.num} visible={visible} />
      </div>

      {/* Center timeline node */}
      <div className="hidden md:flex flex-col items-center order-2 pt-1">
        <div
          className="relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 z-10 transition-all duration-700"
          style={{
            background: visible ? `${step.color}15` : "transparent",
            border: `1.5px solid ${visible ? step.color + "40" : "rgba(255,255,255,0.064)"}`,
            boxShadow: visible ? `0 0 24px ${step.color}20, 0 0 48px ${step.color}10` : "none",
            transform: visible ? "scale(1)" : "scale(0.7)",
            transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            {step.iconCircle && <circle cx="16" cy="16" r="5" stroke={step.color} strokeWidth="1.5" />}
            {step.iconRect && <rect x="5" y="5" width="22" height="22" rx="4" stroke={step.color} strokeWidth="1.5" />}
            {step.iconCircleFull && (
              <>
                <circle cx="16" cy="16" r="10" stroke={step.color} strokeWidth="1.5" />
                <circle cx="16" cy="16" r="2" fill={step.color} />
              </>
            )}
            <path
              d={step.iconPath}
              stroke={step.color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {step.iconPath2 && (
              <path
                d={step.iconPath2}
                stroke={step.color}
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </svg>
        </div>
        {/* Connector line below (except last) */}
        {index < steps.length - 1 && (
          <div
            className="w-px flex-1 min-h-[40px]"
            style={{
              background: `linear-gradient(to bottom, ${step.color}25, rgba(255,255,255,0.04))`,
            }}
          />
        )}
      </div>

      {/* Content card */}
      <div
        className={`${isEven ? "order-3" : "order-1 md:text-right"} transition-all duration-700`}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? "translateX(0) translateY(0)"
            : `translateX(${isEven ? "-30px" : "30px"}) translateY(20px)`,
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s",
        }}
      >
        {/* Mobile header */}
        <div className="flex md:hidden items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: `${step.color}15`,
              border: `1px solid ${step.color}30`,
            }}
          >
            <span className="text-sm font-black" style={{ color: step.color }}>{step.num}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] font-bold block" style={{ color: step.color }}>
              Pasul {step.num}
            </span>
            <span className="text-xs" style={{ color: "var(--text-xdim)" }}>{step.duration}</span>
          </div>
        </div>

        <div
          className="rounded-2xl p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 group"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.056)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = step.color + "30";
            (e.currentTarget as HTMLElement).style.background = step.color + "06";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.056)";
            (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
          }}
        >
          {/* Duration badge — desktop */}
          <div className={`hidden md:flex items-center gap-2 mb-3 ${isEven ? "" : "justify-end"}`}>
            <span
              className="text-[11px] font-bold px-3 py-1 rounded-full"
              style={{
                background: `${step.color}12`,
                color: step.color,
                border: `1px solid ${step.color}20`,
              }}
            >
              {step.duration}
            </span>
          </div>

          <h3 className="font-[family-name:var(--font-bricolage)] text-xl md:text-2xl font-bold text-white mb-1">
            {step.title}
          </h3>
          <p className="text-sm mb-4" style={{ color: "var(--text-xdim)" }}>
            {step.subtitle}
          </p>
          <p
            className="text-[0.92rem] leading-relaxed mb-5"
            style={{ color: "var(--text-dim)" }}
          >
            {step.description}
          </p>

          {/* Details */}
          <div
            className={`rounded-xl p-4 mb-4 ${isEven ? "" : "md:text-left"}`}
            style={{
              background: `${step.color}05`,
              border: `1px solid ${step.color}10`,
            }}
          >
            <p
              className="text-[10px] uppercase tracking-[0.12em] font-bold mb-2.5"
              style={{ color: "var(--text-xdim)" }}
            >
              Ce implică acest pas
            </p>
            <ul className="flex flex-col gap-2">
              {step.details.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-[0.82rem]"
                  style={{ color: "var(--text-dim)" }}
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-0.5">
                    <circle cx="7" cy="7" r="6" stroke={step.color} strokeWidth="1" opacity="0.4" />
                    <path d="M4.5 7l1.8 1.8 3-3.6" stroke={step.color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverable */}
          <div className={`flex items-center gap-2.5 ${isEven ? "" : "md:justify-end"}`}>
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.2)",
              }}
            >
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                <path d="M3 7.5l3 3 5-6" stroke="var(--emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-xs font-medium" style={{ color: "var(--text-dim)" }}>
              <span className="text-white font-semibold">Rezultat: </span>
              {step.deliverable}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN TIMELINE
───────────────────────────────────────────── */
export default function ProcessTimeline() {
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-idx"));
            setVisibleSteps((prev) => new Set(prev).add(idx));
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    for (const ref of stepRefs.current) {
      if (ref) observer.observe(ref);
    }

    return () => observer.disconnect();
  }, []);

  // Animate the vertical line on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!lineRef.current) return;
      const rect = lineRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const totalH = rect.height;
      const scrolled = Math.max(0, windowH * 0.4 - rect.top);
      const pct = Math.min(100, Math.max(0, (scrolled / totalH) * 100));
      lineRef.current.style.setProperty("--line-pct", `${pct}%`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="pb-28 overflow-x-clip">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        {/* The glowing vertical line behind everything (desktop only) */}
        <div className="relative">
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{
              background: "rgba(255,255,255,0.032)",
            }}
          >
            {/* Animated fill */}
            <div
              className="absolute top-0 left-0 w-full"
              style={{
                height: "var(--line-pct, 0%)",
                background: "linear-gradient(to bottom, rgba(255,255,255,0.16), rgba(255,255,255,0.09), rgba(34,197,94,0.2))",
                transition: "height 0.1s linear",
                boxShadow: "0 0 8px rgba(255,255,255,0.09)",
              }}
            />
          </div>

          <div className="flex flex-col gap-12 md:gap-0 relative">
            {steps.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => { stepRefs.current[i] = el; }}
                data-step-idx={i}
                className={i < steps.length - 1 ? "md:pb-16" : ""}
              >
                <StepCard step={step} index={i} visible={visibleSteps.has(i)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
