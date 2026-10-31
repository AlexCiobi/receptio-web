// three.js objects are mutated on every frame by design; the render is a pure function of the frame.
/* eslint-disable react-hooks/immutability */
import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import { useCanvasTexture } from "../social3d/models";
import {
  BOARD_H,
  BOARD_W,
  MINT,
  ORANGE,
  drawBoard,
  drawClock,
  drawCounter,
  drawNeonTooth,
  drawPumpkin,
  drawSky,
  drawWood,
  type Slot,
} from "./textures";

export const PURPLE = "#7C3AED";

/** A colour pushed above 1 so the bloom picks it up. */
const hot = (c: string, k: number) => new THREE.Color(c).multiplyScalar(k);

/* ------------------------------------------------------------------ mascot */

export type MascotPose = {
  open: number; // eyes: 0 asleep, 1 open
  happy: number; // 0..1, eyes turn into ^ ^
  talk: number; // 0..1, mouth open
  squash: number; // -1..1, + is squashed
  turn: number; // rotation about y
  lean: number; // rotation about z
  wave: number; // right arm raised, 0..1
  mic: number; // mic tip glow, 0..1
  yawn: number; // 0..1
};

/**
 * The Receptio mark come to life: a speech-bubble head with two eyes on a dark
 * screen and the purple headset from the logo. Origin at the bottom of its feet.
 */
export function Mascot({ pose, hat }: { pose: MascotPose; hat?: React.ReactNode }) {
  const body = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#F4EFE7", roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.5 }), []);
  const band = useMemo(() => new THREE.MeshPhysicalMaterial({ color: PURPLE, roughness: 0.35, clearcoat: 0.6 }), []);
  const boom = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.74, 0.56, 0.1),
      new THREE.Vector3(-0.7, 0.4, 0.34),
      new THREE.Vector3(-0.42, 0.33, 0.52),
    ]);
    return new THREE.TubeGeometry(c, 24, 0.028, 8, false);
  }, []);
  const sq = pose.squash;
  const eyeY = THREE.MathUtils.lerp(0.12, 1, pose.open) * (1 - pose.happy);
  const eyeColor = hot(MINT, 2.4);
  return (
    <group rotation={[0, pose.turn, pose.lean]}>
      {/* feet stay planted while the body squashes */}
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.08, 0.06]} scale={[1, 0.55, 1.25]} castShadow>
          <sphereGeometry args={[0.16, 24, 16]} />
          <meshStandardMaterial color="#3A3550" roughness={0.5} />
        </mesh>
      ))}
      <group position={[0, 0.14, 0]} scale={[1 + sq * 0.09, 1 - sq * 0.11, 1 + sq * 0.09]}>
        <group position={[0, -0.14, 0]}>
          <RoundedBox args={[1.3, 1.04, 0.9]} radius={0.3} smoothness={8} position={[0, 0.66, 0]} castShadow receiveShadow material={body} />
          {/* the speech-bubble tail from the logo */}
          <mesh position={[0.5, 0.2, 0.05]} rotation={[0, 0, -2.3]} castShadow material={body}>
            <coneGeometry args={[0.13, 0.32, 24]} />
          </mesh>
          {/* face screen */}
          <RoundedBox args={[1.02, 0.7, 0.08]} radius={0.2} smoothness={6} position={[0, 0.68, 0.425]}>
            <meshPhysicalMaterial color="#120F1C" roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} metalness={0.2} />
          </RoundedBox>
          {[-0.2, 0.2].map((x) => (
            <group key={x} position={[x, 0.72, 0.47]}>
              {pose.open > 0.3 ? (
                <mesh scale={[1, Math.max(0.0001, eyeY), 1]}>
                  <capsuleGeometry args={[0.072, 0.12, 8, 16]} />
                  <meshBasicMaterial color={eyeColor} toneMapped={false} />
                </mesh>
              ) : (
                <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI]}>
                  <torusGeometry args={[0.08, 0.022, 10, 24, Math.PI]} />
                  <meshBasicMaterial color={hot(MINT, 1.3)} toneMapped={false} />
                </mesh>
              )}
              {pose.happy > 0.01 ? (
                <mesh position={[0, -0.03, 0]} scale={pose.happy}>
                  <torusGeometry args={[0.08, 0.026, 10, 24, Math.PI]} />
                  <meshBasicMaterial color={eyeColor} toneMapped={false} />
                </mesh>
              ) : null}
            </group>
          ))}
          {/* mouth: a smile, or an open "o" while talking or yawning */}
          {pose.talk + pose.yawn > 0.05 ? (
            <mesh position={[0, 0.5, 0.47]} scale={[1 + pose.yawn * 0.3, 0.35 + pose.talk * 0.75 + pose.yawn * 1.4, 1]}>
              <circleGeometry args={[0.065, 24]} />
              <meshBasicMaterial color={eyeColor} toneMapped={false} />
            </mesh>
          ) : (
            <mesh position={[0, 0.53, 0.47]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.07, 0.018, 8, 20, Math.PI]} />
              <meshBasicMaterial color={eyeColor} toneMapped={false} />
            </mesh>
          )}
          {/* headset: band over the top, a cup each side, a mic boom */}
          <mesh position={[0, 0.72, -0.04]} scale={[1, 0.76, 1]} material={band} castShadow>
            <torusGeometry args={[0.68, 0.055, 14, 64, Math.PI]} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.7, 0.7, 0]}>
              <RoundedBox args={[0.17, 0.44, 0.36]} radius={0.075} smoothness={5} material={band} castShadow />
            </group>
          ))}
          <mesh geometry={boom} material={band} />
          <mesh position={[-0.42, 0.33, 0.52]}>
            <sphereGeometry args={[0.05, 16, 12]} />
            <meshBasicMaterial color={hot(ORANGE, 0.6 + pose.mic * 2.6)} toneMapped={false} />
          </mesh>
          {/* arms */}
          <mesh position={[-0.66, 0.38, 0.12]} rotation={[0, 0, -0.55]} material={body} castShadow>
            <capsuleGeometry args={[0.075, 0.2, 8, 16]} />
          </mesh>
          <group position={[0.64, 0.46, 0.12]} rotation={[0, 0, 0.55 + pose.wave * 2.0 + Math.sin(pose.wave * 18) * 0.25 * pose.wave]}>
            <mesh position={[0, -0.14, 0]} material={body} castShadow>
              <capsuleGeometry args={[0.075, 0.2, 8, 16]} />
            </mesh>
          </group>
          {hat}
        </group>
      </group>
    </group>
  );
}

