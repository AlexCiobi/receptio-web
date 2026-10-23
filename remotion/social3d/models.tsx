import { useEffect, useMemo, useState } from "react";
import { RoundedBox } from "@react-three/drei";
import { continueRender, delayRender, staticFile } from "remotion";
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
} from "../../src/components/hero/HeadsetParts";
import { CARD_H, CARD_W, SCREEN_H, SCREEN_W } from "./screens";

const lerp = THREE.MathUtils.lerp;

/** A 2D canvas used as a texture, redrawn by the caller on every frame. */
export function useCanvasTexture(w: number, h: number) {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return { ctx: canvas.getContext("2d")!, texture };
  }, [w, h]);
}

/** Images from public/, held back from the render until they have loaded. */
export function useImages(names: string[]) {
  const [images, setImages] = useState<Record<string, HTMLImageElement> | null>(null);
  const [handle] = useState(() => delayRender("social3d images"));
  useEffect(() => {
    let left = names.length;
    const out: Record<string, HTMLImageElement> = {};
    for (const n of names) {
      const img = new Image();
      img.onload = () => {
        out[n] = img;
        if (--left === 0) {
          setImages(out);
          continueRender(handle);
        }
      };
      img.src = staticFile(`social3d/${n}`);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return images;
}

/** The handset: aluminium body, glass, a lit screen and a camera bump behind. */
export function Phone({ texture, glow = 1 }: { texture: THREE.Texture; glow?: number }) {
  return (
    <group>
      <RoundedBox args={[2.12, 4.3, 0.24]} radius={0.2} smoothness={6}>
        <meshStandardMaterial color="#2a2438" metalness={0.85} roughness={0.28} />
      </RoundedBox>
      {/* rails catch the light on the edges */}
      <RoundedBox args={[2.16, 4.34, 0.16]} radius={0.21} smoothness={6}>
        <meshStandardMaterial color="#8b7fa8" metalness={1} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[1.94, (1.94 * SCREEN_H) / SCREEN_W]} />
        <meshBasicMaterial map={texture} toneMapped={false} color={new THREE.Color(glow, glow, glow)} />
      </mesh>
      {/* glass sheen */}
      <mesh position={[0, 0, 0.128]}>
        <planeGeometry args={[1.96, 4.18]} />
        <meshPhysicalMaterial transparent opacity={0.08} roughness={0.05} metalness={0} clearcoat={1} color="#ffffff" />
      </mesh>
      <group position={[-0.55, 1.55, -0.14]}>
        <RoundedBox args={[0.82, 0.82, 0.08]} radius={0.16} smoothness={4}>
          <meshStandardMaterial color="#1d1a2e" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        {[
          [-0.18, 0.18],
          [0.18, 0.18],
          [-0.18, -0.18],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 28]} />
            <meshStandardMaterial color="#0b0a12" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** A glass card for the diary. */
export function Card({ texture }: { texture: THREE.Texture }) {
  const w = 3.0;
  const h = (w * CARD_H) / CARD_W;
  return (
    <group>
      <RoundedBox args={[w + 0.12, h + 0.12, 0.08]} radius={0.12} smoothness={5}>
        <meshStandardMaterial color="#3b2a7a" metalness={0.6} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function smooth(x: number) {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
}

type PartProps = {
  rest: [number, number, number];
  out: [number, number, number];
  spin?: [number, number, number];
  delay?: number;
  spread: number;
  children: React.ReactNode;
};

/** One piece of the headset, between its place and its exploded position. */
function Part({ rest, out, spin = [0, 0, 0], delay = 0, spread, children }: PartProps) {
  const e = smooth((spread - delay) / (1 - delay || 1));
  return (
    <group
      position={[lerp(rest[0], out[0], e), lerp(rest[1], out[1], e), lerp(rest[2], out[2], e)]}
      rotation={[spin[0] * e, spin[1] * e, spin[2] * e]}
    >
      {children}
    </group>
  );
}

/** Sound leaving the live driver: rings that grow and fade, by frame. */
function SoundRings({ t, strength }: { t: number; strength: number }) {
  if (strength <= 0.01) return null;
  return (
    <group>
      {[0, 1, 2, 3].map((i) => {
        const phase = (t * 0.8 + i / 4) % 1;
        return (
          <mesh key={i} rotation={[0, Math.PI / 2, 0]} position={[-phase * 1.4, 0, 0]} scale={0.4 + phase * 2.2}>
            <ringGeometry args={[0.3, 0.335, 48]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={Math.sin(phase * Math.PI) * 0.65 * strength} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}

/**
 * The site's call-centre headset, assembled from the same parts, with the
 * explode driven by `spread` (0 assembled, 1 apart) instead of the scroll.
 */
export function Headset({ spread, t, voice }: { spread: number; t: number; voice: number }) {
  const L = -1.42;
  const R = 1.42;
  return (
    <group>
      <Part rest={[0, 0, 0]} out={[0.35, 1.75, -1.1]} delay={0.05} spread={spread}>
        <HeadbandSteel />
      </Part>
      <Part rest={[0, 0, 0]} out={[0.5, 2.7, 0.7]} spin={[0.35, 0, 0]} spread={spread}>
        <HeadbandPad />
      </Part>
      <Part rest={[L + 0.02, -0.25, 0]} out={[L + 0.35, 1.15, -1.2]} spin={[0, 0, -0.5]} delay={0.12} spread={spread}>
        <Slider />
      </Part>
      <Part rest={[R - 0.02, -0.25, 0]} out={[R + 0.85, 1.15, -1.2]} spin={[0, 0, 0.5]} delay={0.12} spread={spread}>
        <Slider flip={-1} />
      </Part>
      <Part rest={[L - 0.22, -0.85, 0]} out={[L - 0.55, -2.15, 1.6]} spin={[0, 0.4, 0.3]} delay={0.02} spread={spread}>
        <EarCushion />
      </Part>
      <Part rest={[L, -0.85, 0]} out={[L - 0.2, -0.35, -1.6]} spin={[0, -0.5, -0.25]} delay={0.22} spread={spread}>
        <CupShell />
      </Part>
      <Part rest={[L - 0.04, -0.85, 0]} out={[L + 0.3, -2.5, 0.7]} spin={[0, 0.3, 0.4]} delay={0.34} spread={spread}>
        <Driver live />
        <SoundRings t={t} strength={voice} />
      </Part>
      <Part rest={[R + 0.22, -0.85, 0]} out={[R + 1.1, -2.15, 1.6]} spin={[0, -0.4, -0.3]} delay={0.02} spread={spread}>
        <EarCushion flip={-1} />
      </Part>
      <Part rest={[R, -0.85, 0]} out={[R + 0.75, -0.35, -1.6]} spin={[0, 0.5, 0.25]} delay={0.22} spread={spread}>
        <CupShell flip={-1} />
      </Part>
      <Part rest={[R + 0.04, -0.85, 0]} out={[R + 0.35, -2.5, 0.7]} spin={[0, -0.3, -0.4]} delay={0.34} spread={spread}>
        <Driver />
      </Part>
      <Part rest={[R + 0.1, -0.85, 0]} out={[R + 1.05, 0.5, 1.4]} spin={[0, -0.6, 0.3]} delay={0.44} spread={spread}>
        <CupBoard />
      </Part>
      <Part rest={[L + 0.12, -0.9, 0.16]} out={[L + 0.9, -2.85, 2.0]} spin={[0.2, 0.5, -0.6]} delay={0.16} spread={spread}>
        <MicBoom />
      </Part>
      <Part rest={[0, 0, 0]} out={[0.55, -1.1, 1.9]} spin={[0, 0.4, 0.25]} delay={0.28} spread={spread}>
        <Cable />
      </Part>
    </group>
  );
}
