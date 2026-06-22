import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Recepționer AI pentru Clinici Dentare",
  description:
    "Recepționerul preia apelurile cabinetului tău dentar non-stop, face programări automate și trimite confirmări pacienților. Fără apeluri pierdute, fără recepționera suprasolicitată.",
};

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="flex flex-col items-center text-center gap-6 max-w-[760px] mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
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
            Recepționer AI pentru Clinici Dentare
          </div>

          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white">
            Pacienții tăi sună.{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--brand-light) 0%, #c084fc 50%, var(--brand) 100%)",
                backgroundSize: "200% 200%",
                animation: "gradText 5s ease infinite",
              }}
            >
              Mereu răspunde cineva.
            </span>
          </h1>

          <p
            className="text-lg leading-relaxed max-w-[560px]"
            style={{ color: "var(--text-dim)" }}
          >
            Recepționerul preia fiecare apel la cabinet, programează consultațiile și trimite
            confirmări automate, 24 de ore pe zi, inclusiv weekend și sărbători. Fără apeluri
            pierdute, fără pacienți nervosi.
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
              Programează un demo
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
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROBLEMS
───────────────────────────────────────────── */
function Problems() {
  const problems = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke="#f87171" strokeWidth="1.5" />
          <path d="M11 7v4M11 15v.5" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Apeluri pierdute în pauza de masă",
      desc: "Pacienții sună exact când recepționera este la masă sau între consultații. Apelul se pierde și clientul merge la concurența.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="4" width="16" height="15" rx="2" stroke="#f87171" strokeWidth="1.5" />
          <path d="M7 2v4M15 2v4M3 9h16" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 13h6M8 16h4" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Programări anulate fără confirmare",
      desc: "Pacienții uită de programare sau o anulează fără să anunțe. Sloturile rămân goale, venitul scade.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="8" r="4" stroke="#f87171" strokeWidth="1.5" />
          <path d="M4 19c0-3.866 3.134-7 7-7h0c3.866 0 7 3.134 7 7" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Recepționera suprasolicitată",
      desc: "Între preluarea apelurilor, gestionarea programărilor și răspunsul la întrebări repetitive, recepționera nu mai are timp pentru sarcini cu adevărat importante.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3a8 8 0 100 16A8 8 0 0011 3z" stroke="#f87171" strokeWidth="1.5" />
          <path d="M11 7v5l3 2" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Apeluri seara și în weekend",
      desc: "Pacienții nu respectă orarul de birou. Sună la 20:00 sau sâmbăta dimineața, și nimeni nu răspunde. Oportunitate pierdută.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">Problemele tale</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Recunoști aceste situații?
          </h2>
          <p className="text-base max-w-[500px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Fiecare cabinet dentar se confruntă cu aceleași provocări. Recepționerul le rezolvă pe toate.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid sm:grid-cols-2 gap-5">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rv flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(248,113,113,0.08)",
                  border: "1px solid rgba(248,113,113,0.14)",
                }}
              >
                {p.icon}
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {p.desc}
              </p>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SOLUTION
