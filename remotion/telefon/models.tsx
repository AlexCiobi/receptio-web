// three.js objects are mutated on every frame by design; the render is a pure function of the frame.
/* eslint-disable react-hooks/immutability */
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import { useCanvasTexture } from "../social3d/models";
import { BOARD_CENTER_Y } from "../halloween/models";
import { BOARD_H, BOARD_W, MINT, ORANGE, ROW_H, ROW_TOP, type Slot } from "../halloween/textures";

export { BOARD_CENTER_Y };

/* ------------------------------------------------------------- landline phone */

/**
 * A desk telephone with a handset. `ring` shakes it (0..1), `lift` raises the
 * handset towards `liftTo` (local coordinates, 0..1 along the way).
 */
export function LandlinePhone({ ring, lift, t }: { ring: number; lift: number; t: number }) {
  const shake = ring * Math.sin(t * 58);
  const hop = ring * Math.max(0, Math.sin(t * 58 + 1)) * 0.012;
  const handsetPos: [number, number, number] = [0.2 * lift, 0.2 + 0.5 * lift + hop, 0.1 * lift];
  const handsetRot: [number, number, number] = [0, 0, 1.2 * lift + shake * 0.02];
  return (
    <group rotation={[0, 0, shake * 0.012]}>
      {/* base */}
      <RoundedBox args={[0.84, 0.2, 0.62]} radius={0.07} smoothness={4} position={[0, 0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#B9302A" roughness={0.35} />
      </RoundedBox>
      {/* dial */}
      <mesh position={[0, 0.215, 0.12]} rotation={[0.15, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.03, 40]} />
        <meshStandardMaterial color="#EDE6DA" roughness={0.45} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[Math.cos(i * 0.62 + 0.4) * 0.14, 0.237, 0.12 + Math.sin(i * 0.62 + 0.4) * 0.14]} rotation={[0.15, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.012, 16]} />
          <meshStandardMaterial color="#1E1A1A" roughness={0.5} />
        </mesh>
      ))}
      {/* cradle prongs */}
      {[-0.36, 0.36].map((x) => (
        <mesh key={x} position={[x, 0.27, -0.12]} castShadow>
          <boxGeometry args={[0.14, 0.16, 0.2]} />
          <meshStandardMaterial color="#8E241F" roughness={0.4} />
        </mesh>
      ))}
      {/* handset */}
      <group position={handsetPos} rotation={handsetRot}>
        <group position={[0, 0.26, -0.12]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <capsuleGeometry args={[0.065, 0.78, 8, 16]} />
            <meshStandardMaterial color="#C73A33" roughness={0.3} />
          </mesh>
          {[-0.42, 0.42].map((x) => (
            <mesh key={x} position={[x, -0.06, 0]} castShadow>
              <sphereGeometry args={[0.14, 20, 14]} />
              <meshStandardMaterial color="#C73A33" roughness={0.3} />
            </mesh>
          ))}
        </group>
      </group>
      {/* coiled cord */}
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0.5 + i * 0.045, 0.06 + Math.sin(i * 1.4) * 0.015, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.035, 0.012, 6, 14]} />
          <meshStandardMaterial color="#2A2424" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ map pin */

/** A map pin, the patient who called. Origin at the tip. */
export function MapPin({ glow = 1 }: { glow?: number }) {
  const c = new THREE.Color(ORANGE).multiplyScalar(1 + glow * 0.5);
  return (
    <group>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.13, 0.4, 28]} />
        <meshStandardMaterial color="#E5322D" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <sphereGeometry args={[0.2, 28, 20]} />
        <meshStandardMaterial color="#E5322D" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.41, 0.15]}>
        <circleGeometry args={[0.075, 24]} />
        <meshBasicMaterial color="#FFF3E0" />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------- empty chair */

