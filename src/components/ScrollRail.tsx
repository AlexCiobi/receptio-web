"use client";

import { useEffect, useState } from "react";

/**
 * Replaces the 2px gradient bar that used to sit across the top of every page.
 *
 * That bar told you how far down you were and nothing else. This one names the
 * component currently being lifted out of the device, so scroll position and
 * the 3D teardown read as the same thing.
 */
const MARKS = [
  { at: 0.0, label: "Cască întreagă" },
  { at: 0.16, label: "Bandă" },
  { at: 0.3, label: "Pernițe" },
  { at: 0.44, label: "Carcase" },
  { at: 0.58, label: "Difuzoare" },
  { at: 0.72, label: "Microfon" },
  { at: 0.88, label: "Reasamblat" },
] as const;

export default function ScrollRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    let last = -1;

    const tick = () => {
      const travel = document.documentElement.scrollHeight - window.innerHeight;
      const next = travel <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / travel));
      if (Math.abs(next - last) > 0.002) {
        last = next;
        setProgress(next);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  let active = 0;
  MARKS.forEach((m, i) => {
    if (progress >= m.at) active = i;
  });

  return (
    <div
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
      aria-hidden
    >
      <div className="relative flex flex-col items-end gap-5">
        {/* the rail itself */}
        <div
          className="absolute right-[3px] top-1 bottom-1 w-px"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
        <div
          className="absolute right-[3px] top-1 w-px origin-top"
          style={{
            height: `calc(${progress * 100}% - 2px)`,
            background:
              "linear-gradient(180deg, var(--brand-light), var(--brand))",
            transition: "height 120ms linear",
          }}
        />

        {MARKS.map((mark, i) => {
          const on = i === active;
          const past = i < active;
          return (
            <div key={mark.label} className="flex items-center gap-3">
              <span
                className="text-[12px] whitespace-nowrap transition-all duration-500"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "translateX(0)" : "translateX(8px)",
                  color: "var(--brand-light)",
                }}
              >
                {mark.label}
              </span>
              <span
                className="block rounded-full transition-all duration-500"
                style={{
                  width: on ? 7 : 5,
                  height: on ? 7 : 5,
                  background: on
                    ? "var(--brand-light)"
                    : past
                      ? "var(--brand)"
                      : "rgba(255,255,255,0.16)",
                  boxShadow: on ? "0 0 12px var(--brand)" : "none",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
