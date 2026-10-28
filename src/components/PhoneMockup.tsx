"use client";

import { useEffect, useState } from "react";

export default function PhoneMockup() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  const waveBars = [
    { lo: 6, hi: 26, d: 0 }, { lo: 10, hi: 40, d: 0.1 }, { lo: 4, hi: 16, d: 0.25 },
    { lo: 12, hi: 44, d: 0.06 }, { lo: 6, hi: 20, d: 0.18 }, { lo: 8, hi: 34, d: 0.03 },
    { lo: 4, hi: 14, d: 0.3 }, { lo: 11, hi: 38, d: 0.14 }, { lo: 6, hi: 24, d: 0.22 },
    { lo: 9, hi: 18, d: 0.08 }, { lo: 12, hi: 42, d: 0.2 }, { lo: 5, hi: 20, d: 0.28 },
  ];

  const msgs = [
    { type: "ai", text: "Bună ziua, ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?" },
    { type: "user", text: "Aș vrea să fac o programare pentru o consultație." },
    { type: "ai", text: "Sigur! Am locuri marți la 10:00 sau joi la 14:30. Care vă convine?" },
    { type: "user", text: "Marți la 10 ar fi perfect." },
    { type: "ai", text: "V-am programat marți, 24 iunie, ora 10:00. Trimit SMS de confirmare." },
  ];

  return (
    <div className="relative w-[320px] mx-auto" style={{ animation: "float 8s ease-in-out infinite", willChange: "transform" }}>
      {/* Glow — static, no animation */}
      <div
        className="absolute -inset-[40px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,255,255,0.06), transparent 60%)",
          filter: "blur(40px)",
        }}
      />

      {/* Phone */}
      <div
        className="relative rounded-[40px] overflow-hidden group"
        style={{
          background: "linear-gradient(180deg, #0e0e14, #111118)",
          border: "1.5px solid rgba(255,255,255,0.048)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.3), 0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
        }}
      >
        {/* Notch */}
        <div className="bg-[#0a0a10] pt-2 flex justify-center">
          <div className="w-20 h-5 bg-[#050508] rounded-b-xl" />
        </div>

        {/* Header */}
        <div
          className="px-4 py-3 flex justify-between items-center"
          style={{ background: "linear-gradient(180deg, #0a0a10, #0e0e14)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white group-hover:scale-110 transition-transform"
              style={{
                background: "linear-gradient(135deg, var(--brand), var(--brand-light))",
                boxShadow: "0 0 20px rgba(255,255,255,0.18)",
              }}
            >
              R
            </div>
            <div>
              <div className="text-white text-[13px] font-semibold">Receptio AI</div>
              <div className="text-[var(--emerald)] text-[10px] font-medium flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 bg-[var(--emerald)] rounded-full"
                  style={{ animation: "pulseG 2s ease-in-out infinite" }}
                />
                Apel activ
              </div>
            </div>
          </div>
          <div className="text-white/20 text-[11px] font-mono tracking-wider">
            {mm}:{ss}
          </div>
        </div>

        {/* Waveform */}
        <div
          className="px-5 flex items-center justify-center gap-[2px] h-14"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
          }}
        >
          {waveBars.map((b, i) => (
            <div
              key={i}
              className="w-[2.5px] rounded-sm opacity-75"
              style={{
                background: "linear-gradient(180deg, var(--brand-light), var(--brand))",
                animation: `waveBar 1.2s ease-in-out infinite`,
                animationDelay: `${b.d}s`,
                ["--lo" as string]: `${b.lo}px`,
                ["--hi" as string]: `${b.hi}px`,
              }}
            />
          ))}
        </div>

        {/* Chat */}
        <div className="px-3.5 py-3 pb-5 bg-[#0e0e14]">
          <div className="text-[9px] text-[var(--text-xdim)] text-center py-1 pb-2.5 uppercase tracking-[0.1em]">
            Transcrierea apelului
          </div>
          <div className="flex flex-col gap-1.5">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] px-3 py-2 rounded-2xl text-[11.5px] leading-snug opacity-0 ${
                  m.type === "ai"
                    ? "self-start bg-[rgba(255,255,255,0.042)] text-[#E4E4E7] border border-[rgba(255,255,255,0.03)] rounded-bl-sm"
                    : "self-end bg-[rgba(255,255,255,0.03)] text-white/45 border border-white/[0.02] rounded-br-sm"
                }`}
                style={{ animation: `msgIn 0.5s var(--ease) ${0.8 + i * 1}s forwards` }}
              >
                {m.type === "ai" && (
                  <div className="text-[8px] font-bold tracking-[0.1em] uppercase text-[var(--brand-light)] mb-0.5">
                    Receptio
                  </div>
                )}
                {m.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
