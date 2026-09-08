"use client";

import { useState } from "react";
import { Toast } from "../contact-modal";

const initialFaqs = [
  { id: 1, question: "Cat costa o consultatie de rutina?", answer: "Consultatia de rutina costa 150 RON si include examinare completa si recomandari de tratament.", category: "Preturi" },
  { id: 2, question: "Care este programul clinicii?", answer: "Luni-Vineri: 08:00-20:00, Sambata: 09:00-14:00, Duminica: inchis.", category: "Program" },
  { id: 3, question: "Cat costa o albire dentara?", answer: "Albirea dentara profesionala costa 800 RON si include doua sedinte a cate 60 de minute.", category: "Preturi" },
  { id: 4, question: "Se poate plati in rate?", answer: "Da, oferim plata in rate fara dobanda prin BRD Finance si Alpha Bank, pentru tratamente de peste 1.000 RON.", category: "Plati" },
  { id: 5, question: "Cat costa o detartrare?", answer: "Detartrarea profesionala costa 250 RON si dureaza aproximativ 45 de minute.", category: "Preturi" },
  { id: 6, question: "Aveti servicii de ortodontie?", answer: "Da. Aparat metalic de la 3.500 RON, ceramic de la 5.000 RON, Invisalign de la 8.000 RON. Pretul include consultatia initiala, montarea si controalele periodice.", category: "Servicii" },
  { id: 7, question: "Cum functioneaza urgentele?", answer: "Pentru urgente dentare, avem locuri disponibile in aceeasi zi, in limita programului. Suna-ne si te programam cat mai repede posibil.", category: "Servicii" },
  { id: 8, question: "Unde sunteti situati?", answer: "Clinica DentPlus se afla pe Strada Victoriei 45, Sector 1, Bucuresti. Parcarea este gratuita pentru pacienti.", category: "Locatie" },
];

const categories = ["Toate", "Preturi", "Program", "Servicii", "Plati", "Locatie"];

