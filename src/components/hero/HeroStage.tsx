"use client";

import Link from "next/link";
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

  return (
    <section
      className={
        film
          ? "relative flex min-h-[100vh] min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
          : "relative flex min-h-[92vh] min-h-[92dvh] items-center pt-28"
      }
    >
      {film && <HeroFilm />}
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-12">
        <div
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
    </section>
  );
}
