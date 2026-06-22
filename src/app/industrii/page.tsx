import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Industrii",
  description:
    "Recepționerul se adaptează perfect fiecărei industrii: clinici dentare, saloane de frumusețe, restaurante și service-uri auto. Programări automate, non-stop.",
};

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const industries = [
  {
    href: "/clinici",
    emoji: "\u{1F9B7}",
    title: "Clinici dentare",
    description:
      "Recepționerul preia apelurile cabinetului dentar, programează consultații și trimite confirmări automate pacienților. Non-stop, inclusiv weekend.",
  },
  {
    href: "/saloane",
    emoji: "\u{1F487}",
    title: "Saloane de frumusețe",
    description:
      "Programări automate pentru coafor, manichiură, cosmetică și orice alt serviciu. Clientele tale rezervă fără timp de așteptare.",
  },
  {
    href: "/restaurante",
    emoji: "\u{1F37D}\u{FE0F}",
    title: "Restaurante",
    description:
      "Rezervări telefonice preluate automat, confirmate instant și sincronizate cu planul de mese. Zero apeluri pierdute în orele de vârf.",
  },
  {
    href: "/service-auto",
    emoji: "\u{1F527}",
    title: "Service-uri auto",
    description:
      "Programări pentru ITP, revizii și reparații gestionate automat. Clienții sună, recepționerul răspunde și alocă intervalul potrivit.",
  },
];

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
            INDUSTRII
          </span>
          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white mt-4 mb-5">
            Recepționer AI pentru{" "}
            <span style={{ color: "var(--brand-light)" }}>fiecare industrie</span>
          </h1>
          <p
            className="text-lg max-w-[560px] mx-auto leading-relaxed"
            style={{ color: "var(--text-dim)" }}
          >
            Fiecare afacere are propriile nevoi. Recepționerul se adaptează fluxului de lucru și
            comunică în limba clienților dumneavoastră, indiferent de domeniu.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   INDUSTRY GRID
───────────────────────────────────────────── */
function IndustryGrid() {
  return (
    <section className="pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid sm:grid-cols-2 gap-6">
          {industries.map((ind) => (
            <RevealOnScroll key={ind.href}>
              <Link
                href={ind.href}
                className="group block rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[rgba(124,58,237,0.4)] hover:bg-[rgba(124,58,237,0.06)]"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="text-5xl block mb-5">{ind.emoji}</span>
                <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white mb-3">
                  {ind.title}
                </h3>
                <p
                  className="text-[0.95rem] leading-relaxed mb-5"
                  style={{ color: "var(--text-dim)" }}
                >
                  {ind.description}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: "var(--brand-light)" }}
                >
                  Află mai multe
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA
───────────────────────────────────────────── */
function BottomCta() {
  return (
    <section className="pb-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll>
          <div
            className="rounded-2xl p-10 md:p-14 text-center"
            style={{
              background: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            <h2 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white mb-4">
              Nu găsești industria ta?
            </h2>
            <p
              className="text-[0.95rem] leading-relaxed max-w-[480px] mx-auto mb-7"
              style={{ color: "var(--text-dim)" }}
            >
              Recepționerul funcționează pentru orice afacere care primește programări prin
              telefon. Spune-ne ce faci și configurăm totul în 48 de ore.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                  boxShadow:
                    "0 0 32px rgba(124,58,237,0.4), 0 4px 20px rgba(124,58,237,0.25)",
                }}
              >
                Programează un demo gratuit
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                style={{
                  color: "var(--brand-light)",
                  border: "1px solid rgba(124,58,237,0.3)",
                  background: "rgba(124,58,237,0.06)",
                }}
              >
                Contactează-ne
              </Link>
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
export default function IndustriiPage() {
  return (
    <PageShell>
      <Hero />
      <IndustryGrid />
      <BottomCta />
    </PageShell>
  );
}
