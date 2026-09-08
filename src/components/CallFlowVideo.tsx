"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Remotion-rendered explainer (`remotion/compositions/CallFlow.tsx`).
 *
 * Below the fold, so it only starts downloading once it is close to the
 * viewport, and it only plays while visible: an autoplaying loop that runs
 * off-screen is wasted battery on a phone.
 */
export default function CallFlowVideo() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLoad(true);

        const el = video.current;
        if (!el) return;
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "200px", threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="mb-10 max-w-[52ch]">
          <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-tight tracking-[-0.02em]">
            Telefonul, WhatsApp și chat-ul ajung în același loc
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-dim)]">
            Nu sunt trei roboți diferiți care se contrazic. E un singur creier, cu
            aceleași date despre afacerea ta, indiferent pe unde te caută clientul.
          </p>
        </div>

        <div
          ref={wrap}
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          {load ? (
            <video
              ref={video}
              src="/call-flow.webm"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Animație: apelul telefonic, mesajul WhatsApp și chat-ul de pe site ajung la același agent AI, care face programarea și trimite confirmarea."
              className="block h-auto w-full"
            />
          ) : (
            <div
              className="aspect-video w-full"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 60% 55% at 45% 50%, rgba(124,58,237,0.14), transparent 65%)",
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
