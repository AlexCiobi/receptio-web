"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Objects from each vertical's own world.
 *
 * Deliberately simpler than the headset teardown: a niche page needs to read
 * as "restaurant" or "garage" at a glance, not to be disassembled. All
 * procedural, so nothing is downloaded.
 *
 * Remodelled on 29 Oct (his ask: "mult mai reale"). The first set was stacked
 * primitives, a cone for a blade, boxes for comb teeth, a torus for a tyre.
 * Now each object is one modelled outline (extruded with real bevels) or one
 * turned profile (lathe), in materials that behave like the real thing:
 * polished steel, glazed ceramic, glass, acrylic, rubber.
 */

/* ---------------------------------------------------------------- shared */

const CHROME = "#e4e4e7";

/** An outline extruded with rounded edges, centred on the origin. */
function bevelled(shape: THREE.Shape, depth: number, bevel: number, segments = 6) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: segments,
    curveSegments: 24,
  });
  g.center();
  return g;
}

/** A profile turned around the Y axis. Points are [radius, height]. */
function turned(points: [number, number][], segments = 64) {
  return new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
}

/** A smooth profile through the given points (Catmull-Rom), for lathes. */
function smoothProfile(points: [number, number][], samples = 60): [number, number][] {
  const curve = new THREE.SplineCurve(points.map(([r, y]) => new THREE.Vector2(r, y)));
  return curve.getPoints(samples).map((v) => [Math.max(0, v.x), v.y]);
}

function Polished({ color = CHROME, roughness = 0.12 }: { color?: string; roughness?: number }) {
  // Brighter than the scene's default reflections: thin polished steel
  // otherwise mirrors the black page and reads as a dark silhouette.
  return <meshStandardMaterial color={color} metalness={1} roughness={roughness} envMapIntensity={1.8} />;
}

function Glaze({ color, roughness = 0.2 }: { color: string; roughness?: number }) {
  return (
    <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={1} clearcoatRoughness={0.06} />
  );
}

/* ------------------------------------------------------------- restaurant */

/** Cloche on its plate: a turned steel dome with a flared lip and a brass
 *  knob, over a porcelain plate with a raised rim. */
export function Cloche({ accent }: { accent: string }) {
  const { dome, knob, plate } = useMemo(() => {
    const domePts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * (Math.PI / 2);
      domePts.push([Math.sin(a) * 0.86, Math.cos(a) * 0.72 + 0.05]);
    }
    domePts.push([0.9, 0.02], [0.93, 0.0], [0.94, -0.02]);
    return {
      dome: turned(domePts),
      knob: turned(
        smoothProfile([
          [0, 0.98],
          [0.08, 0.96],
          [0.11, 0.9],
          [0.06, 0.83],
          [0.04, 0.78],
          [0.09, 0.76],
        ]),
        40,
      ),
      plate: turned(
        smoothProfile([
          [0, -0.07],
          [0.55, -0.07],
          [0.8, -0.05],
          [1.06, 0.02],
          [1.12, 0.03],
          [1.13, 0.0],
          [1.0, -0.06],
          [0.6, -0.11],
          [0.5, -0.12],
          [0, -0.12],
        ]),
      ),
    };
  }, []);
  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh geometry={dome}>
        <meshStandardMaterial color={CHROME} metalness={1} roughness={0.07} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={knob}>
        <meshStandardMaterial color={accent} metalness={1} roughness={0.22} />
      </mesh>
      <mesh geometry={plate} position={[0, -0.03, 0]}>
        <Glaze color="#f8f7f4" roughness={0.18} />
      </mesh>
    </group>
  );
}

