"use client";

import { useState, useEffect } from "react";
import { isDemo } from "../auth";

const calls = [
  {
    id: 1, caller: "+40 721 345 678", name: "Maria Popescu", time: "14:23", date: "22 iun 2026",
    duration: "2:45", status: "answered" as const,
    summary: "Programare consultație dentară, marți 10:00",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună ziua, aș vrea să fac o programare pentru o consultație." },
      { role: "ai" as const, text: "Sigur! Am locuri disponibile marți la 10:00 sau joi la 14:30. Care vă convine?" },
      { role: "user" as const, text: "Marți la 10 ar fi perfect." },
      { role: "ai" as const, text: "V-am programat marți, 24 iunie, ora 10:00, la Dr. Ionescu. Veți primi un SMS de confirmare. Mai pot ajuta cu altceva?" },
      { role: "user" as const, text: "Nu, mulțumesc. La revedere!" },
      { role: "ai" as const, text: "Cu plăcere! O zi frumoasă!" },
    ],
  },
  {
    id: 2, caller: "+40 733 112 890", name: "Andrei Vasile", time: "13:51", date: "22 iun 2026",
    duration: "1:32", status: "answered" as const,
    summary: "Întrebare despre prețuri albire dentară",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună, voiam să întreb cât costă o albire dentară." },
      { role: "ai" as const, text: "Albirea dentară profesională la cabinet costă 800 RON și include două ședințe. Durează aproximativ 60 de minute per ședință. Doriți să programăm o consultație?" },
      { role: "user" as const, text: "O să mă mai gândesc, mulțumesc." },
      { role: "ai" as const, text: "Înțeleg. Vă stăm la dispoziție oricând doriți să reveniți. O zi frumoasă!" },
    ],
  },
  {
    id: 3, caller: "+40 745 998 201", name: "Elena Dumitrescu", time: "12:08", date: "22 iun 2026",
    duration: "3:12", status: "answered" as const,
    summary: "Reprogramare control, mutat de luni la miercuri 15:00",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună ziua, am o programare luni la 14:00 și aș dori să o mut." },
      { role: "ai" as const, text: "Desigur. Am verificat agenda. Putem reprograma miercuri la 15:00 sau vineri la 11:00. Ce preferați?" },
      { role: "user" as const, text: "Miercuri la 15 sună bine." },
      { role: "ai" as const, text: "Am mutat programarea de luni la miercuri, 25 iunie, ora 15:00, la Dr. Ionescu. Veți primi un SMS cu noile detalii. Mai pot ajuta cu ceva?" },
      { role: "user" as const, text: "Nu, atât. Mulțumesc mult!" },
      { role: "ai" as const, text: "Cu plăcere! O zi bună!" },
    ],
  },
  {
    id: 4, caller: "+40 762 445 310", name: "Ion Marinescu", time: "11:34", date: "22 iun 2026",
    duration: "0:48", status: "answered" as const,
    summary: "Confirmare programare existentă",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună, am o programare mâine și voiam să confirm că e în regulă." },
      { role: "ai" as const, text: "Am verificat. Programarea dumneavoastră este confirmată pentru mâine, 23 iunie, ora 09:30, la Dr. Popa. Vă așteptăm!" },
      { role: "user" as const, text: "Mulțumesc!" },
    ],
  },
  {
    id: 5, caller: "+40 711 223 445", name: "Gabriela Stan", time: "10:15", date: "22 iun 2026",
    duration: "2:10", status: "answered" as const,
    summary: "Programare urgență, durere de măsea, azi 16:00",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună ziua, am o durere foarte mare de măsea de azi dimineață. Se poate programa ceva urgent?" },
      { role: "ai" as const, text: "Îmi pare rău să aud. Am un loc disponibil azi la 16:00 la Dr. Ionescu. Doriți să vă programez?" },
      { role: "user" as const, text: "Da, vă rog, orice loc." },
      { role: "ai" as const, text: "V-am programat azi, 22 iunie, ora 16:00, la Dr. Ionescu. Vă rugăm să ajungeți cu 10 minute înainte. Veți primi un SMS de confirmare." },
      { role: "user" as const, text: "Mulțumesc foarte mult!" },
    ],
  },
  {
    id: 6, caller: "+40 722 111 333", name: "Apel necunoscut", time: "09:45", date: "22 iun 2026",
    duration: "0:23", status: "missed" as const,
    summary: "Apel pierdut, apelantul a închis înainte de preluare",
    transcript: [],
  },
  {
    id: 7, caller: "+40 755 667 889", name: "Cristina Lazar", time: "09:10", date: "22 iun 2026",
    duration: "1:55", status: "answered" as const,
    summary: "Întrebare despre servicii ortodonție și prețuri aparate dentare",
    transcript: [
      { role: "ai" as const, text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
      { role: "user" as const, text: "Bună, aveți servicii de ortodonție? Sunt interesată de un aparat dentar." },
      { role: "ai" as const, text: "Da, oferim mai multe opțiuni: aparat dentar metalic de la 3.500 RON, ceramic de la 5.000 RON și Invisalign de la 8.000 RON. Prețul include consultația inițială, montarea și controalele periodice." },
      { role: "user" as const, text: "Aș vrea o consultație inițială pentru Invisalign." },
      { role: "ai" as const, text: "Desigur! Am locuri disponibile joi la 10:00 sau vineri la 14:00. Ce preferați?" },
      { role: "user" as const, text: "Joi la 10 e bine." },
      { role: "ai" as const, text: "V-am programat joi, 26 iunie, ora 10:00, la Dr. Munteanu, specialist ortodonție. Veți primi un SMS de confirmare." },
    ],
  },
];

