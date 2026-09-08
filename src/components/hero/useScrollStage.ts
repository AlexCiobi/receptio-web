"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Progress (0..1) of a tall section scrolling past a sticky viewport.
 *
 * Read on a rAF tick rather than on every scroll event, so the 3D scene and the
 * copy stay in lockstep without thrashing layout.
 */
export function useScrollStage<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let last = -1;

    const tick = () => {
      const rect = node.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;

      const next =
        travel <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / travel));

      // Only re-render on a visible change.
      if (Math.abs(next - last) > 0.0015) {
        last = next;
        setProgress(next);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return { ref, progress };
}

/** True when the visitor asked their OS to reduce motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
