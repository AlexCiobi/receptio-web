"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Objects from each vertical's own world.
 *
 * These are deliberately simpler than the headset teardown: a niche page needs
 * to read as "restaurant" or "garage" at a glance, not to be disassembled.
 * All procedural, so no assets are downloaded.
 */

const STEEL = "#c8c3da";
const DARK = "#3a3350";

/* ------------------------------------------------------------- restaurant */

/** Cloche: the domed lid a plate arrives under. */
export function Cloche({ accent }: { accent: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.92, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={STEEL}
          metalness={1}
          roughness={0.16}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* knob */}
      <mesh position={[0, 0.98, 0]}>
        <sphereGeometry args={[0.13, 20, 16]} />
        <meshStandardMaterial color={accent} metalness={0.8} roughness={0.25} />
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.035, 12, 48]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function WineGlass({ accent }: { accent: string }) {
  const glass = (
    <meshPhysicalMaterial
      color="#ffffff"
      transmission={0.96}
      thickness={0.25}
      roughness={0.06}
      ior={1.5}
      transparent
      opacity={0.3}
    />
  );

  return (
    <group>
      {/* bowl */}
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.34, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        {glass}
      </mesh>
      {/* wine */}
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.27, 24, 16, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.2]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.1} />
      </mesh>
      {/* stem */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.72, 14]} />
        {glass}
      </mesh>
      {/* foot */}
      <mesh position={[0, -0.47, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.03, 28]} />
        {glass}
      </mesh>
    </group>
  );
}

export function Fork() {
  return (
    <group>
      <RoundedBox args={[0.1, 1.15, 0.045]} radius={0.02} smoothness={4} position={[0, -0.4, 0]}>
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.18} />
      </RoundedBox>
      {[-0.09, -0.03, 0.03, 0.09].map((x) => (
        <RoundedBox
          key={x}
          args={[0.035, 0.42, 0.04]}
          radius={0.015}
          smoothness={3}
          position={[x, 0.36, 0]}
        >
          <meshStandardMaterial color={STEEL} metalness={1} roughness={0.18} />
        </RoundedBox>
      ))}
      <mesh position={[0, 0.13, 0]}>
        <sphereGeometry args={[0.12, 16, 12]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

/* ----------------------------------------------------------------- clinic */

/*
 * Redone on 29 Oct (his ask: the first set looked unfinished, a ball on two
 * cones, a flat box cross and a stick mirror). Now one smooth surface per
 * object, modelled rather than stacked: a glazed ceramic molar, a frosted
 * glass cross with real bevels, a two-tone capsule.
 */

/** Smooth step, 0 below a, 1 above b. */
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** A molar crown: a sphere pressed into shape, four cusps and a groove on
 *  top, narrowing into the neck underneath. */
function crownGeometry() {
  const g = new THREE.SphereGeometry(0.5, 72, 56);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  const cusps = [
    [0.2, 0.17],
    [-0.2, 0.17],
    [0.2, -0.17],
    [-0.2, -0.17],
  ];
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let { x, y, z } = v;
    // squarer and a little flatter than a ball
    x *= 1.08;
    z *= 0.92;
    y *= 0.82;
    const top = smooth(0.05, 0.4, y);
    let lift = 0;
    for (const [cx, cz] of cusps) lift += 0.09 * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / 0.018);
    const groove = 0.06 * Math.exp(-(x * x) / 0.006) * smooth(-0.25, 0.25, 0.25 - Math.abs(z));
    y += top * (lift - groove);
    // the neck
    const neck = 1 - 0.28 * smooth(0, -0.4, y);
    x *= neck;
    z *= neck;
    pos.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

/** A root: a capsule that tapers to a rounded tip. */
function rootGeometry() {
  const g = new THREE.CapsuleGeometry(0.15, 0.62, 12, 28);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const k = 0.42 + 0.58 * smooth(-0.46, 0.3, v.y);
    // a slight inward curl towards the tip
    pos.setXYZ(i, v.x * k + 0.05 * smooth(0.1, -0.46, v.y), v.y, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function Tooth({ accent }: { accent: string }) {
  const { crown, root } = useMemo(() => ({ crown: crownGeometry(), root: rootGeometry() }), []);
  const ceramic = (
    <meshPhysicalMaterial
      color="#f7f8fa"
      roughness={0.2}
      clearcoat={1}
      clearcoatRoughness={0.06}
      sheen={0.5}
      sheenColor={accent}
      sheenRoughness={0.4}
    />
  );
  return (
    <group rotation={[0.25, 0, 0]}>
      <mesh geometry={crown} position={[0, 0.2, 0]}>
        {ceramic}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          geometry={root}
          position={[side * 0.2, -0.38, 0]}
          rotation={[0, side > 0 ? Math.PI : 0, side * -0.16]}
        >
          {ceramic}
        </mesh>
      ))}
    </group>
  );
}

/** Outline of a plus with rounded outer corners, centred on the origin. */
function plusShape(arm: number, half: number, r: number) {
  const s = new THREE.Shape();
  // corners of the twelve-sided outline, clockwise from the top-left of the top arm
  const pts: [number, number][] = [
    [-half, arm], [half, arm], [half, half], [arm, half], [arm, -half], [half, -half],
    [half, -arm], [-half, -arm], [-half, -half], [-arm, -half], [-arm, half], [-half, half],
  ];
  const outer = new Set([0, 1, 3, 4, 6, 7, 9, 10]);
  pts.forEach((p, i) => {
    const prev = pts[(i + pts.length - 1) % pts.length];
    const next = pts[(i + 1) % pts.length];
    const rr = outer.has(i) ? r : r * 0.6;
    const toward = (a: [number, number], b: [number, number]) => {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy);
      return [a[0] + (dx / len) * rr, a[1] + (dy / len) * rr] as const;
    };
    const [ax, ay] = toward(p, prev);
    const [bx, by] = toward(p, next);
    if (i === 0) s.moveTo(ax, ay);
    else s.lineTo(ax, ay);
    s.quadraticCurveTo(p[0], p[1], bx, by);
  });
  s.closePath();
  return s;
}

