"use client";

import { useEffect, useRef, ReactNode } from "react";

// Single shared observer for all reveal elements
let sharedObserver: IntersectionObserver | null = null;
let observerRefCount = 0;

function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("vis");
            // Reveal stagger children
            const children = e.target.querySelectorAll(".rv");
            for (const child of children) child.classList.add("vis");
            sharedObserver?.unobserve(e.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );
  }
  observerRefCount++;
  return sharedObserver;
}

function releaseObserver() {
  observerRefCount--;
  if (observerRefCount <= 0 && sharedObserver) {
    sharedObserver.disconnect();
    sharedObserver = null;
    observerRefCount = 0;
  }
}

export default function RevealOnScroll({
  children,
  className = "",
  stagger = false,
}: {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = getObserver();
    obs.observe(el);

    return () => {
      obs.unobserve(el);
      releaseObserver();
    };
  }, []);

  return (
    <div ref={ref} className={`rv ${stagger ? "stg" : ""} ${className}`}>
      {children}
    </div>
  );
}