/** A small witch's hat; origin at the middle of its brim. */
export function WitchHat() {
  return (
    <group>
      <mesh castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.03, 40]} />
        <meshStandardMaterial color="#2A1C3A" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.235, 0.25, 0.1, 32]} />
        <meshStandardMaterial color={ORANGE} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <coneGeometry args={[0.24, 0.62, 32]} />
        <meshStandardMaterial color="#2A1C3A" roughness={0.7} />
      </mesh>
      <mesh position={[0.07, 0.72, 0]} rotation={[0, 0, -0.9]}>
        <coneGeometry args={[0.07, 0.24, 16]} />
        <meshStandardMaterial color="#2A1C3A" roughness={0.7} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------- ghost */

/**
 * A sheet ghost whose hem ripples. `ache` ties a toothache bandage round its
 * head and puts a hand to its cheek; `mood` goes from worried to happy.
 */
export function Ghost({ t, mood, ache = 0, fade = 1, tint = "#9FFFE8" }: { t: number; mood: number; ache?: number; fade?: number; tint?: string }) {
  const R = 0.42;
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) {
      const a = (i / 14) * (Math.PI / 2);
      pts.push(new THREE.Vector2(0.0001 + R * Math.sin(a), 0.6 + R * Math.cos(a)));
    }
    pts.push(new THREE.Vector2(R * 1.02, 0.45), new THREE.Vector2(R * 1.08, 0.28), new THREE.Vector2(R * 1.17, 0.12), new THREE.Vector2(R * 1.24, 0.0));
    const g = new THREE.LatheGeometry(pts, 72);
    g.userData.base = (g.attributes.position.array as Float32Array).slice();
    return g;
  }, []);
  // the hem ripples
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const base = geo.userData.base as Float32Array;
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3];
    const y = base[i * 3 + 1];
    const z = base[i * 3 + 2];
    if (y < 0.32) {
      const k = Math.pow((0.32 - y) / 0.32, 2);
      const phi = Math.atan2(x, z);
      pos.setY(i, y + k * 0.075 * Math.sin(phi * 6 + t * 4.2));
      const r = 1 + k * 0.05 * Math.sin(phi * 6 + t * 4.2 + 1.3);
      pos.setX(i, x * r);
      pos.setZ(i, z * r);
    }
  }
  pos.needsUpdate = true;
  useEffect(() => () => geo.dispose(), [geo]);
  geo.computeVertexNormals();

  const transparent = fade < 0.999;
  const worried = 1 - mood;
  return (
    <group>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#F5FBFF" emissive={tint} emissiveIntensity={0.28} roughness={0.55} side={THREE.DoubleSide} transparent={transparent} opacity={fade} />
      </mesh>
      {/* eyes */}
      {[-0.13, 0.13].map((x) => (
        <group key={x} position={[x, 0.68 + mood * 0.01, 0.385]}>
          <mesh scale={[0.058, 0.08 * (1 - mood * 0.75), 0.03]}>
            <sphereGeometry args={[1, 20, 14]} />
            <meshStandardMaterial color="#14101C" roughness={0.2} transparent={transparent} opacity={fade} />
          </mesh>
          {mood < 0.5 ? (
            <mesh position={[0.018, 0.03, 0.026]}>
              <sphereGeometry args={[0.016, 10, 8]} />
              <meshBasicMaterial color="#ffffff" transparent={transparent} opacity={fade} />
            </mesh>
          ) : null}
        </group>
      ))}
      {/* worried brows */}
      {worried > 0.3
        ? [-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.13, 0.8, 0.37]} rotation={[0, 0, s * -0.35]}>
              <boxGeometry args={[0.09, 0.016, 0.01]} />
              <meshBasicMaterial color="#14101C" transparent={transparent} opacity={fade * worried} />
            </mesh>
          ))
        : null}
      {/* mouth: a small worried "o", or a smile */}
      {mood < 0.5 ? (
        <mesh position={[0, 0.54, 0.405]} scale={[0.04, 0.05, 0.02]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#14101C" transparent={transparent} opacity={fade} />
        </mesh>
      ) : (
        <mesh position={[0, 0.57, 0.405]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.065, 0.016, 8, 20, Math.PI]} />
          <meshBasicMaterial color="#14101C" transparent={transparent} opacity={fade} />
        </mesh>
      )}
      {/* blush */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.253, 0.57, 0.368]} rotation={[0, s * 0.6, 0]}>
          <circleGeometry args={[0.05, 20]} />
          <meshBasicMaterial color="#FF9EB5" transparent opacity={0.8 * fade} />
        </mesh>
      ))}
      {/* little hands; with a toothache, one holds the cheek */}
      <mesh position={[-0.44, 0.4, 0.04]} scale={[0.08, 0.12, 0.08]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#F5FBFF" emissive={tint} emissiveIntensity={0.28} roughness={0.55} transparent={transparent} opacity={fade} />
      </mesh>
      <mesh position={[0.43 - ache * 0.05, 0.4 + ache * 0.12, 0.04 + ache * 0.2]} scale={[0.075 - ache * 0.01, 0.11 - ache * 0.02, 0.075 - ache * 0.01]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#F5FBFF" emissive={tint} emissiveIntensity={0.28} roughness={0.55} transparent={transparent} opacity={fade} />
      </mesh>
      {ache > 0.01 ? (
        <group scale={ache}>
          <mesh position={[0, 0.66, 0]}>
            <torusGeometry args={[0.455, 0.045, 12, 48]} />
            <meshStandardMaterial color="#FFC9D6" roughness={0.8} transparent={transparent} opacity={fade} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.12, 1.16, 0]} rotation={[0, 0, s * -0.6]} scale={[0.13, 0.065, 0.05]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshStandardMaterial color="#FFC9D6" roughness={0.8} transparent={transparent} opacity={fade} />
            </mesh>
          ))}
        </group>
      ) : null}
    </group>
  );
}

