import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {
  Cloche,
  Comb,
  Cross,
  Fork,
  Gear,
  Mirror,
  SalonMirror,
  Scissors,
  Tooth,
  Tyre,
  WineGlass,
  Wrench,
} from "../../src/components/hero/VerticalProps";
import { Caption } from "../social3d/Social3D";
import { Phone, useCanvasTexture } from "../social3d/models";
import { SCREEN_H, SCREEN_W } from "../social3d/screens";
import { BODY, BRAND, BRAND_LIGHT, GREEN, HEADING, INK_DEEP, SIGNAL, TEXT } from "../theme";
import { drawBooked, drawRinging, drawTalk, type Biz } from "./screens";

export const IND_FPS = 30;

const BIZ: (Biz & { voiceFrames: number; sub: string; pos: [number, number, number] })[] = [
  {
    key: "clinica",
    time: "13:10",
    name: "Clinica DentPlus",
    label: "Clinică dentară",
    sub: "13:10. Recepția e în pauza de masă.",
    accent: "#5eead4",
    caller: "Maria Pop",
    ask: "Mă doare o măsea. Aveți ceva azi?",
    reply: "Da, avem liber azi la 17:30, cu dr. Ionescu. Vă programez?",
    booked: ["Azi, 17:30", "Urgență · dr. Ionescu"],
    voiceFrames: 168,
    pos: [-2.9, 2.7, 0],
  },
  {
    key: "salon",
    time: "20:45",
    name: "Salon Velvet",
    label: "Salon",
    sub: "20:45. Salonul e închis.",
    accent: "#f472b6",
    caller: "Ioana Matei",
    ask: "Aveți liber sâmbătă la tuns și vopsit?",
    reply: "Sâmbătă la 11:00 e liber la Andreea. Vă trec în agendă?",
    booked: ["Sâmbătă, 11:00", "Tuns și vopsit · Andreea"],
    voiceFrames: 111,
    pos: [2.9, 2.7, 0],
  },
  {
    key: "restaurant",
    time: "19:30",
    name: "Bistro La Fereastră",
    label: "Restaurant",
    sub: "19:30. Toți ospătarii sunt ocupați.",
    accent: "#f0a04b",
    caller: "Radu Stan",
    ask: "O masă pentru patru, vineri seara?",
    reply: "Sigur! Vineri la 20:00 aveți masă pentru 4 persoane. Pe ce nume?",
    booked: ["Vineri, 20:00", "Masă pentru 4 persoane"],
    voiceFrames: 146,
    pos: [-2.9, -4.7, 0],
  },
  {
    key: "service",
    time: "07:50",
    name: "AutoTehnic Service",
    label: "Service auto",
    sub: "07:50. Atelierul încă n-a deschis.",
    accent: "#fb923c",
    caller: "Andrei Dinu",
    ask: "Vreau revizia la un Golf 7. Când puteți?",
    reply: "Joi la 9:00 dimineața avem loc pentru revizie. Vă programez?",
    booked: ["Joi, 09:00", "Revizie · Golf 7"],
    voiceFrames: 115,
    pos: [2.9, -4.7, 0],
  },
];

const HOOK = 84;
const ASK = 8; // after a segment starts, the caller's words appear
const REPLY = 24; // and Receptio starts to answer
const TAIL = 18; // the booking holds before the camera moves on

/** Frame where each business's turn starts, its reply, its booking and its end. */
const TIMES = (() => {
  let at = HOOK;
  return BIZ.map((b) => {
    const start = at;
    const reply = start + REPLY;
    const booked = reply + b.voiceFrames + 4;
    const end = booked + TAIL;
    at = end;
    return { start, ask: start + ASK, reply, booked, end };
  });
})();

const END = TIMES[TIMES.length - 1].end;
const SIGN = END + 66;
export const IND_DURATION = SIGN + 84;

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const GRID_CENTER: [number, number, number] = [0, -1.0, 0];

type CamKey = [number, [number, number, number], [number, number, number]];

/** Camera: whole grid, then each phone in turn, then the grid again. */
function cameraKeys(): CamKey[] {
  const wide: [number, number, number] = [GRID_CENTER[0], 0.9, 36];
  const wideLook: [number, number, number] = [GRID_CENTER[0], 0.9, 0];
  const keys: CamKey[] = [[0, wide, wideLook]];
  keys.push([HOOK - 14, [wide[0], wide[1], 34], wideLook]);
  TIMES.forEach((t, i) => {
    const [x, y] = BIZ[i].pos;
    const eye: [number, number, number] = [x + (x > 0 ? -0.6 : 0.6), y + 0.6, 14.5];
    const look: [number, number, number] = [x, y + 1.0, 0];
    keys.push([t.start + 16, eye, look]);
    keys.push([t.end - 4, [eye[0] * 0.98, eye[1], 14.0], look]);
  });
  keys.push([END + 26, [wide[0], wide[1] + 0.6, 37], [wideLook[0], wideLook[1] + 0.2, 0]]);
  keys.push([IND_DURATION, [wide[0], wide[1] + 0.6, 38.5], [wideLook[0], wideLook[1] + 0.2, 0]]);
  return keys;
}
const CAM = cameraKeys();

