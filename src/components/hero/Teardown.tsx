"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  BackGlass,
  Battery,
  CameraModule,
  DisplayPanel,
  FrontGlass,
  LogicBoard,
  MidFrame,
  SpeakerModule,
  TapticEngine,
} from "./PhoneParts";
import { createScreenTexture, type Line } from "./screenTexture";

function smooth(t: number, from: number, to: number) {
  const x = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
}

/**
 * One part of the teardown.
 *
 * `rest` is where the part sits inside the assembled phone; `out` is where it
 * travels to when the device is fully apart. Interpolating between the two,
 * with a per-part delay, gives the staggered feel of a real disassembly rather
 * than every layer sliding at once.
 */
type PartProps = {
  rest: [number, number, number];
  out: [number, number, number];
  spin?: [number, number, number];
  /** 0..1 — fraction of the teardown window before this part starts moving. */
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

export default function Teardown({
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
  const screen = useMemo(
    () => createScreenTexture(business, script),
    [business, script],
  );
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => screen.dispose, [screen]);

  const t = reduced ? 0.35 : progress;

  // The teardown occupies the middle of the page; the ends stay assembled.
  const spread = smooth(t, 0.08, 0.55) * (1 - smooth(t, 0.72, 0.95));
  const screenOn = 1;

  useFrame((state) => {
    screen.draw(state.clock.elapsedTime, 0.4 + spread * 0.6);

    // Wide: park the device in the right-hand third, clear of the copy,
    // derived from the actual visible width so it holds at any viewport.
    // Narrow: centred, because the copy spans the full width anyway.
    const { camera, viewport } = state;
    const half = viewport.getCurrentViewport(camera, [0, 0, 0]).width / 2;
    const shift = wide ? Math.min(3.3, half * 0.46) + spread * 0.5 : 0;
    screenMat.current?.color.setScalar(screenOn * (1 - spread * 0.25));

    if (!root.current) return;

    root.current.rotation.x = -0.5 * spread;
    root.current.rotation.y = 0.72 * spread;

    root.current.position.x += (shift - root.current.position.x) * 0.1;

    // On a phone the device sits behind the copy, so drop it below the
    // headline rather than letting it sit right under the biggest type.
    const drop = wide ? 0 : -1.15;

    if (!reduced) {
      const time = state.clock.elapsedTime;
      root.current.rotation.y += Math.sin(time * 0.35) * 0.05;
      root.current.rotation.z = Math.sin(time * 0.27) * 0.02;
      root.current.position.y = drop + Math.sin(time * 0.5) * 0.05;
    } else {
      root.current.position.y = drop;
    }
  });

  return (
    <group ref={root} scale={0.82}>
      {/* Back of the device travels away from the camera. */}
      <Part rest={[0, 0, -0.2]} out={[-0.55, -2.25, -2.9]} spin={[0, 0.5, -0.2]} spread={spread}>
        <BackGlass />
      </Part>

      <Part
        rest={[-0.42, 1.24, -0.22]}
        out={[-1.15, 2.5, -1.5]}
        spin={[0.3, 0.6, 0.35]}
        delay={0.1}
        spread={spread}
      >
        <CameraModule />
      </Part>

      <Part rest={[0, -0.28, -0.06]} out={[-1.0, -1.35, 1.0]} spin={[0, -0.4, 0.28]} delay={0.18} spread={spread}>
        <Battery />
      </Part>

      <Part rest={[0, 0.1, 0.02]} out={[1.35, 1.0, 0.5]} spin={[0, -0.55, -0.22]} delay={0.26} spread={spread}>
        <LogicBoard />
      </Part>

      <Part rest={[0, -1.55, 0.02]} out={[1.5, -2.5, -0.7]} spin={[0, 0.4, 0.5]} delay={0.34} spread={spread}>
        <TapticEngine />
      </Part>

      <Part rest={[0, -1.9, -0.02]} out={[0.35, -3.05, 1.4]} spin={[0.4, 0, 0.3]} delay={0.4} spread={spread}>
        <SpeakerModule />
      </Part>

      <Part rest={[0, 0, 0]} out={[0, 0, -0.9]} spread={spread}>
        <MidFrame />
      </Part>

      {/* Display and glass come toward the camera. */}
      <Part rest={[0, 0, 0.14]} out={[0.95, 0.15, 2.4]} spin={[0, -0.3, 0.12]} delay={0.14} spread={spread}>
        <DisplayPanel>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.8, 3.9]} />
            <meshBasicMaterial ref={screenMat} map={screen.texture} toneMapped={false} />
          </mesh>
        </DisplayPanel>
      </Part>

      <Part rest={[0, 0, 0.2]} out={[1.55, 1.35, 3.5]} spin={[0, -0.35, 0.2]} delay={0.06} spread={spread}>
        <FrontGlass />
      </Part>
    </group>
  );
}
