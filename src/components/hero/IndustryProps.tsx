"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Props for the smaller industry pages.
 *
 * Each is a handful of primitives: enough for the trade to be recognisable at
 * a glance while floating in the background, no more. All procedural.
 */

const STEEL = "#c8c3da";
const DARK = "#3a3350";
const PAPER = "#efeaff";
const GOLD = "#e0b13c";

type A = { accent: string };

/* --------------------------------------------------------------- medical */

export function Stethoscope({ accent }: A) {
  const tube = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.85, 0),
      new THREE.Vector3(-0.5, 0.1, 0.1),
      new THREE.Vector3(0, -0.5, 0.15),
      new THREE.Vector3(0.42, -0.85, 0),
    ]);
    return new THREE.TubeGeometry(c, 48, 0.05, 10, false);
  }, []);

  return (
    <group>
      <mesh geometry={tube}>
        <meshStandardMaterial color={accent} roughness={0.45} metalness={0.2} />
      </mesh>
      {/* ear tubes */}
      {[-0.62, -0.28].map((x, i) => (
        <mesh key={x} position={[x, 0.95 + i * 0.05, 0]} rotation={[0, 0, i ? -0.3 : 0.3]}>
          <cylinderGeometry args={[0.035, 0.035, 0.5, 10]} />
          <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
        </mesh>
      ))}
      {/* chest piece */}
      <group position={[0.5, -0.95, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.1, 28]} />
          <meshStandardMaterial color={STEEL} metalness={1} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <circleGeometry args={[0.24, 28]} />
          <meshStandardMaterial color={accent} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export function Clipboard({ accent }: A) {
  return (
    <group>
      <RoundedBox args={[1.0, 1.35, 0.05]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={DARK} roughness={0.55} metalness={0.25} />
      </RoundedBox>
      <mesh position={[0, -0.05, 0.035]}>
        <planeGeometry args={[0.84, 1.05]} />
        <meshStandardMaterial color={PAPER} roughness={0.8} />
      </mesh>
      {[0.25, 0.08, -0.09, -0.26].map((y, i) => (
        <mesh key={y} position={[-0.04, y, 0.04]}>
          <planeGeometry args={[0.6 - i * 0.07, 0.045]} />
          <meshBasicMaterial color="#b9b2cf" />
        </mesh>
      ))}
      {/* clip */}
      <RoundedBox args={[0.4, 0.16, 0.09]} radius={0.04} smoothness={4} position={[0, 0.66, 0.03]}>
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} />
      </RoundedBox>
    </group>
  );
}

export function Capsule({ accent }: A) {
  return (
    <group rotation={[0, 0, 0.5]}>
      <mesh position={[0, 0.3, 0]}>
        <capsuleGeometry args={[0.28, 0.3, 8, 24]} />
        <meshPhysicalMaterial color={accent} roughness={0.22} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <capsuleGeometry args={[0.28, 0.3, 8, 24]} />
        <meshPhysicalMaterial color={PAPER} roughness={0.28} clearcoat={1} />
      </mesh>
    </group>
  );
}

export function Mortar({ accent }: A) {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.62, 0.4, 0.55, 32, 1, true]} />
        <meshStandardMaterial color={STEEL} metalness={0.75} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.26, 0]}>
        <cylinderGeometry args={[0.4, 0.34, 0.1, 32]} />
        <meshStandardMaterial color={STEEL} metalness={0.75} roughness={0.3} />
      </mesh>
      {/* pestle */}
      <group position={[0.3, 0.42, 0]} rotation={[0, 0, -0.55]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.1, 0.85, 16]} />
          <meshStandardMaterial color={STEEL} metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.16, 20, 16]} />
          <meshStandardMaterial color={accent} metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export function TestTube({ accent }: A) {
  return (
    <group rotation={[0, 0, 0.25]}>
      <mesh>
        <cylinderGeometry args={[0.19, 0.19, 1.1, 24, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.95}
          thickness={0.2}
          roughness={0.06}
          transparent
          opacity={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <sphereGeometry args={[0.19, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.95} thickness={0.2} roughness={0.06} transparent opacity={0.32} />
      </mesh>
      {/* sample */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.42, 24]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.12, 24]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function PetriDish({ accent }: A) {
  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.7, 0.7, 0.14, 40, 1, true]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.92} thickness={0.15} roughness={0.08} transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.02, 40]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} thickness={0.1} roughness={0.1} transparent opacity={0.3} />
      </mesh>
      {[[0.2, 0.15], [-0.25, -0.1], [0.05, -0.3], [-0.1, 0.32]].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.02, z]}>
          <sphereGeometry args={[0.07 + i * 0.015, 14, 10]} />
          <meshStandardMaterial color={accent} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------ hospitality */

