"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import { createScreenTexture, type Line } from "./screenTexture";

const INK = "#060212";
const CHASSIS = "#2a2438";
const RAIL = "#8b7fa8";
const BOARD = "#1d1a2e";
const SIGNAL = "#22d3ee";
const BRAND = "#7C3AED";

/** Smooth 0..1 ramp between two scroll positions. */
function ramp(t: number, from: number, to: number) {
  const x = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x); // smoothstep
}

type LayerProps = {
  /** Resting Z once fully exploded. */
  z: number;
  /** Sideways/vertical drift so the stack fans out instead of hiding itself. */
  drift?: [number, number];
  spread: number;
  children: React.ReactNode;
};

function Layer({ z, drift = [0, 0], spread, children }: LayerProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!ref.current) return;
    // BASE keeps the assembled phone a real solid with thickness; without it
    // every layer collapses onto z=0 and the glass z-fights the screen.
    ref.current.position.z = z * (0.055 + spread * 0.6);
    ref.current.position.x = drift[0] * spread;
    ref.current.position.y = drift[1] * spread;
  });

  return <group ref={ref}>{children}</group>;
}

/**
 * The voice: a ring of bars that only exists once the phone is open, standing in
 * for the AI speaking from inside the device.
 */
function VoiceCore({ reveal }: { reveal: number }) {
  const group = useRef<THREE.Group>(null);
  const bars = useMemo(() => Array.from({ length: 28 }, (_, i) => i), []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = t * 0.25;

    group.current.children.forEach((child, i) => {
      const wave = Math.sin(t * 2.4 + i * 0.55) * 0.5 + 0.5;
      const height = (0.08 + wave * 0.34) * reveal;
      child.scale.y = Math.max(0.001, height);
    });
  });

  if (reveal <= 0.001) return null;

  return (
    <group ref={group}>
      {bars.map((i) => {
        const angle = (i / bars.length) * Math.PI * 2;
        const radius = 0.62;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
            rotation={[0, 0, angle + Math.PI / 2]}
          >
            <boxGeometry args={[0.035, 1, 0.035]} />
            <meshBasicMaterial
              color={SIGNAL}
              transparent
              opacity={0.55 * reveal}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function ExplodedPhone({
  progress,
  reduced,
  business,
  script,
}: {
  progress: number;
  reduced: boolean;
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

  // Reduced motion: hold the phone half-open and still, so the idea still reads.
  const t = reduced ? 0.45 : progress;

  const open = ramp(t, 0.18, 0.62);
  const reassemble = ramp(t, 0.78, 0.97);
  const spread = open * (1 - reassemble);
  const screenOn = ramp(t, 0.06, 0.2);
  const voice = spread;

  useFrame((state) => {
    screen.draw(state.clock.elapsedTime, 0.5 + spread * 0.5);
    // Fade the display up without leaving the opaque render queue.
    screenMat.current?.color.setScalar(screenOn);
    if (!root.current) return;

    // Tilt into the exploded view, then settle back as it closes.
    const target = spread;
    root.current.rotation.x = -0.42 * target;
    root.current.rotation.y = 0.55 * target + (reduced ? 0.2 : 0);

    if (!reduced) {
      // Gentle idle life so the object never looks like a static render.
      const time = state.clock.elapsedTime;
      root.current.rotation.y += Math.sin(time * 0.4) * 0.045;
      root.current.position.y = Math.sin(time * 0.6) * 0.04;
    }
  });

  return (
    <group ref={root} scale={0.98}>
      {/* Back chassis */}
      <Layer z={-1.9} drift={[-0.85, -0.55]} spread={spread}>
        <RoundedBox args={[2.05, 4.15, 0.1]} radius={0.16} smoothness={5}>
          <meshStandardMaterial
            color={CHASSIS}
            metalness={0.85}
            roughness={0.32}
          />
        </RoundedBox>
      </Layer>

      {/* Battery */}
      <Layer z={-1.1} drift={[-0.5, -0.3]} spread={spread}>
        <RoundedBox
          args={[1.5, 2.1, 0.14]}
          radius={0.06}
          smoothness={4}
          position={[0, -0.5, 0]}
        >
          <meshStandardMaterial color="#3b3450" metalness={0.5} roughness={0.6} />
        </RoundedBox>
      </Layer>

      {/* Logic board + the voice core */}
      <Layer z={-0.35} drift={[-0.12, 0.0]} spread={spread}>
        <RoundedBox args={[1.72, 3.5, 0.05]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color={BOARD} metalness={0.4} roughness={0.55} />
        </RoundedBox>

        {/* traces */}
        {[-1.1, -0.5, 0.3, 1.0].map((y, i) => (
          <mesh key={i} position={[0, y, 0.032]}>
            <boxGeometry args={[1.3 - i * 0.12, 0.014, 0.01]} />
            <meshBasicMaterial color={BRAND} transparent opacity={0.5} />
          </mesh>
        ))}

        <group position={[0, 0.35, 0.3]}>
          <VoiceCore reveal={voice} />
        </group>
      </Layer>

      {/* Speaker + microphone */}
      <Layer z={0.35} drift={[0.3, 0.22]} spread={spread}>
        <mesh position={[0, 1.62, 0]}>
          <capsuleGeometry args={[0.045, 0.5, 4, 12]} />
          <meshStandardMaterial color={RAIL} metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.72, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.06, 20]} />
          <meshStandardMaterial color={RAIL} metalness={0.9} roughness={0.25} />
        </mesh>
      </Layer>

      {/* Screen — shows the live call UI rather than glowing as a flat slab */}
      <Layer z={1.15} drift={[0.72, 0.45]} spread={spread}>
        <RoundedBox args={[1.9, 3.98, 0.03]} radius={0.13} smoothness={5}>
          <meshStandardMaterial color={INK} metalness={0.2} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[1.78, 3.84]} />
          {/* Opaque on purpose: a `transmission` material (the glass in front)
              does not sample transparent objects, so a faded-in screen would be
              invisible through it. Brightness rides on the colour instead. */}
          <meshBasicMaterial
            ref={screenMat}
            map={screen.texture}
            toneMapped={false}
          />
        </mesh>
      </Layer>

      {/* Glass */}
      <Layer z={1.75} drift={[1.05, 0.68]} spread={spread}>
        <RoundedBox args={[2.0, 4.1, 0.035]} radius={0.16} smoothness={5}>
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.99}
            thickness={0.12}
            roughness={0.04}
            ior={1.3}
            metalness={0}
            transparent
            opacity={0.16}
          />
        </RoundedBox>
      </Layer>
    </group>
  );
}
