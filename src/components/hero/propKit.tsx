"use client";

import * as THREE from "three";

/**
 * Shared modelling helpers for the floating props (VerticalProps,
 * IndustryProps): extruded outlines with real bevels, turned profiles, and
 * the few materials they are made of.
 */

export const CHROME = "#e4e4e7";

/** An outline extruded with rounded edges, centred on the origin. */
export function bevelled(shape: THREE.Shape, depth: number, bevel: number, segments = 6) {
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
export function turned(points: [number, number][], segments = 64) {
  return new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
}

/** A smooth profile through the given points (Catmull-Rom), for lathes. */
export function smoothProfile(points: [number, number][], samples = 60): [number, number][] {
  const curve = new THREE.SplineCurve(points.map(([r, y]) => new THREE.Vector2(r, y)));
  return curve.getPoints(samples).map((v) => [Math.max(0, v.x), v.y]);
}

/** A rounded rectangle outline, centred. */
export function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** A circle outline. */
export function disc(r: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  return s;
}

/** Smooth step, 0 below a, 1 above b. */
export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function Polished({ color = CHROME, roughness = 0.12 }: { color?: string; roughness?: number }) {
  // Brighter than the scene's default reflections: thin polished steel
  // otherwise mirrors the black page and reads as a dark silhouette.
  return <meshStandardMaterial color={color} metalness={1} roughness={roughness} envMapIntensity={1.8} />;
}

export function Glaze({ color, roughness = 0.2 }: { color: string; roughness?: number }) {
  return (
    <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={1} clearcoatRoughness={0.06} />
  );
}

/** Clear glass that still reads on a black page: reflections, little body. */
export function Glass({ opacity = 0.2 }: { opacity?: number }) {
  return (
    <meshPhysicalMaterial
      color="#ffffff"
      roughness={0.03}
      clearcoat={1}
      envMapIntensity={2.2}
      transparent
      opacity={opacity}
      depthWrite={false}
      side={THREE.DoubleSide}
    />
  );
}