export function Cross({ accent }: { accent: string }) {
  const geometry = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(plusShape(0.5, 0.17, 0.08), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.06,
      bevelSegments: 10,
      curveSegments: 16,
    });
    g.center();
    return g;
  }, []);
  return (
    <group>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={accent}
          transmission={0.85}
          thickness={0.5}
          roughness={0.22}
          ior={1.45}
          attenuationColor={accent}
          attenuationDistance={0.6}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive={accent}
          emissiveIntensity={0.18}
        />
      </mesh>
    </group>
  );
}

/** A two-tone capsule, glazed: reads "clinic" from every angle as it turns
 *  (a flat sparkle tried first looked like a shard edge-on). */
export function Capsule({ accent }: { accent: string }) {
  const half = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const r = 0.26;
    const body = 0.36;
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.sin(a) * r, -body - Math.cos(a) * r));
    }
    pts.push(new THREE.Vector2(r, 0));
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  return (
    <group rotation={[0, 0, 0.6]}>
      <mesh geometry={half}>
        <meshPhysicalMaterial color="#f7f8fa" roughness={0.18} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh geometry={half} rotation={[Math.PI, 0, 0]}>
        <meshPhysicalMaterial
          color={accent}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive={accent}
          emissiveIntensity={0.12}
        />
      </mesh>
      {/* the seam */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.262, 0.013, 10, 48]} />
        <meshStandardMaterial color="#0f3b36" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ----------------------------------------------------------------- salon */

export function Scissors({ accent }: { accent: string }) {
  const blade = (flip: number) => (
    <group rotation={[0, 0, flip * 0.16]}>
      <mesh position={[0, 0.5, 0]}>
        <coneGeometry args={[0.07, 1.15, 4]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.12} />
      </mesh>
      {/* finger ring */}
      <mesh position={[flip * 0.22, -0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.21, 0.045, 12, 28]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[flip * 0.12, -0.4, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.55, 12]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );

  return (
    <group>
      {blade(1)}
      {blade(-1)}
      {/* pivot screw */}
      <mesh position={[0, -0.04, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.12, 16]} />
        <meshStandardMaterial color={accent} metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function Comb() {
  return (
    <group>
      <RoundedBox args={[1.5, 0.16, 0.06]} radius={0.03} smoothness={4}>
        <meshStandardMaterial color={DARK} roughness={0.4} metalness={0.3} />
      </RoundedBox>
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[-0.68 + i * 0.09, -0.24, 0]}>
          <boxGeometry args={[0.022, 0.34, 0.05]} />
          <meshStandardMaterial color={DARK} roughness={0.45} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/** Round salon mirror. */
export function SalonMirror({ accent }: { accent: string }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.07, 16, 48]} />
        <meshStandardMaterial color={accent} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.72, 48]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.05}
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------ auto garage */

export function Wrench({ accent }: { accent: string }) {
  const head = (y: number, flip: number) => (
    <group position={[0, y, 0]} rotation={[0, 0, flip * 0.3]}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.24, 0.11, 6]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.13, 0.13, 0.14, 6]} />
        <meshStandardMaterial color={accent} metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );

  return (
    <group>
      <RoundedBox args={[0.15, 1.25, 0.09]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.24} />
      </RoundedBox>
      {head(0.76, 1)}
      {head(-0.76, -1)}
    </group>
  );
}

export function Gear({ accent }: { accent: string }) {
  const teeth = 14;
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.16, 36]} />
        <meshStandardMaterial color={DARK} metalness={0.85} roughness={0.35} />
      </mesh>
      {Array.from({ length: teeth }, (_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.19, 0.15, 0.16]} />
            <meshStandardMaterial color={DARK} metalness={0.85} roughness={0.35} />
          </mesh>
        );
      })}
      {/* hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.2, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.3}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export function Tyre() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.28, 20, 44]} />
        <meshStandardMaterial color="#221d2f" roughness={0.9} metalness={0.05} />
      </mesh>
      {/* tread */}
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.94, Math.sin(a) * 0.94, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.07, 0.1, 0.34]} />
            <meshStandardMaterial color="#151120" roughness={0.95} />
          </mesh>
        );
      })}
      {/* rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.3, 28]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.22} />
      </mesh>
    </group>
  );
}
