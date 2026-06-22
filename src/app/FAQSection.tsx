"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const faqs = [
  {
    q: "Cât durează configurarea Receptio?",
    a: "În medie 15 minute. Introduci numele afacerii tale, serviciile oferite, programul și numărul de telefon. Receptio învață rapid și e gata să preia apeluri imediat.",
  },
  {
    q: "Am nevoie de cunoștințe tehnice?",
    a: "Deloc. Dacă știi să trimiți un mesaj pe WhatsApp, știi să configurezi Receptio. Nu e nevoie de programatori, integrări complicate sau echipamente speciale.",
  },
  {
    q: "Cum redirecționez apelurile către Receptio?",
    a: "Simplu: setezi o redirecționare condiționată din setările telefonului sau de la operatorul de telefonie. Îți trimitem instrucțiuni pas cu pas pentru orice rețea (Vodafone, Orange, Telekom, Digi).",
  },
  {
    q: "Receptio poate face programări în calendarul meu?",
    a: "Da. Receptio se integrează cu Google Calendar și poate verifica disponibilitatea, crea programări și trimite invitații direct în calendarul tău. Suport pentru alte sisteme de programare vine în curând.",
  },
  {
    q: "Ce se întâmplă dacă clientul pune o întrebare la care Receptio nu știe răspunsul?",
    a: "Receptio va spune politicos că va transmite mesajul și te va notifica pe ține imediat (SMS sau email). Poți configura și o redirecționare către ține în astfel de cazuri.",
  },
  {
    q: "Receptio funcționează și pe WhatsApp?",
    a: "Da, modulul WhatsApp este disponibil separat (400 RON/lună) sau inclus în pachetele Duo, Business și Total. Botul WhatsApp răspunde la mesaje, face programări și trimite confirmări.",
  },
  {
    q: "Pot anula oricând?",
    a: "Da, fără penalități și fără perioade minime de contract. Anulezi din dashboard cu un singur click și nu mai ești facturat din lună următoare.",
  },
  {
    q: "Sunt datele clienților mei în siguranță?",
    a: "Absolut. Datele sunt stocate pe servere europene (GDPR compliant), criptate în tranzit și în repaus. Nu vindem sau partajăm datele cu terțe părți. Detalii complete în politica noastră de confidențialitate.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">FAQ</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-white">
            Întrebări frecvente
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
