"use client";

import { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

import * as Props from "./IndustryProps";
import { Cross } from "./VerticalProps";

/**
 * Ambient scene for a small industry page.
 *
 * Same choreography as the four main verticals: three props from the trade
 * drift beside the copy and clear the hero on scroll.
 */

const REGISTRY: Record<string, (p: { accent: string }) => React.ReactElement> = {
  ...(Props as unknown as Record<string, (p: { accent: string }) => React.ReactElement>),
  Cross,
};

function Floater({
  position,
  scale,
  spin,
  phase,
  drift,
  exit,
  reduced,
  children,
}: {
  position: [number, number, number];
  scale: number;
  spin: [number, number, number];
  phase: number;
  drift: number;
  exit: number;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime + phase;
    // A sway, not a tumble (as in VerticalScene): flat things turned
    // edge-on read as a line.
    ref.current.rotation.set(
      Math.sin(t * spin[0] * 4) * 0.35,
      Math.sin(t * spin[1] * 4) * 0.6,
      Math.sin(t * spin[2] * 4) * 0.2,
    );
    ref.current.position.set(
      position[0] + Math.sin(t * 0.35) * 0.12,
      position[1] + Math.cos(t * 0.28) * 0.16 + exit * drift,
      position[2],
    );
  });

  return (
    <group ref={ref} scale={scale}>
      {children}
    </group>
  );
}

function Rig({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, pointer }) => {
    const x = reduced ? 0 : pointer.x * 0.55;
    const y = reduced ? 0 : pointer.y * 0.35;
    camera.position.x += (x - camera.position.x) * 0.045;
    camera.position.y += (y - camera.position.y) * 0.045;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** How far the hero has scrolled away, 0..1. Viewport-relative, not page-relative. */
function useHeroExit() {
  const [exit, setExit] = useState(0);
  useEffect(() => {
    let frame = 0;
    let last = -1;
    const tick = () => {
      const next = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.72)));
      if (Math.abs(next - last) > 0.004) {
        last = next;
        setExit(next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return exit;
}

function useMedia(query: string) {
  const [match, setMatch] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatch(mq.matches);
    const on = (e: MediaQueryListEvent) => setMatch(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", on);
      return () => mq.removeEventListener("change", on);
    }
    mq.addListener(on);
    return () => mq.removeListener(on);
  }, [query]);
  return match;
}

export default function IndustryScene({
  accent,
  props: names,
}: {
  accent: string;
  props: readonly [string, string, string];
}) {
  const exit = useHeroExit();
  const wide = useMedia("(min-width: 1024px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)") ?? false;

  if (wide === null) return null;

  const layout: { position: [number, number, number]; scale: number; drift: number }[] = wide
    ? [
        { position: [2.4, 0.5, 0], scale: 1.05, drift: -3.2 },
        { position: [3.5, -1.3, -0.5], scale: 0.95, drift: -2.1 },
        { position: [1.35, -1.7, -0.1], scale: 0.8, drift: -4.0 },
      ]
    : // phone: in the empty bands above the headline and under the buttons,
      // not behind the copy (29 Oct)
      [
        { position: [0.72, -2.3, 0], scale: 0.62, drift: -2.4 },
        { position: [-0.82, -2.45, -0.3], scale: 0.5, drift: -1.6 },
        { position: [0.85, 1.9, -0.2], scale: 0.5, drift: -3.0 },
      ];

  return (
    <div
      className="teardown-layer pointer-events-none fixed inset-0 z-[2]"
      aria-hidden
      style={{
        opacity: (wide ? 1 : 0.95) * (1 - exit),
        visibility: exit >= 1 ? "hidden" : "visible",
        transition: "opacity 200ms linear",
      }}
    >
      <Canvas
        frameloop={exit >= 1 ? "never" : "always"}
        dpr={wide ? [1, 1.6] : [1, 1.25]}
        camera={{ position: [0, 0, wide ? 9.4 : 10.5], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Rig reduced={reduced} />

        {/* Metals need something to reflect or they render nearly black. */}
        <Environment resolution={128}>
          <Lightformer intensity={2.6} position={[0, 4, 2]} scale={[10, 6, 1]} color="#f3ecff" />
          <Lightformer intensity={1.4} position={[-5, 1, 1]} scale={[6, 8, 1]} color={accent} />
          <Lightformer intensity={1.1} position={[5, -2, 2]} scale={[6, 6, 1]} color="#A1A1AA" />
          <Lightformer intensity={0.8} form="ring" position={[0, 0, -6]} scale={8} color="#ffffff" />
        </Environment>

        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 7, 9]} intensity={2.6} color="#f1e9ff" />
        <directionalLight position={[-6, -2, 5]} intensity={0.9} color={accent} />
        <directionalLight position={[-3, 2, -6]} intensity={1.6} color="#E4E4E7" />
        <pointLight position={[2, 1, 4]} intensity={10} color={accent} distance={13} />

        {names.map((name, i) => {
          const Prop = REGISTRY[name];
          if (!Prop) return null;
          return (
            <Floater
              key={name}
              {...layout[i]}
              spin={[0.06 + i * 0.02, 0.11 - i * 0.03, 0.03]}
              phase={i * 4.2}
              exit={exit}
              reduced={reduced}
            >
              <Prop accent={accent} />
            </Floater>
          );
        })}
      </Canvas>
    </div>
  );
}
