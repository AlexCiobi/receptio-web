import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Recepționer AI pentru Service Auto",
  description:
    "Recepționerul preia programările ITP și reparații non-stop, răspunde la întrebări despre estimări și disponibilitate piese și actualizează clienții cu statusul mașinii.",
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
              background: "rgba(59,130,246,0.08)",
              border: "1px solid rgba(59,130,246,0.2)",
              color: "#93c5fd",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "#60a5fa",
                animation: "pulseG 2s ease-in-out infinite",
              }}
            />
            Recepționer AI pentru Service Auto
          </div>

          <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white">
            Programări ITP și reparații.{" "}
            <span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--brand-light) 0%, #c084fc 50%, var(--brand) 100%)",
                backgroundSize: "200% 200%",
                animation: "gradText 5s ease infinite",
              }}
            >
              Automat, non-stop.
            </span>
          </h1>

          <p
            className="text-lg leading-relaxed max-w-[560px]"
            style={{ color: "var(--text-dim)" }}
          >
            Recepționerul preia programările ITP și de service 24/7, răspunde la întrebări despre
            estimări și disponibilitate piese și ține clienții la curent cu statusul mașinii.
            fără să blocheze linia telefonică a mecanicilor.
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
          <rect x="3" y="4" width="16" height="15" rx="2" stroke="#f87171" strokeWidth="1.5" />
          <path d="M7 2v4M15 2v4M3 9h16" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7 14h8" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Programări ITP în ultimul moment",
      desc: "Clienții sună cu o zi înainte ca expirul să se împlinească. Volumul de programări ITP e imposibil de gestionat manual în sezonul de vârf.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke="#f87171" strokeWidth="1.5" />
          <path d="M8 11h6M11 8v6" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Estimări reparații la telefon",
      desc: "\"Cât costă o schimbare de ambreiaj?\", \"Cât durează o verificare completă?\" Clienții cer estimări la telefon și mecanicii pierd timp prețios în loc să lucreze.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 8h14M4 12h10M4 16h6" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="15" r="3" stroke="#f87171" strokeWidth="1.5" />
          <path d="M15.5 15l1 1 2-2" stroke="#f87171" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Întrebări despre disponibilitate piese",
      desc: "\"Aveți garnituri pentru X?\", \"Cât durează să veniți cu piesă?\" Verificările de stoc și disponibilitate întrerup constant fluxul de lucru al echipei.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M5 5a2 2 0 012-2h3l1.5 3-2 1.5a11 11 0 005 5l1.5-2 3 1.5V17a2 2 0 01-2 2A14 14 0 015 5z" stroke="#f87171" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="16" cy="5" r="3" fill="#f87171" />
        </svg>
      ),
      title: "Clienți care sună să întrebe de status",
      desc: "\"E gata mașina mea?\", \"Știți când pot veni?\" Zeci de apeluri zilnice de la clienți care vor să știe statusul mașinii. Mecanicii întrerup munca pentru a răspunde.",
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
            Fiecare service auto se confruntă cu aceleași provocări. Recepționerul le rezolvă pe toate.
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
    { r: "ai", t: "Bună ziua! Ati sunat la AutoPro Service. Cum va pot ajuta?" },
    { r: "user", t: "Bună ziua. Vreau să programez o revizie ITP pentru mașina mea." },
    { r: "ai", t: "Cu plăcere! Ce marca și model aveti și în ce an a fost înmatriculată?" },
    { r: "user", t: "Dacia Logan, 2019." },
    {
      r: "ai",
      t: "Perfect. Avem disponibil mâine la 9:00 sau joi la 14:00. Ce preferați?",
    },
    { r: "user", t: "Mâine la 9 e ok." },
    {
      r: "ai",
      t: "Programat! Maine, 9:00, ITP Dacia Logan 2019. Vă trimit un SMS de confirmare și un reminder diseară.",
    },
  ];

  const benefits = [
    "Preia programări ITP și service non-stop",
    "Oferă estimări orientative pentru lucrări comune",
    "Răspunde la întrebări despre disponibilitate piese",
    "Trimite actualizări de status către clienți",
    "Eliberează mecanicii de întreruperi telefonice",
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left */}
          <RevealOnScroll>
            <span className="sec-tag">Soluția noastră</span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-5 text-white">
              Receptionist auto AI,{" "}
              <span style={{ color: "var(--brand-light)" }}>mereu la post</span>
            </h2>
            <p className="text-base mb-7" style={{ color: "var(--text-dim)" }}>
              Recepționerul preia toate apelurile și întrebările de rutină, astfel încât mecanicii
              tăi să se concentreze pe ceea ce fac cel mai bine: repară mașini, nu răspund la
              telefon.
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
      desc: "Preia apeluri telefonice non-stop, face programări ITP și service, oferă estimări orientative și ține clienții la curent cu statusul mașinii.",
      features: ["Programări ITP automate", "Estimări orientative", "Status mașina", "Disponibil 24/7"],
    },
    {
      emoji: "🌐",
      title: "Chat pe site",
      price: "250",
      popular: false,
      desc: "Widget de chat AI pe site-ul service-ului tău. Clienții pot programa, află prețuri orientative și verifica disponibilitate fără să sune.",
      features: ["Programări online", "Prețuri orientative", "FAQ service", "Fără așteptare"],
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">Module recomandate</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">
            Ce recomandăm pentru{" "}
            <span style={{ color: "var(--brand-light)" }}>service auto</span>
          </h2>
          <p className="text-base max-w-[500px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Combinatia Voice + Chat pe site elibereaza mecanicii de întreruperi și asigura programări non-stop.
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
            <span style={{ color: "var(--brand-light)" }}>Voice + Chat pe site = 1.000 RON/lună</span>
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
                  Service Auto
                </span>
              </h2>

              <p className="text-base max-w-[480px]" style={{ color: "var(--text-dim)" }}>
                Configurează-l în 15 minute. Mecanicii se concentreaza pe mașini, nu pe telefon.
                Programări ITP non-stop, clienți informati automat.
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
export default function ServiceAutoPage() {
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
