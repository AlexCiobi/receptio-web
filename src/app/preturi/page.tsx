import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import PricingFAQ from "./PricingFAQ";

export const metadata: Metadata = {
  title: "Prețuri",
  description:
    "Prețuri la cerere: module individuale sau pachete, cu ofertă făcută pe afacerea ta. Scrie-ne pe contact@receptio.ro.",
};

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ color = "var(--emerald)" }: { color?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-0.5">
      <circle cx="7" cy="7" r="6" stroke={color} strokeWidth="1.2" />
      <path d="M4.5 7l1.8 1.8 3-3.6" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-36 pb-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
        <RevealOnScroll>
          <span className="sec-tag">
            <span className="td" />
            PREȚURI
          </span>
          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white mt-4 mb-5">
            Prețuri la cerere.{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, var(--brand-light) 0%, #c084fc 50%, var(--brand) 100%)",
                backgroundSize: "200% 200%",
                animation: "gradText 5s ease infinite",
              }}
            >
              Fără surprize.
            </span>
          </h1>
          <p className="text-lg max-w-[520px] mx-auto leading-relaxed" style={{ color: "var(--text-dim)" }}>
            Fiecare afacere are alte nevoi, așa că îți facem o ofertă pe măsură.
            Plătești lunar, anulezi oricând.
          </p>
          <a
            href="mailto:contact@receptio.ro"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
              boxShadow: "0 0 32px rgba(124,58,237,0.4)",
            }}
          >
            Scrie-ne pe contact@receptio.ro
            <ArrowRight />
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   INDIVIDUAL MODULES
───────────────────────────────────────────── */
function IndividualModules() {
  const modules = [
    {
      name: "Agent vocal AI",
      desc: "Preia apelurile, răspunde la întrebări, programează în calendar. Voce naturală în română.",
      color: "#a78bfa",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2" stroke="#a78bfa" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      ),
      popular: true,
    },
    {
      name: "WhatsApp Chatbot",
      desc: "Răspuns instant pe WhatsApp, 24/7. Programări, întrebări, confirmări automate.",
      color: "#22c55e",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      popular: false,
    },
    {
      name: "Chat pe site",
      desc: "Widget de chat integrat pe site-ul tău. Vizitatorii primesc răspuns în secunde.",
      color: "#818cf8",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 9h8M8 13h5" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      popular: false,
    },
    {
      name: "Răspunsuri review-uri",
      desc: "Răspunsuri personalizate la review-uri Google, generate automat.",
      color: "#facc15",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      ),
      popular: false,
    },
    {
      name: "Email automation",
      desc: "Confirmări, remindere și follow-up-uri trimise automat prin email.",
      color: "#f472b6",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="#f472b6" strokeWidth="1.5" />
          <path d="M3 7.5l9 6.5 9-6.5" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      popular: false,
    },
  ];

  return (
    <section className="pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-12">
          <span className="sec-tag">Module individuale</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Plătești doar ce folosești
          </h2>
          <p className="text-base max-w-[480px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Fiecare modul funcționează independent. Combină-le cum vrei sau alege un pachet.
          </p>
        </RevealOnScroll>

        {/* Top 2 — larger cards */}
        <RevealOnScroll stagger className="grid sm:grid-cols-2 gap-5 mb-5">
          {modules.slice(0, 2).map((mod) => (
            <div
              key={mod.name}
              className="rv relative flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
              style={{
                background: `linear-gradient(135deg, ${mod.color}08, ${mod.color}03)`,
                border: `1px solid ${mod.color}18`,
              }}
            >
              {mod.popular && (
                <div className="absolute -top-3 right-6">
                  <span
                    className="text-[10px] font-bold px-3 py-1 rounded-full tracking-wider"
                    style={{
                      background: `linear-gradient(135deg, ${mod.color}, ${mod.color}cc)`,
                      color: "#fff",
                      boxShadow: `0 0 16px ${mod.color}40`,
                    }}
                  >
                    POPULAR
                  </span>
                </div>
              )}
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${mod.color}12`,
                    border: `1px solid ${mod.color}22`,
                  }}
                >
                  {mod.icon}
                </div>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white mb-1">
                  {mod.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {mod.desc}
                </p>
              </div>
              <div className="mt-auto pt-2 font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">
                Preț la cerere
              </div>
            </div>
          ))}
        </RevealOnScroll>

        {/* Bottom 3 — smaller cards */}
        <RevealOnScroll stagger className="grid sm:grid-cols-3 gap-5">
          {modules.slice(2).map((mod) => (
            <div
              key={mod.name}
              className="rv flex flex-col gap-3 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group"
              style={{
                background: `linear-gradient(135deg, ${mod.color}06, transparent)`,
                border: `1px solid ${mod.color}12`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${mod.color}10`,
                  border: `1px solid ${mod.color}1a`,
                }}
              >
                {mod.icon}
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
                {mod.name}
              </h3>
              <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {mod.desc}
              </p>
              <div className="mt-auto pt-1 font-[family-name:var(--font-bricolage)] text-lg font-bold text-white">
                Preț la cerere
              </div>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   BUNDLES
───────────────────────────────────────────── */
function Bundles() {
  const plans = [
    {
      name: "Duo",
      tagline: "Voice + WhatsApp",
      color: "#a78bfa",
      features: [
        "Agent vocal AI",
        "WhatsApp Chatbot",
        "Knowledge base personalizat",
        "Dashboard cu analytics",
        "Google Calendar sync",
        "Suport prioritar",
        "Setup în 48h",
      ],
      cta: "Alege Duo",
      href: "/demo",
      popular: false,
    },
    {
      name: "Business",
      tagline: "Voice + WhatsApp + Chat",
      color: "#c084fc",
      features: [
        "Agent vocal AI",
        "WhatsApp Chatbot",
        "Chat pe site",
        "Knowledge base personalizat",
        "Dashboard cu analytics",
        "Google Calendar sync",
        "Suport prioritar",
        "Setup în 24h",
      ],
      cta: "Alege Business",
      href: "/demo",
      popular: true,
    },
    {
      name: "Digital",
      tagline: "Chat + Reviews + Email",
      color: "#818cf8",
      features: [
        "Chat pe site",
        "Răspunsuri review-uri",
        "Email automation",
        "Knowledge base personalizat",
        "Dashboard cu analytics",
        "Suport email",
        "Setup în 48h",
      ],
      cta: "Alege Digital",
      href: "/demo",
      popular: false,
    },
    {
      name: "Total",
      tagline: "Absolut tot, un singur preț",
      color: "#22c55e",
      features: [
        "Agent vocal AI",
        "WhatsApp Chatbot",
        "Chat pe site",
        "Răspunsuri review-uri",
        "Email automation",
        "Knowledge base avansat",
        "Calendar sync bidirecțional",
        "Manager cont dedicat",
        "Setup în 24h + training",
      ],
      cta: "Contactează-ne",
      href: "/contact",
      popular: false,
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">Pachete</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Combină și{" "}
            <span style={{ color: "var(--brand-light)" }}>economisești</span>
          </h2>
          <p className="text-base max-w-[520px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Pachete gata făcute, mai avantajoase decât modulele luate separat.
          </p>
        </RevealOnScroll>

        {/* Top row — 2 main plans */}
        <RevealOnScroll stagger className="grid md:grid-cols-2 gap-6 mb-6">
          {plans.slice(0, 2).map((plan) => (
            <div
              key={plan.name}
              className="rv relative flex flex-col p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
              style={{
                background: plan.popular
                  ? `linear-gradient(135deg, ${plan.color}12, ${plan.color}06)`
                  : `linear-gradient(135deg, ${plan.color}08, transparent)`,
                border: `1px solid ${plan.popular ? plan.color + "30" : plan.color + "14"}`,
                boxShadow: plan.popular ? `0 0 60px ${plan.color}10, 0 4px 30px ${plan.color}08` : "none",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="text-[11px] font-bold px-5 py-1.5 rounded-full tracking-wider whitespace-nowrap"
                    style={{
                      background: `linear-gradient(135deg, var(--brand), var(--brand-dark))`,
                      color: "#fff",
                      boxShadow: "0 0 24px rgba(124,58,237,0.5)",
                    }}
                  >
                    CEL MAI POPULAR
                  </span>
                </div>
              )}

              {/* Header */}
              <div className={plan.popular ? "mt-2" : ""}>
                <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-xdim)" }}>
                  {plan.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="font-[family-name:var(--font-bricolage)] text-3xl font-bold text-white mt-5 mb-6">
                Preț la cerere
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-dim)" }}>
                    <CheckIcon color={plan.color} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.href}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold transition-all duration-300 hover:-translate-y-0.5"
                style={
                  plan.popular
                    ? {
                        background: `linear-gradient(135deg, var(--brand), var(--brand-dark))`,
                        color: "#fff",
                        boxShadow: `0 0 24px rgba(124,58,237,0.35)`,
                      }
                    : {
                        border: `1px solid ${plan.color}30`,
                        color: plan.color,
                        background: `${plan.color}08`,
                      }
                }
              >
                {plan.cta}
                <ArrowRight />
              </Link>
            </div>
          ))}
        </RevealOnScroll>

        {/* Bottom row — 2 secondary plans */}
        <RevealOnScroll stagger className="grid md:grid-cols-2 gap-6">
          {plans.slice(2).map((plan) => (
            <div
              key={plan.name}
              className="rv relative flex flex-col p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group"
              style={{
                background: `linear-gradient(135deg, ${plan.color}06, transparent)`,
                border: `1px solid ${plan.color}12`,
              }}
            >
              {/* Header */}
              <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white mb-1">
                {plan.name}
              </h3>
              <p className="text-sm mb-4" style={{ color: "var(--text-xdim)" }}>
                {plan.tagline}
              </p>

              {/* Price */}
              <div className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white mb-5">
                Preț la cerere
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px]" style={{ color: "var(--text-dim)" }}>
                    <CheckIcon color={plan.color} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.href}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  border: `1px solid ${plan.color}25`,
                  color: plan.color,
                  background: `${plan.color}06`,
                }}
              >
                {plan.cta}
                <ArrowRight />
              </Link>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA
───────────────────────────────────────────── */
function PricingCTA() {
  return (
    <section className="py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll>
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-16 md:px-14 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(124,58,237,0.14), rgba(99,102,241,0.08), rgba(124,58,237,0.06))",
              border: "1px solid rgba(124,58,237,0.22)",
            }}
          >
            {/* Decorative */}
            <div
              className="absolute top-0 left-1/3 w-72 h-72 rounded-full -translate-y-1/2 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1), transparent 60%)", filter: "blur(60px)" }}
            />
            <div
              className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full pointer-events-none"
              style={{ border: "1px solid rgba(167,139,250,0.06)" }}
            />

            <div className="relative z-10 flex flex-col items-center gap-5">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  color: "var(--emerald)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)]" style={{ animation: "pulseG 2s ease-in-out infinite" }} />
                Configurare în 24-48h
              </div>

              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white max-w-[600px] leading-tight">
                Cere oferta.{" "}
                <span style={{ color: "var(--brand-light)" }}>Fără obligații.</span>
              </h2>
              <p className="text-base max-w-[440px]" style={{ color: "var(--text-dim)" }}>
                Spune-ne ce afacere ai și pe ce canale te caută clienții. Îți trimitem oferta și, dacă vrei, un demo.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="mailto:contact@receptio.ro"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 32px rgba(124,58,237,0.4), 0 4px 20px rgba(124,58,237,0.25)",
                  }}
                >
                  Scrie-ne pe contact@receptio.ro
                  <ArrowRight />
                </a>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1"
                  style={{
                    border: "1px solid var(--border-hover)",
                    color: "var(--text-dim)",
                    background: "var(--surface)",
                  }}
                >
                  Solicită demo
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function PreturiPage() {
  return (
    <PageShell>
      <Hero />
      <IndividualModules />
      <Bundles />
      <PricingFAQ />
      <PricingCTA />
    </PageShell>
  );
}
