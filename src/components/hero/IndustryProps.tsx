"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  CHROME,
  Glass,
  Glaze,
  Polished,
  bevelled,
  roundedRect,
  smooth,
  smoothProfile,
  turned,
} from "./propKit";

/**
 * Props for the smaller industry pages.
 *
 * Remodelled on 29 Oct with the vertical set (his ask: "mult mai reale"):
 * turned profiles and bevelled outlines instead of stacked primitives, and
 * materials that behave like the real thing. All procedural, nothing to
 * download.
 */

export { Capsule } from "./VerticalProps";

type A = { accent: string };

const GOLD = "#e3b34a";
const WOOD = "#7a4a2c";
const INK = "#27272a";
const PAPER = "#f6f5f2";

/** A tube along a smooth path through the given points. */
function tubeAlong(points: [number, number, number][], radius: number, segments = 64) {
  const c = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  return new THREE.TubeGeometry(c, segments, radius, 14, false);
}

/* --------------------------------------------------------------- medical */

export function Stethoscope({ accent }: A) {
  const g = useMemo(
    () => ({
      left: tubeAlong([[-0.42, 0.95, 0], [-0.46, 0.6, 0.05], [-0.3, 0.25, 0.08], [-0.05, 0.08, 0.08]], 0.028, 40),
      right: tubeAlong([[0.42, 0.95, 0], [0.46, 0.6, 0.05], [0.3, 0.25, 0.08], [0.05, 0.08, 0.08]], 0.028, 40),
      hose: tubeAlong([[0, 0.08, 0.08], [0, -0.3, 0.12], [0.2, -0.65, 0.05], [0.5, -0.75, 0], [0.62, -0.62, 0]], 0.05, 60),
      chest: turned(
        smoothProfile([
          [0, 0.06],
          [0.2, 0.06],
          [0.27, 0.03],
          [0.28, -0.02],
          [0.24, -0.06],
          [0.06, -0.08],
          [0.05, -0.16],
          [0, -0.18],
        ]),
        64,
      ),
    }),
    [],
  );
  return (
    <group>
      <mesh geometry={g.left}>
        <Polished />
      </mesh>
      <mesh geometry={g.right}>
        <Polished />
      </mesh>
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.97, 0]}>
          <sphereGeometry args={[0.055, 20, 16]} />
          <meshStandardMaterial color={INK} roughness={0.5} />
        </mesh>
      ))}
      <mesh geometry={g.hose}>
        <Glaze color={accent} roughness={0.35} />
      </mesh>
      <group position={[0.62, -0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh geometry={g.chest}>
          <Polished roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.2, 48]} />
          <Glaze color={INK} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export function Clipboard({ accent }: A) {
  const g = useMemo(() => {
    const clip = new THREE.Shape();
    clip.moveTo(-0.2, -0.06);
    clip.lineTo(0.2, -0.06);
    clip.lineTo(0.2, 0.06);
    clip.quadraticCurveTo(0.12, 0.08, 0.1, 0.16);
    clip.lineTo(-0.1, 0.16);
    clip.quadraticCurveTo(-0.12, 0.08, -0.2, 0.06);
    clip.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0.09, 0.035, 0, Math.PI * 2, true);
    clip.holes.push(hole);
    return {
      board: bevelled(roundedRect(1.0, 1.36, 0.08), 0.03, 0.02, 4),
      paper: bevelled(roundedRect(0.86, 1.08, 0.015), 0.004, 0.004, 2),
      clip: bevelled(clip, 0.04, 0.015, 3),
    };
  }, []);
  return (
    <group>
      <mesh geometry={g.board}>
        <Glaze color="#3a3a40" roughness={0.3} />
      </mesh>
      <mesh geometry={g.paper} position={[0, -0.06, 0.03]}>
        <meshStandardMaterial color={PAPER} roughness={0.85} />
      </mesh>
      {[0.3, 0.12, -0.06, -0.24].map((y, i) => (
        <group key={y} position={[-0.3, y, 0.04]}>
          <RoundedBox args={[0.09, 0.09, 0.01]} radius={0.015} smoothness={2}>
            <meshStandardMaterial color={i < 3 ? accent : "#d4d4d8"} roughness={0.4} />
          </RoundedBox>
          <mesh position={[0.36 - i * 0.03, 0, 0]}>
            <boxGeometry args={[0.52 - i * 0.06, 0.035, 0.004]} />
            <meshStandardMaterial color="#a1a1aa" roughness={0.8} />
          </mesh>
        </group>
      ))}
      <mesh geometry={g.clip} position={[0, 0.66, 0.05]}>
        <Polished roughness={0.14} />
      </mesh>
    </group>
  );
}