export default function ApeluriPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | "answered" | "missed">("all");
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(isDemo()); }, []);

  const data = demo ? calls : [];
  const filtered = filter === "all" ? data : data.filter((c) => c.status === filter);
  const active = data.find((c) => c.id === selected);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            Apeluri
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Istoricul complet al apelurilor preluate de recepționer.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {([["all", "Toate"], ["answered", "Răspunse"], ["missed", "Pierdute"]] as const).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: filter === val ? "rgba(124,58,237,0.15)" : "transparent",
                color: filter === val ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,420px] gap-6">
        {/* Call list */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {filtered.map((call) => (
              <button
                key={call.id}
                onClick={() => setSelected(call.id)}
                className="w-full px-5 py-4 flex items-center gap-4 text-left transition-all duration-200"
                style={{
                  background: selected === call.id ? "rgba(124,58,237,0.06)" : "transparent",
                  borderLeft: selected === call.id ? "3px solid var(--brand)" : "3px solid transparent",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: call.status === "answered" ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
                    border: call.status === "answered" ? "1px solid rgba(34,197,94,0.15)" : "1px solid rgba(248,113,113,0.15)",
                  }}
                >
                  {call.status === "answered" ? (
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14 3l-8 8" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-white">{call.name}</p>
                    <span className="text-xs shrink-0 ml-2" style={{ color: "var(--text-xdim)" }}>
                      {call.time}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "var(--text-dim)" }}>{call.caller}</p>
                  <p className="text-xs mt-1 truncate" style={{ color: "var(--text-dim)" }}>
                    {call.summary}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs" style={{ color: "var(--text-xdim)" }}>{call.duration}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Transcript panel */}
        <div
          className="rounded-xl overflow-hidden sticky top-8 self-start"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {active ? (
            <>
              <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white">
                    Transcript apel
                  </h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: active.status === "answered" ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
                      color: active.status === "answered" ? "#22c55e" : "#f87171",
                    }}
                  >
                    {active.status === "answered" ? "Răspuns" : "Pierdut"}
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>
                  {active.name} · {active.caller} · {active.date}, {active.time} · {active.duration}
                </p>
              </div>
              <div className="px-5 py-4 max-h-[500px] overflow-y-auto">
                {active.transcript.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {active.transcript.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
                          style={{
                            background: msg.role === "ai"
                              ? "rgba(124,58,237,0.08)"
                              : "rgba(255,255,255,0.06)",
                            border: msg.role === "ai"
                              ? "1px solid rgba(124,58,237,0.15)"
                              : "1px solid rgba(255,255,255,0.08)",
                            color: msg.role === "ai" ? "var(--brand-light)" : "var(--text-dim)",
                            borderBottomLeftRadius: msg.role === "ai" ? "4px" : undefined,
                            borderBottomRightRadius: msg.role === "user" ? "4px" : undefined,
                          }}
                        >
                          <span className="text-[10px] font-semibold block mb-1" style={{ opacity: 0.6 }}>
                            {msg.role === "ai" ? "Recepționer AI" : "Client"}
                          </span>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-center py-8" style={{ color: "var(--text-dim)" }}>
                    Nu există transcript pentru apelurile pierdute.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="px-5 py-16 text-center">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-4" style={{ opacity: 0.3 }}>
                <path d="M10 8h8l4 8-5 3a24 24 0 0012 12l3-5 8 4v8a4 4 0 01-4 4A36 36 0 016 12a4 4 0 014-4" stroke="var(--text-dim)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                Selectați un apel pentru a vedea transcriptul.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