/** A reception chair with nobody in it; origin on the floor under the seat. */
export function EmptyChair({ swing = 0 }: { swing?: number }) {
  return (
    <group rotation={[0, 0.35 + swing, 0]}>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.44, 0.44, 0.1, 32]} />
        <meshStandardMaterial color="#2F3A4F" roughness={0.7} />
      </mesh>
      <RoundedBox args={[0.8, 0.9, 0.1]} radius={0.05} smoothness={4} position={[0, 1.4, -0.4]} rotation={[-0.08, 0, 0]} castShadow>
        <meshStandardMaterial color="#2F3A4F" roughness={0.7} />
      </RoundedBox>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.7, 12]} />
        <meshStandardMaterial color="#555" metalness={0.6} roughness={0.35} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i / 5) * Math.PI * 2, 0]}>
          <mesh position={[0.3, 0.08, 0]} castShadow>
            <boxGeometry args={[0.6, 0.05, 0.07]} />
            <meshStandardMaterial color="#555" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0.58, 0.04, 0]}>
            <sphereGeometry args={[0.05, 10, 8]} />
            <meshStandardMaterial color="#222" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------- today board */

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Same board as the Halloween clip, but for today ("Agenda de azi"). */
function drawTodayBoard(ctx: CanvasRenderingContext2D, f: number, slots: Slot[], title: string) {
  const g = ctx.createLinearGradient(0, 0, 0, BOARD_H);
  g.addColorStop(0, "#17202F");
  g.addColorStop(1, "#0E141F");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BOARD_W, BOARD_H);
  ctx.textBaseline = "middle";
  ctx.fillStyle = ORANGE;
  ctx.font = "500 30px 'JetBrains Mono', monospace";
  ctx.fillText(title, 56, 70);
  ctx.fillStyle = "#F4F1EA";
  ctx.font = "700 64px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Agenda de azi", 54, 140);

  const booked = slots.filter((s) => f >= s.at).length;
  slots.forEach((s, i) => {
    const y = ROW_TOP + i * ROW_H;
    const on = f >= s.at;
    const fresh = on ? Math.max(0, 1 - (f - s.at) / 26) : 0;
    rr(ctx, 40, y, BOARD_W - 80, ROW_H - 16, 22);
    if (on) {
      ctx.fillStyle = `rgba(125,249,217,${0.13 + fresh * 0.5})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(125,249,217,${0.45 + fresh * 0.55})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = "rgba(244,241,234,0.18)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const cy = y + (ROW_H - 16) / 2;
    ctx.fillStyle = on ? "#F4F1EA" : "rgba(244,241,234,0.35)";
    ctx.font = "500 34px 'JetBrains Mono', monospace";
    ctx.fillText(s.time, 70, cy);
    if (on) {
      ctx.font = "700 34px 'DM Sans', sans-serif";
      ctx.fillStyle = "#F4F1EA";
      ctx.fillText(s.who, 210, cy - 16);
      ctx.font = "400 27px 'DM Sans', sans-serif";
      ctx.fillStyle = "rgba(244,241,234,0.7)";
      ctx.fillText(s.what, 210, cy + 21);
      ctx.beginPath();
      ctx.arc(BOARD_W - 96, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = MINT;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(BOARD_W - 107, cy + 1);
      ctx.lineTo(BOARD_W - 99, cy + 9);
      ctx.lineTo(BOARD_W - 84, cy - 8);
      ctx.strokeStyle = "#0E141F";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    } else {
      ctx.font = "400 30px 'DM Sans', sans-serif";
      ctx.fillText("liber", 210, cy);
    }
  });

  const y = ROW_TOP + slots.length * ROW_H + 18;
  ctx.fillStyle = "rgba(255,138,42,0.2)";
  rr(ctx, 40, y, BOARD_W - 80, 92, 46);
  ctx.fill();
  ctx.fillStyle = "#F4F1EA";
  ctx.font = "700 38px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(booked === 0 ? "Nicio programare nouă" : `${booked} programări noi`, BOARD_W / 2, y + 47);
  ctx.textAlign = "left";
}

export function TodayBoard({ f, slots, title = "CLINICA DENTPLUS" }: { f: number; slots: Slot[]; title?: string }) {
  const tex = useCanvasTexture(BOARD_W, BOARD_H);
  drawTodayBoard(tex.ctx, f, slots, title);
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

export { ROW_H, ROW_TOP, BOARD_H };
