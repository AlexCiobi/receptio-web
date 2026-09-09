"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  Cable,
  CupBoard,
  CupShell,
  Driver,
  EarCushion,
  HeadbandPad,
  HeadbandSteel,
  MicBoom,
  Slider,
} from "./HeadsetParts";
import { createScreenTexture, type Line } from "./screenTexture";

function smooth(t: number, from: number, to: number) {
  const x = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
}

type PartProps = {
  rest: [number, number, number];
  out: [number, number, number];
  spin?: [number, number, number];
  delay?: number;
  spread: number;
  children: React.ReactNode;
};

function Part({ rest, out, spin = [0, 0, 0], delay = 0, spread, children }: PartProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!ref.current) return;
    const local = THREE.MathUtils.clamp((spread - delay) / (1 - delay || 1), 0, 1);
    const eased = local * local * (3 - 2 * local);

    ref.current.position.set(
      THREE.MathUtils.lerp(rest[0], out[0], eased),
      THREE.MathUtils.lerp(rest[1], out[1], eased),
      THREE.MathUtils.lerp(rest[2], out[2], eased),
    );
    ref.current.rotation.set(spin[0] * eased, spin[1] * eased, spin[2] * eased);
  });

  return <group ref={ref}>{children}</group>;
}

/** Sound coming out of the live driver once the cups are open. */
function SoundRings({ reveal }: { reveal: number }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const phase = (t * 0.55 + i * 0.33) % 1;
      child.scale.setScalar(0.3 + phase * 1.6);
      child.position.x = -phase * 0.9;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(phase * Math.PI) * 0.5 * reveal;
    });
  });

  if (reveal <= 0.01) return null;

  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.3, 0.34, 32]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * The call the headset is on, as a panel floating beside it.
 *
 * The phone build carried this on its screen. A headset has no display, so the
 * per-vertical conversation would have been lost in the swap; it lives here
 * instead, which keeps the "same brain, different knowledge per business"
 * story visible on every niche page.
 */
