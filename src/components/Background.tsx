"use client";

import { useEffect, useRef, useCallback } from "react";

export default function Background() {
  const progRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafScroll = useRef<number>(0);
  const rafMouse = useRef<number>(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const glowX = useRef(0);
  const glowY = useRef(0);

  const updateGlow = useCallback(() => {
    // Lerp for buttery smooth movement
    glowX.current += (mouseX.current - glowX.current) * 0.08;
    glowY.current += (mouseY.current - glowY.current) * 0.08;
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${glowX.current - 250}px, ${glowY.current - 250}px, 0)`;
    }
    rafMouse.current = requestAnimationFrame(updateGlow);
  }, []);

  useEffect(() => {
    // Cursor glow — use rAF lerp instead of direct tracking
    const onMouse = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };
    document.addEventListener("mousemove", onMouse, { passive: true });
    rafMouse.current = requestAnimationFrame(updateGlow);

    // Scroll progress — throttled via rAF
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafScroll.current = requestAnimationFrame(() => {
          if (progRef.current) {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            progRef.current.style.width = h > 0 ? (window.scrollY / h) * 100 + "%" : "0%";
          }
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafMouse.current);
      cancelAnimationFrame(rafScroll.current);
    };
  }, [updateGlow]);

  return (
    <>
      <div ref={progRef} className="scroll-prog" />
      <div ref={glowRef} className="cursor-glow hidden md:block" />
      <div className="bg-scene" />
      <div className="bg-vignette" />
      <div className="bg-grid" />
      <div className="noise" />
      {/* Orbs — GPU composited */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      {/* Geometric decorations */}
      <div className="geo-shape geo-hex geo-hex-1" />
      <div className="geo-shape geo-hex geo-hex-2" />
      <div className="geo-shape geo-ring geo-ring-1" />
      <div className="geo-shape geo-ring geo-ring-2" />
      <div className="geo-shape geo-dots geo-dots-1" />
      {/* Floating contextual icons */}
      <div className="float-icon fi-phone hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2" />
        </svg>
      </div>
      <div className="float-icon fi-msg hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      </div>
      <div className="float-icon fi-cal hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
      </div>
      <div className="float-icon fi-bell hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 01-3.46 0" />
          <circle cx="18" cy="4" r="3" fill="rgba(124,58,237,0.6)" stroke="none" />
        </svg>
      </div>
      <div className="float-icon fi-check hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.7)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
          <path d="M8 12l3 3 5-6" />
        </svg>
      </div>
      <div className="float-icon fi-wa hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
        </svg>
      </div>
    </>
  );
}