/** A pharmacy mortar and pestle in glazed white porcelain. */
export function Mortar({ accent }: A) {
  const g = useMemo(
    () => ({
      bowl: turned(
        smoothProfile([
          [0, -0.38],
          [0.36, -0.38],
          [0.38, -0.33],
          [0.5, -0.2],
          [0.62, 0.08],
          [0.66, 0.24],
          [0.62, 0.27],
          [0.56, 0.22],
          [0.44, 0.0],
          [0.25, -0.18],
          [0, -0.22],
        ], 90),
      ),
      pestle: turned(
        smoothProfile([
          [0, -0.5],
          [0.12, -0.47],
          [0.15, -0.38],
          [0.09, -0.2],
          [0.06, 0.2],
          [0.08, 0.42],
          [0.05, 0.5],
          [0, 0.51],
        ]),
      ),
    }),
    [],
  );
  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh geometry={g.bowl}>
        <meshPhysicalMaterial color={PAPER} roughness={0.25} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
        <torusGeometry args={[0.43, 0.018, 10, 64]} />
        <Glaze color={accent} />
      </mesh>
      <mesh geometry={g.pestle} position={[0.18, 0.32, 0]} rotation={[0, 0, -0.5]}>
        <Glaze color={PAPER} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function TestTube({ accent }: A) {
  const g = useMemo(
    () => ({
      tube: turned(
        smoothProfile([
          [0, -0.62],
          [0.12, -0.58],
          [0.17, -0.48],
          [0.17, 0.5],
          [0.2, 0.56],
          [0.19, 0.58],
        ], 70),
      ),
      liquid: turned(
        smoothProfile([
          [0, -0.59],
          [0.11, -0.56],
          [0.155, -0.47],
          [0.155, -0.05],
          [0, -0.05],
        ], 50),
      ),
    }),
    [],
  );
  return (
    <group rotation={[0, 0, 0.3]}>
      <mesh geometry={g.liquid}>
        <meshPhysicalMaterial color={accent} roughness={0.1} clearcoat={1} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
      <mesh geometry={g.tube}>
        <Glass opacity={0.24} />
      </mesh>
      <RoundedBox args={[0.3, 0.16, 0.3]} radius={0.06} smoothness={4} position={[0, 0.64, 0]}>
        <meshStandardMaterial color={INK} roughness={0.6} />
      </RoundedBox>
    </group>
  );
}

export function PetriDish({ accent }: A) {
  const g = useMemo(
    () => ({
      dish: turned([
        [0, -0.06],
        [0.66, -0.06],
        [0.7, -0.04],
        [0.7, 0.08],
        [0.68, 0.08],
        [0.68, -0.03],
        [0, -0.03],
      ]),
    }),
    [],
  );
  return (
    <group rotation={[0.9, 0, 0.2]}>
      <mesh geometry={g.dish}>
        <Glass opacity={0.28} />
      </mesh>
      <mesh position={[0, -0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.67, 64]} />
        <meshPhysicalMaterial color="#f5e7b8" transparent opacity={0.55} roughness={0.2} clearcoat={1} />
      </mesh>
      {[[0.22, 0.15, 0.09], [-0.25, -0.12, 0.12], [0.05, -0.32, 0.07], [-0.12, 0.33, 0.1], [0.36, -0.2, 0.06]].map(
        ([x, z, r], i) => (
          <mesh key={i} position={[x, -0.02, z]} scale={[1, 0.35, 1]}>
            <sphereGeometry args={[r, 24, 16]} />
            <Glaze color={accent} roughness={0.3} />
          </mesh>
        ),
      )}
    </group>
  );
}

/* ------------------------------------------------------------ hospitality */

export function ServiceBell({ accent }: A) {
  const g = useMemo(
    () => ({
      dome: turned(
        smoothProfile([
          [0, 0.62],
          [0.2, 0.6],
          [0.42, 0.46],
          [0.56, 0.24],
          [0.6, 0.12],
          [0.62, 0.1],
        ], 60),
      ),
      base: turned(
        smoothProfile([
          [0, 0.1],
          [0.72, 0.1],
          [0.76, 0.06],
          [0.74, -0.02],
          [0.7, -0.04],
          [0, -0.04],
        ], 40),
      ),
    }),
    [],
  );
  return (
    <group rotation={[0.3, 0, 0]}>
      <mesh geometry={g.dome}>
        <meshStandardMaterial color={CHROME} metalness={1} roughness={0.16} envMapIntensity={2.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.base}>
        <Glaze color={INK} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.14, 16]} />
        <Polished />
      </mesh>
      <mesh position={[0, 0.78, 0]} scale={[1, 0.6, 1]}>
        <sphereGeometry args={[0.09, 24, 16]} />
        <meshStandardMaterial color={accent} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** A classic bit key: ornate bow, round shaft, cut bit. */
export function Key({ accent }: A) {
  const g = useMemo(() => {
    const bow = new THREE.Shape();
    // four-lobed bow around a round hole
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const r = 0.3 + 0.04 * Math.cos(a * 4);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) bow.moveTo(x, y);
      else bow.lineTo(x, y);
    }
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.15, 0, Math.PI * 2, true);
    bow.holes.push(hole);
    const bit = new THREE.Shape();
    bit.moveTo(0, 0);
    bit.lineTo(0.24, 0);
    bit.lineTo(0.24, -0.06);
    bit.lineTo(0.17, -0.06);
    bit.lineTo(0.17, -0.12);
    bit.lineTo(0.24, -0.12);
    bit.lineTo(0.24, -0.26);
    bit.lineTo(0, -0.26);
    bit.closePath();
    return {
      bow: bevelled(bow, 0.05, 0.025, 4),
      bit: bevelled(bit, 0.05, 0.012, 2),
      shaft: turned(
        smoothProfile([
          [0, 0.62],
          [0.06, 0.6],
          [0.075, 0.52],
          [0.05, 0.45],
          [0.045, -0.5],
          [0.05, -0.55],
          [0, -0.56],
        ]),
        32,
      ),
    };
  }, []);
  const metal = <meshStandardMaterial color={accent} metalness={1} roughness={0.2} envMapIntensity={1.6} />;
  return (
    <group rotation={[0, 0, -0.35]} scale={0.95}>
      <mesh geometry={g.bow} position={[0, 0.88, 0]}>
        {metal}
      </mesh>
      <mesh geometry={g.shaft}>{metal}</mesh>
      <mesh geometry={g.bit} position={[0.14, -0.38, 0]}>
        {metal}
      </mesh>
    </group>
  );
}

