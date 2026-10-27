import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import DemoForm from "./DemoForm";
import { CircleX, Settings, Target, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Demo Receptio",
  description:
    "Solicită un demo personalizat. Îți arătăm cum funcționează recepționerul, adaptat afacerii tale.",
};

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-36 pb-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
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
            Demo personalizat
          </div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white mb-5">
            Testează recepționerul{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--brand-light) 0%, #c084fc 50%, var(--brand) 100%)",
                backgroundSize: "200% 200%",
                animation: "gradText 5s ease infinite",
              }}
            >
              cum funcționează
            </span>
          </h1>
          <p className="text-lg max-w-[520px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Fără obligații. Îți arătăm totul într-un demo live.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   BENEFITS STRIP
───────────────────────────────────────────── */
function BenefitsStrip() {
  const benefits = [
    { Icon: Video, text: "Demo live" },
    { Icon: Target, text: "Adaptat afacerii tale" },
    { Icon: Settings, text: "Configurare inclusă" },
    { Icon: CircleX, text: "Anulezi oricând" },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-4">
      <div className="flex flex-wrap justify-center gap-4">
        {benefits.map((b) => (
          <div
            key={b.text}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--text-dim)",
            }}
          >
            <b.Icon size={16} strokeWidth={1.75} style={{ color: "var(--brand-light)" }} />
            {b.text}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FORM SECTION
───────────────────────────────────────────── */
function FormSection() {
  return (
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="max-w-[760px] mx-auto">
          <RevealOnScroll className="mb-8">
            <h2 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white mb-2">
              Completează formularul
            </h2>
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>
              Te contactăm în 24 de ore și configurăm totul împreună.
            </p>
          </RevealOnScroll>
          <RevealOnScroll>
            <DemoForm />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   WHAT HAPPENS NEXT
───────────────────────────────────────────── */
function WhatHappensNext() {
  const steps = [
    {
      num: "1",
      title: "Te contactăm în 24h",
      desc: "Un specialist din echipa noastră te va suna sau îți va scrie pentru a înțelege exact nevoile afacerii tale.",
    },
    {
      num: "2",
      title: "Configurăm AI-ul în 48h",
      desc: "Setăm knowledge base-ul, tonul vocii, serviciile și programul. Tu aprobi, noi implementăm.",
    },
    {
      num: "3",
      title: "Ești live cu recepționerul",
      desc: "Redirecționezi apelurile și de acum recepționerul preia tot. Monitorizezi din dashboard în timp real.",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-12">
          <span className="sec-tag">Următorii pași</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Ce se întâmplă după ce trimiți cererea
          </h2>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid md:grid-cols-3 gap-6 max-w-[900px] mx-auto">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rv relative flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="font-[family-name:var(--font-bricolage)] text-6xl font-extrabold leading-none select-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.04))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {step.num}
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white">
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
   BOTTOM CTA
───────────────────────────────────────────── */
function BottomCTA() {
  return (
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
        <RevealOnScroll>
          <p className="text-sm mb-3" style={{ color: "var(--text-dim)" }}>
            Preferi să afli mai întâi prețul?
          </p>
          <a
            href="mailto:contact@receptio.ro"
            className="text-sm font-semibold transition-colors hover:text-white"
            style={{ color: "var(--brand-light)" }}
          >
            Scrie-ne pe contact@receptio.ro →
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────────── */
export default function DemoPage() {
  return (
    <PageShell>
      <Hero />
      <BenefitsStrip />
      <FormSection />
      <WhatHappensNext />
      <BottomCTA />
    </PageShell>
  );
}