export function ServiceBell({ accent }: A) {
  return (
    <group>
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[0.6, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.16} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.12, 18, 14]} />
        <meshStandardMaterial color={accent} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.09, 36]} />
        <meshStandardMaterial color={DARK} metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function Key({ accent }: A) {
  return (
    <group rotation={[0, 0, -0.4]}>
      <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.075, 14, 30]} />
        <meshStandardMaterial color={accent} metalness={0.9} roughness={0.24} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 1.1, 14]} />
        <meshStandardMaterial color={accent} metalness={0.9} roughness={0.24} />
      </mesh>
      {[-0.5, -0.68].map((y) => (
        <mesh key={y} position={[0.14, y, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.07]} />
          <meshStandardMaterial color={accent} metalness={0.9} roughness={0.24} />
        </mesh>
      ))}
    </group>
  );
}

export function Suitcase({ accent }: A) {
  return (
    <group>
      <RoundedBox args={[1.3, 0.95, 0.42]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color={DARK} roughness={0.5} metalness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.22]}>
        <planeGeometry args={[1.16, 0.18]} />
        <meshStandardMaterial color={accent} roughness={0.45} metalness={0.4} />
      </mesh>
      {/* handle */}
      <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.045, 12, 24, Math.PI]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.25} />
      </mesh>
      {/* latches */}
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, 0.44, 0.22]}>
          <boxGeometry args={[0.14, 0.1, 0.05]} />
          <meshStandardMaterial color={STEEL} metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export function Globe({ accent }: A) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.7, 36, 28]} />
        <meshStandardMaterial color="#2b2447" metalness={0.35} roughness={0.5} />
      </mesh>
      {/* meridians */}
      {[0, 0.6, 1.2, 1.8, 2.4].map((r) => (
        <mesh key={r} rotation={[0, r, 0]}>
          <torusGeometry args={[0.7, 0.012, 8, 48]} />
          <meshBasicMaterial color={accent} transparent opacity={0.55} />
        </mesh>
      ))}
      {/* equator + tropics */}
      {[0, 0.32, -0.32].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[Math.sqrt(Math.max(0.01, 0.49 - y * y)), 0.01, 8, 48]} />
          <meshBasicMaterial color={accent} transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function Plane({ accent }: A) {
  return (
    <group rotation={[0.2, 0.5, -0.25]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.16, 1.1, 8, 20]} />
        <meshStandardMaterial color={PAPER} metalness={0.5} roughness={0.28} />
      </mesh>
      {/* wings */}
      <mesh position={[-0.05, 0, 0]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.42, 0.04, 1.5]} />
        <meshStandardMaterial color={accent} metalness={0.4} roughness={0.35} />
      </mesh>
      {/* tail */}
      <mesh position={[-0.62, 0.2, 0]}>
        <boxGeometry args={[0.26, 0.36, 0.04]} />
        <meshStandardMaterial color={accent} metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[-0.6, 0, 0]}>
        <boxGeometry args={[0.2, 0.03, 0.6]} />
        <meshStandardMaterial color={PAPER} metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------- money/law */

export function CoinStack({ accent }: A) {
  return (
    <group>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[0, -0.4 + i * 0.16, 0]} rotation={[0, i * 0.3, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.13, 32]} />
          <meshStandardMaterial
            color={i % 2 ? GOLD : accent}
            metalness={1}
            roughness={0.28}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Shield({ accent }: A) {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.62, 0.05, 1.5, 6, 1, false]} />
        <meshStandardMaterial color={accent} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.02]} scale={0.78}>
        <cylinderGeometry args={[0.62, 0.05, 1.5, 6, 1, false]} />
        <meshStandardMaterial color={DARK} metalness={0.5} roughness={0.45} />
      </mesh>
      {/* tick */}
      <mesh position={[-0.06, 0.05, 0.36]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.1, 0.32, 0.05]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0.12, 0.16, 0.36]} rotation={[0, 0, 0.6]}>
        <boxGeometry args={[0.1, 0.55, 0.05]} />
        <meshBasicMaterial color={accent} />
      </mesh>
    </group>
  );
}

