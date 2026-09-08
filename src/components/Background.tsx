"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient layer only.
 *
 * The orbs, rotating hexes, dotted grids and six floating icons that used to
 * live here were removed: with a full-page 3D teardown running behind the
 * content they were competing decoration, and they were the main reason the
 * page read as busy rather than expensive.
 */
export default function Background() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMouse = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.07;
      current.y += (target.y - current.y) * 0.07;
      if (glow.current) {
        glow.current.style.transform = `translate3d(${current.x - 300}px, ${current.y - 300}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouse, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={glow} className="cursor-glow hidden md:block" />
      <div className="bg-scene" />
      <div className="bg-vignette" />
      <div className="noise" />
    </>
  );
}
