"use client";

import { useEffect, useRef, useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCard({
  value,
  suffix,
  prefix,
  label,
  note,
  started,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
  started: boolean;
}) {
  const count = useCountUp(value, 1800, started);

  return (
    <div
      className="flex flex-col items-center justify-center gap-2 px-8 py-10 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--border-hover)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      <div
        className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold"
        style={{
          background: "linear-gradient(135deg, #fff 40%, var(--brand-light))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {prefix}{count}{suffix}
      </div>
      <div className="text-base font-semibold text-white">{label}</div>
      {note && (
        <div className="text-xs mt-0.5" style={{ color: "var(--text-xdim)" }}>
          {note}
        </div>
      )}
    </div>
  );
}

export default function StatsSection() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { value: 98, suffix: "%", label: "Rata de preluare", note: "Niciun apel pierdut" },
    { value: 24, suffix: "/7", label: "Disponibilitate", note: "Inclusiv sărbători legale" },
    { value: 3, prefix: "<", suffix: "s", label: "Timp de răspuns", note: "De la primul inel" },
    { value: 750, suffix: "+", label: "Programări/lună", note: "Per client mediu" },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <RevealOnScroll className="text-center mb-14">
          <span className="sec-tag">Rezultate reale</span>
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-white">
            Numere care vorbesc{" "}
            <span style={{ color: "var(--brand-light)" }}>de la sine</span>
          </h2>
        </RevealOnScroll>

        <div ref={ref}>
          <RevealOnScroll stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="rv">
                <StatCard {...s} started={started} />
              </div>
            ))}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