function camAt(f: number) {
  if (f <= CAM[0][0]) return { eye: CAM[0][1], look: CAM[0][2] };
  for (let i = 0; i < CAM.length - 1; i++) {
    const [f0, e0, l0] = CAM[i];
    const [f1, e1, l1] = CAM[i + 1];
    if (f <= f1) {
      const k = ease((f - f0) / (f1 - f0));
      const m = (a: number[], b: number[]) => a.map((v, j) => v + (b[j] - v) * k) as [number, number, number];
      return { eye: m(e0, e1), look: m(l0, l1) };
    }
  }
  const last = CAM[CAM.length - 1];
  return { eye: last[1], look: last[2] };
}

function Camera({ f }: { f: number }) {
  const { camera } = useThree();
  const { eye, look } = camAt(f);
  camera.position.set(eye[0] + Math.sin(f / 50) * 0.15, eye[1] + Math.cos(f / 63) * 0.1, eye[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
}

function propsFor(key: string, accent: string) {
  switch (key) {
    case "clinica":
      return [<Tooth key="a" accent={accent} />, <Cross key="b" accent={accent} />, <Mirror key="c" accent={accent} />];
    case "salon":
      return [<Scissors key="a" accent={accent} />, <SalonMirror key="b" accent={accent} />, <Comb key="c" />];
    case "restaurant":
      return [<Cloche key="a" accent={accent} />, <WineGlass key="b" accent={accent} />, <Fork key="c" />];
    default:
      return [<Gear key="a" accent={accent} />, <Tyre key="b" />, <Wrench key="c" accent={accent} />];
  }
}

const SLOTS: { p: [number, number, number]; s: number }[] = [
  { p: [-1.45, 1.55, 0.6], s: 0.52 },
  { p: [1.5, 0.25, 0.5], s: 0.55 },
  { p: [-1.3, -1.5, -0.3], s: 0.48 },
];

function Station({ i, f }: { i: number; f: number }) {
  const b = BIZ[i];
  const tm = TIMES[i];
  const t = f / IND_FPS;
  const screen = useCanvasTexture(SCREEN_W, SCREEN_H);
  if (f < tm.start) drawRinging(screen.ctx, t + i * 0.3, b);
  else if (f < tm.booked) drawTalk(screen.ctx, t, b, tm.ask / IND_FPS, tm.reply / IND_FPS);
  else drawBooked(screen.ctx, t, b, tm.booked / IND_FPS);
  screen.texture.needsUpdate = true;

  const ringing = f < tm.start;
  const buzz = ringing && (f + i * 9) % 30 < 16 ? Math.sin(f * 2.9 + i) * 0.03 : 0;
  const [x, y, z] = b.pos;
  const pop = f >= tm.booked ? spring({ frame: f - tm.booked, fps: IND_FPS, config: { damping: 9, stiffness: 180 } }) : 0;
  const props = propsFor(b.key, b.accent);

  return (
    <group position={[x, y + Math.sin(t * 1.2 + i) * 0.06, z]}>
      <group rotation={[-0.06, (x > 0 ? -1 : 1) * 0.1, buzz * 1.5]} position={[buzz, 0, 0]} scale={0.95 + pop * 0.04}>
        <Phone texture={screen.texture} />
      </group>
      {props.map((node, k) => {
        const slot = SLOTS[k];
        const spinT = t + k * 4.2 + i * 1.3;
        return (
          <group
            key={k}
            position={[slot.p[0] + Math.sin(spinT * 0.6) * 0.1, slot.p[1] + Math.cos(spinT * 0.5) * 0.14, slot.p[2]]}
            rotation={[(0.06 + k * 0.02) * spinT * 6, (0.11 - k * 0.03) * spinT * 6, 0.03 * spinT * 6]}
            scale={slot.s}
          >
            {node}
          </group>
        );
      })}
      <pointLight position={[1.5, 1, 3]} intensity={6} color={b.accent} distance={7} />
    </group>
  );
}

function Scene() {
  const f = useCurrentFrame();
  return (
    <>
      <Camera f={f} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 7, 9]} intensity={2.4} color="#f1e9ff" />
      <directionalLight position={[-6, -2, 5]} intensity={0.8} color={SIGNAL} />
      <directionalLight position={[-3, 2, -6]} intensity={1.4} color="#c4b5fd" />
      {BIZ.map((_, i) => (
        <Station key={i} i={i} f={f} />
      ))}
      {Array.from({ length: 40 }, (_, i) => {
        const x = Math.sin(i * 12.9898) * 9;
        const y = ((Math.cos(i * 78.233) * 9 + (f / IND_FPS) * (0.1 + (i % 5) * 0.03)) % 16) - 9;
        const z = -3 - (i % 7) * 0.8;
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.03 + (i % 3) * 0.015, 8, 8]} />
            <meshBasicMaterial color={i % 4 === 0 ? SIGNAL : BRAND_LIGHT} transparent opacity={0.4} />
          </mesh>
        );
      })}
    </>
  );
}

