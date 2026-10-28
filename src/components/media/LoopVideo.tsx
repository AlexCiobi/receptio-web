"use client";

import { useEffect, useRef, useState } from "react";
import HfPicture from "./HfPicture";
import { srcFor, videoFor, type Loop } from "./higgsfield";

/**
 * A still that comes alive: the photo is always there, and its 5-second loop
 * plays over it while it is in view. Phones too since 28 Oct (he wanted the
 * films on his phone; the loops are 70-250 KB). Only visitors who asked the
 * system for less motion keep the photo.
 */
export default function LoopVideo({
  loop,
  sizes,
  className = "",
  objectPosition,
}: {
  loop: Loop;
  sizes: string;
  className?: string;
  objectPosition?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setAllowed(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!allowed || !box.current) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        // Loaded once, kept: out of view it only pauses.
        if (entry.isIntersecting) setNear(true);
        const v = video.current;
        if (!v) return;
        // iOS plays inline only a video that is muted when play() is called;
        // React sets muted as a property, so set it here too.
        v.muted = true;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [allowed]);

  const fit: React.CSSProperties = { objectPosition };

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <HfPicture still={loop} sizes={sizes} className="absolute inset-0 h-full w-full object-cover" style={fit} />
      {allowed && near && (
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{ ...fit, opacity: playing ? 1 : 0 }}
          poster={srcFor(loop.name, loop.widths[0], "webp")}
          muted
          autoPlay
          disablePictureInPicture
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
        >
          <source src={videoFor(loop.video, "mp4")} type="video/mp4" />
          <source src={videoFor(loop.video, "webm")} type="video/webm" />
        </video>
      )}
    </div>
  );
}