───────────────────────────────────────────── */
function Solution() {
  const convo = [
    { r: "ai", t: "Bună ziua! Ati sunat la Cabinet Dental Dr. Popa. Cum va pot ajuta?" },
    { r: "user", t: "Bună seara. As vrea să fac o programare pentru o consultație." },
    { r: "ai", t: "Desigur! Pentru ce tip de consultație: control de rutină, curatare sau tratament?" },
    { r: "user", t: "Un control de rutină și o curatare, va rog." },
    { r: "ai", t: "Mâine avem disponibil joi la 11:00 sau vineri la 15:00. Care va convine?" },
    { r: "user", t: "Joi la 11 e perfect." },
    {
      r: "ai",
      t: "V-am programat joi, oră 11:00. Trimit un SMS de confirmare pe numarul dumneavoastră acum.",
    },
  ];

  const benefits = [
    "Răspunde instant, indiferent de oră",
    "Programează direct în calendar",
    "Trimite SMS și WhatsApp de confirmare",
    "Reamintește pacientul cu 24h înainte",
    "Gestionează anulările și reprogramările",
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left */}
          <RevealOnScroll>
            <span className="sec-tag">Soluția noastră</span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-5 text-white">
              Un asistent dentar AI,{" "}
              <span style={{ color: "var(--brand-light)" }}>mereu disponibil</span>
            </h2>
            <p className="text-base mb-7" style={{ color: "var(--text-dim)" }}>
              Recepționerul preia fiecare apel cu profesionalism, face programări în timp real și
              elimină no-show-urile prin remindere automate. Tu te concentrezi pe pacienți.
            </p>
            <ul className="flex flex-col gap-3">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "var(--text-dim)" }}
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5l2.5 2.5L8 2.5"
                        stroke="var(--emerald)"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  {b}
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          {/* Right — conversation */}
          <RevealOnScroll>
            <div
              className="rounded-3xl p-6 flex flex-col gap-3"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "0 0 60px rgba(124,58,237,0.04)",
              }}
            >
              <div
                className="flex items-center gap-3 mb-2 pb-4"
                
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                  style={{
                    background: "linear-gradient(135deg, var(--brand), var(--brand-light))",
                  }}
                >
                  R
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Receptio</div>
                  <div
                    className="text-xs flex items-center gap-1.5"
                    style={{ color: "var(--emerald)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)]"
                      style={{ animation: "pulseG 2s ease-in-out infinite" }}
                    />
                    Activ 24/7
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {convo.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.r === "ai" ? "self-start rounded-bl-sm" : "self-end rounded-br-sm"
                    }`}
                    style={{
                      background:
                        m.r === "ai" ? "rgba(124,58,237,0.08)" : "rgba(255,255,255,0.04)",
                      border:
                        m.r === "ai"
                          ? "1px solid rgba(124,58,237,0.1)"
                          : "1px solid rgba(255,255,255,0.04)",
                      color: m.r === "ai" ? "#c4b5fd" : "rgba(255,255,255,0.55)",
                    }}
                  >
                    {m.t}
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   MODULES
───────────────────────────────────────────── */
function Modules() {
  const modules = [
    {
      emoji: "📞",
      title: "Voice Agent",
      price: "750",
      popular: true,
      desc: "Preia apeluri telefonice non-stop, face programări direct în calendar și trimite SMS de confirmare. Voce naturală în română.",
      features: ["Disponibil 24/7", "Programări automate", "SMS confirmare", "Gestionare anulări"],
    },
    {
      emoji: "💬",
      title: "WhatsApp",
      price: "350",
      popular: false,
      desc: "Bot conversațional pe WhatsApp care răspunde la întrebări, face programări și trimite remindere cu 24h înainte de consultație.",
      features: ["Răspunsuri instant", "Remindere automate", "Reprogramări", "Mesaje personalizate"],
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">Module recomandate</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Ce recomandăm pentru{" "}
            <span style={{ color: "var(--brand-light)" }}>clinici dentare</span>
          </h2>
          <p className="text-base max-w-[500px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Combinatia Voice + WhatsApp acopera 100% din canalele prin care pacienții te contactează.
          </p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="grid md:grid-cols-2 gap-6 max-w-[860px] mx-auto">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="rv relative flex flex-col gap-5 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2"
              style={{
                background: mod.popular
                  ? "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(99,102,241,0.05))"
                  : "var(--surface)",
                border: mod.popular
                  ? "1px solid rgba(124,58,237,0.25)"
                  : "1px solid var(--border)",
                boxShadow: mod.popular ? "0 0 60px rgba(124,58,237,0.08)" : "none",
              }}
            >
              {mod.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="text-[11px] font-bold px-4 py-1.5 rounded-full tracking-wider whitespace-nowrap"
                    style={{
                      background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                      color: "#fff",
                      boxShadow: "0 0 20px rgba(124,58,237,0.4)",
                    }}
                  >
                    RECOMANDAT
                  </span>
                </div>
              )}

              <div className={`flex items-center justify-between ${mod.popular ? "mt-2" : ""}`}>
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: "rgba(124,58,237,0.1)",
                    border: "1px solid rgba(124,58,237,0.15)",
                  }}
                >
                  {mod.emoji}
                </div>
                <div className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
                  {mod.price}{" "}
                  <span className="text-sm font-normal" style={{ color: "var(--text-dim)" }}>
                    RON/lună
                  </span>
                </div>
              </div>

              <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">
                {mod.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {mod.desc}
              </p>

              <ul className="flex flex-col gap-2">
                {mod.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: "var(--text-dim)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                      <circle cx="7" cy="7" r="6" stroke="var(--emerald)" strokeWidth="1.2" />
                      <path
                        d="M4.5 7l1.8 1.8 3-3.6"
                        stroke="var(--emerald)"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealOnScroll>

        <RevealOnScroll className="text-center mt-10">
          <p className="text-sm" style={{ color: "var(--text-xdim)" }}>
            Combinatia recomandata:{" "}
            <span style={{ color: "var(--brand-light)" }}>Voice + WhatsApp = 1.000 RON/lună</span>
            {" "}· Toate modulele disponibile pe{" "}
            <Link
              href="/preturi"
              className="underline transition-colors hover:text-white"
              style={{ color: "var(--brand-light)" }}
            >
              pagina de prețuri
            </Link>
          </p>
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
            className="relative overflow-hidden rounded-3xl px-10 py-16 md:py-24 text-center"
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-2"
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
                Testează recepționerul pentru{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--brand-light), #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Clinica Dentara
                </span>
              </h2>

              <p className="text-base max-w-[480px]" style={{ color: "var(--text-dim)" }}>
                Configurează-l în 15 minute și vei vedea diferenta din prima zi. Zero apeluri
                pierdute, pacienți confirmați, cabinet organizat.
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
                  Programează un demo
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
export default function CliniciPage() {
  return (
    <PageShell>
      <Hero />
      <Problems />
      <Solution />
      <Modules />
      <BottomCTA />
    </PageShell>
  );
}