/** A wine glass turned from one profile, with red wine in the bowl. */
export function WineGlass() {
  const { glass, wine, surface } = useMemo(() => {
    const glassPts = smoothProfile([
      [0, -0.62],
      [0.3, -0.62],
      [0.31, -0.605],
      [0.06, -0.57],
      [0.035, -0.45],
      [0.03, -0.05],
      [0.06, 0.02],
      [0.24, 0.16],
      [0.33, 0.38],
      [0.32, 0.58],
      [0.26, 0.8],
    ], 90);
    const winePts = smoothProfile([
      [0, 0.04],
      [0.06, 0.04],
      [0.22, 0.15],
      [0.295, 0.3],
      [0.305, 0.36],
    ], 40);
    return {
      glass: turned(glassPts, 72),
      wine: turned(winePts, 64),
      surface: new THREE.CircleGeometry(0.305, 64),
    };
  }, []);
  const red = <meshPhysicalMaterial color="#5c0a17" roughness={0.08} clearcoat={1} side={THREE.DoubleSide} />;
  return (
    <group>
      <mesh geometry={wine}>{red}</mesh>
      <mesh geometry={surface} position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {red}
      </mesh>
      <mesh geometry={glass}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.03}
          clearcoat={1}
          envMapIntensity={2.2}
          transparent
          opacity={0.2}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/** A table fork: one outline, handle to tines, in polished steel. */
export function Fork() {
  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.075, -0.82);
    s.quadraticCurveTo(0, -0.93, 0.075, -0.82);
    s.bezierCurveTo(0.09, -0.4, 0.03, -0.12, 0.034, 0.05);
    s.bezierCurveTo(0.04, 0.16, 0.135, 0.2, 0.135, 0.33);
    const top = 0.8;
    const base = 0.4;
    const w = 0.05;
    const gap = (0.27 - 4 * w) / 3;
    for (let k = 3; k >= 0; k--) {
      const right = -0.135 + k * (w + gap) + w;
      const left = right - w;
      s.lineTo(right, top - 0.03);
      s.quadraticCurveTo((left + right) / 2, top + 0.015, left, top - 0.03);
      if (k > 0) {
        s.lineTo(left, base);
        s.quadraticCurveTo(left - gap / 2, base - 0.035, left - gap, base);
      }
    }
    s.lineTo(-0.135, 0.33);
    s.bezierCurveTo(-0.135, 0.2, -0.04, 0.16, -0.034, 0.05);
    s.bezierCurveTo(-0.03, -0.12, -0.09, -0.4, -0.075, -0.82);
    return bevelled(s, 0.025, 0.014, 4);
  }, []);
  return (
    <mesh geometry={geometry} scale={1.05}>
      <Polished roughness={0.2} />
    </mesh>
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

/** Hairdressing scissors: two bevelled steel blades crossing at a screw,
 *  with flat finger rings and a finger rest. */
export function Scissors({ accent }: { accent: string }) {
  const { blade, handle } = useMemo(() => {
    const b = new THREE.Shape();
    b.moveTo(-0.035, -0.04);
    b.bezierCurveTo(-0.08, 0.3, -0.05, 0.75, 0, 1.08);
    b.bezierCurveTo(0.02, 0.7, 0.045, 0.3, 0.05, -0.04);
    b.quadraticCurveTo(0.01, -0.09, -0.035, -0.04);

    const h = new THREE.Shape();
    // shank from the pivot to a ring hanging below and to the side
    h.moveTo(-0.03, 0);
    h.bezierCurveTo(-0.02, -0.2, 0.05, -0.32, 0.1, -0.4);
    h.absarc(0.2, -0.56, 0.19, Math.PI * 0.68, Math.PI * 2.3, false);
    h.bezierCurveTo(0.18, -0.3, 0.06, -0.18, 0.04, 0);
    h.lineTo(-0.03, 0);
    const hole = new THREE.Path();
    hole.absellipse(0.2, -0.56, 0.12, 0.11, 0, Math.PI * 2, true, 0);
    h.holes.push(hole);
    return { blade: bevelled(b, 0.02, 0.012, 3), handle: bevelled(h, 0.04, 0.02, 5) };
  }, []);

  const half = (flip: 1 | -1) => (
    <group scale={[flip, 1, 1]} rotation={[0, 0, flip * 0.1]} position={[0, 0, flip * 0.025]}>
      <mesh geometry={blade} position={[0, 0.52, 0]}>
        <Polished roughness={0.08} />
      </mesh>
      <mesh geometry={handle} position={[0.1, -0.28, 0]}>
        <Glaze color={accent} roughness={0.25} />
      </mesh>
    </group>
  );

  return (
    <group>
      {half(1)}
      {half(-1)}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.06]}>
        <cylinderGeometry args={[0.05, 0.05, 0.05, 32]} />
        <Polished color="#d6d3d1" roughness={0.18} />
      </mesh>
    </group>
  );
}

