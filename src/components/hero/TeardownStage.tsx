"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Teardown from "./Teardown";
import HeadsetTeardown from "./HeadsetTeardown";
import type { Line } from "./screenTexture";

/**
 * Progress (0..1) through the entire document, not one section, plus how many
 * screens down the reader is (`screens`), which the phone layout fades on.
 */
function usePageProgress() {
  const [progress, setProgress] = useState(0);
  const [screens, setScreens] = useState(0);

  useEffect(() => {
    let frame = 0;
    let last = -1;

    const tick = () => {
      const travel =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = travel <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / travel));

      if (Math.abs(next - last) > 0.0008) {
        last = next;
        setProgress(next);
        setScreens(window.scrollY / Math.max(1, window.innerHeight));
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return { progress, screens };
}

/**
 * Layout mode.
 *
 * `wide` has room for the device beside the copy; on a phone it sits centred
 * behind the text instead, quieter and cheaper to draw.
 */
function useWide() {
  const [wide, setWide] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    setWide(query.matches);

    const onChange = (e: MediaQueryListEvent) => setWide(e.matches);
    // Safari < 14 only has the deprecated listener API.
    if (query.addEventListener) {
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    }
    query.addListener(onChange);
    return () => query.removeListener(onChange);
  }, []);

  return wide;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    if (query.addEventListener) {
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    }
    query.addListener(onChange);
    return () => query.removeListener(onChange);
  }, []);
  return reduced;
}

/**
 * Camera choreography.
 *
 * The device starts on the right of the viewport next to the headline, drifts
 * to centre while it comes apart, then settles back. Moving the camera rather
 * than the object keeps the parts' own motion readable.
 */
function Rig({
  progress,
  reduced,
  wide,
}: {
  progress: number;
  reduced: boolean;
  wide: boolean;
}) {
  const target = useRef(new THREE.Vector3(1.6, 0, 10));

  useFrame(({ camera, pointer }) => {
    const t = reduced ? 0.35 : progress;

    const open = THREE.MathUtils.clamp((t - 0.08) / 0.47, 0, 1);
    const close = THREE.MathUtils.clamp((t - 0.72) / 0.23, 0, 1);
    const spread = open * (1 - close);

    // Sit beside the copy when assembled, move to centre stage when apart.
    // Stays right of the copy the whole way down: centring it would put the
    // parts straight behind the body text.
    // Camera stays on axis and only dollies; the device is translated
    // sideways instead, which keeps the perspective square rather than
    // skewing the whole object to get it out of the copy's way.
    // Phones view the device head-on and further back, since it sits behind
    // the copy rather than beside it.
    target.current.set(
      0,
      THREE.MathUtils.lerp(0, 0.25, spread),
      wide
        ? THREE.MathUtils.lerp(11.4, 16.8, spread)
        : THREE.MathUtils.lerp(13.5, 19.5, spread),
    );

    // Pointer parallax on desktop only; on touch there is no hover position
    // and the value would just stick wherever the last tap landed.
    const px = reduced || !wide ? 0 : pointer.x * 0.5;
    const py = reduced || !wide ? 0 : pointer.y * 0.3;

    camera.position.x += (target.current.x + px - camera.position.x) * 0.06;
    camera.position.y += (target.current.y + py - camera.position.y) * 0.06;
    camera.position.z += (target.current.z - camera.position.z) * 0.06;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/** How present the device is at a given scroll position. */
function veil(screens: number, wide: boolean) {
  // The device belongs to the hero. Lower down it ran straight through the
  // cards and readers found it distracting, so it is gone about one screen in.
  // On a phone it sits behind the copy, so it is quieter and leaves sooner.
  if (!wide) return 0.36 * THREE.MathUtils.clamp(1 - screens / 0.8, 0, 1);
  return THREE.MathUtils.clamp(1 - (screens - 0.35) / 0.65, 0, 1);
}

export default function TeardownStage({
  business,
  script,
  object = "phone",
}: {
  business?: string;
  script?: Line[];
  /** Which device comes apart. `headset` is the local comparison build. */
  object?: "phone" | "headset";
}) {
  const { progress, screens } = usePageProgress();
  const reduced = usePrefersReducedMotion();
  const wide = useWide();

  // Wait for the media query before mounting, so a phone never briefly builds
  // the desktop-weight scene.
  if (wide === null) return null;

  return (
    <div
      className="teardown-layer pointer-events-none fixed inset-0 z-[2]"
      aria-hidden
      style={{
        // Full presence at the top and through the teardown, then receding so
        // the dense lower half of the page stays readable.
        opacity: veil(screens, wide),
        transition: "opacity 220ms linear",
      }}
    >
      <Canvas
        dpr={wide ? [1, 1.6] : [1, 1.25]}
        camera={{ position: [0, 0, wide ? 11.4 : 13.5], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Rig progress={progress} reduced={reduced} wide={wide} />

        <ambientLight intensity={0.75} />
        <directionalLight position={[6, 8, 10]} intensity={2.9} color="#f1e9ff" />
        <directionalLight position={[-8, -3, 5]} intensity={0.9} color="#22d3ee" />
        <directionalLight position={[0, 4, -8]} intensity={1.1} color="#7C3AED" />
        <pointLight position={[-2, 1, 4]} intensity={14} color="#a78bfa" distance={14} />
        {/* Rim light: matte plastic and foam otherwise disappear into the
            near-black ground, leaving only the metal parts readable. */}
        <directionalLight position={[-3, 2, -6]} intensity={1.9} color="#c4b5fd" />

        {object === "headset" ? (
          <HeadsetTeardown progress={progress} reduced={reduced} wide={wide} />
        ) : (
          <Teardown
            progress={progress}
            reduced={reduced}
            wide={wide}
            business={business}
            script={script}
          />
        )}
      </Canvas>
    </div>
  );
}