/** A hard-shell cabin case: ribbed shell, telescopic handle, spinner wheels. */
export function Suitcase({ accent }: A) {
  const shell = useMemo(() => bevelled(roundedRect(0.9, 1.25, 0.14), 0.34, 0.08, 6), []);
  return (
    <group rotation={[0, 0.5, 0]}>
      <mesh geometry={shell}>
        <Glaze color={accent} roughness={0.22} />
      </mesh>
      {/* the ribs */}
      {[-0.22, 0, 0.22].map((x) => (
        <RoundedBox key={x} args={[0.07, 1.12, 0.03]} radius={0.015} smoothness={3} position={[x, 0, 0.255]}>
          <Glaze color={accent} roughness={0.22} />
        </RoundedBox>
      ))}
      {/* zip line */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.98, 1.33, 0.02]} />
        <meshStandardMaterial color={INK} roughness={0.7} />
      </mesh>
      {/* telescopic handle */}
      {[-0.18, 0.18].map((x) => (
        <mesh key={x} position={[x, 0.82, -0.05]}>
          <cylinderGeometry args={[0.022, 0.022, 0.4, 16]} />
          <Polished />
        </mesh>
      ))}
      <RoundedBox args={[0.46, 0.07, 0.08]} radius={0.03} smoothness={4} position={[0, 1.02, -0.05]}>
        <meshStandardMaterial color={INK} roughness={0.5} />
      </RoundedBox>
      {/* wheels */}
      {[-0.34, 0.34].flatMap((x) =>
        [-0.12, 0.12].map((z) => (
          <mesh key={`${x}${z}`} position={[x, -0.7, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 0.05, 20]} />
            <meshStandardMaterial color={INK} roughness={0.6} />
          </mesh>
        )),
      )}
    </group>
  );
}

/** A desk globe: lined sphere on a half-meridian arc and a turned foot. */
export function Globe({ accent }: A) {
  const g = useMemo(
    () => ({
      foot: turned(
        smoothProfile([
          [0, -0.92],
          [0.34, -0.92],
          [0.36, -0.88],
          [0.2, -0.84],
          [0.06, -0.78],
          [0.05, -0.7],
          [0, -0.7],
        ]),
      ),
    }),
    [],
  );
  return (
    <group>
      <group rotation={[0, 0, 0.41]}>
        <mesh>
          <sphereGeometry args={[0.6, 64, 48]} />
          <meshPhysicalMaterial color="#1e3a5f" roughness={0.3} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
        {[0, 0.52, 1.05, 1.57, 2.1, 2.62].map((r) => (
          <mesh key={r} rotation={[0, r, 0]}>
            <torusGeometry args={[0.603, 0.005, 6, 96]} />
            <meshBasicMaterial color={accent} transparent opacity={0.5} />
          </mesh>
        ))}
        {[0, 0.3, -0.3].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[Math.sqrt(0.3636 - y * y), 0.005, 6, 96]} />
            <meshBasicMaterial color={accent} transparent opacity={0.45} />
          </mesh>
        ))}
        {/* meridian arc */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.68, 0.022, 12, 96, Math.PI]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} />
        </mesh>
      </group>
      <mesh geometry={g.foot}>
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.22} />
      </mesh>
    </group>
  );
}