/** A comb cut from one sheet of tinted acrylic: wide teeth and fine teeth. */
export function Comb({ accent }: { accent: string }) {
  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    const L = 0.78;
    s.moveTo(-L, 0.06);
    s.quadraticCurveTo(-L, 0.17, -L + 0.08, 0.17);
    s.lineTo(L - 0.08, 0.17);
    s.quadraticCurveTo(L, 0.17, L, 0.06);
    s.lineTo(L, -0.02);
    const teeth = 22;
    const step = (2 * L - 0.08) / teeth;
    for (let i = 0; i < teeth; i++) {
      const right = L - 0.04 - i * step;
      const w = step * 0.52;
      const len = i < 9 ? 0.4 : 0.34; // coarse half, fine half
      s.lineTo(right, -0.02);
      s.lineTo(right - 0.004, -len + 0.02);
      s.quadraticCurveTo(right - w / 2, -len - 0.012, right - w + 0.004, -len + 0.02);
      s.lineTo(right - w, -0.02);
    }
    s.lineTo(-L, -0.02);
    s.closePath();
    return bevelled(s, 0.035, 0.01, 3);
  }, []);
  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        color={accent}
        transmission={0.55}
        thickness={0.25}
        roughness={0.14}
        ior={1.49}
        clearcoat={1}
        clearcoatRoughness={0.04}
      />
    </mesh>
  );
}

