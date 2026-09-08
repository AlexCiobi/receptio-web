"use client";

import { RoundedBox } from "@react-three/drei";

/**
 * Real internals of a phone, modelled as separate components so the teardown
 * shows recognisable hardware rather than five anonymous slabs.
 *
 * Dimensions are in scene units; the body is 2.0 x 4.2, roughly a 6.1" handset.
 */

const ALU = "#8e8aa0";
const DARK_ALU = "#4a4558";
const PCB = "#14331f";
const PCB_DARK = "#0d2416";
const GOLD = "#c9a227";
const COPPER = "#b87333";
const CELL = "#1f1b2e";
const GLASS_DARK = "#0a0714";
const BLACK = "#07050f";

/* ------------------------------------------------------------------ glass */

export function BackGlass() {
  return (
    <group>
      <RoundedBox args={[2.0, 4.2, 0.05]} radius={0.17} smoothness={5}>
        <meshPhysicalMaterial
          color="#171226"
          metalness={0.35}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>
      {/* Subtle brand sheen so the back is not a dead slab */}
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[1.9, 4.1]} />
        <meshBasicMaterial color="#2a1f4a" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/* ----------------------------------------------------------- camera module */

function Lens({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <group position={[x, y, 0]}>
      {/* barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[r, r, 0.16, 32]} />
        <meshStandardMaterial color={DARK_ALU} metalness={0.95} roughness={0.22} />
      </mesh>
      {/* retaining ring */}
      <mesh position={[0, 0, 0.085]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r * 0.92, 0.018, 12, 32]} />
        <meshStandardMaterial color={ALU} metalness={1} roughness={0.15} />
      </mesh>
      {/* element */}
      <mesh position={[0, 0, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[r * 0.72, r * 0.72, 0.02, 32]} />
        <meshPhysicalMaterial
          color="#050a16"
          metalness={0.2}
          roughness={0.02}
          clearcoat={1}
          reflectivity={1}
        />
      </mesh>
      {/* coating glint */}
      <mesh position={[-r * 0.22, r * 0.24, 0.107]}>
        <circleGeometry args={[r * 0.2, 20]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export function CameraModule() {
  return (
    <group>
      {/* raised bump plate */}
      <RoundedBox args={[0.98, 0.98, 0.09]} radius={0.2} smoothness={5}>
        <meshPhysicalMaterial
          color="#1b1530"
          metalness={0.5}
          roughness={0.2}
          clearcoat={1}
        />
      </RoundedBox>

      <group position={[0, 0, 0.05]}>
        {/* Triangular cluster: two on the left edge, one bottom-right, with
            the flash and LiDAR filling the fourth corner. */}
        <Lens x={-0.22} y={0.22} r={0.185} />
        <Lens x={-0.22} y={-0.22} r={0.185} />
        <Lens x={0.22} y={-0.22} r={0.185} />

        {/* flash */}
        <mesh position={[0.24, 0.26, 0.03]}>
          <circleGeometry args={[0.062, 20]} />
          <meshBasicMaterial color="#fff6d5" />
        </mesh>
        <mesh position={[0.24, 0.26, 0.032]}>
          <ringGeometry args={[0.062, 0.082, 24]} />
          <meshStandardMaterial color={DARK_ALU} metalness={0.9} roughness={0.3} />
        </mesh>

        {/* LiDAR */}
        <mesh position={[0.24, 0.06, 0.03]}>
          <circleGeometry args={[0.045, 18]} />
          <meshBasicMaterial color="#141024" />
        </mesh>
      </group>

      {/* flex ribbon back to the board */}
      <mesh position={[0, -0.62, -0.02]}>
        <boxGeometry args={[0.34, 0.42, 0.012]} />
        <meshStandardMaterial color={COPPER} metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------- battery */

export function Battery() {
  return (
    <group>
      <RoundedBox args={[1.56, 2.24, 0.17]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={CELL} metalness={0.45} roughness={0.62} />
      </RoundedBox>

      {/* pouch seams */}
      {[-0.55, 0, 0.55].map((y) => (
        <mesh key={y} position={[0, y, 0.088]}>
          <boxGeometry args={[1.5, 0.012, 0.004]} />
          <meshBasicMaterial color="#3a3352" />
        </mesh>
      ))}

      {/* label */}
      <mesh position={[0, 0.42, 0.089]}>
        <planeGeometry args={[1.0, 0.44]} />
        <meshBasicMaterial color="#2c2545" />
      </mesh>
      <mesh position={[0, 0.42, 0.091]}>
        <planeGeometry args={[0.72, 0.06]} />
        <meshBasicMaterial color="#7C3AED" />
      </mesh>
      <mesh position={[0, 0.28, 0.091]}>
        <planeGeometry args={[0.5, 0.04]} />
        <meshBasicMaterial color="#4a4368" />
      </mesh>

      {/* contact tab */}
      <mesh position={[0.45, 1.2, 0.02]}>
        <boxGeometry args={[0.26, 0.2, 0.02]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.28} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------- logic board */

function Chip({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: boolean;
}) {
  return (
    <group position={[x, y, 0.035]}>
      <RoundedBox args={[w, h, 0.05]} radius={0.012} smoothness={3}>
        <meshStandardMaterial color="#0f0d18" metalness={0.35} roughness={0.55} />
      </RoundedBox>
      {label && (
        <mesh position={[0, 0, 0.027]}>
          <planeGeometry args={[w * 0.55, h * 0.12]} />
          <meshBasicMaterial color="#5b5470" />
        </mesh>
      )}
    </group>
  );
}

export function LogicBoard() {
  // Solder pads scattered along the board edges.
  const pads = [];
  for (let i = 0; i < 22; i++) {
    const y = -1.45 + i * 0.135;
    pads.push(
      <mesh key={`l${i}`} position={[-0.74, y, 0.028]}>
        <boxGeometry args={[0.05, 0.03, 0.006]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
      </mesh>,
      <mesh key={`r${i}`} position={[0.74, y, 0.028]}>
        <boxGeometry args={[0.05, 0.03, 0.006]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} />
      </mesh>,
    );
  }

  return (
    <group>
      {/* PCB */}
      <RoundedBox args={[1.62, 3.2, 0.05]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color={PCB} metalness={0.25} roughness={0.65} />
      </RoundedBox>

      {/* copper traces */}
      {[-1.2, -0.85, -0.4, 0.55, 0.95, 1.35].map((y, i) => (
        <mesh key={y} position={[0, y, 0.027]}>
          <boxGeometry args={[1.3 - (i % 3) * 0.22, 0.012, 0.004]} />
          <meshStandardMaterial color={COPPER} metalness={0.85} roughness={0.4} />
        </mesh>
      ))}
      {[-0.45, 0, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.1, 0.027]}>
          <boxGeometry args={[0.01, 2.4, 0.004]} />
          <meshStandardMaterial color={COPPER} metalness={0.85} roughness={0.45} />
        </mesh>
      ))}

      {/* the SoC — the thing that actually does the thinking */}
      <Chip x={0} y={0.75} w={0.62} h={0.62} label />
      <mesh position={[0, 0.75, 0.064]}>
        <planeGeometry args={[0.44, 0.16]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.55} />
      </mesh>

      <Chip x={-0.42} y={-0.35} w={0.42} h={0.34} label />
      <Chip x={0.42} y={-0.35} w={0.42} h={0.34} />
      <Chip x={0} y={-1.05} w={0.7} h={0.3} />
      <Chip x={-0.45} y={1.35} w={0.34} h={0.26} />
      <Chip x={0.45} y={1.35} w={0.34} h={0.26} />

      {/* board-to-board connectors */}
      {[-1.42, 1.5].map((y) => (
        <mesh key={y} position={[0, y, 0.04]}>
          <boxGeometry args={[0.55, 0.09, 0.05]} />
          <meshStandardMaterial color="#e8e4f0" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}

      {pads}
    </group>
  );
}

/* ------------------------------------------------------ taptic + speaker */

export function TapticEngine() {
  return (
    <group>
      <RoundedBox args={[0.78, 0.42, 0.13]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color={DARK_ALU} metalness={0.85} roughness={0.35} />
      </RoundedBox>
      {/* mass */}
      <mesh position={[0.1, 0, 0.075]}>
        <boxGeometry args={[0.42, 0.24, 0.03]} />
        <meshStandardMaterial color="#6b6580" metalness={1} roughness={0.25} />
      </mesh>
      {/* coil windings */}
      {[-0.2, -0.13, -0.06].map((x) => (
        <mesh key={x} position={[x, 0, 0.075]}>
          <boxGeometry args={[0.03, 0.28, 0.02]} />
          <meshStandardMaterial color={COPPER} metalness={0.9} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export function SpeakerModule() {
  return (
    <group>
      <RoundedBox args={[0.86, 0.34, 0.14]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#1a1626" metalness={0.5} roughness={0.55} />
      </RoundedBox>
      {/* grille holes */}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.32 + i * 0.08, 0, 0.075]}>
          <cylinderGeometry args={[0.018, 0.018, 0.01, 10]} />
          <meshBasicMaterial color={BLACK} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------- mid-frame */

export function MidFrame() {
  return (
    <group>
      {/* rails */}
      {([[-1.0, 0], [1.0, 0]] as const).map(([x, y]) => (
        <RoundedBox
          key={x}
          args={[0.085, 4.2, 0.34]}
          radius={0.018}
          smoothness={4}
          position={[x, y, 0]}
        >
          <meshStandardMaterial color={ALU} metalness={1} roughness={0.11} />
        </RoundedBox>
      ))}
      {([[0, 2.06], [0, -2.06]] as const).map(([x, y]) => (
        <RoundedBox
          key={y}
          args={[2.0, 0.085, 0.34]}
          radius={0.018}
          smoothness={4}
          position={[x, y, 0]}
        >
          <meshStandardMaterial color={ALU} metalness={1} roughness={0.11} />
        </RoundedBox>
      ))}

      {/* antenna bands */}
      {[1.35, -1.35].map((y) => (
        <mesh key={y} position={[-1.0, y, 0]}>
          <boxGeometry args={[0.095, 0.05, 0.36]} />
          <meshStandardMaterial color="#2b2740" metalness={0.4} roughness={0.7} />
        </mesh>
      ))}

      {/* volume pair, left side */}
      {[1.05, 0.72].map((y) => (
        <mesh key={y} position={[-1.05, y, 0]}>
          <boxGeometry args={[0.05, 0.26, 0.15]} />
          <meshStandardMaterial color={ALU} metalness={1} roughness={0.12} />
        </mesh>
      ))}
      {/* Action button: the short one above the volume pair */}
      <mesh position={[-1.05, 1.45, 0]}>
        <boxGeometry args={[0.05, 0.16, 0.15]} />
        <meshStandardMaterial color={ALU} metalness={1} roughness={0.12} />
      </mesh>
      {/* side button, right */}
      <mesh position={[1.05, 0.95, 0]}>
        <boxGeometry args={[0.05, 0.5, 0.15]} />
        <meshStandardMaterial color={ALU} metalness={1} roughness={0.12} />
      </mesh>

      {/* USB-C cutout */}
      <mesh position={[0, -2.06, 0]}>
        <boxGeometry args={[0.34, 0.1, 0.1]} />
        <meshBasicMaterial color={BLACK} />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------- display */

export function DisplayPanel({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <group>
      <RoundedBox args={[1.92, 4.04, 0.035]} radius={0.14} smoothness={5}>
        <meshStandardMaterial color={GLASS_DARK} metalness={0.2} roughness={0.35} />
      </RoundedBox>
      {children}
      {/* display flex cable folding round the bottom */}
      <mesh position={[0, -2.0, -0.03]}>
        <boxGeometry args={[0.5, 0.22, 0.012]} />
        <meshStandardMaterial color={PCB_DARK} metalness={0.3} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function FrontGlass() {
  return (
    <RoundedBox args={[2.0, 4.2, 0.03]} radius={0.17} smoothness={5}>
      <meshPhysicalMaterial
        color="#ffffff"
        transmission={0.99}
        thickness={0.1}
        roughness={0.03}
        ior={1.5}
        metalness={0}
        transparent
        opacity={0.14}
      />
    </RoundedBox>
  );
}
