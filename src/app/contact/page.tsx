import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import RevealOnScroll from "@/components/RevealOnScroll";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

const contactDetails = [
  {
    label: "Email",
    value: "contact@receptio.ro",
    href: "mailto:contact@receptio.ro",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="10" rx="2" stroke="var(--brand-light)" strokeWidth="1.4" />
        <path d="M2 6.5l7 5 7-5" stroke="var(--brand-light)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Telefon",
    value: "+40 7XX XXX XXX",
    href: "tel:+40700000000",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M3 2.5h3l1.5 3.5-2 1.5c1 2 2.5 3.5 4.5 4.5L11.5 10l3.5 1.5V15c-6.6 0-12-5.4-12-12V2.5z"
          stroke="var(--brand-light)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Program",
    value: "Luni–Vineri, 9:00–18:00",
    href: null,
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke="var(--brand-light)" strokeWidth="1.4" />
        <path d="M9 5v4l2.5 2.5" stroke="var(--brand-light)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];


export default function ContactPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="pt-36 pb-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <RevealOnScroll>
            <div className="max-w-[600px]">
              <span className="sec-tag">Contact</span>
              <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl lg:text-[3.2rem] font-bold leading-[1.1] tracking-tight text-white mt-4 mb-5">
                Hai să vorbim.
              </h1>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-dim)" }}>
                Ai întrebări? Vrei un demo personalizat? Scrie-ne.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Content */}
      <section className="pb-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* Left — info */}
            <RevealOnScroll>
              <div className="flex flex-col gap-8">

                {/* Contact details */}
                <div className="flex flex-col gap-4">
                  {contactDetails.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 p-4 rounded-2xl"
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: "rgba(124,58,237,0.08)",
                          border: "1px solid rgba(124,58,237,0.14)",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] font-semibold mb-0.5" style={{ color: "var(--text-xdim)" }}>
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm font-medium transition-colors hover:text-white"
                            style={{ color: "var(--text-dim)" }}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium" style={{ color: "var(--text-dim)" }}>
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick note */}
                <div
                  className="rounded-2xl px-5 py-4 text-sm leading-relaxed"
                  style={{
                    background: "rgba(124,58,237,0.05)",
                    border: "1px solid rgba(124,58,237,0.12)",
                    color: "var(--text-dim)",
                  }}
                >
                  Preferi să vorbesti direct?{" "}
                  <Link
                    href="/demo"
                    className="font-medium transition-colors hover:text-white"
                    style={{ color: "var(--brand-light)" }}
                  >
                    Programează un demo live
                  </Link>{" "}
                  și îți arătăm recepționerul în acțiune, adaptată afacerii tale.
                </div>
              </div>
            </RevealOnScroll>

            {/* Right — form */}
            <RevealOnScroll>
              <ContactForm />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
