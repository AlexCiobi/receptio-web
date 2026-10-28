import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import HeroStage from "@/components/hero/HeroStage";
import ChannelFlow from "@/components/flow/ChannelFlow";
import RevealOnScroll from "@/components/RevealOnScroll";
import HfPicture from "@/components/media/HfPicture";
import LoopVideo from "@/components/media/LoopVideo";
import { MEDIA } from "@/components/media/higgsfield";
import FAQSection from "./FAQSection";
import {
  Globe,
  Mail,
  MessageCircle,
  Moon,
  Phone,
  PhoneMissed,
  Scissors,
  Star,
  UtensilsCrossed,
  Wallet,
  Wrench,
} from "lucide-react";
import { Tooth } from "@/components/icons";

export const metadata: Metadata = {
  title: "Receptio | Recepționerul AI care răspunde non-stop",
  description:
    "Preluăm apelurile, răspundem pe WhatsApp și facem programări automat, în română și engleză, non-stop.",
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
   HERO — scroll-driven exploded phone
───────────────────────────────────────────── */
function Hero() {
  return <HeroStage film />;
}

/* ─────────────────────────────────────────────
   PROBLEM SECTION
───────────────────────────────────────────── */
function ProblemSection() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Unde se pierd{" "}
            <span style={{ color: "rgba(248,113,113,0.9)" }}>clienții?</span>
          </h2>
          <p className="text-base max-w-[560px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Un apel nepreluat e de obicei un client care sună la următorul de pe Google.
          </p>
        </RevealOnScroll>

        <RevealOnScroll className="mb-6">
          <div className="relative overflow-hidden rounded-2xl" style={{ border: "1px solid var(--border)" }}>
            <HfPicture
              still={MEDIA.apelPierdut}
              sizes="(min-width: 1200px) 1104px, 100vw"
              className="block h-auto w-full aspect-[21/9] object-cover max-sm:aspect-[4/3] max-sm:object-[30%_50%]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 55%, rgba(10,10,11,0.55))" }}
            />
          </div>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              Icon: PhoneMissed,
              title: "În pauza de masă",
              text: "Recepționera e la masă sau cu un client în față. Telefonul sună în gol.",
              color: "#f87171",
            },
            {
              Icon: Moon,
              title: "Seara și în weekend",
              text: "Mulți sună după program, când au și ei timp. La ora aia nu răspunde nimeni.",
              color: "#fb923c",
            },
            {
              Icon: Wallet,
              title: "~4.000 RON pe lună",
              text: "costă un recepționer angajat full-time, care lucrează 8 ore pe zi.",
              color: "#fbbf24",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rv flex flex-col gap-4 p-7 rounded-2xl"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${item.color}14`, border: `1px solid ${item.color}33`, color: item.color }}
              >
                <item.Icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">
                {item.title}
              </h3>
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
      desc: "Adaptăm recepționerul pe specificul afacerii tale. Testăm totul înainte să fie activ.",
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
      desc: "Recepționerul preia apeluri și mesaje 24/7. Dvs. vă concentrați pe ceea ce contează: afacerea.",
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
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-white">
            Trei pași.{" "}
            <span style={{ color: "var(--brand-light)" }}>Live în 48 de ore.</span>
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
                    background: "rgba(255,255,255,0.048)",
                    border: "1px solid rgba(255,255,255,0.084)",
                  }}
                >
                  {step.icon}
                </div>
                <span
                  className="font-[family-name:var(--font-bricolage)] text-5xl font-extrabold"
                  style={{ color: "rgba(255,255,255,0.036)" }}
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
      Icon: Tooth,
      title: "Clinici dentare",
      desc: "Programări automate, confirmări și anulări. Telefonul e preluat și în pauza de masă.",
      media: MEDIA.clinica,
    },
    {
      href: "/saloane",
      Icon: Scissors,
      title: "Saloane de frumusețe",
      desc: "Clienții doresc programare la orice oră. Recepționerul le răspunde instant, inclusiv la 22:00.",
      media: MEDIA.salon,
    },
    {
      href: "/restaurante",
      Icon: UtensilsCrossed,
      title: "Restaurante",
      desc: "Rezervări telefonice gestionate automat, chiar și în orele de vârf când toată echipa e ocupată.",
      media: MEDIA.restaurant,
    },
    {
      href: "/service-auto",
      Icon: Wrench,
      title: "Service-uri auto",
      desc: "Programări ITP, informații despre prețuri și disponibilitate piese, fără să sune telefonul non-stop.",
      media: MEDIA.serviceAuto,
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Construit pentru{" "}
            <span style={{ color: "var(--brand-light)" }}>afacerea ta</span>
          </h2>
          <p className="text-base max-w-[480px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Recepționerul se adaptează la specificul fiecărei industrii cu limbaj, flux și reguli personalizate.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 gap-5">
          {industries.map((ind) => (
            <Link
              key={ind.href}
              href={ind.href}
              className="rv group flex flex-col gap-4 p-7 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <LoopVideo
                loop={ind.media}
                sizes="(min-width: 1200px) 552px, (min-width: 640px) 50vw, 100vw"
                className="-mx-7 -mt-7 mb-1 aspect-[3/2]"
              />
              <div className="flex items-center justify-between">
                <span
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--brand-light)",
                  }}
                >
                  <ind.Icon size={22} strokeWidth={1.75} />
                </span>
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
      Icon: Phone,
      name: "Agent vocal",
      desc: "Preia apeluri telefonice non-stop, face programări direct în calendar și trimite SMS de confirmare. Voce naturală în română.",
      features: ["Disponibil 24/7", "Programări automate", "SMS confirmare", "Transfer la om"],
      span: "md:col-span-2 md:row-span-2",
      highlight: true,
    },
    {
      Icon: MessageCircle,
      name: "WhatsApp Business",
      media: MEDIA.modulWhatsapp,
      desc: "Răspunde instant pe WhatsApp. Programări, întrebări, remindere, toate automat.",
      features: ["Răspunsuri instant", "Remindere automate"],
      span: "",
      highlight: false,
    },
    {
      Icon: Globe,
      name: "Chat pe site",
      media: MEDIA.modulChat,
      desc: "Widget de chat integrat pe site-ul tău. Vizitatorii primesc răspuns în secunde.",
      features: ["Fereastră în culorile tale", "Date de contact salvate"],
      span: "",
      highlight: false,
    },
    {
      Icon: Star,
      name: "Răspunsuri review-uri",
      media: MEDIA.modulReview,
      desc: "Răspunsuri personalizate la review-urile de pe Google, automat.",
      features: ["Google Business", "Ton personalizat"],
      span: "",
      highlight: false,
    },
    {
      Icon: Mail,
      name: "Emailuri automate",
      media: MEDIA.modulEmail,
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
                background: "linear-gradient(135deg, rgba(255,255,255,0.072), rgba(255,255,255,0.03))",
                border: "1px solid rgba(255,255,255,0.15)",
                boxShadow: "0 0 80px rgba(255,255,255,0.048)",
              }}
            >
              <div className="relative -mx-8 -mt-8 overflow-hidden rounded-t-2xl">
                <HfPicture
                  still={MEDIA.apelNoaptea}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="block h-auto w-full aspect-[16/9] object-cover object-[50%_72%]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 50%, rgba(20,20,22,0.85))" }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.072)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--brand-light)",
                  }}
                >
                  <Phone size={24} strokeWidth={1.75} />
                </div>
                <span
                  className="text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    color: "var(--on-brand)",
                    boxShadow: "0 0 16px rgba(255,255,255,0.18)",
                  }}
                >
                  RECOMANDAT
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

              <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                <div className="font-[family-name:var(--font-bricolage)] text-xl md:text-2xl font-bold text-white whitespace-nowrap">
                  Preț la cerere
                </div>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[color:var(--on-brand)] whitespace-nowrap transition-all hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 20px rgba(255,255,255,0.18)",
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
                className="flex flex-col gap-3 p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                {mod.media && (
                  <div className="-mx-6 -mt-6 mb-1 overflow-hidden">
                    <HfPicture
                      still={mod.media}
                      sizes="(min-width: 768px) 280px, 100vw"
                      className="block h-auto w-full aspect-[16/10] object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--brand-light)" }}>
                    <mod.Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-xdim)" }}>
                    Preț la cerere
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
    { feature: "Program", us: "Non-stop, inclusiv sărbători", them: "8 ore pe zi, 5 zile pe săptămână" },
    { feature: "Cost lunar", us: "Mult sub un salariu", them: "~4.000 RON" },
    { feature: "Apeluri deodată", us: "Mai multe în paralel", them: "Unul singur" },
    { feature: "Limbi", us: "Română și engleză", them: "Depinde de om" },
    { feature: "Concedii", us: "Nu are", them: "Concediu, medical" },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-5 text-white">
            Recepționer AI vs. recepționer clasic
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div
            className="rounded-2xl overflow-hidden max-w-[800px] mx-auto"
            style={{ border: "1px solid var(--border)" }}
          >
            {/* Header */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 px-4 sm:px-6 py-4 text-sm font-bold"
              style={{ background: "rgba(255,255,255,0.036)" }}
            >
              <div className="hidden sm:block" />
              <div className="text-center" style={{ color: "var(--brand-light)" }}>Recepționer AI</div>
              <div className="text-center" style={{ color: "var(--text-xdim)" }}>Recepționer</div>
            </div>
            {/* Rows */}
            {rows.map((row, i) => (
              <div
                key={row.feature}
                className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-1.5 sm:gap-4 px-4 sm:px-6 py-4 text-sm"
                style={{
                  background: i % 2 === 0 ? "transparent" : "var(--surface)",
                }}
              >
                <div className="col-span-2 sm:col-span-1 text-xs sm:text-sm font-medium text-white">{row.feature}</div>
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
                "linear-gradient(135deg, rgba(255,255,255,0.108) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.06) 100%)",
              border: "1px solid rgba(255,255,255,0.132)",
              boxShadow: "0 0 120px rgba(255,255,255,0.06)",
            }}
          >
            <LoopVideo
              loop={MEDIA.final}
              sizes="(min-width: 1200px) 1104px, 100vw"
              className="absolute! inset-0"
              objectPosition="70% 50%"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(10,10,11,0.82), rgba(10,10,11,0.55) 70%, rgba(10,10,11,0.35))",
              }}
            />
            <div
              className="absolute top-0 left-1/4 w-80 h-80 rounded-full -translate-y-1/2 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(255,255,255,0.084), transparent 60%)",
                filter: "blur(60px)",
              }}
            />
            <div
              className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full translate-y-1/2 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(255,255,255,0.05), transparent 60%)",
                filter: "blur(60px)",
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-6">

              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-[700px] leading-tight">
                Gata să nu mai pierzi{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--brand-light), #E4E4E7)",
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
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-[color:var(--on-brand)] transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                    boxShadow: "0 0 32px rgba(255,255,255,0.24), 0 4px 20px rgba(255,255,255,0.15)",
                  }}
                >
                  Solicită demo gratuit
                  <ArrowRight />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                  style={{
                    border: "1px solid rgba(255,255,255,0.18)",
                    color: "var(--brand-light)",
                    background: "rgba(255,255,255,0.036)",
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
      <ProblemSection />
      <ChannelFlow />
      <HowItWorks />
      <Industries />
      <Modules />
      <Comparison />
      <FAQSection />
      <BottomCTA />
    </PageShell>
  );
}