/** An airliner: turned fuselage, swept wings, engines, tail in the accent. */
export function Plane({ accent }: A) {
  const g = useMemo(() => {
    const wing = new THREE.Shape();
    wing.moveTo(0, 0);
    wing.lineTo(0.95, -0.42);
    wing.lineTo(0.95, -0.56);
    wing.lineTo(0.18, -0.36);
    wing.lineTo(-0.02, -0.3);
    wing.closePath();
    const fin = new THREE.Shape();
    fin.moveTo(0, 0);
    fin.lineTo(0.22, 0.42);
    fin.lineTo(0.34, 0.42);
    fin.lineTo(0.3, 0);
    fin.closePath();
    return {
      body: turned(
        smoothProfile([
          [0, -0.95],
          [0.08, -0.9],
          [0.14, -0.75],
          [0.15, -0.5],
          [0.15, 0.4],
          [0.12, 0.7],
          [0.06, 0.92],
          [0, 0.95],
        ], 70),
        48,
      ),
      wing: bevelled(wing, 0.02, 0.015, 3),
      fin: bevelled(fin, 0.02, 0.012, 3),
      tail: bevelled(
        (() => {
          const s = new THREE.Shape();
          s.moveTo(0, 0);
          s.lineTo(0.36, -0.14);
          s.lineTo(0.36, -0.22);
          s.lineTo(0, -0.16);
          s.closePath();
          return s;
        })(),
        0.015,
        0.01,
        2,
      ),
    };
  }, []);
  const white = <Glaze color="#f4f4f5" roughness={0.25} />;
  return (
    <group rotation={[0.5, 0.3, -0.9]} scale={0.95}>
      <mesh geometry={g.body}>{white}</mesh>
      {[1, -1].map((side) => (
        <group key={side} scale={[side, 1, 1]}>
          <mesh geometry={g.wing} position={[0.5, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
            {white}
          </mesh>
          <mesh position={[0.36, -0.1, 0.08]}>
            <cylinderGeometry args={[0.055, 0.045, 0.24, 24]} />
            <Polished color="#a1a1aa" roughness={0.3} />
          </mesh>
          <mesh geometry={g.tail} position={[0.2, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
            {white}
          </mesh>
        </group>
      ))}
      <mesh geometry={g.fin} position={[0, 0.72, 0.2]} rotation={[0, Math.PI / 2, Math.PI / 2]}>
        <Glaze color={accent} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------- money/law */

export function CoinStack() {
  const coin = useMemo(
    () =>
      turned([
        [0, -0.06],
        [0.4, -0.06],
        [0.42, -0.05],
        [0.42, 0.05],
        [0.4, 0.06],
        [0.38, 0.06],
        [0.37, 0.045],
        [0, 0.045],
      ], 64),
    [],
  );
  return (
    <group rotation={[0.35, 0, 0]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} geometry={coin} position={[Math.sin(i * 2.1) * 0.04, -0.32 + i * 0.13, Math.cos(i * 1.7) * 0.03]}>
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.32} envMapIntensity={2.2} />
        </mesh>
      ))}
    </group>
  );
}

export function Shield({ accent }: A) {
  const g = useMemo(() => {
    const outline = (w: number, h: number) => {
      const s = new THREE.Shape();
      s.moveTo(0, h / 2);
      s.quadraticCurveTo(w * 0.3, h / 2 - 0.02, w / 2, h / 2 - 0.12);
      s.bezierCurveTo(w / 2, -h * 0.05, w * 0.3, -h * 0.3, 0, -h / 2);
      s.bezierCurveTo(-w * 0.3, -h * 0.3, -w / 2, -h * 0.05, -w / 2, h / 2 - 0.12);
      s.quadraticCurveTo(-w * 0.3, h / 2 - 0.02, 0, h / 2);
      return s;
    };
    const tick = new THREE.Shape();
    tick.moveTo(-0.24, 0.02);
    tick.lineTo(-0.08, -0.14);
    tick.lineTo(0.26, 0.2);
    tick.lineTo(0.2, 0.26);
    tick.lineTo(-0.08, -0.02);
    tick.lineTo(-0.18, 0.08);
    tick.closePath();
    return {
      outer: bevelled(outline(1.1, 1.36), 0.1, 0.05, 6),
      inner: bevelled(outline(0.86, 1.1), 0.04, 0.02, 4),
      tick: bevelled(tick, 0.04, 0.02, 4),
    };
  }, []);
  return (
    <group>
      <mesh geometry={g.outer}>
        <meshStandardMaterial color={accent} metalness={1} roughness={0.22} envMapIntensity={1.6} />
      </mesh>
      <mesh geometry={g.inner} position={[0, 0.02, 0.08]}>
        <Glaze color={INK} roughness={0.3} />
      </mesh>
      <mesh geometry={g.tick} position={[0, 0.02, 0.13]}>
        <Glaze color="#ffffff" roughness={0.2} />
      </mesh>
    </group>
  );
}

export function Card({ accent }: A) {
  const g = useMemo(() => {
    const chip = bevelled(roundedRect(0.22, 0.17, 0.03), 0.006, 0.006, 2);
    return { body: bevelled(roundedRect(1.4, 0.88, 0.08), 0.02, 0.012, 4), chip };
  }, []);
  return (
    <group rotation={[0.25, -0.35, 0.12]}>
      <mesh geometry={g.body}>
        <meshPhysicalMaterial color={INK} metalness={0.5} roughness={0.25} clearcoat={1} />
      </mesh>
      {/* a network mark in the corner */}
      {[0, 0.12].map((dx, i) => (
        <mesh key={dx} position={[0.44 + dx, -0.24, 0.024 + i * 0.001]}>
          <circleGeometry args={[0.1, 40]} />
          <meshStandardMaterial color={i ? GOLD : accent} transparent opacity={0.9} roughness={0.3} />
        </mesh>
      ))}
      <mesh geometry={g.chip} position={[-0.43, 0.12, 0.025]}>
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
      </mesh>
      {/* contactless arcs */}
      {[0.06, 0.1, 0.14].map((r) => (
        <mesh key={r} position={[-0.2, 0.12, 0.025]}>
          <torusGeometry args={[r, 0.008, 6, 24, Math.PI * 0.5]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[-0.42 + i * 0.22, -0.08, 0.025]}>
          <boxGeometry args={[0.18, 0.035, 0.004]} />
          <meshStandardMaterial color="#d4d4d8" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/** A judge's gavel: turned wooden head with brass bands, handle, block. */
export function Gavel({ accent }: A) {
  const g = useMemo(
    () => ({
      head: turned(
        smoothProfile([
          [0, -0.4],
          [0.2, -0.4],
          [0.24, -0.36],
          [0.24, -0.28],
          [0.2, -0.24],
          [0.21, 0],
          [0.2, 0.24],
          [0.24, 0.28],
          [0.24, 0.36],
          [0.2, 0.4],
          [0, 0.4],
        ], 70),
      ),
      handle: turned(
        smoothProfile([
          [0, -0.62],
          [0.07, -0.6],
          [0.075, -0.5],
          [0.05, -0.2],
          [0.045, 0.3],
          [0.06, 0.4],
          [0, 0.42],
        ]),
        32,
      ),
      block: turned([
        [0, -0.08],
        [0.42, -0.08],
        [0.44, -0.05],
        [0.44, 0.05],
        [0.42, 0.08],
        [0, 0.08],
      ]),
    }),
    [],
  );
  const wood = <Glaze color={WOOD} roughness={0.35} />;
  return (
    <group rotation={[0.3, 0, -0.45]}>
      <mesh geometry={g.head} rotation={[0, 0, Math.PI / 2]}>
        {wood}
      </mesh>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.235, 0.02, 10, 48]} />
          <meshStandardMaterial color={accent} metalness={1} roughness={0.2} />
        </mesh>
      ))}
      <mesh geometry={g.handle} position={[0, -0.6, 0]}>
        {wood}
      </mesh>
      <mesh geometry={g.block} position={[0.5, -1.2, 0]}>
        {wood}
      </mesh>
    </group>
  );
}

/** Scales of justice in brass: turned column and foot, beam, hanging pans. */
export function Scales({ accent }: A) {
  const g = useMemo(
    () => ({
      column: turned(
        smoothProfile([
          [0, -1.0],
          [0.38, -1.0],
          [0.4, -0.95],
          [0.2, -0.88],
          [0.07, -0.8],
          [0.05, -0.6],
          [0.045, 0.2],
          [0.07, 0.26],
          [0.05, 0.32],
          [0, 0.34],
        ]),
      ),
      pan: turned(
        smoothProfile([
          [0, -0.06],
          [0.18, -0.05],
          [0.27, 0.0],
          [0.3, 0.04],
        ]),
      ),
    }),
    [],
  );
  const brass = <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} envMapIntensity={1.6} side={THREE.DoubleSide} />;
  return (
    <group scale={0.9}>
      <mesh geometry={g.column}>{brass}</mesh>
      <mesh position={[0, 0.24, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 1.7, 16]} />
        {brass}
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <sphereGeometry args={[0.07, 24, 16]} />
        <meshStandardMaterial color={accent} metalness={1} roughness={0.2} />
      </mesh>
      {[-0.82, 0.82].map((x, i) => (
        <group key={x} position={[x, 0.24 - (i ? 0.08 : 0), 0]}>
          {[-0.12, 0.12].map((dx) => (
            <mesh key={dx} position={[dx / 2, -0.22, 0]} rotation={[0, 0, dx > 0 ? -0.27 : 0.27]}>
              <cylinderGeometry args={[0.006, 0.006, 0.46, 6]} />
              {brass}
            </mesh>
          ))}
          <mesh geometry={g.pan} position={[0, -0.48, 0]}>
            {brass}
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Calculator({ accent }: A) {
  const body = useMemo(() => bevelled(roundedRect(0.92, 1.32, 0.1), 0.08, 0.04, 5), []);
  return (
    <group rotation={[0.3, -0.25, 0]}>
      <mesh geometry={body}>
        <Glaze color="#2f2f35" roughness={0.3} />
      </mesh>
      <RoundedBox args={[0.74, 0.28, 0.02]} radius={0.03} smoothness={3} position={[0, 0.42, 0.065]}>
        <meshStandardMaterial color="#0c1a14" roughness={0.2} emissive={accent} emissiveIntensity={0.15} />
      </RoundedBox>
      {Array.from({ length: 16 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <RoundedBox
            key={i}
            args={[0.15, 0.13, 0.05]}
            radius={0.03}
            smoothness={3}
            position={[-0.27 + col * 0.18, 0.12 - row * 0.17, 0.07]}
          >
            <Glaze color={col === 3 ? accent : row === 0 ? "#71717a" : "#52525b"} roughness={0.3} />
          </RoundedBox>
        );
      })}
    </group>
  );
}

/** A sheet with a slight curl, ruled lines and a wax seal. */
export function Document({ accent }: A) {
  const g = useMemo(() => {
    const sheet = new THREE.PlaneGeometry(1.05, 1.4, 24, 32);
    const pos = sheet.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // the bottom-right corner lifts, the page bows a little
      const curl = 0.18 * smooth(0.1, 0.7, x - y) ** 2 + 0.03 * Math.sin((y + 0.7) * 2.2);
      pos.setZ(i, curl);
    }
    sheet.computeVertexNormals();
    const seal = turned(
      smoothProfile([
        [0, 0.03],
        [0.12, 0.03],
        [0.15, 0.015],
        [0.16, -0.01],
        [0, -0.01],
      ]),
      12,
    );
    return { sheet, seal };
  }, []);
  return (
    <group rotation={[-0.3, -0.45, 0.1]}>
      <mesh geometry={g.sheet}>
        <meshStandardMaterial color={PAPER} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      {[0.48, 0.34, 0.2, 0.06, -0.08, -0.22].map((y, i) => (
        <mesh key={y} position={[-0.06 - (i % 2) * 0.05, y, 0.035 + 0.01 * Math.sin((y + 0.7) * 2.2)]}>
          <planeGeometry args={[0.72 - (i % 2) * 0.12, 0.03]} />
          <meshBasicMaterial color="#a1a1aa" />
        </mesh>
      ))}
      <mesh geometry={g.seal} position={[0.26, -0.46, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
        <Glaze color={accent} roughness={0.35} />
      </mesh>
    </group>
  );
}

/** A small house: plaster walls, overhanging roof, door, lit windows, chimney. */
export function House({ accent }: A) {
  const g = useMemo(() => {
    const wall = new THREE.Shape();
    wall.moveTo(-0.5, -0.45);
    wall.lineTo(0.5, -0.45);
    wall.lineTo(0.5, 0.15);
    wall.lineTo(0, 0.55);
    wall.lineTo(-0.5, 0.15);
    wall.closePath();
    return { walls: bevelled(wall, 0.8, 0.02, 2) };
  }, []);
  return (
    <group rotation={[0.2, -0.6, 0]}>
      <mesh geometry={g.walls}>
        <Glaze color={PAPER} roughness={0.55} />
      </mesh>
      {[1, -1].map((side) => (
        <RoundedBox
          key={side}
          args={[0.78, 0.06, 1.0]}
          radius={0.025}
          smoothness={3}
          position={[side * 0.3, 0.33, 0]}
          rotation={[0, 0, side * -0.67]}
        >
          <Glaze color={accent} roughness={0.35} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.14, 0.3, 0.14]} radius={0.02} smoothness={3} position={[0.26, 0.5, -0.2]}>
        <Glaze color={PAPER} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.2, 0.36, 0.03]} radius={0.02} smoothness={3} position={[0, -0.28, 0.43]}>
        <Glaze color={WOOD} roughness={0.4} />
      </RoundedBox>
      {[-0.3, 0.3].map((x) => (
        <RoundedBox key={x} args={[0.2, 0.2, 0.03]} radius={0.02} smoothness={3} position={[x, -0.05, 0.43]}>
          <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.6} roughness={0.3} />
        </RoundedBox>
      ))}
    </group>
  );
}

/* -------------------------------------------------------- wellness/sport */

/** Smooth river stones: squashed spheres with a little irregularity. */
export function StoneStack({ accent }: A) {
  const stones = useMemo(
    () =>
      [0.46, 0.37, 0.28, 0.19].map((r, k) => {
        const g = new THREE.SphereGeometry(r, 48, 32);
        const pos = g.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = pos.getZ(i);
          const wobble = 1 + 0.05 * Math.sin(x * 9 + k) * Math.cos(z * 7 - k);
          pos.setXYZ(i, x * wobble * 1.1, y * 0.5, z * wobble * 0.95);
        }
        g.computeVertexNormals();
        return g;
      }),
    [],
  );
  const heights = [-0.5, -0.12, 0.17, 0.39];
  return (
    <group>
      {stones.map((g, i) => (
        <mesh key={i} geometry={g} position={[Math.sin(i * 1.7) * 0.05, heights[i], 0]} rotation={[0, i * 0.7, (i % 2 ? 1 : -1) * 0.05]}>
          <meshPhysicalMaterial color={i === 1 ? accent : "#4b4b52"} roughness={0.45} clearcoat={0.4} clearcoatRoughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/** A pillar candle with a melted top, a wick and a living flame. */
export function Candle({ accent }: A) {
  const g = useMemo(
    () => ({
      wax: turned(
        smoothProfile([
          [0, 0.08],
          [0.12, 0.09],
          [0.26, 0.13],
          [0.32, 0.18],
          [0.33, 0.15],
          [0.33, -0.6],
          [0.31, -0.62],
          [0, -0.62],
        ], 60),
      ),
      flame: turned(
        smoothProfile([
          [0, 0.0],
          [0.05, 0.03],
          [0.06, 0.09],
          [0.035, 0.18],
          [0, 0.26],
        ], 30),
        32,
      ),
    }),
    [],
  );
  return (
    <group>
      <mesh geometry={g.wax}>
        <meshPhysicalMaterial color="#f5efe6" roughness={0.5} transmission={0.25} thickness={0.6} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.1, 8]} />
        <meshBasicMaterial color="#1c1917" />
      </mesh>
      <mesh geometry={g.flame} position={[0, 0.17, 0]}>
        <meshBasicMaterial color="#fff3c4" />
      </mesh>
      <mesh geometry={g.flame} position={[0, 0.15, 0]} scale={1.5}>
        <meshBasicMaterial color={accent} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 0.3, 0.1]} color="#fbbf24" intensity={4} distance={3} />
    </group>
  );
}

/** A leaf, bent along its length, with a raised midrib. */
export function Leaf({ accent }: A) {
  const g = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.75);
    s.bezierCurveTo(0.62, -0.25, 0.48, 0.48, 0, 0.82);
    s.bezierCurveTo(-0.48, 0.48, -0.62, -0.25, 0, -0.75);
    const blade = new THREE.ExtrudeGeometry(s, {
      depth: 0.01,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 48,
    });
    const pos = blade.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // fold along the midrib and arch along the length
      pos.setZ(i, pos.getZ(i) + Math.abs(x) * 0.35 - 0.12 * (y * y));
    }
    blade.computeVertexNormals();
    const rib = tubeAlong([[0, -1.0, -0.12], [0, -0.7, -0.05], [0, 0, 0.02], [0, 0.7, -0.05]], 0.018, 40);
    return { blade, rib };
  }, []);
  return (
    <group rotation={[0.3, 0.4, 0.4]}>
      <mesh geometry={g.blade}>
        <meshPhysicalMaterial color={accent} roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.rib}>
        <Glaze color={accent} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** A hex dumbbell: rubber heads, knurled chrome handle. */
export function Dumbbell({ accent }: A) {
  const head = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      if (i === 0) s.moveTo(Math.cos(a) * 0.36, Math.sin(a) * 0.36);
      else s.lineTo(Math.cos(a) * 0.36, Math.sin(a) * 0.36);
    }
    return bevelled(s, 0.26, 0.05, 5);
  }, []);
  return (
    <group rotation={[0.3, 0.6, 0.25]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 1.1, 24]} />
        <Polished roughness={0.3} />
      </mesh>
      {[-0.2, -0.1, 0, 0.1, 0.2].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.072, 0.006, 6, 24]} />
          <Polished roughness={0.4} />
        </mesh>
      ))}
      {[-0.58, 0.58].map((x) => (
        <group key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh geometry={head}>
            <meshStandardMaterial color="#1f1f23" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0, x > 0 ? -0.19 : 0.19]}>
            <torusGeometry args={[0.13, 0.02, 10, 32]} />
            <meshStandardMaterial color={accent} metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Stopwatch({ accent }: A) {
  const g = useMemo(
    () => ({
      case: turned(
        smoothProfile([
          [0, -0.12],
          [0.5, -0.12],
          [0.6, -0.08],
          [0.64, 0.0],
          [0.6, 0.08],
          [0.54, 0.11],
          [0.5, 0.1],
        ], 50),
        72,
      ),
      crown: turned(
        smoothProfile([
          [0, 0.16],
          [0.1, 0.15],
          [0.11, 0.08],
          [0.06, 0.04],
          [0.05, -0.08],
          [0, -0.08],
        ]),
        32,
      ),
    }),
    [],
  );
  return (
    <group>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh geometry={g.case}>
          <Polished roughness={0.12} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.09]}>
        <circleGeometry args={[0.5, 64]} />
        <Glaze color="#fafafa" roughness={0.3} />
      </mesh>
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * Math.PI * 2;
        const major = i % 5 === 0;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.095]} rotation={[0, 0, a + Math.PI / 2]}>
            <boxGeometry args={[major ? 0.018 : 0.008, major ? 0.07 : 0.035, 0.004]} />
            <meshBasicMaterial color="#27272a" />
          </mesh>
        );
      })}
      <mesh position={[0.08, 0.16, 0.1]} rotation={[0, 0, -0.45]}>
        <boxGeometry args={[0.014, 0.36, 0.006]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, 0, 0.105]}>
        <cylinderGeometry args={[0.03, 0.03, 0.01, 16]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      {/* glass */}
      <mesh position={[0, 0, 0.12]}>
        <sphereGeometry args={[0.52, 48, 16, 0, Math.PI * 2, 0, 0.35]} />
        <Glass opacity={0.12} />
      </mesh>
      <mesh geometry={g.crown} position={[0, 0.7, 0]}>
        <Polished />
      </mesh>
      <mesh position={[0, 0.88, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.1, 0.025, 10, 32]} />
        <Polished />
      </mesh>
    </group>
  );
}

