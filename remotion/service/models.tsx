// three.js objects are mutated on every frame by design; the render is a pure function of the frame.
/* eslint-disable react-hooks/immutability */
import { RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

import { useCanvasTexture } from "../social3d/models";

const hot = (c: string, k: number) => new THREE.Color(c).multiplyScalar(k);

/* ------------------------------------------------------------------ textures */

function drawConcrete(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#8D9096";
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) {
    const v = 110 + Math.floor(((i * 7919) % 97) * 0.9);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.16)`;
    ctx.fillRect((i * 389) % 1024, (i * 577) % 1024, 2 + (i % 5), 2 + (i % 3));
  }
  // expansion joints and an oil stain
  ctx.strokeStyle = "rgba(40,42,48,0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 1020, 1020);
  const g = ctx.createRadialGradient(640, 400, 10, 640, 400, 170);
  g.addColorStop(0, "rgba(30,28,26,0.5)");
  g.addColorStop(1, "rgba(30,28,26,0)");
  ctx.fillStyle = g;
  ctx.fillRect(400, 160, 480, 480);
}

function drawWall(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#D9D4C7";
  ctx.fillRect(0, 0, 1024, 512);
  for (let x = 0; x < 1024; x += 32) {
    ctx.fillStyle = x % 64 === 0 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)";
    ctx.fillRect(x, 0, 32, 512);
  }
  // dark band along the bottom, like a painted workshop wall
  ctx.fillStyle = "#4C5B6B";
  ctx.fillRect(0, 380, 1024, 132);
}

function drawSign(ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, 768, 256);
  ctx.fillStyle = "#101826";
  ctx.beginPath();
  ctx.roundRect(8, 8, 752, 240, 36);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#FF8A2A";
  ctx.stroke();
  ctx.fillStyle = "#FFB347";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 112px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("SERVICE", 384, 96);
  ctx.font = "500 64px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#F4F1EA";
  ctx.fillText("AUTO", 384, 192);
}

/* ---------------------------------------------------------------------- room */

/** Concrete floor, painted wall, roller door, tool wall, tyre rack, strip lights. A daytime workshop. */
export function ServiceRoom() {
  const floor = useCanvasTexture(1024, 1024);
  const wall = useCanvasTexture(1024, 512);
  const sign = useCanvasTexture(768, 256);
  useMemo(() => {
    drawConcrete(floor.ctx);
    floor.texture.wrapS = floor.texture.wrapT = THREE.RepeatWrapping;
    floor.texture.repeat.set(5, 5);
    floor.texture.needsUpdate = true;
    drawWall(wall.ctx);
    wall.texture.wrapS = THREE.RepeatWrapping;
    wall.texture.repeat.set(3, 1);
    wall.texture.needsUpdate = true;
    drawSign(sign.ctx);
    sign.texture.needsUpdate = true;
  }, [floor, wall, sign]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial map={floor.texture} roughness={0.8} />
      </mesh>
      <mesh position={[0, 6, -7]} receiveShadow>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial map={wall.texture} roughness={0.9} />
      </mesh>

      {/* roller door, slightly open to a bright yard */}
      <group position={[-1.6, 0, -6.9]}>
        <mesh position={[0, 1.2, -0.02]}>
          <planeGeometry args={[4.4, 2.4]} />
          <meshBasicMaterial color={hot("#F2F7FF", 1.0)} toneMapped={false} />
        </mesh>
        {Array.from({ length: 11 }, (_, i) => (
          <mesh key={i} position={[0, 4.0 - i * 0.2, 0]}>
            <boxGeometry args={[4.4, 0.18, 0.06]} />
            <meshStandardMaterial color="#B9BEC6" metalness={0.5} roughness={0.45} />
          </mesh>
        ))}
        {[-2.28, 2.28].map((x) => (
          <mesh key={x} position={[x, 2.2, 0.02]}>
            <boxGeometry args={[0.16, 4.5, 0.1]} />
            <meshStandardMaterial color="#6C737D" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* tool wall */}
      <group position={[2.1, 2.7, -6.9]}>
        <mesh>
          <boxGeometry args={[3.6, 2.2, 0.06]} />
          <meshStandardMaterial color="#C9CDD2" roughness={0.7} />
        </mesh>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} position={[-1.4 + i * 0.46, 0.2 + (i % 2) * 0.1, 0.06]} rotation={[0, 0, (i % 3) * 0.04]}>
            <boxGeometry args={[0.06, 0.9 + (i % 3) * 0.2, 0.03]} />
            <meshStandardMaterial color={i % 2 ? "#A8AFB8" : "#2B5FAF"} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={`h${i}`} position={[-1.15 + i * 0.46, -0.65, 0.06]}>
            <boxGeometry args={[0.2, 0.34, 0.03]} />
            <meshStandardMaterial color={i % 2 ? "#E5322D" : "#F2B300"} roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* sign */}
      <mesh position={[-1.3, 3.5, -6.84]}>
        <planeGeometry args={[2.4, 0.8]} />
        <meshBasicMaterial map={sign.texture} color={hot("#ffffff", 1.5)} transparent toneMapped={false} />
      </mesh>

      {/* strip lights */}
      {[-4.5, 0, 4.5].map((x) => (
        <mesh key={x} position={[x, 6.2, -4.5]}>
          <boxGeometry args={[2.6, 0.08, 0.2]} />
          <meshBasicMaterial color={hot("#F7FBFF", 3)} toneMapped={false} />
        </mesh>
      ))}

      {/* yellow safety line */}
      <mesh position={[0, 0.005, -2.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.14]} />
        <meshStandardMaterial color="#F2B300" roughness={0.6} />
      </mesh>

      <Car />
      <TyreStack position={[5.2, 0, -3.4]} count={4} />
      <TyreStack position={[-6.0, 0, -2.6]} count={3} />
      <Barrel position={[4.3, 0, -5.4]} color="#2B5FAF" />
      <Barrel position={[4.95, 0, -5.55]} color="#E5322D" />
      <Toolbox position={[1.9, 0, -4.0]} />
    </group>
  );
}

/* ----------------------------------------------------------------------- car */

/** A blocky hatchback with the bonnet open; the one on the lift. Facing +x. */
function Car() {
  return (
    <group position={[-0.5, 0, -4.4]} rotation={[0, 0.75, 0]}>
      <RoundedBox args={[3.5, 0.6, 1.55]} radius={0.12} smoothness={4} position={[0, 0.78, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#2F6FDB" roughness={0.3} metalness={0.4} />
      </RoundedBox>
      <RoundedBox args={[1.9, 0.62, 1.4]} radius={0.16} smoothness={4} position={[-0.35, 1.38, 0]} castShadow>
        <meshStandardMaterial color="#2F6FDB" roughness={0.3} metalness={0.4} />
      </RoundedBox>
      {/* windows */}
      <mesh position={[-0.35, 1.42, 0.705]}>
        <planeGeometry args={[1.6, 0.4]} />
        <meshStandardMaterial color="#1C2733" roughness={0.1} metalness={0.6} />
      </mesh>
      <mesh position={[-0.35, 1.42, -0.705]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.6, 0.4]} />
        <meshStandardMaterial color="#1C2733" roughness={0.1} metalness={0.6} />
      </mesh>
      {/* open bonnet */}
      <group position={[0.75, 1.1, 0]} rotation={[0, 0, 1.05]}>
        <RoundedBox args={[0.9, 0.06, 1.45]} radius={0.02} smoothness={3} position={[0.45, 0, 0]} castShadow>
          <meshStandardMaterial color="#2F6FDB" roughness={0.3} metalness={0.4} />
        </RoundedBox>
      </group>
      {/* engine bay */}
      <mesh position={[1.25, 1.1, 0]}>
        <boxGeometry args={[0.8, 0.08, 1.2]} />
        <meshStandardMaterial color="#2A2E35" roughness={0.6} />
      </mesh>
      {/* headlights */}
      {[-0.55, 0.55].map((z) => (
        <mesh key={z} position={[1.76, 0.88, z]}>
          <sphereGeometry args={[0.12, 16, 12]} />
          <meshBasicMaterial color={hot("#FFF6D6", 2.2)} toneMapped={false} />
        </mesh>
      ))}
      {/* wheels */}
      {[
        [1.05, 0.38, 0.8],
        [1.05, 0.38, -0.8],
        [-1.15, 0.38, 0.8],
        [-1.15, 0.38, -0.8],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.28, 28]} />
            <meshStandardMaterial color="#1B1B1E" roughness={0.9} />
          </mesh>
          <mesh position={[0, z > 0 ? 0.145 : -0.145, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 20]} />
            <meshStandardMaterial color="#C0C5CC" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------- small props */

export function TyreStack({ position, count }: { position: [number, number, number]; count: number }) {
  return (
    <group position={position}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} position={[0, 0.14 + i * 0.28, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.36, 0.14, 14, 28]} />
          <meshStandardMaterial color="#1D1D20" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Barrel({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <mesh position={[position[0], 0.5, position[2]]} castShadow>
      <cylinderGeometry args={[0.32, 0.32, 1.0, 24]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.3} />
    </mesh>
  );
}

function Toolbox({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.1, 1.2, 0.7]} radius={0.04} smoothness={3} position={[0, 0.6, 0]} castShadow>
        <meshStandardMaterial color="#D3342E" roughness={0.4} metalness={0.3} />
      </RoundedBox>
      {[0.2, 0.5, 0.8].map((y) => (
        <mesh key={y} position={[0, y, 0.355]}>
          <boxGeometry args={[0.95, 0.04, 0.02]} />
          <meshStandardMaterial color="#7A1713" />
        </mesh>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------- reception desk */

/** A workshop reception desk: steel front, wooden top, a bell and a key rack. */
export function ServiceDesk() {
  return (
    <group>
      <RoundedBox args={[2.9, 0.92, 1.15]} radius={0.05} smoothness={4} position={[0, 0.46, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#5B6573" roughness={0.45} metalness={0.5} />
      </RoundedBox>
      {/* hazard stripe on the front */}
      {Array.from({ length: 22 }, (_, i) => (
        <mesh key={i} position={[-1.35 + i * 0.128, 0.1, 0.58]} rotation={[0, 0, 0.6]}>
          <planeGeometry args={[0.06, 0.2]} />
          <meshBasicMaterial color={i % 2 ? "#F2B300" : "#1D1D20"} />
        </mesh>
      ))}
      <RoundedBox args={[3.06, 0.08, 1.3]} radius={0.03} smoothness={4} position={[0, 0.96, 0.02]} castShadow receiveShadow>
        <meshStandardMaterial color="#B98A55" roughness={0.5} />
      </RoundedBox>
      {/* service bell */}
      <mesh position={[1.1, 1.05, 0.3]} castShadow>
        <sphereGeometry args={[0.1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#D9B44A" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* keys on a board behind */}
      <mesh position={[1.1, 1.55, -0.45]}>
        <boxGeometry args={[0.9, 0.6, 0.04]} />
        <meshStandardMaterial color="#3A4250" roughness={0.7} />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} position={[0.8 + i * 0.15, 1.5, -0.42]}>
          <torusGeometry args={[0.035, 0.012, 8, 14]} />
          <meshStandardMaterial color="#C0C5CC" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/** A mechanic's creeper board with a spanner on it; nobody on it. Origin on the floor. */
export function Creeper({ roll = 0 }: { roll?: number }) {
  return (
    <group rotation={[0, 0.4 + roll, 0]}>
      <RoundedBox args={[0.5, 0.08, 1.2]} radius={0.03} smoothness={3} position={[0, 0.12, 0]} castShadow>
        <meshStandardMaterial color="#E5322D" roughness={0.6} />
      </RoundedBox>
      {[
        [-0.18, -0.5],
        [0.18, -0.5],
        [-0.18, 0.5],
        [0.18, 0.5],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.05, z]} castShadow>
          <sphereGeometry args={[0.05, 10, 8]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
      <mesh position={[0, 0.19, 0.2]} rotation={[0, 0.5, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.025, 0.55, 6, 10]} />
        <meshStandardMaterial color="#B6BCC4" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}