function SignOff() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < SIGN) return null;
  const a = spring({ frame: f - SIGN, fps, config: { damping: 15 } });
  const b = spring({ frame: f - SIGN - 12, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 170, pointerEvents: "none" }}>
      <Img src={staticFile("industries/logo-dark.png")} style={{ width: 500, opacity: a, transform: `translateY(${(1 - a) * 40}px)` }} />
      <div style={{ marginTop: 22, fontFamily: HEADING, fontWeight: 700, fontSize: 62, color: TEXT, textAlign: "center", lineHeight: 1.08, maxWidth: 900, opacity: a, textShadow: "0 6px 40px rgba(12,6,40,0.9)" }}>
        Recepționerul AI care răspunde non-stop
      </div>
      <div
        style={{
          marginTop: 32,
          fontFamily: BODY,
          fontWeight: 500,
          fontSize: 44,
          color: TEXT,
          background: BRAND,
          padding: "20px 46px",
          borderRadius: 999,
          boxShadow: `0 18px 60px ${BRAND}88`,
          opacity: b,
          transform: `scale(${0.85 + b * 0.15})`,
        }}
      >
        Solicită un demo · receptio.ro
      </div>
    </AbsoluteFill>
  );
}

function Sound() {
  return (
    <>
      <Audio
        src={staticFile("industries/ring.wav")}
        trimAfter={HOOK + 4}
        volume={(f) => interpolate(f, [0, 6, HOOK - 14, HOOK + 2], [0, 0.8, 0.8, 0], { extrapolateRight: "clamp" })}
      />
      {[0, 28, 56].map((at) => (
        <Sequence key={at} from={at} durationInFrames={30} layout="none">
          <Audio src={staticFile("industries/vibrate.wav")} volume={0.6} />
        </Sequence>
      ))}
      {TIMES.map((t, i) => (
        <Sequence key={`w${i}`} from={t.start - 6} layout="none">
          <Audio src={staticFile("industries/whoosh.wav")} volume={0.45} />
        </Sequence>
      ))}
      {TIMES.map((t, i) => (
        <Sequence key={`p${i}`} from={t.ask} layout="none">
          <Audio src={staticFile("industries/pop.wav")} volume={0.6} />
        </Sequence>
      ))}
      {TIMES.map((t, i) => (
        <Sequence key={`v${i}`} from={t.reply} layout="none">
          <Audio src={staticFile(`industries/${BIZ[i].key}.wav`)} volume={1} />
        </Sequence>
      ))}
      {TIMES.map((t, i) => (
        <Sequence key={`s${i}`} from={t.booked} layout="none">
          <Audio src={staticFile("industries/sent.wav")} volume={0.6} />
        </Sequence>
      ))}
      <Sequence from={END - 4} layout="none">
        <Audio src={staticFile("industries/whoosh.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={SIGN} layout="none">
        <Audio src={staticFile("industries/whoosh2.wav")} volume={0.55} />
      </Sequence>
    </>
  );
}

export default function Industries3D() {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK_DEEP }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 55% at 50% 55%, ${BRAND}55, transparent 70%)` }} />
      {BIZ.map((b, i) => (
        <AbsoluteFill
          key={b.key}
          style={{
            background: `radial-gradient(ellipse 70% 45% at 50% 62%, ${b.accent}38, transparent 70%)`,
            opacity: interpolate(f, [TIMES[i].start, TIMES[i].start + 16, TIMES[i].end - 8, TIMES[i].end + 8], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      ))}
      <ThreeCanvas linear width={width} height={height} camera={{ fov: 30, position: [0, 0.3, 32], near: 0.1, far: 120 }} gl={{ antialias: true }}>
        <Scene />
      </ThreeCanvas>

      <Caption from={6} to={HOOK - 4} title="Clienții tăi sună." sub="La orice oră. Uneori, toți deodată." />
      {BIZ.map((b, i) => (
        <Caption key={b.key} from={TIMES[i].start + 6} to={TIMES[i].end - 6} title={b.label} sub={b.sub} accent={b.accent} />
      ))}
      <Caption from={END + 4} to={SIGN - 4} title="Fiecare apel, preluat." sub="Fiecare client, programat." accent={GREEN} />
      <SignOff />
      <Sound />
    </AbsoluteFill>
  );
}