export function Card({ accent }: A) {
  return (
    <group rotation={[0.3, -0.4, 0.15]}>
      <RoundedBox args={[1.4, 0.9, 0.045]} radius={0.07} smoothness={4}>
        <meshPhysicalMaterial color={DARK} metalness={0.6} roughness={0.28} clearcoat={0.8} />
      </RoundedBox>
      {/* chip */}
      <RoundedBox args={[0.24, 0.19, 0.02]} radius={0.03} smoothness={3} position={[-0.42, 0.13, 0.03]}>
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
      </RoundedBox>
      {[-0.2, -0.3].map((y, i) => (
        <mesh key={y} position={[-0.1 + i * 0.12, y, 0.03]}>
          <planeGeometry args={[0.9 - i * 0.4, 0.06]} />
          <meshBasicMaterial color={accent} transparent opacity={0.8 - i * 0.35} />
        </mesh>
      ))}
    </group>
  );
}

export function Gavel({ accent }: A) {
  return (
    <group rotation={[0, 0, -0.5]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.72, 26]} />
        <meshStandardMaterial color={accent} roughness={0.42} metalness={0.3} />
      </mesh>
      {[-0.36, 0.36].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.33, 0.33, 0.09, 26]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, -0.72, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 1.0, 16]} />
        <meshStandardMaterial color={accent} roughness={0.45} metalness={0.25} />
      </mesh>
    </group>
  );
}

export function Scales({ accent }: A) {
  return (
    <group>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.5, 14]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.28} />
      </mesh>
      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[0.38, 0.42, 0.1, 26]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.22, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 1.7, 14]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.28} />
      </mesh>
      {[-0.82, 0.82].map((x, i) => (
        <group key={x} position={[x, 0.22 - (i ? 0.1 : 0), 0]}>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.4, 8]} />
            <meshBasicMaterial color={GOLD} />
          </mesh>
          <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]}>
            <sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 3]} />
            <meshStandardMaterial color={accent} metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Calculator({ accent }: A) {
  return (
    <group rotation={[0.35, -0.3, 0]}>
      <RoundedBox args={[0.95, 1.35, 0.14]} radius={0.07} smoothness={4}>
        <meshStandardMaterial color={DARK} roughness={0.5} metalness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.42, 0.08]}>
        <planeGeometry args={[0.72, 0.3]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <RoundedBox
          key={i}
          args={[0.17, 0.14, 0.04]}
          radius={0.02}
          smoothness={3}
          position={[-0.25 + (i % 3) * 0.25, 0.05 - Math.floor(i / 3) * 0.2, 0.08]}
        >
          <meshStandardMaterial color={i === 11 ? accent : "#5a5278"} roughness={0.5} />
        </RoundedBox>
      ))}
    </group>
  );
}

export function Document({ accent }: A) {
  return (
    <group rotation={[-0.35, -0.55, 0.12]}>
      <mesh>
        <planeGeometry args={[1.05, 1.4]} />
        <meshStandardMaterial color={PAPER} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      {[0.45, 0.28, 0.11, -0.06, -0.23].map((y, i) => (
        <mesh key={y} position={[-0.03, y, 0.01]}>
          <planeGeometry args={[0.78 - (i % 2) * 0.18, 0.05]} />
          <meshBasicMaterial color="#a79fc4" />
        </mesh>
      ))}
      {/* seal */}
      <mesh position={[0.26, -0.48, 0.02]}>
        <circleGeometry args={[0.17, 24]} />
        <meshStandardMaterial color={accent} metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function House({ accent }: A) {
  return (
    <group>
      <RoundedBox args={[1.05, 0.85, 0.9]} radius={0.05} smoothness={4} position={[0, -0.25, 0]}>
        <meshStandardMaterial color={PAPER} roughness={0.65} />
      </RoundedBox>
      <mesh position={[0, 0.42, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.86, 0.62, 4]} />
        <meshStandardMaterial color={accent} roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, -0.4, 0.46]}>
        <planeGeometry args={[0.26, 0.44]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, -0.1, 0.46]}>
          <planeGeometry args={[0.22, 0.22]} />
          <meshBasicMaterial color={accent} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------- wellness/sport */

export function StoneStack({ accent }: A) {
  const sizes = [0.46, 0.36, 0.27, 0.18];
  return (
    <group>
      {sizes.map((r, i) => (
        <mesh
          key={i}
          position={[Math.sin(i * 1.6) * 0.05, -0.5 + i * 0.32, 0]}
          scale={[1, 0.5, 0.85]}
          rotation={[0, i * 0.6, 0]}
        >
          <sphereGeometry args={[r, 22, 14]} />
          <meshStandardMaterial
            color={i === 1 ? accent : "#4a4463"}
            roughness={0.85}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Candle({ accent }: A) {
  return (
    <group>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.9, 28]} />
        <meshPhysicalMaterial color={PAPER} roughness={0.55} transmission={0.35} thickness={0.5} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.05, 28]} />
        <meshStandardMaterial color="#d8d1ea" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.1, 8]} />
        <meshBasicMaterial color="#2a2438" />
      </mesh>
      {/* flame */}
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.1, 16, 14]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <pointLight position={[0, 0.42, 0]} color={accent} intensity={4} distance={3} />
    </group>
  );
}