/** A sports bottle in tinted plastic with a flip cap. */
export function Bottle({ accent }: A) {
  const g = useMemo(
    () => ({
      body: turned(
        smoothProfile([
          [0, -0.62],
          [0.26, -0.62],
          [0.3, -0.56],
          [0.3, -0.1],
          [0.26, 0.05],
          [0.3, 0.2],
          [0.3, 0.42],
          [0.2, 0.56],
          [0.15, 0.62],
        ], 70),
      ),
      cap: turned(
        smoothProfile([
          [0.16, 0.6],
          [0.18, 0.64],
          [0.18, 0.78],
          [0.12, 0.82],
          [0.05, 0.86],
          [0, 0.87],
        ]),
        48,
      ),
    }),
    [],
  );
  return (
    <group rotation={[0, 0, 0.25]}>
      <mesh geometry={g.body}>
        <meshPhysicalMaterial
          color={accent}
          roughness={0.15}
          transmission={0.6}
          thickness={0.4}
          clearcoat={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={g.cap}>
        <Glaze color={INK} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.82, 0.12]} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[0.07, 0.018, 10, 24]} />
        <Glaze color={INK} roughness={0.35} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------- therapy */

/** A lounge armchair: soft rounded cushions on tapered wooden legs. */
export function Armchair({ accent }: A) {
  const leg = useMemo(
    () =>
      turned(
        smoothProfile([
          [0, -0.3],
          [0.025, -0.3],
          [0.035, 0.0],
          [0.045, 0.18],
          [0, 0.18],
        ]),
        24,
      ),
    [],
  );
  const fabric = <meshPhysicalMaterial color={accent} roughness={0.85} sheen={1} sheenColor="#ffffff" sheenRoughness={0.6} />;
  return (
    <group rotation={[0.2, -0.6, 0]}>
      <RoundedBox args={[1.1, 0.28, 0.95]} radius={0.12} smoothness={6}>
        {fabric}
      </RoundedBox>
      <RoundedBox args={[1.1, 0.85, 0.24]} radius={0.12} smoothness={6} position={[0, 0.45, -0.38]} rotation={[-0.15, 0, 0]}>
        {fabric}
      </RoundedBox>
      {[-0.56, 0.56].map((x) => (
        <RoundedBox key={x} args={[0.2, 0.5, 0.95]} radius={0.09} smoothness={6} position={[x, 0.22, -0.02]}>
          {fabric}
        </RoundedBox>
      ))}
      {[
        [-0.42, 0.36],
        [0.42, 0.36],
        [-0.42, -0.36],
        [0.42, -0.36],
      ].map(([x, z]) => (
        <mesh
          key={`${x}${z}`}
          geometry={leg}
          position={[x, -0.3, z]}
          rotation={[z > 0 ? 0.18 : -0.18, 0, x > 0 ? -0.18 : 0.18]}
        >
          <Glaze color={WOOD} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/** An hourglass: one turned glass, sand settling, a wooden frame. */
export function Hourglass({ accent }: A) {
  const g = useMemo(
    () => ({
      glass: turned(
        smoothProfile([
          [0.05, -0.66],
          [0.3, -0.6],
          [0.34, -0.4],
          [0.22, -0.16],
          [0.04, -0.02],
          [0.04, 0.02],
          [0.22, 0.16],
          [0.34, 0.4],
          [0.3, 0.6],
          [0.05, 0.66],
        ], 90),
      ),
      sandLow: turned(
        smoothProfile([
          [0, -0.3],
          [0.12, -0.36],
          [0.27, -0.5],
          [0.3, -0.6],
          [0, -0.6],
        ], 30),
      ),
      sandHigh: turned(
        smoothProfile([
          [0, 0.08],
          [0.14, 0.17],
          [0.24, 0.3],
          [0, 0.3],
        ], 30),
      ),
      cap: turned([
        [0, -0.05],
        [0.42, -0.05],
        [0.44, -0.03],
        [0.44, 0.03],
        [0.42, 0.05],
        [0, 0.05],
      ]),
    }),
    [],
  );
  const sand = <meshStandardMaterial color={accent} roughness={0.9} />;
  return (
    <group rotation={[0.15, 0, 0.2]}>
      <mesh geometry={g.sandLow}>{sand}</mesh>
      <mesh geometry={g.sandHigh}>{sand}</mesh>
      <mesh>
        <cylinderGeometry args={[0.008, 0.008, 0.3, 6]} />
        {sand}
      </mesh>
      <mesh geometry={g.glass}>
        <Glass opacity={0.22} />
      </mesh>
      {[0.71, -0.71].map((y) => (
        <mesh key={y} geometry={g.cap} position={[0, y, 0]}>
          <Glaze color={WOOD} roughness={0.4} />
        </mesh>
      ))}
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38]}>
            <cylinderGeometry args={[0.025, 0.025, 1.4, 12]} />
            <Glaze color={WOOD} roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}