function CallPanel({
  business,
  script,
  reveal,
}: {
  business?: string;
  script?: Line[];
  reveal: number;
}) {
  const screen = useMemo(
    () => createScreenTexture(business, script),
    [business, script],
  );
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const group = useRef<THREE.Group>(null);

  useEffect(() => screen.dispose, [screen]);

  useFrame((state) => {
    screen.draw(state.clock.elapsedTime, 0.5 + reveal * 0.5);
    mat.current?.color.setScalar(reveal);
    if (group.current) {
      const t = state.clock.elapsedTime;
      group.current.position.y = 0.15 + Math.sin(t * 0.55) * 0.06;
      group.current.rotation.y = -0.32 + Math.sin(t * 0.4) * 0.03;
    }
  });

  if (reveal <= 0.01) return null;

  return (
    <group ref={group} position={[1.78, 0.15, 1.5]} scale={0.82}>
      {/* bezel */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.62, 3.24]} />
        <meshBasicMaterial color="#120c22" transparent opacity={0.92 * reveal} />
      </mesh>
      <mesh>
        <planeGeometry args={[1.52, 3.12]} />
        <meshBasicMaterial ref={mat} map={screen.texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function HeadsetTeardown({
  progress,
  reduced,
  wide,
  business,
  script,
}: {
  progress: number;
  reduced: boolean;
  wide: boolean;
  business?: string;
  script?: Line[];
}) {
  const root = useRef<THREE.Group>(null);

  const t = reduced ? 0.35 : progress;
  const spread = smooth(t, 0.08, 0.55) * (1 - smooth(t, 0.72, 0.95));

  useFrame((state) => {
    if (!root.current) return;

    const { camera, viewport } = state;
    const half = viewport.getCurrentViewport(camera, [0, 0, 0]).width / 2;
    const shift = wide ? Math.min(3.3, half * 0.46) + spread * 0.5 : 0;
    const drop = wide ? 0 : -1.15;

    root.current.rotation.x = -0.4 * spread;
    root.current.rotation.y = 0.62 * spread;
    root.current.position.x += (shift - root.current.position.x) * 0.1;

    if (!reduced) {
      const time = state.clock.elapsedTime;
      root.current.rotation.y += Math.sin(time * 0.35) * 0.05;
      root.current.rotation.z = Math.sin(time * 0.27) * 0.02;
      root.current.position.y = drop + Math.sin(time * 0.5) * 0.05;
    } else {
      root.current.position.y = drop;
    }
  });

  const L = -1.42; // left cup centre
  const R = 1.42; // right cup centre

  return (
    <group ref={root} scale={0.95}>
      {/* ---- headband ---- */}
      <Part rest={[0, 0, 0]} out={[0.35, 1.75, -1.1]} spin={[0, 0, 0]} delay={0.05} spread={spread}>
        <HeadbandSteel />
      </Part>
      <Part rest={[0, 0, 0]} out={[0.5, 2.7, 0.7]} spin={[0.35, 0, 0]} delay={0} spread={spread}>
        <HeadbandPad />
      </Part>

      {/* ---- sliders ---- */}
      <Part
        rest={[L + 0.02, -0.25, 0]}
        out={[L + 0.35, 1.15, -1.2]}
        spin={[0, 0, -0.5]}
        delay={0.12}
        spread={spread}
      >
        <Slider />
      </Part>
      <Part
        rest={[R - 0.02, -0.25, 0]}
        out={[R + 0.85, 1.15, -1.2]}
        spin={[0, 0, 0.5]}
        delay={0.12}
        spread={spread}
      >
        <Slider flip={-1} />
      </Part>

      {/* ---- left cup: cushion, shell, driver ---- */}
      <Part
        rest={[L - 0.22, -0.85, 0]}
        out={[L - 0.55, -2.15, 1.6]}
        spin={[0, 0.4, 0.3]}
        delay={0.02}
        spread={spread}
      >
        <EarCushion />
      </Part>
      <Part
        rest={[L, -0.85, 0]}
        out={[L - 0.2, -0.35, -1.6]}
        spin={[0, -0.5, -0.25]}
        delay={0.22}
        spread={spread}
      >
        <CupShell />
      </Part>
      <Part
        rest={[L - 0.04, -0.85, 0]}
        out={[L + 0.3, -2.5, 0.7]}
        spin={[0, 0.3, 0.4]}
        delay={0.34}
        spread={spread}
      >
        <Driver live />
        <SoundRings reveal={spread} />
      </Part>

      {/* ---- right cup: cushion, shell, driver, board ---- */}
      <Part
        rest={[R + 0.22, -0.85, 0]}
        out={[R + 1.1, -2.15, 1.6]}
        spin={[0, -0.4, -0.3]}
        delay={0.02}
        spread={spread}
      >
        <EarCushion flip={-1} />
      </Part>
      <Part
        rest={[R, -0.85, 0]}
        out={[R + 0.75, -0.35, -1.6]}
        spin={[0, 0.5, 0.25]}
        delay={0.22}
        spread={spread}
      >
        <CupShell flip={-1} />
      </Part>
      <Part
        rest={[R + 0.04, -0.85, 0]}
        out={[R + 0.35, -2.5, 0.7]}
        spin={[0, -0.3, -0.4]}
        delay={0.34}
        spread={spread}
      >
        <Driver />
      </Part>
      <Part
        rest={[R + 0.1, -0.85, 0]}
        out={[R + 1.05, 0.5, 1.4]}
        spin={[0, -0.6, 0.3]}
        delay={0.44}
        spread={spread}
      >
        <CupBoard />
      </Part>

      {/* ---- mic boom ---- */}
      <Part
        rest={[L + 0.12, -0.9, 0.16]}
        out={[L + 0.9, -2.85, 2.0]}
        spin={[0.2, 0.5, -0.6]}
        delay={0.16}
        spread={spread}
      >
        <MicBoom />
      </Part>

      {/* ---- the call itself ---- */}
      {wide && (
        <CallPanel
          business={business}
          script={script}
          reveal={Math.min(1, spread * 1.4)}
        />
      )}

      {/* ---- cable ---- */}
      <Part
        rest={[0, 0, 0]}
        out={[0.55, -1.1, 1.9]}
        spin={[0, 0.4, 0.25]}
        delay={0.28}
        spread={spread}
      >
        <Cable />
      </Part>
    </group>
  );
}
