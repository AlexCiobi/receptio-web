"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Call-centre headset internals, as separate components so the teardown shows
 * recognisable hardware: cushions, drivers, magnets, the mic boom, the
 * headband steel and the sliders.
 */

const SHELL = "#6b5d93";
const SHELL_LIGHT = "#8375ad";
const STEEL = "#d3cfe2";
const DARK_STEEL = "#948db2";
const FOAM = "#4a4166";
const COPPER = "#b87333";
const GOLD = "#c9a227";
const MEMBRANE = "#a99ecb";

/* ------------------------------------------------------------- ear cushion */

export function EarCushion({ flip = 1 }: { flip?: number }) {
  return (
    <group scale={[flip, 1, 1]}>
      {/* leatherette ring */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.46, 0.19, 20, 40]} />
        <meshStandardMaterial color={FOAM} roughness={0.92} metalness={0.02} />
      </mesh>
      {/* inner mesh face */}
      <mesh position={[0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.36, 32]} />
        <meshStandardMaterial
          color="#332b4a"
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------- driver */

export function Driver({ live = false }: { live?: boolean }) {
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      {/* basket */}
      <mesh>
        <cylinderGeometry args={[0.34, 0.34, 0.08, 32]} />
        <meshStandardMaterial color={DARK_STEEL} metalness={0.9} roughness={0.3} />
      </mesh>
      {/* diaphragm */}
      <mesh position={[0, 0.05, 0]}>
        <coneGeometry args={[0.3, 0.1, 32]} />
        <meshStandardMaterial
          color={MEMBRANE}
          metalness={0.35}
          roughness={0.45}
          emissive={live ? "#22d3ee" : "#000000"}
          emissiveIntensity={live ? 0.35 : 0}
        />
      </mesh>
      {/* dust cap */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.09, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={DARK_STEEL} metalness={0.8} roughness={0.35} />
      </mesh>
      {/* magnet */}
      <mesh position={[0, -0.09, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.11, 24]} />
        <meshStandardMaterial color="#4d4568" metalness={0.95} roughness={0.28} />
      </mesh>
      {/* voice-coil leads */}
      {[-0.12, 0.12].map((x) => (
        <mesh key={x} position={[x, -0.16, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.16, 8]} />
          <meshStandardMaterial color={COPPER} metalness={0.9} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------- cup shell */

export function CupShell({ flip = 1 }: { flip?: number }) {
  return (
    <group scale={[flip, 1, 1]}>
      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.56, 0.5, 0.3, 40, 1, false]} />
        <meshPhysicalMaterial
          color={SHELL}
          metalness={0.35}
          roughness={0.36}
          clearcoat={0.7}
          clearcoatRoughness={0.25}
        />
      </mesh>
      {/* outer plate */}
      <mesh position={[-0.16, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <circleGeometry args={[0.5, 40]} />
        <meshStandardMaterial color={SHELL_LIGHT} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* brand ring */}
      <mesh position={[-0.17, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <ringGeometry args={[0.2, 0.235, 32]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.7}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------ headband */

export function HeadbandSteel() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.42, 0.15, 0),
      new THREE.Vector3(-1.2, 1.05, 0),
      new THREE.Vector3(0, 1.5, 0),
      new THREE.Vector3(1.2, 1.05, 0),
      new THREE.Vector3(1.42, 0.15, 0),
    ]);
    return new THREE.TubeGeometry(curve, 60, 0.075, 12, false);
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={STEEL} metalness={1} roughness={0.22} />
    </mesh>
  );
}

export function HeadbandPad() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 1.34, 0),
      new THREE.Vector3(0, 1.52, 0),
      new THREE.Vector3(0.72, 1.34, 0),
    ]);
    return new THREE.TubeGeometry(curve, 40, 0.13, 12, false);
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={FOAM} roughness={0.94} metalness={0.02} />
    </mesh>
  );
}

/** The telescoping arms that set the headband height. */
export function Slider({ flip = 1 }: { flip?: number }) {
  return (
    <group scale={[flip, 1, 1]}>
      <RoundedBox args={[0.14, 0.72, 0.09]} radius={0.035} smoothness={4}>
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.18} />
      </RoundedBox>
      {/* detent notches */}
      {[-0.2, -0.05, 0.1, 0.25].map((y) => (
        <mesh key={y} position={[0.075, y, 0]}>
          <boxGeometry args={[0.02, 0.03, 0.07]} />
          <meshStandardMaterial color={DARK_STEEL} metalness={1} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------- mic boom */

export function MicBoom() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.3, -0.5, 0.14),
      new THREE.Vector3(0.72, -0.86, 0.3),
      new THREE.Vector3(1.06, -0.98, 0.38),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.042, 10, false);
  }, []);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={DARK_STEEL} metalness={0.85} roughness={0.35} />
      </mesh>

      {/* pivot */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.12, 20]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.25} />
      </mesh>

      {/* windscreen */}
      <mesh position={[1.12, -0.99, 0.4]}>
        <sphereGeometry args={[0.14, 20, 16]} />
        <meshStandardMaterial color={FOAM} roughness={0.95} />
      </mesh>

      {/* capsule inside the foam */}
      <mesh position={[1.12, -0.99, 0.4]}>
        <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------ cable + controls */

export function Cable() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.35, 0.1),
      new THREE.Vector3(-1.5, -1.1, 0.25),
      new THREE.Vector3(-1.3, -1.85, 0.1),
      new THREE.Vector3(-1.55, -2.5, 0.2),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.036, 8, false);
  }, []);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#473e63" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* inline control pod */}
      <RoundedBox
        args={[0.2, 0.42, 0.12]}
        radius={0.05}
        smoothness={4}
        position={[-1.42, -1.5, 0.18]}
      >
        <meshStandardMaterial color={SHELL_LIGHT} metalness={0.4} roughness={0.45} />
      </RoundedBox>
      <mesh position={[-1.42, -1.42, 0.245]}>
        <circleGeometry args={[0.045, 16]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      {/* USB connector */}
      <mesh position={[-1.55, -2.62, 0.2]}>
        <boxGeometry args={[0.14, 0.22, 0.07]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

/** The little board inside the right cup that the mic and cable land on. */
export function CupBoard() {
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <RoundedBox args={[0.6, 0.6, 0.04]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#245536" metalness={0.25} roughness={0.66} />
      </RoundedBox>
      {/* DSP chip */}
      <RoundedBox
        args={[0.24, 0.24, 0.04]}
        radius={0.01}
        smoothness={3}
        position={[0, 0.05, 0.035]}
      >
        <meshStandardMaterial color="#0f0d18" metalness={0.35} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.05, 0.06]}>
        <planeGeometry args={[0.16, 0.05]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} />
      </mesh>
      {/* pads */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[-0.22 + i * 0.088, -0.24, 0.026]}>
          <boxGeometry args={[0.045, 0.03, 0.006]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
