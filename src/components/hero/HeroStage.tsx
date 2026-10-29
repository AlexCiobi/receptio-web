"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { VERTICALS, type VerticalKey } from "./verticals";
import { VERTICAL_SCENES } from "./verticalScenes";
import HeroFilm from "./HeroFilm";

/**
 * The hero copy only.
 *
 * The device itself is a fixed 3D layer behind the whole document
 * (`TeardownStage`, mounted in `PageShell`), so the teardown runs across the
 * entire page scroll rather than inside one tall section. The homepage
 * passes `film` and has no device: its hero is a Higgsfield video.
 */
export default function HeroStage({
  vertical = "general",
  film = false,
  visual,
}: {
  vertical?: VerticalKey;
  /** Full-screen video behind centred copy, in place of the 3D device. */
  film?: boolean;
  /** Shown beside the copy on wide screens and under it on phones. */
  visual?: ReactNode;
}) {
  const config = VERTICALS[vertical];
  // Niche pages take a second hue from their own trade; the homepage stays
  // pure brand violet.
  const accent =
    vertical in VERTICAL_SCENES
      ? VERTICAL_SCENES[vertical as keyof typeof VERTICAL_SCENES].accent
      : "var(--brand-light)";
  const { stage, copy } = useCopyLeavesFirst(film);

  const content = (
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-12">
        <div
          ref={copy}
          className={
            film
              ? "mx-auto max-w-[940px] text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]"
              : "max-w-[54%] min-w-[320px] max-lg:max-w-full"
          }
        >

          <h1
            className={`font-[family-name:var(--font-bricolage)] font-semibold leading-[1.0] tracking-[-0.035em] ${
              film ? "text-[clamp(2.6rem,7vw,5.6rem)]" : "text-[clamp(2.5rem,5.6vw,4.6rem)]"
            }`}
          >
            {config.headline.map((line, i) => (
              <span
                key={line}
                className="hero-in block"
                style={{ animationDelay: `${120 + i * 90}ms` }}
              >
                {i === config.headline.length - 1 ? (
                  <span style={{ color: accent }}>{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p
            className={`hero-in mt-7 max-w-[46ch] leading-relaxed ${
              film ? "mx-auto text-[17.5px] text-[#D4D4D8]" : "text-[16.5px] text-[var(--text-dim)]"
            }`}
            style={{ animationDelay: "420ms" }}
          >
            {config.lede}
          </p>

          <div
            className={`hero-in mt-9 flex flex-wrap items-center gap-3 ${film ? "justify-center" : ""}`}
            style={{ animationDelay: "520ms" }}
          >
            <Link
              href="/demo"
              className="rounded-full bg-[var(--brand)] px-7 py-3.5 text-[15px] font-semibold text-[color:var(--on-brand)] transition-transform hover:scale-[1.03]"
            >
              Solicită un demo
            </Link>
            <Link
              href="/proces"
              className="rounded-full border border-[var(--border)] bg-[rgba(10,10,11,0.4)] px-7 py-3.5 text-[15px] text-[var(--text-dim)] backdrop-blur-sm transition-colors hover:border-[var(--border-hover)] hover:text-white"
            >
              Vezi cum funcționează
            </Link>
          </div>
        </div>

        {visual && (
          <div className="hero-in mt-14 lg:absolute lg:right-12 lg:top-1/2 lg:mt-0 lg:w-[400px] lg:-translate-y-1/2" style={{ animationDelay: "600ms" }}>
            {visual}
          </div>
        )}
      </div>
  );

  if (film) {
    // Taller than the screen: the film is pinned while the first scroll
    // carries the copy off, and only then does it scroll away (after
    // dezvolt.ai, his ask on 28 Oct).
    return (
      <section ref={stage} data-hero-film className="relative h-[190vh] h-[190svh]">
        <div className="sticky top-0 flex h-[100vh] h-[100svh] items-center overflow-hidden pt-20">
          <HeroFilm />
          {content}
        </div>
      </section>
    );
  }

  return <section className="relative flex min-h-[92vh] min-h-[92dvh] items-center pt-28">{content}</section>;
}

/**
 * Over the first ~45% of the pinned stretch the copy rises and fades; the
 * film stays put and its veil lifts.
 *
 * It was jerky (28 Oct): a mouse wheel scrolls in steps and the copy jumped
 * with each one, and a blur and a scale made the browser redraw big type on
 * every frame. Now only transform and opacity change, which the compositor
 * does alone, and the copy eases toward where the scroll says it should be
 * instead of snapping to it. Reduced motion keeps only the fade, unsmoothed.
 */
function useCopyLeavesFirst(on: boolean) {
  const stage = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = stage.current;
    const el = copy.current;
    if (!on || !section || !el) return;
    const veil = section.querySelector<HTMLElement>("[data-film-veil]");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let shown = -1;
    let last = 0;

    const target = () => {
      const travel = section.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 0;
      const t = Math.min(1, p / 0.45);
      return t * t * (3 - 2 * t);
    };

    const paint = (now: number) => {
      const goal = target();
      if (shown < 0 || still) {
        shown = goal;
      } else {
        // Frame-rate independent ease: ~90% of the way in 220 ms. The first
        // frame after a pause counts as one frame: a rAF timestamp can be
        // earlier than the performance.now() taken when it was requested.
        const dt = last ? Math.min(64, Math.max(0, now - last)) : 16.7;
        const k = 1 - Math.pow(0.0001, dt / 900);
        shown += (goal - shown) * k;
        if (Math.abs(goal - shown) < 0.0005) shown = goal;
      }
      last = now;
      el.style.opacity = String(1 - shown);
      if (!still) el.style.transform = `translate3d(0, ${(-shown * 18).toFixed(3)}vh, 0)`;
      el.style.pointerEvents = shown > 0.6 ? "none" : "";
      if (veil) veil.style.opacity = String(1 - shown * 0.75);
      frame = shown === goal ? 0 : requestAnimationFrame(paint);
    };
    const wake = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(paint);
      }
    };

    el.style.willChange = "transform, opacity";
    paint(performance.now());
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [on]);

  return { stage, copy };
}
