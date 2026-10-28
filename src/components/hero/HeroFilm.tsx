"use client";

import { useEffect, useRef, useState } from "react";
import HfPicture from "../media/HfPicture";
import { MEDIA, srcFor, videoFor } from "../media/higgsfield";

/**
 * The homepage opens on film, not on the 3D headset (28 Oct, after
 * dezvolt.ai): a clinic after closing time, nobody at the desk, and the
 * phone lighting up with a call. The still is the poster and is all that
 * phones and reduced-motion visitors get; it is in the first screen, so it
 * loads eagerly.
 */
export default function HeroFilm() {
  const [film, setFilm] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const still = MEDIA.hero;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setFilm(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // React sets `muted` as a property, never as the attribute, and Safari
  // only autoplays a video whose markup says muted: start it by hand.
  useEffect(() => {
    const v = video.current;
    if (!film || !v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [film]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <HfPicture
        still={still}
        sizes="100vw"
        priority
        className="hero-still absolute inset-0 h-full w-full object-cover"
      />
      {film && (
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          poster={srcFor(still.name, still.widths[1], "webp")}
          muted
          autoPlay
          disablePictureInPicture
          loop
          playsInline
          preload="auto"
        >
          <source src={videoFor(still.video, "mp4")} type="video/mp4" />
          <source src={videoFor(still.video, "webm")} type="video/webm" />
        </video>
      )}
      {/* Dark enough for white type anywhere on it, and it ends in the page's
          own violet so the next section does not start on a seam. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 48%, rgba(14,10,34,0.62), rgba(14,10,34,0.35) 70%, rgba(14,10,34,0.2)), linear-gradient(180deg, rgba(14,10,34,0.55) 0%, transparent 22%, transparent 70%, var(--bg) 100%)",
        }}
      />
    </div>
  );
}