/** A hand mirror: rose-gold back and handle, a real reflective glass. */
export function SalonMirror() {
  const { back, glass, handle } = useMemo(() => {
    const disc = (r: number) => {
      const s = new THREE.Shape();
      s.absarc(0, 0, r, 0, Math.PI * 2, false);
      return s;
    };
    const h = new THREE.Shape();
    h.moveTo(-0.11, 0);
    h.bezierCurveTo(-0.06, -0.2, -0.07, -0.55, -0.085, -0.78);
    h.quadraticCurveTo(0, -0.88, 0.085, -0.78);
    h.bezierCurveTo(0.07, -0.55, 0.06, -0.2, 0.11, 0);
    h.closePath();
    return {
      back: bevelled(disc(0.6), 0.06, 0.035, 6),
      glass: bevelled(disc(0.52), 0.01, 0.01, 3),
      handle: bevelled(h, 0.06, 0.03, 5),
    };
  }, []);
  const roseGold = <meshStandardMaterial color="#efc2ab" metalness={1} roughness={0.2} envMapIntensity={1.8} />;
  return (
    <group>
      <mesh geometry={back}>{roseGold}</mesh>
      <mesh geometry={handle} position={[0, -0.95, 0]}>
        {roseGold}
      </mesh>
      <mesh geometry={glass} position={[0, 0, 0.055]}>
        {/* a faint glow of its own: at some angles it mirrors only the black page */}
        <meshStandardMaterial
          color="#f1f5f9"
          metalness={1}
          roughness={0.12}
          envMapIntensity={3}
          emissive="#8f98a3"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------ auto garage */

/** A combination wrench: open jaw at one end, a 12-point ring at the other. */
export function Wrench() {
  const geometry = useMemo(() => {
    const c = { x: 0, y: 0.82 };
    const R = 0.24;
    const jw = 0.1;
    const d = { x: 0, y: -0.86 };
    const Rr = 0.2;
    const hw = 0.07;
    const hb = 0.085;
    const ang = (cx: number, cy: number, x: number, y: number) => Math.atan2(y - cy, x - cx);

    const s = new THREE.Shape();
    const ringRightY = d.y + Math.sqrt(Rr * Rr - hb * hb);
    const headRightY = c.y - Math.sqrt(R * R - hw * hw);
    const jawTopY = c.y + Math.sqrt(R * R - jw * jw);
    const headLeftY = headRightY;
    const ringLeftY = ringRightY;

    s.moveTo(hb, ringRightY);
    s.lineTo(hw, headRightY);
    s.absarc(c.x, c.y, R, ang(c.x, c.y, hw, headRightY), ang(c.x, c.y, jw, jawTopY), false);
    s.lineTo(jw, c.y);
    s.absarc(0, c.y, jw, 0, Math.PI, true);
    s.lineTo(-jw, jawTopY);
    s.absarc(c.x, c.y, R, ang(c.x, c.y, -jw, jawTopY), ang(c.x, c.y, -hw, headLeftY), false);
    s.lineTo(-hb, ringLeftY);
    s.absarc(d.x, d.y, Rr, ang(d.x, d.y, -hb, ringLeftY), ang(d.x, d.y, hb, ringRightY), false);

    const hole = new THREE.Path();
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = i % 2 === 0 ? 0.118 : 0.098;
      const x = d.x + Math.cos(a) * r;
      const y = d.y + Math.sin(a) * r;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    s.holes.push(hole);
    return bevelled(s, 0.05, 0.018, 4);
  }, []);
  return (
    <mesh geometry={geometry} scale={0.95}>
      <Polished color="#d4d4d8" roughness={0.22} />
    </mesh>
  );
}

/** A spur gear with real teeth, a bore and five lightening holes. */
export function Gear({ accent }: { accent: string }) {
  const geometry = useMemo(() => {
    const N = 18;
    const root = 0.56;
    const tip = 0.68;
    const s = new THREE.Shape();
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const p = (Math.PI * 2) / N;
      const pts: [number, number][] = [
        [a, root],
        [a + 0.14 * p, root],
        [a + 0.3 * p, tip],
        [a + 0.52 * p, tip],
        [a + 0.68 * p, root],
      ];
      pts.forEach(([t, r], j) => {
        const x = Math.cos(t) * r;
        const y = Math.sin(t) * r;
        if (i === 0 && j === 0) s.moveTo(x, y);
        else s.lineTo(x, y);
      });
    }
    s.closePath();
    const bore = new THREE.Path();
    bore.absarc(0, 0, 0.13, 0, Math.PI * 2, true);
    s.holes.push(bore);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const h = new THREE.Path();
      h.absarc(Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0.095, 0, Math.PI * 2, true);
      s.holes.push(h);
    }
    return bevelled(s, 0.14, 0.02, 3);
  }, []);
  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#7d828c" metalness={1} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <torusGeometry args={[0.15, 0.025, 12, 40]} />
        <meshStandardMaterial color={accent} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** A wheel: a turned tyre with tread grooves, a five-spoke alloy, and a
 *  brake disc with its caliper behind the spokes. */
export function Tyre({ accent }: { accent: string }) {
  const { tyre, rim } = useMemo(() => {
    const tyrePts = smoothProfile([
      [0.55, -0.2],
      [0.66, -0.25],
      [0.82, -0.25],
      [0.9, -0.2],
      [0.93, -0.1],
      [0.93, 0.1],
      [0.9, 0.2],
      [0.82, 0.25],
      [0.66, 0.25],
      [0.55, 0.2],
    ], 80);
    const disc = new THREE.Shape();
    disc.absarc(0, 0, 0.56, 0, Math.PI * 2, false);
    const spokes = 5;
    for (let k = 0; k < spokes; k++) {
      const mid = (k / spokes) * Math.PI * 2 + Math.PI / spokes;
      const span = (Math.PI * 2) / spokes / 2 - 0.13;
      const w = new THREE.Path();
      w.absarc(0, 0, 0.47, mid + span, mid - span, true);
      w.absarc(0, 0, 0.2, mid - span * 0.55, mid + span * 0.55, false);
      w.closePath();
      disc.holes.push(w);
    }
    const hub = new THREE.Path();
    hub.absarc(0, 0, 0.06, 0, Math.PI * 2, true);
    disc.holes.push(hub);
    return { tyre: turned(tyrePts, 96), rim: bevelled(disc, 0.06, 0.025, 4) };
  }, []);
  return (
    <group scale={0.85}>
      <mesh geometry={tyre} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1c1c1f" roughness={0.78} metalness={0.05} />
      </mesh>
      {[-0.12, 0, 0.12].map((y) => (
        <mesh key={y} position={[0, 0, y]}>
          <torusGeometry args={[0.928, 0.012, 8, 96]} />
          <meshStandardMaterial color="#09090b" roughness={0.9} />
        </mesh>
      ))}
      <mesh geometry={rim} position={[0, 0, 0.17]}>
        <Polished color="#d4d4d8" roughness={0.16} />
      </mesh>
      {/* behind the spokes: disc, caliper, centre cap */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.42, 0.42, 0.04, 64]} />
        <meshStandardMaterial color="#8b8f97" metalness={1} roughness={0.45} />
      </mesh>
      <RoundedBox args={[0.2, 0.32, 0.12]} radius={0.04} smoothness={4} position={[0.3, 0.2, 0.07]} rotation={[0, 0, -0.6]}>
        <meshStandardMaterial color={accent} metalness={0.3} roughness={0.35} />
      </RoundedBox>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.21]}>
        <cylinderGeometry args={[0.075, 0.075, 0.03, 32]} />
        <Polished color={CHROME} roughness={0.1} />
      </mesh>
    </group>
  );
}