/* --------------------------------------------------------------------- bat */

/** Count V.: a round bat with a Dracula collar and one chipped fang. */
export function Bat({ t, flap = 1, mood }: { t: number; flap?: number; mood: number }) {
  const wing = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0.12, 0.1);
    s.lineTo(0.5, 0.33);
    s.lineTo(0.98, 0.3);
    s.quadraticCurveTo(0.86, 0.12, 0.84, -0.02);
    s.quadraticCurveTo(0.7, 0.04, 0.6, -0.13);
    s.quadraticCurveTo(0.47, -0.03, 0.34, -0.12);
    s.quadraticCurveTo(0.26, -0.02, 0.12, -0.04);
    s.closePath();
    return new THREE.ShapeGeometry(s, 16);
  }, []);
  const a = 0.25 + Math.sin(t * 15) * 0.75 * flap;
  const dark = "#2B2340";
  return (
    <group>
      <mesh castShadow>
        <sphereGeometry args={[0.27, 32, 24]} />
        <meshStandardMaterial color={dark} roughness={0.55} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.13, 0.26, 0]} rotation={[0, 0, s * -0.35]} castShadow>
          <coneGeometry args={[0.075, 0.2, 16]} />
          <meshStandardMaterial color={dark} roughness={0.55} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.095, 0.06, 0.205]}>
          <mesh scale={[1, 1 - mood * 0.6, 1]}>
            <sphereGeometry args={[0.078, 20, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          <mesh position={[-s * 0.01, -0.01, 0.06]} scale={[1, 1 - mood * 0.6, 1]}>
            <sphereGeometry args={[0.04, 16, 12]} />
            <meshStandardMaterial color="#120E18" roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* fangs: the right one is chipped */}
      <mesh position={[-0.05, -0.1, 0.245]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.022, 0.075, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      <mesh position={[0.05, -0.083, 0.245]} rotation={[Math.PI, 0, 0.25]}>
        <cylinderGeometry args={[0.008, 0.022, 0.04, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      {/* collar */}
      <mesh position={[0, -0.14, -0.02]}>
        <cylinderGeometry args={[0.36, 0.24, 0.34, 32, 1, true, Math.PI / 2 + 0.25, Math.PI - 0.5]} />
        <meshStandardMaterial color="#141018" roughness={0.6} side={THREE.FrontSide} />
      </mesh>
      <mesh position={[0, -0.14, -0.02]}>
        <cylinderGeometry args={[0.355, 0.235, 0.34, 32, 1, true, Math.PI / 2 + 0.25, Math.PI - 0.5]} />
        <meshStandardMaterial color="#B0142E" roughness={0.45} side={THREE.BackSide} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} scale={[s, 1, 1]} position={[0, 0.02, -0.03]} rotation={[0, s * a, 0]}>
          <mesh geometry={wing} castShadow>
            <meshStandardMaterial color={dark} roughness={0.6} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ----------------------------------------------------------------- pumpkin */

export function Pumpkin({ glow }: { glow: number }) {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(0.55, 96, 64);
    const p = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const th = Math.atan2(v.z, v.x);
      const ridge = 0.9 + 0.1 * Math.pow(Math.abs(Math.cos(th * 5)), 0.5);
      const ny = v.y / 0.55;
      const dent = 1 - 0.12 * Math.pow(Math.abs(ny), 6);
      v.x *= ridge * dent;
      v.z *= ridge * dent;
      v.y *= 0.78 * (1 - 0.1 * Math.max(0, ny) ** 8);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const color = useCanvasTexture(1024, 512);
  const glowMap = useCanvasTexture(1024, 512);
  useMemo(() => {
    drawPumpkin(color.ctx, glowMap.ctx);
    color.texture.needsUpdate = true;
    glowMap.texture.needsUpdate = true;
  }, [color, glowMap]);
  return (
    <group>
      <mesh geometry={geo} position={[0, 0.43, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={color.texture} emissiveMap={glowMap.texture} emissive="#ffffff" emissiveIntensity={glow * 3.2} roughness={0.55} />
      </mesh>
      <mesh position={[0.02, 0.9, 0]} rotation={[0, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.04, 0.065, 0.2, 12]} />
        <meshStandardMaterial color="#4A5A2A" roughness={0.8} />
      </mesh>
      <pointLight position={[0, 0.45, 0.75]} color="#FF8A2A" intensity={glow * 2.2} distance={4.5} decay={1.6} />
    </group>
  );
}

/* ------------------------------------------------------------------- candy */

const CANDY = ["#FF6B3D", "#8B5CF6", "#34D399", "#F472B6", "#FBBF24"];

export function Candy({ i }: { i: number }) {
  const c = CANDY[i % CANDY.length];
  return (
    <group rotation={[0, i * 1.7, Math.PI / 2]}>
      <mesh castShadow position={[0, 0, 0]}>
        <capsuleGeometry args={[0.065, 0.08, 8, 16]} />
        <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={1} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, s * 0.15, 0]} rotation={[s > 0 ? Math.PI : 0, 0, 0]} castShadow>
          <coneGeometry args={[0.06, 0.08, 10]} />
          <meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------- the desk */

export function DeskClock({ minutes, glow }: { minutes: number; glow: number }) {
  const screen = useCanvasTexture(600, 300);
  drawClock(screen.ctx, minutes, glow);
  screen.texture.needsUpdate = true;
  return (
    <group>
      <RoundedBox args={[0.82, 0.46, 0.34]} radius={0.06} smoothness={4} position={[0, 0.23, 0]} castShadow>
        <meshStandardMaterial color="#2B2B33" roughness={0.4} metalness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.23, 0.172]}>
        <planeGeometry args={[0.72, 0.36]} />
        <meshBasicMaterial map={screen.texture} toneMapped={false} color={hot("#ffffff", 1.25)} />
      </mesh>
    </group>
  );
}

export function Counter() {
  const front = useCanvasTexture(1400, 440);
  useMemo(() => {
    drawCounter(front.ctx);
    front.texture.needsUpdate = true;
  }, [front]);
  return (
    <group>
      <RoundedBox args={[2.9, 0.92, 1.15]} radius={0.05} smoothness={4} position={[0, 0.46, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#E4D8C4" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.47, 0.577]} receiveShadow>
        <planeGeometry args={[2.86, 0.9]} />
        <meshStandardMaterial map={front.texture} roughness={0.6} />
      </mesh>
      <RoundedBox args={[3.06, 0.08, 1.3]} radius={0.03} smoothness={4} position={[0, 0.96, 0.02]} castShadow receiveShadow>
        <meshStandardMaterial color="#8A5634" roughness={0.45} />
      </RoundedBox>
    </group>
  );
}

/** The agenda on its easel; board centre 1.45 above the table. */
export function Board({ f, slots, morning }: { f: number; slots: Slot[]; morning: number }) {
  const tex = useCanvasTexture(BOARD_W, BOARD_H);
  drawBoard(tex.ctx, f, slots, morning);
  tex.texture.needsUpdate = true;
  const w = 1.56;
  const h = (w * BOARD_H) / BOARD_W;
  return (
    <group>
      <group position={[0, BOARD_CENTER_Y, 0]} rotation={[-0.06, 0, 0]}>
        <RoundedBox args={[w + 0.14, h + 0.14, 0.07]} radius={0.04} smoothness={4} castShadow>
          <meshStandardMaterial color="#3B2A1E" roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0, 0.037]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial map={tex.texture} emissiveMap={tex.texture} emissive="#ffffff" emissiveIntensity={0.85} roughness={0.5} />
        </mesh>
      </group>
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.8, -0.07]} rotation={[0.05, 0, 0]} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 1.6, 10]} />
          <meshStandardMaterial color="#3B2A1E" roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 0.9, -0.42]} rotation={[-0.42, 0, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 1.9, 10]} />
        <meshStandardMaterial color="#3B2A1E" roughness={0.6} />
      </mesh>
    </group>
  );
}
export const BOARD_CENTER_Y = 1.6;
export const BOARD_PANEL_W = 1.56;

