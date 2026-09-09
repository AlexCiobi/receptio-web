"use client";

import Link from "next/link";
import { VERTICALS, type VerticalKey } from "./verticals";
import { VERTICAL_SCENES } from "./verticalScenes";

/**
 * The hero copy only.
 *
 * The device itself is a fixed 3D layer behind the whole document
 * (`TeardownStage`, mounted in `PageShell`), so the teardown runs across the
 * entire page scroll rather than inside one tall section.
 */
export default function HeroStage({
  vertical = "general",
}: {
  vertical?: VerticalKey;
}) {
  const config = VERTICALS[vertical];
  // Niche pages take a second hue from their own trade; the homepage stays
  // pure brand violet.
  const accent =
    vertical in VERTICAL_SCENES
      ? VERTICAL_SCENES[vertical as keyof typeof VERTICAL_SCENES].accent
      : "var(--brand-light)";

  return (
    <section className="relative flex min-h-[92vh] min-h-[92dvh] items-center pt-28">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
        <div className="max-w-[54%] min-w-[320px] max-lg:max-w-full">
          <p className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[rgba(27,20,64,0.55)] px-3.5 py-1.5 text-[13px] text-[var(--text-dim)] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            {config.eyebrow}
          </p>

          <h1 className="font-[family-name:var(--font-bricolage)] text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.0] tracking-[-0.035em]">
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
            className="hero-in mt-7 max-w-[46ch] text-[16.5px] leading-relaxed text-[var(--text-dim)]"
            style={{ animationDelay: "420ms" }}
          >
            {config.lede}
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center gap-3"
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

          <p
            className="hero-in mt-10 flex items-center gap-2.5 text-[13px] text-[var(--text-xdim)]"
            style={{ animationDelay: "700ms" }}
          >
            <span className="scroll-hint h-4 w-px bg-[var(--text-xdim)]" />
            {vertical === "general"
              ? "Derulează ca să desfaci aparatul"
              : "Derulează"}
          </p>
        </div>
      </div>
    </section>
  );
}
