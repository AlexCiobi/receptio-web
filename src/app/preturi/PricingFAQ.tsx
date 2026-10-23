"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const faqs = [
  {
    q: "Se poate schimba pachetul după înregistrare?",
    a: "Da, oricând. Puteți face upgrade sau downgrade direct din dashboard, iar modificarea intră în vigoare din luna următoare. Nu există penalități pentru schimbare.",
  },
  {
    q: "Contractul e lunar? Există angajament minim?",
    a: "Contractul este strict lunar, fără angajament pe termen lung. Anulați oricând cu un singur click, fără formulare sau apeluri. Nu mai sunteți facturat din luna următoare.",
  },
  {
    q: "Ce include demo-ul?",
    a: "Demo-ul include o prezentare live a platformei, adaptată afacerii dumneavoastră. Vă arătăm exact cum funcționează modulele, cum sună agentul vocal și cum arată dashboard-ul. Fără obligații.",
  },
  {
    q: "Pot adăuga module individual dacă am deja un pachet?",
    a: "Da. Puteți combina liber pachetele cu module individuale. Facturarea se face separat, iar modulele se adaugă imediat după confirmare.",
  },
  {
    q: "Cum funcționează facturarea?",
    a: "Facturarea este lunară, în avans. Primești factura pe email în prima zi a fiecărei luni. Acceptăm card bancar, transfer bancar și factură cu termen 30 de zile pentru clienți cu contract anual.",
  },
];

export default function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section className="py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-12">
          <span className="sec-tag">FAQ</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold mt-4 text-white">
            Întrebări despre prețuri
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="max-w-[760px] mx-auto">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item${open === i ? " open" : ""}`}
              >
                <button
                  className="faq-q w-full text-left"
                  onClick={() => toggle(i)}
                  aria-expanded={open === i}
                >
                  <h3
                    className="font-[family-name:var(--font-bricolage)] text-base md:text-lg font-semibold text-white transition-colors"
                    style={{ flex: 1 }}
                  >
                    {faq.q}
                  </h3>
                  <div className="faq-arrow">+</div>
                </button>
                <div className="faq-ans">
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
