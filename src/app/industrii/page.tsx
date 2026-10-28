import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  Brain,
  Calculator,
  Dumbbell,
  Hotel,
  House,
  Landmark,
  Microscope,
  Pill,
  Plane,
  Scale,
  Scissors,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { Tooth } from "@/components/icons";

export const metadata: Metadata = {
  title: "Industrii",
  description:
    "Recepționerul se adaptează perfect fiecărei industrii: clinici, saloane, restaurante, service-uri auto, hoteluri, agenții imobiliare, cabinete medicale și multe altele. Programări automate, non-stop.",
};

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const industries = [
  {
    href: "/clinici",
    Icon: Tooth,
    title: "Clinici dentare",
    description:
      "Recepționerul preia apelurile cabinetului dentar, programează consultații și trimite confirmări automate pacienților. Non-stop, inclusiv weekend.",
  },
  {
    href: "/saloane",
    Icon: Scissors,
    title: "Saloane de frumusețe",
    description:
      "Programări automate pentru coafor, manichiură, cosmetică și orice alt serviciu. Clientele dumneavoastră rezervă fără timp de așteptare.",
  },
  {
    href: "/restaurante",
    Icon: UtensilsCrossed,
    title: "Restaurante",
    description:
      "Rezervări telefonice preluate automat, confirmate instant și sincronizate cu planul de mese. Telefonul e preluat și în orele de vârf.",
  },
  {
    href: "/service-auto",
    Icon: Wrench,
    title: "Service-uri auto",
    description:
      "Programări pentru ITP, revizii și reparații gestionate automat. Clienții sună, recepționerul răspunde și alocă intervalul potrivit.",
  },
  {
    href: "/industrii/clinici-private",
    Icon: Stethoscope,
    title: "Clinici private și cabinete medicale",
    description:
      "Programări pentru consultații, analize și investigații. Recepționerul gestionează apelurile pacienților, confirmă programările și oferă informații despre servicii și disponibilitate.",
  },
  {
    href: "/industrii/hoteluri",
    Icon: Hotel,
    title: "Hoteluri și pensiuni",
    description:
      "Rezervări de camere, întrebări despre facilități și disponibilitate. Recepționerul preia fiecare apel, confirmă rezervarea și trimite detaliile automat.",
  },
  {
    href: "/industrii/financiar",
    Icon: Landmark,
    title: "Instituții financiare și asigurări",
    description:
      "Programări pentru consultanță financiară, informații despre produse și servicii. Recepționerul direcționează fiecare client către departamentul potrivit.",
  },
  {
    href: "/industrii/imobiliare",
    Icon: House,
    title: "Agenții imobiliare",
    description:
      "Programări pentru vizionări, informații despre proprietăți disponibile și prețuri. Recepționerul califică fiecare potențial client înainte de a-l direcționa către agent.",
  },
  {
    href: "/industrii/avocatura",
    Icon: Scale,
    title: "Birouri de avocatură și cabinete notariale",
    description:
      "Programări pentru consultații juridice, informații despre acte necesare și taxe. Recepționerul preia apelurile și organizează agenda echipei.",
  },
  {
    href: "/industrii/contabilitate",
    Icon: Calculator,
    title: "Firme de contabilitate",
    description:
      "Programări pentru consultanță fiscală, întrebări despre documente și termene. Recepționerul gestionează cererile clienților și programează întâlnirile automat.",
  },
  {
    href: "/industrii/spa-wellness",
    Icon: Sparkles,
    title: "Centre spa și wellness",
    description:
      "Programări pentru masaje, tratamente și terapii. Recepționerul oferă informații despre servicii, prețuri și disponibilitate, non-stop.",
  },
  {
    href: "/industrii/fitness",
    Icon: Dumbbell,
    title: "Centre fitness și săli de sport",
    description:
      "Informații despre abonamente, programări pentru antrenamente personale și cursuri de grup. Recepționerul răspunde la întrebări și înscrie clienți noi.",
  },
  {
    href: "/industrii/laboratoare",
    Icon: Microscope,
    title: "Laboratoare de analize și centre de imagistică",
    description:
      "Programări pentru recoltări, investigații și rezultate. Recepționerul oferă informații despre pregătirea necesară și disponibilitate.",
  },
  {
    href: "/industrii/turism",
    Icon: Plane,
    title: "Agenții de turism",
    description:
      "Informații despre pachete turistice, rezervări și oferte speciale. Recepționerul preia cererile clienților și programează consultații cu agenții de vânzări.",
  },
  {
    href: "/industrii/psihologie",
    Icon: Brain,
    title: "Cabinete de psihologie",
    description:
      "Programări pentru ședințe de terapie și evaluări psihologice. Recepționerul gestionează agenda terapeutului cu discreție și profesionalism.",
  },
  {
    href: "/industrii/farmacii",
    Icon: Pill,
    title: "Farmacii",
    description:
      "Informații despre disponibilitatea medicamentelor, programări pentru servicii farmaceutice și comenzi telefonice. Recepționerul preia fiecare solicitare.",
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <RevealOnScroll key={ind.href}>
              <Link
                href={ind.href}
                className="group block rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[rgba(255,255,255,0.24)] hover:bg-[rgba(255,255,255,0.036)]"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--brand-light)",
                  }}
                >
                  <ind.Icon size={22} strokeWidth={1.75} />
                </span>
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
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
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
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-[color:var(--on-brand)] transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                  boxShadow:
                    "0 0 32px rgba(255,255,255,0.24), 0 4px 20px rgba(255,255,255,0.15)",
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
                  border: "1px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.036)",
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
