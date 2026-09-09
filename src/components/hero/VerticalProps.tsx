"use client";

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

export function Tooth({ accent }: { accent: string }) {
  return (
    <group>
      {/* crown */}
      <mesh position={[0, 0.28, 0]}>
        <sphereGeometry args={[0.52, 28, 22]} />
        <meshPhysicalMaterial
          color="#f4f1ff"
          roughness={0.24}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {/* two roots */}
      {[-0.2, 0.2].map((x) => (
        <mesh key={x} position={[x, -0.42, 0]} rotation={[0, 0, x > 0 ? -0.22 : 0.22]}>
          <coneGeometry args={[0.17, 0.72, 20]} />
          <meshPhysicalMaterial color="#e6e1f5" roughness={0.35} clearcoat={0.6} />
        </mesh>
      ))}
      {/* the "clean" glint */}
      <mesh position={[-0.2, 0.44, 0.42]}>
        <circleGeometry args={[0.09, 18]} />
        <meshBasicMaterial color={accent} transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

export function Cross({ accent }: { accent: string }) {
  return (
    <group>
      <RoundedBox args={[0.9, 0.3, 0.16]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.4}
          metalness={0.3}
          roughness={0.35}
        />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.9, 0.16]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.4}
          metalness={0.3}
          roughness={0.35}
        />
      </RoundedBox>
    </group>
  );
}

/** Dental mirror: the small round mirror on a handle. */
export function Mirror({ accent }: { accent: string }) {
  return (
    <group>
      <mesh rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.035, 0.045, 1.3, 14]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
      </mesh>
      <group position={[0.3, 0.72, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 28]} />
          <meshStandardMaterial color={STEEL} metalness={1} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[0.24, 28]} />
          <meshStandardMaterial color={accent} metalness={1} roughness={0.04} />
        </mesh>
      </group>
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
