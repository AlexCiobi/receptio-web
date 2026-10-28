import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import ProcessTimeline from "./ProcessTimeline";

export const metadata: Metadata = {
  title: "Cum funcționează",
  description:
    "De la primul contact până la recepționerul tău AI activ non-stop. Descoperă procesul simplu în 4 pași prin care recepționerul îți preia apelurile și programările.",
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

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
        <RevealOnScroll>
          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white mt-4 mb-5">
            De la zero la{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, var(--brand-light) 0%, #E4E4E7 50%, var(--brand) 100%)",
                backgroundSize: "200% 200%",
                animation: "gradText 5s ease infinite",
              }}
            >
              recepționer AI activ
            </span>{" "}
            în câteva zile.
          </h1>
          <p
            className="text-lg max-w-[580px] mx-auto leading-relaxed"
            style={{ color: "var(--text-dim)" }}
          >
            Procesul nostru e simplu și transparent. Nu ai nevoie de cunoștințe tehnice,
            de o echipă IT sau de săptămâni de așteptare. Patru pași și ești live.
          </p>

          {/* Mini progress pills */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {[
              { num: "01", label: "Discuție", color: "#A1A1AA" },
              { num: "02", label: "Configurare", color: "#E4E4E7" },
              { num: "03", label: "Testare", color: "#818cf8" },
              { num: "04", label: "Live", color: "#22c55e" },
            ].map((p, i) => (
              <div key={p.num} className="flex items-center gap-2">
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{
                    background: `${p.color}10`,
                    border: `1px solid ${p.color}20`,
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                    style={{ background: `${p.color}25`, color: p.color }}
                  >
                    {p.num}
                  </span>
                  <span className="text-xs font-semibold hidden sm:inline" style={{ color: p.color }}>
                    {p.label}
                  </span>
                </div>
                {i < 3 && (
                  <svg width="16" height="8" viewBox="0 0 16 8" fill="none" className="hidden sm:block">
                    <path d="M0 4h12M10 1l3 3-3 3" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   WHAT YOU GET
───────────────────────────────────────────── */
function WhatYouGet() {
  const items = [
    {
      title: "Dashboard live",
      desc: "Toate conversațiile, programările și metricile într-un singur loc. Vedeți în timp real ce face recepționerul pentru afacerea dumneavoastră.",
      gradient: "linear-gradient(135deg, rgba(255,255,255,0.036), rgba(255,255,255,0.015))",
      iconColor: "#A1A1AA",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#A1A1AA" strokeWidth="1.5" />
          <path d="M3 9h18M9 9v12" stroke="#A1A1AA" strokeWidth="1.5" />
          <circle cx="15" cy="15" r="2" fill="#A1A1AA" opacity="0.3" />
        </svg>
      ),
    },
    {
      title: "Suport dedicat",
      desc: "Echipa noastră este mereu la un mesaj distanță. Ajustăm, optimizăm și vă ajutăm oricând aveți nevoie.",
      gradient: "linear-gradient(135deg, rgba(129,140,248,0.06), rgba(255,255,255,0.015))",
      iconColor: "#818cf8",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#818cf8" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3" stroke="#818cf8" strokeWidth="1.5" />
          <path d="M12 3v6M12 15v6M3 12h6M15 12h6" stroke="#818cf8" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Fără contract pe termen lung",
      desc: "Abonamentul este lunar. Puteți anula oricând, fără penalități, fără explicații.",
      gradient: "linear-gradient(135deg, rgba(228,228,231,0.06), rgba(255,255,255,0.018))",
      iconColor: "#E4E4E7",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-2" stroke="#E4E4E7" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9 15l9-9M13 6h5v5" stroke="#E4E4E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Actualizări continue",
      desc: "Recepționerul devine tot mai performant. Funcționalități noi, îmbunătățiri și optimizări fără cost suplimentar.",
      gradient: "linear-gradient(135deg, rgba(34,197,94,0.06), rgba(34,197,94,0.02))",
      iconColor: "#22c55e",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="6" stroke="#22c55e" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2" fill="#22c55e" opacity="0.4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mt-4">
            Nu doar un AI.{" "}
            <span style={{ color: "var(--brand-light)" }}>Un partener complet.</span>
          </h2>
          <p className="text-base max-w-[520px] mx-auto mt-4" style={{ color: "var(--text-dim)" }}>
            Pe lângă recepționerul AI, primești tot suportul de care ai nevoie ca totul să meargă perfect.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="rv flex gap-5 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group"
              style={{
                background: item.gradient,
                border: `1px solid ${item.iconColor}12`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${item.iconColor}10`,
                  border: `1px solid ${item.iconColor}20`,
                }}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FAQ
───────────────────────────────────────────── */
const faqs = [
  {
    q: "Cât durează tot procesul, de la primul contact până la lansare?",
    a: "De obicei, între 3 și 5 zile lucrătoare. Dacă ai toate informațiile pregătite, putem fi live și în 48 de ore.",
  },
  {
    q: "Trebuie să am cunoștințe tehnice?",
    a: "Nu. Noi ne ocupăm de toată partea tehnică. Tu trebuie doar să ne spui despre afacerea ta și să aprobi configurarea finală.",
  },
  {
    q: "Pot schimba setările după lansare?",
    a: "Oricând. Ai acces la un dashboard unde poți modifica programul, serviciile, prețurile și FAQ-urile. Schimbările se reflectă instant.",
  },
  {
    q: "Ce se întâmplă dacă AI-ul nu știe răspunsul?",
    a: "Recepționerul transferă apelul sau trimite o notificare. Definim împreună regulile de escaladare pentru ca niciun client să nu rămână fără răspuns.",
  },
  {
    q: "Funcționează și pentru afaceri cu mai mulți angajați?",
    a: "Da. Recepționerul poate direcționa apeluri către persoane diferite în funcție de serviciu, disponibilitate sau program.",
  },
];

function FAQ() {
  return (
    <section className="py-24">
      <div className="max-w-[760px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-12">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mt-4">
            Ai întrebări despre proces?
          </h2>
        </RevealOnScroll>

        <RevealOnScroll stagger className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const colors = ["#A1A1AA", "#E4E4E7", "#818cf8", "#A1A1AA", "#22c55e"];
            const c = colors[i % colors.length];
            return (
              <div
                key={faq.q}
                className="rv rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(135deg, ${c}06, transparent)`,
                  border: `1px solid ${c}10`,
                }}
              >
                <div className="flex items-start gap-3 mb-2">
                  <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-bold mt-0.5"
                    style={{ background: `${c}15`, color: c }}
                  >
                    ?
                  </span>
                  <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
                    {faq.q}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed pl-9" style={{ color: "var(--text-dim)" }}>
                  {faq.a}
                </p>
              </div>
            );
          })}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA
───────────────────────────────────────────── */
function BottomCTA() {
  return (
    <section className="pb-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll>
          <div
            className="relative rounded-3xl px-8 py-14 md:px-14 text-center overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.072), rgba(255,255,255,0.03))",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {/* Decorative rings */}
            <div
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full"
              style={{ border: "1px solid rgba(255,255,255,0.048)" }}
            />
            <div
              className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full"
              style={{ border: "1px solid rgba(255,255,255,0.04)" }}
            />

            <div className="relative z-10">

              <h2 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white mb-4">
                Gata să nu mai pierzi clienți?
              </h2>
              <p className="text-base mb-8 max-w-[480px] mx-auto" style={{ color: "var(--text-dim)" }}>
                Programați un demo și vă arătăm exact cum va funcționa recepționerul pentru afacerea dumneavoastră.
                Fără obligații, fără presiune.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-[color:var(--on-brand)] transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 32px rgba(255,255,255,0.24), 0 4px 20px rgba(255,255,255,0.15)",
                  }}
                >
                  Solicită un demo
                  <ArrowRight />
                </Link>
                <Link
                  href="/preturi"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                  style={{
                    color: "var(--brand-light)",
                    border: "1px solid rgba(255,255,255,0.18)",
                    background: "rgba(255,255,255,0.036)",
                  }}
                >
                  Vezi prețuri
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
export default function ProcesPage() {
  return (
    <PageShell>
      <Hero />
      <ProcessTimeline />
      <WhatYouGet />
      <FAQ />
      <BottomCTA />
    </PageShell>
  );
}
