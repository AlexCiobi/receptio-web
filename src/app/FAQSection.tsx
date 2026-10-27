"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const faqs = [
  {
    q: "Cât durează configurarea recepționerului?",
    a: "Din partea dumneavoastră, cam 15 minute: ne spuneți serviciile, programul, prețurile și întrebările care vin des. Noi configurăm și testăm recepționerul, iar în cel mult 48 de ore poate prelua apeluri.",
  },
  {
    q: "Am nevoie de cunoștințe tehnice?",
    a: "Nu. Dacă știți să trimiteți un mesaj pe WhatsApp, știți să configurați recepționerul. Nu este nevoie de programatori, integrări complicate sau echipamente speciale.",
  },
  {
    q: "Cum redirecționez apelurile către recepționer?",
    a: "Simplu: setați o redirecționare condiționată din setările telefonului sau de la operatorul de telefonie. Vă trimitem instrucțiuni pas cu pas pentru orice rețea (Vodafone, Orange, Telekom, Digi).",
  },
  {
    q: "Recepționerul poate face programări în calendarul meu?",
    a: "Da. Recepționerul se integrează cu Google Calendar și poate verifica disponibilitatea, crea programări și trimite invitații direct în calendarul dumneavoastră. Suport pentru alte sisteme de programare vine în curând.",
  },
  {
    q: "Ce se întâmplă dacă clientul pune o întrebare la care recepționerul nu știe răspunsul?",
    a: "Recepționerul va comunica politicos că va transmite mesajul și vă va notifica imediat (SMS sau email). Puteți configura și o redirecționare directă în astfel de cazuri.",
  },
  {
    q: "Recepționerul funcționează și pe WhatsApp?",
    a: "Da, modulul WhatsApp este disponibil separat sau inclus în pachetele Duo, Business și Total. Botul WhatsApp răspunde la mesaje, face programări și trimite confirmări. Pentru preț, scrie-ne pe contact@receptio.ro.",
  },
  {
    q: "Pot anula oricând?",
    a: "Da, fără penalități și fără perioadă minimă de contract. Ne scrieți și nu mai sunteți facturat din luna următoare.",
  },
  {
    q: "În ce limbi poate comunica recepționerul?",
    a: "Recepționerul funcționează în română și engleză. Fiecare client poate alege limba preferată de comunicare. Suport pentru limbi suplimentare este disponibil la cerere.",
  },
  {
    q: "Sunt datele clienților mei în siguranță?",
    a: "Datele stau pe servere din Uniunea Europeană (Frankfurt), criptate la transfer și la stocare. Nu le vindem și nu le folosim în alt scop. Detalii în politica de confidențialitate.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">ÎNTREBĂRI</span>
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
