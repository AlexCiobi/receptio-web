import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import PhoneMockup from "@/components/PhoneMockup";
import RevealOnScroll from "@/components/RevealOnScroll";
import StatsSection from "./StatsSection";
import FAQSection from "./FAQSection";

export const metadata: Metadata = {
  title: "Receptio | Recepționerul AI care răspunde non-stop",
  description:
    "Receptio preia apelurile, răspunde pe WhatsApp și face programări automat, în română, non-stop. De la 400 RON/lună.",
};

/* ─────────────────────────────────────────────
   ICONS (reusable)
───────────────────────────────────────────── */
function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className="shrink-0 mt-0.5">
      <circle cx="7" cy="7" r="6" stroke="var(--emerald)" strokeWidth="1.2" />
      <path d="M4.5 7l1.8 1.8 3-3.6" stroke="var(--emerald)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-8 items-center">
          {/* Left */}
          <RevealOnScroll>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(124,58,237,0.18)",
                color: "var(--brand-light)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full bg-[var(--emerald)]"
                style={{ animation: "pulseG 2s ease-in-out infinite" }}
              />
              Activ non-stop în România
            </div>

            <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white mb-6">
              Recepționerul AI care{" "}
              <span
                className="inline-block bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, var(--brand-light) 0%, #c084fc 50%, var(--brand) 100%)",
                  backgroundSize: "200% 200%",
                  animation: "gradText 5s ease infinite",
                }}
              >
                răspunde non-stop
              </span>
            </h1>

            <p className="text-lg leading-relaxed max-w-[480px] mb-8" style={{ color: "var(--text-dim)" }}>
              Programări, întrebări, apeluri, preluate automat, 24/7, în limba română.
              Niciun apel pierdut, niciun client care pleacă la concurență.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                  boxShadow: "0 0 32px rgba(124,58,237,0.4), 0 4px 20px rgba(124,58,237,0.25)",
                }}
              >
                Solicită un demo
                <ArrowRight />
              </Link>
              <Link
                href="/preturi"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                style={{
                  border: "1px solid var(--border-hover)",
                  color: "var(--text-dim)",
                  background: "var(--surface)",
                }}
              >
                Vezi prețuri
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-8 text-sm" style={{ color: "var(--text-xdim)" }}>
              <span className="flex items-center gap-1.5">
                <CheckIcon /> Setup în 48h
              </span>
              <span className="flex items-center gap-1.5">
                <CheckIcon /> Anulezi oricând
              </span>
            </div>
          </RevealOnScroll>

          {/* Right — Phone Mockup */}
          <RevealOnScroll className="flex justify-center md:justify-end">
            <PhoneMockup />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SOCIAL PROOF MARQUEE
───────────────────────────────────────────── */
function SocialProof() {
  const items = [
    "Clinici dentare",
    "Saloane de frumusețe",
    "Restaurante",
    "Service-uri auto",
    "Cabinete medicale",
    "Cabinete veterinare",
    "Saloane de coafură",
    "Studiouri foto",
    "Centre fitness",
    "Birouri avocatură",
  ];

  return (
    <section className="py-10 overflow-hidden">
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, var(--bg), transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, var(--bg), transparent)" }}
        />
        <div className="flex" style={{ animation: "marquee 40s linear infinite" }}>
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-3 mx-2 rounded-full shrink-0 text-sm font-medium whitespace-nowrap"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-dim)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-light)] opacity-60" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROBLEM SECTION
───────────────────────────────────────────── */
function ProblemSection() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            PROBLEMA
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Câți clienți pierzi când{" "}
            <span style={{ color: "rgba(248,113,113,0.9)" }}>nu răspunzi?</span>
          </h2>
          <p className="text-base max-w-[560px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Fiecare apel pierdut este un client care sună concurența. Fiecare mesaj fără răspuns
            este o programare care nu se face.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              stat: "62%",
              text: "din clienți sună concurența dacă nu răspunzi în 30 de minute",
              color: "#f87171",
            },
            {
              stat: "35%",
              text: "din apeluri vin în afara programului de lucru, seara și în weekend",
              color: "#fb923c",
            },
            {
              stat: "~4.000",
              text: "RON/lună costă un recepționer full-time, disponibil doar 8h pe zi",
              color: "#fbbf24",
            },
          ].map((item) => (
            <div
              key={item.stat}
              className="rv flex flex-col gap-4 p-7 rounded-2xl"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold"
                style={{ color: item.color }}
              >
                {item.stat}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {item.text}
              </p>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Ne spui despre afacerea ta",
      desc: "Servicii, program, prețuri, întrebări frecvente. Totul într-un formular simplu de 15 minute.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="20" height="20" rx="3" stroke="var(--brand-light)" strokeWidth="1.5" />
          <path d="M9 10h10M9 14h6M9 18h8" stroke="var(--brand-light)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "Configurăm AI-ul în 48h",
      desc: "Antrenăm Receptio pe specificul afacerii tale. Testăm totul înainte să fie live.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="10" stroke="var(--brand-light)" strokeWidth="1.5" />
          <path d="M14 8v6l4 3" stroke="var(--brand-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Primești clienți non-stop",
      desc: "Receptio preia apeluri și mesaje 24/7. Tu te concentrezi pe ce contează: afacerea ta.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M7 14l5 5 9-10" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            CUM FUNCȚIONEAZĂ
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-white">
            Trei pași simpli.{" "}
            <span style={{ color: "var(--brand-light)" }}>Zero bătăi de cap.</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rv relative flex flex-col gap-5 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.14)",
                  }}
                >
                  {step.icon}
                </div>
                <span
                  className="font-[family-name:var(--font-bricolage)] text-5xl font-extrabold"
                  style={{ color: "rgba(124,58,237,0.06)" }}
                >
                  {step.num}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   INDUSTRIES