export default function KnowledgePage() {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");
  const [editCat, setEditCat] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");
  const [newCat, setNewCat] = useState("Preturi");
  const [toast, setToast] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filtered = activeCategory === "Toate" ? faqs : faqs.filter((f) => f.category === activeCategory);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const startEdit = (faq: typeof faqs[0]) => {
    setEditingId(faq.id); setEditQ(faq.question); setEditA(faq.answer); setEditCat(faq.category);
  };

  const saveEdit = () => {
    if (!editQ.trim() || !editA.trim()) return;
    setFaqs((prev) => prev.map((f) => f.id === editingId ? { ...f, question: editQ, answer: editA, category: editCat } : f));
    setEditingId(null); setExpandedId(null);
    showToast("Intrebare actualizata");
  };

  const deleteFaq = (id: number) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    setDeleteConfirm(null); setExpandedId(null);
    showToast("Intrebare stearsa");
  };

  const addFaq = () => {
    if (!newQ.trim() || !newA.trim()) return;
    const newId = Math.max(...faqs.map((f) => f.id), 0) + 1;
    setFaqs((prev) => [...prev, { id: newId, question: newQ, answer: newA, category: newCat }]);
    setShowAdd(false); setNewQ(""); setNewA(""); setNewCat("Preturi");
    showToast("Intrebare adaugata");
  };

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Knowledge Base</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>Informatiile pe care receptionerul AI le foloseste pentru a raspunde clientilor. Orice modificare se reflecta imediat.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Intrebari configurate", value: faqs.length.toString() },
          { label: "Categorii", value: (categories.length - 1).toString() },
          { label: "Ultima actualizare", value: "Azi, 14:30" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white">{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200" style={{ background: activeCategory === cat ? "rgba(124,58,237,0.15)" : "var(--surface)", color: activeCategory === cat ? "var(--brand-light)" : "var(--text-dim)", border: activeCategory === cat ? "1px solid rgba(124,58,237,0.3)" : "1px solid var(--border)" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Delete confirm */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setDeleteConfirm(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative rounded-2xl p-6 w-full max-w-sm" style={{ background: "var(--surface)", border: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-white mb-2">Sterge intrebarea?</h3>
            <p className="text-sm mb-4" style={{ color: "var(--text-dim)" }}>Receptionerul AI nu va mai putea raspunde la aceasta intrebare.</p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setDeleteConfirm(null)} className="text-xs px-4 py-2 rounded-lg font-medium" style={{ color: "var(--text-dim)" }}>Anuleaza</button>
              <button onClick={() => deleteFaq(deleteConfirm)} className="text-xs px-4 py-2 rounded-lg font-medium text-white" style={{ background: "#f87171" }}>Sterge</button>
            </div>
          </div>
        </div>
      )}

      {/* Add modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative rounded-2xl p-6 w-full max-w-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
            <h3 className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white mb-4">Adauga intrebare noua</h3>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Categorie</label>
                <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                  {categories.filter((c) => c !== "Toate").map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Intrebare</label>
                <input value={newQ} onChange={(e) => setNewQ(e.target.value)} placeholder="Ce va intreba clientul?" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>Raspuns</label>
                <textarea value={newA} onChange={(e) => setNewA(e.target.value)} rows={3} placeholder="Raspunsul pe care il va da AI-ul" className="w-full px-3.5 py-2.5 rounded-lg text-sm text-white outline-none resize-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
              </div>
            </div>
            <div className="flex gap-2 mt-5 justify-end">
              <button onClick={() => setShowAdd(false)} className="text-xs px-4 py-2 rounded-lg font-medium" style={{ color: "var(--text-dim)" }}>Anuleaza</button>
              <button onClick={addFaq} className="text-xs px-4 py-2 rounded-lg font-medium text-white" style={{ background: "var(--brand)" }}>Adauga</button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ list */}
      <div className="flex flex-col gap-3">
        {filtered.map((faq) => (
          <div key={faq.id} className="rounded-xl overflow-hidden transition-all duration-200" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <button onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)} className="w-full px-5 py-4 flex items-center gap-4 text-left">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(124,58,237,0.1)", color: "var(--brand-light)" }}>{faq.category}</span>
                </div>
                <p className="text-sm font-medium text-white">{faq.question}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 transition-transform duration-200" style={{ transform: expandedId === faq.id ? "rotate(180deg)" : "rotate(0)" }}>
                <path d="M4 6l4 4 4-4" stroke="var(--text-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {expandedId === faq.id && (
              <div className="px-5 pb-4">
                {editingId === faq.id ? (
                  <div className="flex flex-col gap-3">
                    <select value={editCat} onChange={(e) => setEditCat(e.target.value)} className="px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                      {categories.filter((c) => c !== "Toate").map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input value={editQ} onChange={(e) => setEditQ(e.target.value)} className="px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
                    <textarea value={editA} onChange={(e) => setEditA(e.target.value)} rows={3} className="px-3 py-2 rounded-lg text-sm text-white outline-none resize-none" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }} />
                    <div className="flex gap-2">
                      <button onClick={saveEdit} className="text-xs px-3 py-1.5 rounded-lg font-medium text-white" style={{ background: "var(--brand)" }}>Salveaza</button>
                      <button onClick={() => setEditingId(null)} className="text-xs px-3 py-1.5 rounded-lg font-medium" style={{ color: "var(--text-dim)" }}>Anuleaza</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="rounded-lg px-4 py-3 text-sm leading-relaxed" style={{ background: "rgba(124,58,237,0.04)", border: "1px solid rgba(124,58,237,0.1)", color: "var(--text-dim)" }}>
                      {faq.answer}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => startEdit(faq)} className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-[rgba(124,58,237,0.15)]" style={{ background: "rgba(124,58,237,0.1)", color: "var(--brand-light)" }}>Editeaza</button>
                      <button onClick={() => setDeleteConfirm(faq.id)} className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-[rgba(248,113,113,0.12)]" style={{ background: "rgba(248,113,113,0.08)", color: "#f87171" }}>Sterge</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add new */}
      <button
        onClick={() => setShowAdd(true)}
        className="w-full mt-4 rounded-xl px-5 py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
        style={{ background: "rgba(124,58,237,0.04)", border: "1px dashed rgba(124,58,237,0.2)", color: "var(--brand-light)" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        Adauga o intrebare noua
      </button>

      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
