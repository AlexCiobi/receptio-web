"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

import {
  Capsule,
  Cloche,
  Comb,
  Cross,
  Fork,
  Gear,
  SalonMirror,
  Scissors,
  Tooth,
  Tyre,
  WineGlass,
  Wrench,
} from "./VerticalProps";
import { VERTICAL_SCENES, type SceneKey } from "./verticalScenes";

/**
 * The ambient scene on a niche page.
 *
 * A full teardown per vertical is not worth building four times over, so these
 * pages get their own objects drifting in orbit instead: a cloche and a wine
 * glass for restaurants, scissors and a comb for salons. The page should read
 * as its trade before a word is read.
 */

type FloaterProps = {
  position: [number, number, number];
  scale: number;
  /** Radians per second, per axis. */
  spin: [number, number, number];
  /** Seconds offset so the group never moves in lockstep. */
  phase: number;
  drift: number;
  progress: React.RefObject<number>;
  reduced: boolean;
  children: React.ReactNode;
};

function Floater({
  position,
  scale,
  spin,
  phase,
  drift,
  progress,
  reduced,
  children,
}: FloaterProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime + phase;

    ref.current.rotation.set(spin[0] * t, spin[1] * t, spin[2] * t);
    ref.current.position.set(
      position[0] + Math.sin(t * 0.35) * 0.12,
      // Parallax: each object rises at its own rate as the page scrolls.
      position[1] + Math.cos(t * 0.28) * 0.16 + progress.current * drift,
      position[2],
    );
  });

  return (
    <group ref={ref} scale={scale}>
      {children}
    </group>
  );
}

function objectsFor(key: SceneKey, accent: string) {
  switch (key) {
    case "restaurante":
      return [<Cloche key="c" accent={accent} />, <WineGlass key="w" accent={accent} />, <Fork key="f" />];
    case "clinici":
      return [<Tooth key="t" accent={accent} />, <Cross key="x" accent={accent} />, <Capsule key="p" accent={accent} />];
    case "saloane":
      return [<Scissors key="s" accent={accent} />, <SalonMirror key="m" accent={accent} />, <Comb key="c" />];
    case "service-auto":
      return [<Gear key="g" accent={accent} />, <Tyre key="t" />, <Wrench key="w" accent={accent} />];
  }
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

/**
 * How far the hero has scrolled away, 0..1.
 *
 * Measured against the viewport rather than total page height: these props
 * belong to the hero, and page length varies per niche, so a page-progress
 * fraction would leave them hanging over the cards on a short page.
 *
 * It used to be React state set on every scroll frame, which re-rendered the
 * whole Canvas tree (lights, environment, props) dozens of times a second:
 * the industry pages stuttered on scroll (28 Oct, p50 50 ms a frame on
 * /clinici). Now the value lives in a ref the props read inside useFrame,
 * the layer's opacity is written straight to the element, and React hears
 * only when the hero is fully gone, to stop rendering.
 */
function useHeroExit(fade: number) {
  const layer = useRef<HTMLDivElement>(null);
  const exit = useRef(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const update = () => {
      const next = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.72)));
      exit.current = next;
      if (layer.current) {
        layer.current.style.opacity = String(fade * (1 - next));
        layer.current.style.visibility = next >= 1 ? "hidden" : "visible";
      }
      setGone(next >= 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [fade]);

  return { layer, exit, gone };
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

export default function VerticalScene({ scene }: { scene: SceneKey }) {
  const config = VERTICAL_SCENES[scene];
  const wide = useMedia("(min-width: 1024px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)") ?? false;
  // The clinic's phone layout keeps its objects in the empty bands above the
  // headline and under the buttons, so they can show at full strength; the
  // other verticals still sit behind the copy, dimmed.
  const clear = scene === "clinici";
  const { layer, exit, gone } = useHeroExit(wide ? 1 : clear ? 0.95 : 0.3);

  if (wide === null) return null;

  const items = objectsFor(scene, config.accent);

  // Wide: the objects sit in the right-hand column beside the copy.
  // Narrow: centred and quieter, behind the text.
  const layout: { position: [number, number, number]; scale: number; drift: number }[] = wide
    ? [
        { position: [2.4, 0.5, 0], scale: 0.95, drift: -3.2 },
        { position: [3.5, -1.3, -0.5], scale: 0.98, drift: -2.1 },
        { position: [1.35, -1.7, -0.1], scale: 0.85, drift: -4.0 },
      ]
    : clear
    ? [
        { position: [0.72, -2.3, 0], scale: 0.62, drift: -2.4 },
        { position: [-0.82, -2.45, -0.3], scale: 0.5, drift: -1.6 },
        { position: [0.85, 1.9, -0.2], scale: 0.5, drift: -3.0 },
      ]
    : [
        { position: [0.5, -0.6, 0], scale: 0.95, drift: -2.4 },
        { position: [-1.5, -2.2, -0.9], scale: 0.85, drift: -1.6 },
        { position: [1.7, -3.2, -0.4], scale: 0.75, drift: -3.0 },
      ];

  return (
    <div
      ref={layer}
      // Opacity and visibility are written by useHeroExit as the page
      // scrolls; hidden once faded, off the compositor rather than an
      // invisible full-screen layer over the content.
      className="teardown-layer pointer-events-none fixed inset-0 z-[2]"
      aria-hidden
    >
      <Canvas
        frameloop={gone ? "never" : "always"}
        dpr={wide ? [1, 1.6] : [1, 1.25]}
        camera={{ position: [0, 0, wide ? 9.4 : 10.5], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Rig reduced={reduced} />

        {/* Metals reflect their surroundings; with only direct lights they
            render nearly black. These lightformers give them something to
            catch, and cost nothing to download. */}
        <Environment resolution={128}>
          <Lightformer intensity={2.6} position={[0, 4, 2]} scale={[10, 6, 1]} color="#f3ecff" />
          <Lightformer intensity={1.4} position={[-5, 1, 1]} scale={[6, 8, 1]} color={config.accent} />
          <Lightformer intensity={1.1} position={[5, -2, 2]} scale={[6, 6, 1]} color="#A1A1AA" />
          <Lightformer intensity={0.8} form="ring" position={[0, 0, -6]} scale={8} color="#ffffff" />
        </Environment>

        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 7, 9]} intensity={2.6} color="#f1e9ff" />
        <directionalLight position={[-6, -2, 5]} intensity={0.9} color={config.accent} />
        <directionalLight position={[-3, 2, -6]} intensity={1.6} color="#E4E4E7" />
        <pointLight position={[2, 1, 4]} intensity={10} color={config.accent} distance={13} />

        {items.map((node, i) => (
          <Floater
            key={i}
            {...layout[i]}
            spin={[0.06 + i * 0.02, 0.11 - i * 0.03, 0.03]}
            phase={i * 4.2}
            progress={exit}
            reduced={reduced}
          >
            {node}
          </Floater>
        ))}
      </Canvas>
    </div>
  );
}
