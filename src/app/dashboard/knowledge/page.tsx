"use client";

import { useState } from "react";

const initialFaqs = [
  { id: 1, question: "Cât costă o consultație de rutină?", answer: "Consultația de rutină costă 150 RON și include examinare completă și recomandări de tratament.", category: "Prețuri" },
  { id: 2, question: "Care este programul clinicii?", answer: "Luni-Vineri: 08:00-20:00, Sâmbătă: 09:00-14:00, Duminică: închis.", category: "Program" },
  { id: 3, question: "Cât costă o albire dentară?", answer: "Albirea dentară profesională costă 800 RON și include două ședințe a câte 60 de minute.", category: "Prețuri" },
  { id: 4, question: "Se poate plăti în rate?", answer: "Da, oferim plată în rate fără dobândă prin BRD Finance și Alpha Bank, pentru tratamente de peste 1.000 RON.", category: "Plăți" },
  { id: 5, question: "Cât costă o detartrare?", answer: "Detartrarea profesională costă 250 RON și durează aproximativ 45 de minute.", category: "Prețuri" },
  { id: 6, question: "Aveți servicii de ortodonție?", answer: "Da. Aparat metalic de la 3.500 RON, ceramic de la 5.000 RON, Invisalign de la 8.000 RON. Prețul include consultația inițială, montarea și controalele periodice.", category: "Servicii" },
  { id: 7, question: "Cum funcționează urgențele?", answer: "Pentru urgențe dentare, avem locuri disponibile în aceeași zi, în limita programului. Sună-ne și te programăm cât mai repede posibil.", category: "Servicii" },
  { id: 8, question: "Unde sunteți situați?", answer: "Clinica DentPlus se află pe Strada Victoriei 45, Sector 1, București. Parcarea este gratuită pentru pacienți.", category: "Locație" },
];

const categories = ["Toate", "Prețuri", "Program", "Servicii", "Plăți", "Locație"];

export default function KnowledgePage() {
  const [faqs] = useState(initialFaqs);
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = activeCategory === "Toate" ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
          Knowledge Base
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Informațiile pe care recepționerul AI le folosește pentru a răspunde clienților. Orice modificare se reflectă imediat.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Întrebări configurate", value: faqs.length.toString() },
          { label: "Categorii", value: (categories.length - 1).toString() },
          { label: "Ultima actualizare", value: "Azi, 14:30" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl px-5 py-4"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
            style={{
              background: activeCategory === cat ? "rgba(124,58,237,0.15)" : "var(--surface)",
              color: activeCategory === cat ? "var(--brand-light)" : "var(--text-dim)",
              border: activeCategory === cat ? "1px solid rgba(124,58,237,0.3)" : "1px solid var(--border)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ list */}
      <div className="flex flex-col gap-3">
        {filtered.map((faq) => (
          <div
            key={faq.id}
            className="rounded-xl overflow-hidden transition-all duration-200"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <button
              onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
              className="w-full px-5 py-4 flex items-center gap-4 text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(124,58,237,0.1)", color: "var(--brand-light)" }}
                  >
                    {faq.category}
                  </span>
                </div>
                <p className="text-sm font-medium text-white">{faq.question}</p>
              </div>
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="shrink-0 transition-transform duration-200"
                style={{ transform: expandedId === faq.id ? "rotate(180deg)" : "rotate(0)" }}
              >
                <path d="M4 6l4 4 4-4" stroke="var(--text-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {expandedId === faq.id && (
              <div className="px-5 pb-4">
                <div
                  className="rounded-lg px-4 py-3 text-sm leading-relaxed"
                  style={{ background: "rgba(124,58,237,0.04)", border: "1px solid rgba(124,58,237,0.1)", color: "var(--text-dim)" }}
                >
                  {faq.answer}
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
                    style={{ background: "rgba(124,58,237,0.1)", color: "var(--brand-light)" }}
                  >
                    Editează
                  </button>
                  <button
                    className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
                    style={{ background: "rgba(248,113,113,0.08)", color: "#f87171" }}
                  >
                    Șterge
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add new */}
      <button
        className="w-full mt-4 rounded-xl px-5 py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
        style={{
          background: "rgba(124,58,237,0.04)",
          border: "1px dashed rgba(124,58,237,0.2)",
          color: "var(--brand-light)",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Adaugă o întrebare nouă
      </button>
    </div>
  );
}
