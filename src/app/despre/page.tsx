import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Despre noi",
};

const values = [
  {
    title: "Transparență",
    desc: "Ofertă clară, fără costuri ascunse. Știi exact ce plătești în fiecare lună, încă din prima zi.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M11 3L3 7v5c0 4.5 3.5 8.2 8 9 4.5-.8 8-4.5 8-9V7L11 3z"
          stroke="var(--brand-light)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 11l2.5 2.5 4.5-4.5"
          stroke="var(--brand-light)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Simplicitate",
    desc: "Setup complet în 48 de ore, fără complicații și fără echipă tehnică. Dacă știți să trimiteți un mesaj, știți să configurați recepționerul.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 11h14M11 4v14"
          stroke="var(--brand-light)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Rezultate",
    desc: "Măsurăm fiecare apel, fiecare programare și fiecare client. Dashboard-ul arată exact ce face recepționerul pentru afacerea dumneavoastră.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 16l4.5-5 3.5 3 4.5-7"
          stroke="var(--brand-light)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="3" y="3" width="16" height="16" rx="3" stroke="var(--brand-light)" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function DesprePage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="pt-36 pb-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <RevealOnScroll>
            <div className="max-w-[700px]">
              <span className="sec-tag">Despre noi</span>
              <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.2rem] font-bold leading-[1.1] tracking-tight text-white mt-4 mb-6">
                Fiecare afacere merită un recepționer care nu doarme.
              </h1>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-dim)" }}>
                Receptio s-a născut dintr-o observație clară: prea mulți antreprenori români pierd clienți
                din cauza unui telefon nepreluat. Am construit soluția care rezolvă această situație, complet automat,
                în română și engleză, non-stop.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-[720px] mx-auto px-6 md:px-12">
          <RevealOnScroll>
            <div className="flex flex-col gap-6">
              <span className="sec-tag self-start">Povestea noastră</span>
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white leading-tight">
                Construit de un antreprenor,{" "}
                <span style={{ color: "var(--brand-light)" }}>pentru antreprenori.</span>
              </h2>
              <div className="flex flex-col gap-4 text-base leading-relaxed" style={{ color: "var(--text-dim)" }}>
                <p>
                  Receptio a pornit de la o observație concretă: micro-întreprinderile românești:
                  cabinetele dentare, salonele, restaurantele, service-urile auto, pierd zilnic clienți
                  pentru ca nu au pe cineva disponibil să preia fiecare apel. Un recepționer uman costa
                  între 3.500 și 5.000 RON pe lună și lucrează opt ore pe zi. Clienții sună și la 21:00.
                </p>
                <p>
                  Misiunea Receptio este simplă: să aducă tehnologia AI la îndemâna oricărei afaceri mici,
                  la un preț accesibil și cu o experiență de utilizare cu adevărat simplă. Nu vrem să vindem
                  software complicat. Vrem să rezolvăm o problemă reală pentru oameni care au treabă de făcut.
                </p>
                <p>
                  Construim Receptio din România, cu România în minte. Limbajul, nuanțele, felul în care
                  vorbesc oamenii la telefon, toate contează. Nu e un produs generic tradus în română. E
                  făcut de la zero pentru piața locală.
                </p>
              </div>
              <div className="pt-2">
                <p className="text-base font-semibold text-white">Alexandru Ciobanu</p>
                <p className="text-sm" style={{ color: "var(--text-xdim)" }}>Fondator, Receptio</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <RevealOnScroll className="text-center mb-14">
            <span className="sec-tag">Valorile noastre</span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mt-4">
              Ce ne ghidează în tot ce facem
            </h2>
          </RevealOnScroll>

          <RevealOnScroll stagger className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rv flex flex-col gap-5 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.14)",
                  }}
                >
                  {v.icon}
                </div>
                <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-semibold text-white">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <RevealOnScroll>
            <div
              className="rounded-3xl px-10 py-14 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(99,102,241,0.05))",
                border: "1px solid rgba(124,58,237,0.18)",
              }}
            >
              <h2 className="font-[family-name:var(--font-bricolage)] text-2xl md:text-3xl font-bold text-white mb-4">
                Vrei să lucrezi cu noi?
              </h2>
              <p className="text-base mb-8 max-w-[460px] mx-auto" style={{ color: "var(--text-dim)" }}>
                Fie ca ai o întrebare, vrei un demo sau pur și simplu vrei să ne cunoști mai bine, suntem
                bucuroși să vorbim.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                  boxShadow: "0 0 24px rgba(124,58,237,0.35)",
                }}
              >
                Contactează-ne
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
