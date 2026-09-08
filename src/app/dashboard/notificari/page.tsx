"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";
import { Toast } from "../contact-modal";

const initialNotifications = [
  { id: 1, type: "apel_pierdut" as const, title: "Apel pierdut", message: "Apel pierdut de la +40 722 111 333. Apelantul a inchis inainte de preluare.", time: "09:45", date: "22 iun 2026", read: false },
  { id: 2, type: "escaladare" as const, title: "Escaladare la operator", message: "Conversatia #1847 cu Maria Popescu a fost transferata la operator. Motiv: cerere complexa de reprogramare.", time: "14:32", date: "22 iun 2026", read: false },
  { id: 3, type: "programare" as const, title: "Programare noua creata", message: "Gabriela Stan a fost programata pentru urgenta dentara, azi la 16:00, Dr. Ionescu.", time: "10:18", date: "22 iun 2026", read: true },
  { id: 4, type: "programare" as const, title: "Programare reprogramata", message: "Elena Dumitrescu si-a mutat programarea de luni la miercuri, 25 iunie, ora 15:00.", time: "12:10", date: "22 iun 2026", read: true },
  { id: 5, type: "recenzie" as const, title: "Recenzie noua pe Google", message: "Ion Marinescu a lasat o recenzie de 5 stele. Raspunsul automat a fost generat.", time: "16:40", date: "21 iun 2026", read: true },
  { id: 6, type: "sistem" as const, title: "Raport zilnic disponibil", message: "Raportul pentru 21 iunie este gata. 18 apeluri preluate, 12 programari create, rata de raspuns 97%.", time: "20:00", date: "21 iun 2026", read: true },
  { id: 7, type: "apel_pierdut" as const, title: "Apel pierdut", message: "Apel pierdut de la +40 744 333 221. S-a trimis SMS automat de callback.", time: "08:12", date: "21 iun 2026", read: true },
  { id: 8, type: "programare" as const, title: "Programare anulata", message: "Ana Enache a anulat programarea pentru albire dentara din 23 iunie.", time: "17:30", date: "20 iun 2026", read: true },
  { id: 9, type: "sistem" as const, title: "Actualizare Knowledge Base", message: "Knowledge base-ul a fost actualizat cu succes. 3 intrebari noi adaugate.", time: "11:00", date: "20 iun 2026", read: true },
  { id: 10, type: "escaladare" as const, title: "Escaladare la operator", message: "Conversatia #1832 necesita atentie. Clientul a solicitat vorbire cu un manager.", time: "15:20", date: "20 iun 2026", read: true },
];

const typeConfig: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  apel_pierdut: {
    bg: "rgba(248,113,113,0.1)", color: "#f87171",
    icon: <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 3l-8 8" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  },
  escaladare: {
    bg: "rgba(245,158,11,0.1)", color: "#f59e0b",
    icon: <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 2l8 14H2L10 2z" stroke="#f59e0b" strokeWidth="1.4" strokeLinejoin="round" /><path d="M10 8v3M10 13.5h.01" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  },
  programare: {
    bg: "rgba(34,197,94,0.1)", color: "#22c55e",
    icon: <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="14" height="13" rx="2" stroke="#22c55e" strokeWidth="1.4" /><path d="M3 8h14M7 2v4M13 2v4" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  },
  recenzie: {
    bg: "rgba(245,158,11,0.1)", color: "#f59e0b",
    icon: <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3L10 14l-4.8 2.5.9-5.3-3.8-3.7 5.3-.8L10 2z" stroke="#f59e0b" strokeWidth="1.4" strokeLinejoin="round" /></svg>,
  },
  sistem: {
    bg: "rgba(129,140,248,0.1)", color: "#818cf8",
    icon: <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="#818cf8" strokeWidth="1.4" /><path d="M10 7v3l2 2" stroke="#818cf8" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  },
};

export default function NotificariPage() {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [demo, setDemo] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [toast, setToast] = useState("");
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? notifications : [];
  const filtered = filter === "unread" ? data.filter((n) => !n.read) : data;
  const unreadCount = data.filter((n) => !n.read).length;
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("Toate notificarile marcate ca citite");
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    showToast("Notificare stearsa");
  };

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Notificari</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>Alerte si notificari importante de la receptionerul AI.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            {([["all", "Toate"], ["unread", "Necitite"]] as const).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setFilter(val)}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
                style={{ background: filter === val ? "rgba(124,58,237,0.15)" : "transparent", color: filter === val ? "var(--brand-light)" : "var(--text-dim)" }}
              >
                {label}
                {val === "unread" && unreadCount > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px]" style={{ background: "var(--brand)", color: "#fff" }}>{unreadCount}</span>
                )}
              </button>
            ))}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs font-medium transition-colors hover:underline" style={{ color: "var(--brand-light)" }}>
              Marcheaza toate ca citite
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((n) => {
          const cfg = typeConfig[n.type];
          return (
            <div
              key={n.id}
              className="rounded-xl px-5 py-4 flex items-start gap-3 transition-all cursor-pointer group"
              style={{
                background: n.read ? "var(--surface)" : "rgba(124,58,237,0.04)",
                border: n.read ? "1px solid var(--border)" : "1px solid rgba(124,58,237,0.15)",
              }}
              onClick={() => markRead(n.id)}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: cfg.bg }}>
                {cfg.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full shrink-0" style={{ background: "var(--brand)" }} />}
                </div>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{n.message}</p>
                <p className="text-[10px] mt-1.5" style={{ color: "var(--text-xdim)" }}>{n.date}, {n.time}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); clearNotification(n.id); }}
                className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[rgba(248,113,113,0.1)]"
                title="Sterge"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="#f87171" strokeWidth="1.3" strokeLinecap="round" /></svg>
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="rounded-xl px-5 py-16 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="text-sm" style={{ color: "var(--text-dim)" }}>
              {filter === "unread" ? "Nu aveti notificari necitite." : "Nu exista notificari."}
            </p>
          </div>
        )}
      </div>

      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