export function Leaf({ accent }: A) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.7);
    s.bezierCurveTo(0.6, -0.2, 0.5, 0.5, 0, 0.8);
    s.bezierCurveTo(-0.5, 0.5, -0.6, -0.2, 0, -0.7);
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
  }, []);

  return (
    <group rotation={[0, 0.4, 0.3]}>
      <mesh geometry={shape}>
        <meshStandardMaterial color={accent} roughness={0.55} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.05, 0.06]}>
        <boxGeometry args={[0.02, 1.3, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function Dumbbell({ accent }: A) {
  return (
    <group rotation={[0, 0, 0.4]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 1.4, 18]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.22} />
      </mesh>
      {[-0.62, 0.62].map((x) =>
        [0.3, 0.42].map((r, j) => (
          <mesh key={`${x}-${j}`} position={[x + (j ? Math.sign(x) * 0.14 : 0), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[r, r, 0.2, 26]} />
            <meshStandardMaterial color={j ? DARK : accent} metalness={0.7} roughness={0.35} />
          </mesh>
        )),
      )}
    </group>
  );
}

export function Stopwatch({ accent }: A) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.18, 36]} />
        <meshStandardMaterial color={STEEL} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <circleGeometry args={[0.52, 36]} />
        <meshStandardMaterial color={DARK} roughness={0.4} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.11]}>
            <boxGeometry args={[0.03, 0.08, 0.01]} />
            <meshBasicMaterial color="#a79fc4" />
          </mesh>
        );
      })}
      <mesh position={[0.1, 0.14, 0.12]} rotation={[0, 0, -0.6]}>
        <boxGeometry args={[0.03, 0.36, 0.01]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.16, 16]} />
        <meshStandardMaterial color={accent} metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

export function Bottle({ accent }: A) {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 1.1, 28]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} thickness={0.3} roughness={0.1} transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.66, 28]} />
        <meshStandardMaterial color={accent} roughness={0.35} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.24, 20]} />
        <meshStandardMaterial color={DARK} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.14, 20]} />
        <meshStandardMaterial color={accent} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------- therapy */

export function Armchair({ accent }: A) {
  return (
    <group>
      <RoundedBox args={[1.1, 0.24, 1.0]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color={accent} roughness={0.75} metalness={0.05} />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.9, 0.22]} radius={0.09} smoothness={4} position={[0, 0.5, -0.4]}>
        <meshStandardMaterial color={accent} roughness={0.75} metalness={0.05} />
      </RoundedBox>
      {[-0.55, 0.55].map((x) => (
        <RoundedBox key={x} args={[0.2, 0.42, 0.95]} radius={0.08} smoothness={4} position={[x, 0.28, 0]}>
          <meshStandardMaterial color={accent} roughness={0.75} metalness={0.05} />
        </RoundedBox>
      ))}
      {[[-0.42, -0.38], [0.42, -0.38], [-0.42, 0.38], [0.42, 0.38]].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.32, z]}>
          <cylinderGeometry args={[0.05, 0.04, 0.42, 10]} />
          <meshStandardMaterial color="#4a4166" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function Hourglass({ accent }: A) {
  return (
    <group>
      {[0.66, -0.66].map((y, i) => (
        <mesh key={y} position={[0, y * 0.5, 0]} rotation={[i ? Math.PI : 0, 0, 0]}>
          <coneGeometry args={[0.42, 0.66, 28, 1, true]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.94}
            thickness={0.2}
            roughness={0.07}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      {/* sand */}
      <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.3, 0.34, 24]} />
        <meshStandardMaterial color={accent} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshBasicMaterial color={accent} transparent opacity={0.8} />
      </mesh>
      {[0.72, -0.72].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.1, 28]} />
          <meshStandardMaterial color="#4a4166" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