/** Table top, back wall, the window with the sky, a garland and a neon tooth. */
export function Room({ dawn }: { dawn: number }) {
  const wood = useCanvasTexture(1024, 1024);
  const sky = useCanvasTexture(640, 560);
  const neon = useCanvasTexture(512, 512);
  useMemo(() => {
    drawWood(wood.ctx);
    wood.texture.wrapS = wood.texture.wrapT = THREE.RepeatWrapping;
    wood.texture.repeat.set(4, 4);
    wood.texture.needsUpdate = true;
    drawNeonTooth(neon.ctx);
    neon.texture.needsUpdate = true;
  }, [wood, neon]);
  drawSky(sky.ctx, dawn);
  sky.texture.needsUpdate = true;

  const bulbs = useMemo(() => {
    const out: { p: [number, number, number]; c: string }[] = [];
    const cols = [ORANGE, "#B26BFF", MINT, "#FFD166"];
    for (let i = 0; i < 26; i++) {
      const u = i / 25;
      const x = -7 + u * 14;
      const sag = Math.abs(((u * 3) % 1) - 0.5) * 2; // three swags
      out.push({ p: [x, 4.4 + sag * sag * 0.9 - 0.9, -6.8], c: cols[i % cols.length] });
    }
    return out;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial map={wood.texture} roughness={0.55} />
      </mesh>
      <mesh position={[0, 6, -7]} receiveShadow>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial color={new THREE.Color("#1A2236").lerp(new THREE.Color("#8C6A58"), dawn)} roughness={0.9} />
      </mesh>
      {/* window */}
      <group position={[-2.8, 3.9, -6.95]}>
        <mesh>
          <planeGeometry args={[2.7, 2.36]} />
          <meshBasicMaterial map={sky.texture} toneMapped={false} />
        </mesh>
        {[
          [0, 1.2, 2.9, 0.12],
          [0, -1.2, 2.9, 0.12],
          [-1.4, 0, 0.12, 2.5],
          [1.4, 0, 0.12, 2.5],
          [0, 0, 2.8, 0.06],
          [0, 0, 0.06, 2.4],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.04]}>
            <boxGeometry args={[w, h, 0.08]} />
            <meshStandardMaterial color="#2A2420" roughness={0.7} />
          </mesh>
        ))}
      </group>
      {/* garland */}
      {bulbs.map((b, i) => (
        <mesh key={i} position={b.p}>
          <sphereGeometry args={[0.07, 12, 10]} />
          <meshBasicMaterial color={hot(b.c, 3.2 * (1 - dawn * 0.5))} toneMapped={false} />
        </mesh>
      ))}
      {/* neon tooth sign */}
      <mesh position={[3.2, 3.5, -6.9]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshBasicMaterial map={neon.texture} color={hot(MINT, 2.6)} transparent toneMapped={false} />
      </mesh>
      {/* books and a mug far back, for depth */}
      {[
        [4.6, 0.12, -3.2, 1.4, 0.24, 1.0, "#7A2E2E"],
        [4.55, 0.36, -3.2, 1.3, 0.24, 0.95, "#2E4A6B"],
        [4.62, 0.58, -3.15, 1.2, 0.2, 0.9, "#C9A86A"],
      ].map(([x, y, z, w, h, d, c], i) => (
        <mesh key={i} position={[x as number, y as number, z as number]} rotation={[0, 0.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[w as number, h as number, d as number]} />
          <meshStandardMaterial color={c as string} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[-4.8, 0.45, -2.6]} castShadow>
        <cylinderGeometry args={[0.38, 0.34, 0.9, 32]} />
        <meshStandardMaterial color="#D7E3E0" roughness={0.35} />
      </mesh>
    </group>
  );
}

/** A glowing booking card on its way to the agenda. */
export function FlyCard({ glow }: { glow: number }) {
  return (
    <group>
      <RoundedBox args={[0.5, 0.3, 0.03]} radius={0.06} smoothness={4}>
        <meshBasicMaterial color={hot(MINT, 1.4 + glow * 1.6)} toneMapped={false} />
      </RoundedBox>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[0.32, 0.04]} />
        <meshBasicMaterial color="#0E141F" />
      </mesh>
      <mesh position={[-0.04, -0.07, 0.02]}>
        <planeGeometry args={[0.24, 0.03]} />
        <meshBasicMaterial color="#0E141F" />
      </mesh>
    </group>
  );
}