───────────────────────────────────────────── */
function Industries() {
  const industries = [
    {
      href: "/clinici",
      emoji: "🦷",
      title: "Clinici dentare",
      desc: "Programări automate, confirmări SMS, gestionare anulări. Zero apeluri pierdute în pauzele de masă.",
    },
    {
      href: "/saloane",
      emoji: "💇",
      title: "Saloane de frumusețe",
      desc: "Clienții tăi vor programare la orice oră. Receptio le răspunde instant, chiar și la 22:00.",
    },
    {
      href: "/restaurante",
      emoji: "🍽️",
      title: "Restaurante",
      desc: "Rezervări telefonice gestionate automat, chiar și în orele de vârf când toată echipă e ocupată.",
    },
    {
      href: "/service-auto",
      emoji: "🔧",
      title: "Service-uri auto",
      desc: "Programări ITP, informații despre prețuri și disponibilitate piese, fără să sune telefonul non-stop.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            INDUSTRII
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Construit pentru{" "}
            <span style={{ color: "var(--brand-light)" }}>afacerea ta</span>
          </h2>
          <p className="text-base max-w-[480px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Receptio se adaptează la specificul fiecărei industrii cu limbaj, flux și reguli personalizate.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 gap-5">
          {industries.map((ind) => (
            <Link
              key={ind.href}
              href={ind.href}
              className="rv group flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{ind.emoji}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                >
                  <path d="M5 10h10M11 6l4 4-4 4" stroke="var(--brand-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white group-hover:text-[var(--brand-light)] transition-colors">
                {ind.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {ind.desc}
              </p>
            </Link>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   MODULES (BENTO GRID)
───────────────────────────────────────────── */
function Modules() {
  const modules = [
    {
      emoji: "📞",
      name: "Agent vocal",
      price: "800",
      desc: "Preia apeluri telefonice non-stop, face programări direct în calendar și trimite SMS de confirmare. Voce naturală în română.",
      features: ["Disponibil 24/7", "Programări automate", "SMS confirmare", "Transfer la om"],
      span: "md:col-span-2 md:row-span-2",
      highlight: true,
    },
    {
      emoji: "💬",
      name: "WhatsApp Business",
      price: "400",
      desc: "Răspunde instant pe WhatsApp. Programări, întrebări, remindere, toate automat.",
      features: ["Răspunsuri instant", "Remindere automate"],
      span: "",
      highlight: false,
    },
    {
      emoji: "🌐",
      name: "Chat pe site",
      price: "250",
      desc: "Widget de chat integrat pe site-ul tău. Vizitatorii primesc răspuns în secunde.",
      features: ["Widget personalizabil", "Lead capture"],
      span: "",
      highlight: false,
    },
    {
      emoji: "⭐",
      name: "Răspunsuri review-uri",
      price: "200",
      desc: "Răspunsuri personalizate la review-urile de pe Google, automat.",
      features: ["Google Business", "Ton personalizat"],
      span: "",
      highlight: false,
    },
    {
      emoji: "📧",
      name: "Email automation",
      price: "200",
      desc: "Confirmări, remindere și follow-up-uri trimise automat prin email.",
      features: ["Confirmări automate", "Follow-up-uri"],
      span: "",
      highlight: false,
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            MODULE
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Alegi ce ai nevoie.{" "}
            <span style={{ color: "var(--brand-light)" }}>Plătești doar atât.</span>
          </h2>
          <p className="text-base max-w-[500px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Fiecare modul funcționează independent. Combină-le cum vrei.
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid md:grid-cols-4 gap-4">
            {/* Voice Agent — large card */}
            <div
              className="md:col-span-2 md:row-span-2 flex flex-col gap-6 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(99,102,241,0.06))",
                border: "1px solid rgba(124,58,237,0.25)",
                boxShadow: "0 0 80px rgba(124,58,237,0.08)",
              }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                  style={{
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}
                >
                  📞
                </div>
                <span
                  className="text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    color: "#fff",
                    boxShadow: "0 0 16px rgba(124,58,237,0.3)",
                  }}
                >
                  CEL MAI POPULAR
                </span>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white mb-2">
                  Agent vocal
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {modules[0].desc}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 flex-1">
                {modules[0].features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--text-dim)" }}>
                    <CheckIcon /> {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-end justify-between mt-auto">
                <div className="font-[family-name:var(--font-bricolage)] text-4xl font-bold text-white">
                  800{" "}
                  <span className="text-base font-normal" style={{ color: "var(--text-dim)" }}>
                    RON/lună
                  </span>
                </div>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 20px rgba(124,58,237,0.3)",
                  }}
                >
                  Începe acum <ArrowRight />
                </Link>
              </div>
            </div>

            {/* Remaining modules — smaller cards */}
            {modules.slice(1).map((mod) => (
              <div
                key={mod.name}
                className="flex flex-col gap-3 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl">{mod.emoji}</span>
                  <span className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white">
                    {mod.price} <span className="text-xs font-normal" style={{ color: "var(--text-xdim)" }}>RON</span>
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
                  {mod.name}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="text-center mt-8">
          <Link
            href="/preturi"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            style={{ color: "var(--brand-light)" }}
          >
            Vezi toate pachetele și prețurile <ArrowRight />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   COMPARISON
───────────────────────────────────────────── */
function Comparison() {
  const rows = [
    { feature: "Disponibilitate", us: "24/7, inclusiv sărbători", them: "8h/zi, 5 zile/săpt." },
    { feature: "Cost lunar", us: "De la 400 RON", them: "~4.000 RON" },
    { feature: "Timp de răspuns", us: "< 3 secunde", them: "Variabil" },
    { feature: "Limbi vorbite", us: "Română, engleză", them: "O singură limbă" },
    { feature: "Scalabilitate", us: "Nelimitat", them: "1 apel la un moment dat" },
    { feature: "Concedii și zile libere", us: "Niciodată absent", them: "Concediu, medical, etc." },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            COMPARAȚIE
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Receptio vs. recepționer clasic
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div
            className="rounded-2xl overflow-hidden max-w-[800px] mx-auto"
            style={{ border: "1px solid var(--border)" }}
          >
            {/* Header */}
            <div
              className="grid grid-cols-3 gap-4 px-6 py-4 text-sm font-bold"
              style={{ background: "rgba(124,58,237,0.06)" }}
            >
              <div style={{ color: "var(--text-xdim)" }} />
              <div className="text-center" style={{ color: "var(--brand-light)" }}>Receptio</div>
              <div className="text-center" style={{ color: "var(--text-xdim)" }}>Recepționer</div>
            </div>
            {/* Rows */}
            {rows.map((row, i) => (
              <div
                key={row.feature}
                className="grid grid-cols-3 gap-4 px-6 py-4 text-sm"
                style={{
                  background: i % 2 === 0 ? "transparent" : "var(--surface)",
                }}
              >
                <div className="font-medium text-white">{row.feature}</div>
                <div className="text-center" style={{ color: "var(--emerald)" }}>{row.us}</div>
                <div className="text-center" style={{ color: "var(--text-xdim)" }}>{row.them}</div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PRICING PREVIEW
───────────────────────────────────────────── */
function PricingPreview() {
  const plans = [
    {
      name: "Duo",
      price: "1.000",
      desc: "Voice + WhatsApp",
      popular: false,
    },
    {
      name: "Business",
      price: "1.100",
      desc: "Voice + WhatsApp + Chat",
      popular: true,
    },
    {
      name: "Total",
      price: "1.500",
      desc: "Toate modulele",
      popular: false,
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            PREȚURI
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Simplu și transparent
          </h2>
          <p className="text-base max-w-[440px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Plătești lunar, anulezi oricând. Fără surprize.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid md:grid-cols-3 gap-5 max-w-[900px] mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rv relative flex flex-col items-center gap-4 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 text-center ${
                plan.popular ? "md:-translate-y-2" : ""
              }`}
              style={{
                background: plan.popular
                  ? "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(99,102,241,0.06))"
                  : "var(--surface)",
                border: plan.popular
                  ? "1px solid rgba(124,58,237,0.25)"
                  : "1px solid var(--border)",
                boxShadow: plan.popular ? "0 0 60px rgba(124,58,237,0.08)" : "none",
              }}
            >
              {plan.popular && (
                <span
                  className="absolute -top-3 text-[10px] font-bold px-4 py-1.5 rounded-full tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    color: "#fff",
                    boxShadow: "0 0 16px rgba(124,58,237,0.4)",
                  }}
                >
                  CEL MAI POPULAR
                </span>
              )}
              <div className={`font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white ${plan.popular ? "mt-2" : ""}`}>
                {plan.name}
              </div>
              <div className="font-[family-name:var(--font-bricolage)] text-4xl font-bold text-white">
                {plan.price}{" "}
                <span className="text-base font-normal" style={{ color: "var(--text-dim)" }}>RON/lună</span>
              </div>
              <div className="text-sm" style={{ color: "var(--text-dim)" }}>{plan.desc}</div>
            </div>
          ))}
        </RevealOnScroll>

        <RevealOnScroll className="text-center mt-8">
          <Link
            href="/preturi"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
            style={{
              border: "1px solid var(--border-hover)",
              color: "var(--text-dim)",
              background: "var(--surface)",
            }}
          >
            Vezi toate pachetele
            <ArrowRight />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────── */
function Testimonials() {
  const testimonials = [
    {
      quote: "De când am Receptio, nu am mai pierdut niciun apel. Pacienții sunt impresionați că cineva răspunde mereu.",
      name: "Dr. Andrei Popescu",
      role: "Cabinet Dental Premium, București",
    },
    {
      quote: "Clientele mele pot face programare la orice oră. Am crescut cu 30% numărul de programări într-o lună.",
      name: "Maria Ionescu",
      role: "Beauty Salon Elegance, Cluj",
    },
    {
      quote: "Nu mai pierdem rezervări în orele de vârf. Receptio gestionează totul impecabil, chiar și când avem 50 de mese.",
      name: "Alexandru Marin",
      role: "Trattoria del Sole, Timișoara",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">
            <span className="td" />
            TESTIMONIALE
          </span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-white">
            Ce spun clienții noștri
          </h2>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rv flex flex-col gap-5 p-7 rounded-2xl"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#fbbf24">
                    <path d="M8 1l2.2 4.5 4.8.7-3.5 3.4.8 4.9L8 12l-4.3 2.5.8-4.9L1 6.2l4.8-.7z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-dim)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div>
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-xdim)" }}>{t.role}</div>
              </div>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   BOTTOM CTA
───────────────────────────────────────────── */
function BottomCTA() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll>
          <div
            className="relative overflow-hidden rounded-3xl px-8 md:px-16 py-16 md:py-24 text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.18) 0%, rgba(99,102,241,0.12) 50%, rgba(124,58,237,0.1) 100%)",
              border: "1px solid rgba(124,58,237,0.22)",
              boxShadow: "0 0 120px rgba(124,58,237,0.1)",
            }}
          >
            <div
              className="absolute top-0 left-1/4 w-80 h-80 rounded-full -translate-y-1/2 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(124,58,237,0.14), transparent 60%)",
                filter: "blur(60px)",
              }}
            />
            <div
              className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full translate-y-1/2 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(99,102,241,0.1), transparent 60%)",
                filter: "blur(60px)",
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-6">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: "rgba(124,58,237,0.12)",
                  border: "1px solid rgba(124,58,237,0.22)",
                  color: "var(--brand-light)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-[var(--emerald)]"
                  style={{ animation: "pulseG 2s ease-in-out infinite" }}
                />
                Demo personalizat gratuit
              </div>

              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-[700px] leading-tight">
                Gata să nu mai pierzi{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--brand-light), #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  niciun client?
                </span>
              </h2>

              <p className="text-base max-w-[480px]" style={{ color: "var(--text-dim)" }}>
                Configurăm totul în 48 de ore. Testează cu un demo live, adaptat afacerii tale.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 32px rgba(124,58,237,0.4), 0 4px 20px rgba(124,58,237,0.25)",
                  }}
                >
                  Solicită demo gratuit
                  <ArrowRight />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                  style={{
                    border: "1px solid rgba(124,58,237,0.3)",
                    color: "var(--brand-light)",
                    background: "rgba(124,58,237,0.06)",
                  }}
                >
                  Contactează-ne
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
   PAGE ROOT
───────────────────────────────────────────── */
export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <StatsSection />
      <ProblemSection />
      <HowItWorks />
      <Industries />
      <Modules />
      <Comparison />
      <PricingPreview />
      <FAQSection />
      <BottomCTA />
    </PageShell>
  );
}
