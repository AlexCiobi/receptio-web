"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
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
}: {
  vertical?: VerticalKey;
  /** Full-screen video behind centred copy, in place of the 3D device. */
  film?: boolean;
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
              ? "mx-auto max-w-[940px] text-center [text-shadow:0_2px_24px_rgba(10,6,28,0.55)]"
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
              film ? "mx-auto text-[17.5px] text-[#DCD6EE]" : "text-[16.5px] text-[var(--text-dim)]"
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
              className="rounded-full bg-[var(--brand)] px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              Solicită un demo
            </Link>
            <Link
              href="/proces"
              className="rounded-full border border-[var(--border)] bg-[rgba(27,20,64,0.4)] px-7 py-3.5 text-[15px] text-[var(--text-dim)] backdrop-blur-sm transition-colors hover:border-[var(--border-hover)] hover:text-white"
            >
              Vezi cum funcționează
            </Link>
          </div>
        </div>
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
 * Over the first ~45% of the pinned stretch the copy rises, blurs and fades;
 * the film stays put. Written to the element directly, once per frame, so a
 * scroll never re-renders the hero. Reduced motion keeps only the fade.
 */
function useCopyLeavesFirst(on: boolean) {
  const stage = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = stage.current;
    const el = copy.current;
    if (!on || !section || !el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const paint = () => {
      frame = 0;
      const travel = section.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 0;
      const t = Math.min(1, p / 0.45);
      const eased = t * t * (3 - 2 * t);
      el.style.opacity = String(1 - eased);
      section.style.setProperty("--copy-gone", String(eased));
      el.style.transform = still ? "" : `translate3d(0, ${-eased * 22}vh, 0) scale(${1 - eased * 0.06})`;
      el.style.filter = still || eased === 0 ? "" : `blur(${eased * 8}px)`;
      el.style.pointerEvents = eased > 0.6 ? "none" : "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [on]);

  return { stage, copy };
}
