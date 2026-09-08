"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Teardown from "./Teardown";
import type { Line } from "./screenTexture";

/** Progress (0..1) through the entire document, not one section. */
function usePageProgress() {
  const [progress, setProgress] = useState(0);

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
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return progress;
}

/**
 * Only run the WebGL layer where there is room beside the copy.
 *
 * On a phone the device would sit centred behind the text, and a full 3D scene
 * is the wrong thing to spend a mobile battery on for a background.
 */
function useHasRoom() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    setOk(query.matches);
    const onChange = (e: MediaQueryListEvent) => setOk(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return ok;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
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
function Rig({ progress, reduced }: { progress: number; reduced: boolean }) {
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
    target.current.set(0, THREE.MathUtils.lerp(0, 0.25, spread), THREE.MathUtils.lerp(11.4, 16.8, spread));

    // A little parallax on pointer, damped so it never feels twitchy.
    const px = reduced ? 0 : pointer.x * 0.5;
    const py = reduced ? 0 : pointer.y * 0.3;

    camera.position.x += (target.current.x + px - camera.position.x) * 0.06;
    camera.position.y += (target.current.y + py - camera.position.y) * 0.06;
    camera.position.z += (target.current.z - camera.position.z) * 0.06;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/** How present the device is at a given scroll position. */
function veil(p: number) {
  if (p > 0.93) return Math.max(0, (1 - p) / 0.07);
  // Full presence over the hero, then stepped back so the body copy always
  // wins: the teardown is atmosphere down here, not the subject.
  if (p > 0.16) return THREE.MathUtils.clamp(1 - (p - 0.16) * 1.5, 0.34, 1);
  return 1;
}

export default function TeardownStage({
  business,
  script,
}: {
  business?: string;
  script?: Line[];
}) {
  const progress = usePageProgress();
  const reduced = usePrefersReducedMotion();
  const hasRoom = useHasRoom();

  if (!hasRoom) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2]"
      aria-hidden
      style={{
        // Full presence at the top and through the teardown, then receding so
        // the dense lower half of the page stays readable.
        opacity: veil(progress),
        transition: "opacity 220ms linear",
      }}
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 11.4], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Rig progress={progress} reduced={reduced} />

        <ambientLight intensity={0.55} />
        <directionalLight position={[6, 8, 10]} intensity={2.4} color="#e8dcff" />
        <directionalLight position={[-8, -3, 5]} intensity={0.9} color="#22d3ee" />
        <directionalLight position={[0, 4, -8]} intensity={1.1} color="#7C3AED" />
        <pointLight position={[-2, 1, 4]} intensity={14} color="#a78bfa" distance={14} />

        <Teardown
          progress={progress}
          reduced={reduced}
          business={business}
          script={script}
        />
      </Canvas>
    </div>
  );
}
