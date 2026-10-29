"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BRAND = "#FFFFFF";
const BRAND_LIGHT = "#A1A1AA";
const SIGNAL = "#22d3ee";
const GREEN = "#22c55e";

/** Where each channel sits, and where its stream lands. */
const SOURCES = [
  { y: 2.0, colour: SIGNAL },
  { y: 0.0, colour: BRAND_LIGHT },
  { y: -2.0, colour: SIGNAL },
] as const;

const CORE = new THREE.Vector3(0.2, 0, 0);
const START_X = -4.2;

function curveFor(y: number) {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(START_X, y, 0),
    new THREE.Vector3(START_X + 1.5, y, 0.25),
    new THREE.Vector3(-0.9, y * 0.42, 0.1),
    CORE.clone(),
  ]);
}

/** The wire itself, plus packets of data running along it. */
function Stream({
  y,
  colour,
  offset,
}: {
  y: number;
  colour: string;
  offset: number;
}) {
  const curve = useMemo(() => curveFor(y), [y]);
  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, 64, 0.012, 8, false),
    [curve],
  );

  const packets = useRef<THREE.Group>(null);
  const COUNT = 3;

  useFrame((state) => {
    if (!packets.current) return;
    const t = state.clock.elapsedTime;

    packets.current.children.forEach((child, i) => {
      // Each packet runs the curve on a loop, staggered so the wire always
      // has traffic on it.
      const u = (t * 0.28 + offset + i / COUNT) % 1;
      const point = curve.getPointAt(u);
      child.position.copy(point);

      // Shrink into the core rather than popping out of existence.
      const fade = u > 0.88 ? (1 - u) / 0.12 : 1;
      const scale = (0.7 + Math.sin(t * 6 + i) * 0.15) * fade;
      child.scale.setScalar(Math.max(0.001, scale));
    });
  });

  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={colour} transparent opacity={0.22} />
      </mesh>

      <group ref={packets}>
        {Array.from({ length: COUNT }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={colour} />
          </mesh>
        ))}
      </group>

      {/* the emitter */}
      <mesh position={[START_X, y, 0]}>
        <torusGeometry args={[0.2, 0.022, 12, 32]} />
        <meshStandardMaterial
          color={colour}
          emissive={colour}
          emissiveIntensity={1.6}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

/** One core, shared by all three channels. */
function Core() {
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.6) * 0.035;

    if (inner.current) {
      inner.current.rotation.y = t * 0.32;
      inner.current.rotation.x = t * 0.16;
      inner.current.scale.setScalar(pulse);
    }
    if (shell.current) {
      shell.current.rotation.y = -t * 0.2;
      shell.current.rotation.z = t * 0.1;
      shell.current.scale.setScalar(pulse * 1.02);
    }
    if (halo.current) {
      halo.current.scale.setScalar(pulse * 1.45);
      (halo.current.material as THREE.MeshBasicMaterial).opacity =
        0.05 + Math.sin(t * 1.6) * 0.02;
    }
  });

  return (
    <group position={CORE}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.6, 2]} />
        <meshStandardMaterial
          color={BRAND}
          emissive={BRAND}
          emissiveIntensity={0.85}
          metalness={0.4}
          roughness={0.25}
          flatShading
        />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color={BRAND_LIGHT} wireframe transparent opacity={0.3} />
      </mesh>

      <mesh ref={halo}>
        <sphereGeometry args={[0.72, 24, 24]} />
        <meshBasicMaterial color={BRAND} transparent opacity={0.06} />
      </mesh>

      <pointLight color={BRAND_LIGHT} intensity={9} distance={7} />
    </group>
  );
}

/** Results leaving the core on the right. */
function Outcomes() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      // From the core's edge to the left edge of its card (top card first),
      // fading out before the card instead of running under it.
      const phase = (t * 0.5 + i * 0.33) % 1;
      child.position.x = 1.25 + phase * 0.55;
      child.position.y = (1 - i) * 0.62 * phase;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(phase * Math.PI) * 0.9;
    });
  });

  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <circleGeometry args={[0.075, 20]} />
          <meshBasicMaterial color={GREEN} transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

/** The scene runs from the emitters (x = -4.4) to the outcome cards on the
 *  right. A 16:9 frame shows it all at z = 8.4, the distance the DOM labels
 *  are placed for, so desktop keeps it. A phone frame (4:3, no cards) shifts
 *  the scene right to centre emitters and core, and backs the camera off
 *  until they fit, instead of showing only the core. */
const BASE_Z = 8.4;

function Framed({ children }: { children: React.ReactNode }) {
  const { camera, size } = useThree();
  const aspect = size.width / Math.max(1, size.height);
  const narrow = aspect < 1.6;

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const halfFov = THREE.MathUtils.degToRad(cam.fov / 2);
    cam.position.z = narrow
      ? Math.max(BASE_Z, 3.9 / (Math.tan(halfFov) * aspect))
      : BASE_Z;
    cam.updateProjectionMatrix();
  }, [camera, aspect, narrow]);

  return <group position={[narrow ? 1.15 : 0, 0, 0]}>{children}</group>;
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.25 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function FlowScene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, BASE_Z], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      {!reduced && <Rig />}

      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} color="#f4f4f5" />
      <directionalLight position={[-6, -2, 4]} intensity={0.7} color={SIGNAL} />

      <Framed>
        {SOURCES.map((s, i) => (
          <Stream key={s.y} y={s.y} colour={s.colour} offset={i * 0.33} />
        ))}

        <Core />
        <Outcomes />
      </Framed>
    </Canvas>
  );
}
