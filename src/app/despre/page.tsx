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
    desc: "Prețuri clare, afișate public, fără costuri ascunse. Știi exact ce plătești în fiecare lună, încă din prima zi.",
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
                din cauza unui telefon nepreluat. Am construit soluția care rezolvă această situație &mdash; complet automat,
                în română și engleză, non-stop.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <RevealOnScroll>
              <div
                className="relative rounded-3xl overflow-hidden aspect-square max-w-[460px]"
                style={{
                  background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(99,102,241,0.06))",
                  border: "1px solid rgba(124,58,237,0.18)",
                }}
              >
                {/* Founder avatar illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="240" height="280" viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Decorative rings behind */}
                    <circle cx="120" cy="120" r="110" stroke="rgba(167,139,250,0.06)" strokeWidth="1" strokeDasharray="6 4" />
                    <circle cx="120" cy="120" r="95" stroke="rgba(167,139,250,0.04)" strokeWidth="0.8" />
                    {/* Head */}
                    <ellipse cx="120" cy="105" rx="42" ry="46" fill="url(#skin)" />
                    {/* Ears */}
                    <ellipse cx="78" cy="108" rx="6" ry="9" fill="url(#skin)" />
                    <ellipse cx="162" cy="108" rx="6" ry="9" fill="url(#skin)" />
                    {/* Hair */}
                    <path d="M78 95c0-25 19-44 42-44s42 19 42 44c0 2-0.5 4-1 6 0-23-17-41-41-41s-41 18-41 41c-0.5-2-1-4-1-6z" fill="#1c1425" />
                    <path d="M82 100c-1-20 15-40 38-40s39 20 38 40" fill="#1c1425" opacity="0.7" />
                    <path d="M80 98c2-22 18-38 40-38s38 16 40 38" fill="#241830" opacity="0.4" />
                    {/* Eyes */}
                    <ellipse cx="106" cy="108" rx="4" ry="4.5" fill="#1c1425" />
                    <ellipse cx="134" cy="108" rx="4" ry="4.5" fill="#1c1425" />
                    <ellipse cx="107" cy="107" rx="1.5" ry="1.5" fill="rgba(255,255,255,0.3)" />
                    <ellipse cx="135" cy="107" rx="1.5" ry="1.5" fill="rgba(255,255,255,0.3)" />
                    {/* Eyebrows */}
                    <path d="M99 98c2-2 6-3 11-2" stroke="#1c1425" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    <path d="M130 96c5-1 9 0 11 2" stroke="#1c1425" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    {/* Nose */}
                    <path d="M118 112c1 4 2 7 2 7s2-1 4 0" stroke="#c4956a" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.5" />
                    {/* Smile */}
                    <path d="M110 122c4 5 16 5 20 0" stroke="#c4956a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    {/* Neck */}
                    <rect x="110" y="148" width="20" height="14" rx="4" fill="url(#skin)" />
                    {/* Body / shirt */}
                    <path d="M64 260c0-35 25-62 56-62s56 27 56 62" fill="url(#shirt)" />
                    {/* Collar */}
                    <path d="M105 198l15 14 15-14" stroke="rgba(167,139,250,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <path d="M110 198l10 10 10-10" stroke="rgba(167,139,250,0.15)" strokeWidth="1" fill="none" strokeLinecap="round" />
                    {/* Brand icon on shirt */}
                    <circle cx="120" cy="228" r="8" fill="rgba(124,58,237,0.2)" stroke="rgba(167,139,250,0.15)" strokeWidth="0.8" />
                    <text x="120" y="232" textAnchor="middle" fill="rgba(167,139,250,0.4)" fontSize="10" fontWeight="700">R</text>
                    <defs>
                      <linearGradient id="skin" x1="120" y1="60" x2="120" y2="160" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#dba67a" />
                        <stop offset="100%" stopColor="#c9956b" />
                      </linearGradient>
                      <linearGradient id="shirt" x1="120" y1="198" x2="120" y2="260" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#4c1d95" />
                        <stop offset="100%" stopColor="#6d28d9" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div
                    className="rounded-2xl px-5 py-4"
                    style={{
                      background: "rgba(0,0,0,0.4)",
                      border: "1px solid rgba(167,139,250,0.1)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <p className="text-sm font-semibold text-white mb-0.5">Alexandru Ciobanu</p>
                    <p className="text-xs" style={{ color: "var(--text-xdim)" }}>Fondator, Receptio</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="flex flex-col gap-6">
                <span className="sec-tag">Povestea noastră</span>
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
              </div>
            </RevealOnScroll>
          </div>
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
