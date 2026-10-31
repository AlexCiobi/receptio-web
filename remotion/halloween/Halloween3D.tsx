// three.js objects are mutated on every frame by design; the render is a pure function of the frame.
/* eslint-disable react-hooks/immutability */
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  getInputProps,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

import { BODY, HEADING } from "../theme";
import {
  BOARD_CENTER_Y,
  Bat,
  Board,
  Candy,
  Counter,
  DeskClock,
  FlyCard,
  Ghost,
  Mascot,
  Pumpkin,
  Room,
  WitchHat,
  type MascotPose,
} from "./models";
import { BOARD_H, MINT, ORANGE, ROW_H, ROW_TOP, type Slot } from "./textures";

const mono = loadMono("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });
const MONO = mono.fontFamily;

export const HW_FPS = 30;
const FX: string = (getInputProps() as { fx?: string }).fx ?? "all";

/* ---------------------------------------------------------------- timeline */

const GHOST_IN = 64; // a ghost drifts in out of the dark
const WAKE = 92; // the mascot wakes up
const GHOST_SAYS = 116;
const GHOST_REPLY = 190;
const CARD1 = 250; // the booking flies to the agenda
const SLOT1 = CARD1 + 26;
const BAT_IN = 290;
const BAT_SAYS = 326;
const BAT_REPLY = 396;
const CARD2 = 452;
const SLOT2 = CARD2 + 26;
const RUSH = 488; // the rest of the night, fast
const RUSH_CARDS = [526, 546, 566, 586, 604];
const DAWN = 626;
const MORNING = 700;
const SIGN = 798;
export const HW_DURATION = 888;

const FLY = 26; // frames a card takes to reach the board

/** The agenda; `at` is the frame its booking lands. */
const SLOTS: Slot[] = [
  { time: "09:00", who: "Fantomița Ana", what: "control", at: RUSH_CARDS[0] + FLY },
  { time: "10:00", who: "Fantoma Gigi", what: "durere de măsea", at: SLOT1 },
  { time: "11:30", who: "Fantoma Mișu", what: "detartraj", at: RUSH_CARDS[1] + FLY },
  { time: "13:00", who: "Doamna Strigoi", what: "albire", at: RUSH_CARDS[2] + FLY },
  { time: "15:00", who: "Familia Vârcolac", what: "control, 3 persoane", at: RUSH_CARDS[3] + FLY },
  { time: "17:30", who: "Mumia Ramses", what: "coroană dentară", at: RUSH_CARDS[4] + FLY },
  { time: "19:30", who: "Contele V.", what: "colț ciobit", at: SLOT2 },
];
/** Which row each card fills, in the order the cards fly. */
const CARD_ROWS: { at: number; row: number }[] = [
  { at: CARD1, row: 1 },
  { at: CARD2, row: 6 },
  ...RUSH_CARDS.map((at, i) => ({ at, row: [0, 2, 3, 4, 5][i] })),
];

/* ------------------------------------------------------------------- world */

type V3 = [number, number, number];

const M: V3 = [-0.25, 1.0, -0.05]; // mascot on the counter
const G: V3 = [0.62, 1.8, 1.25]; // where visitors float to talk
const G_WAIT: V3 = [-1.85, 2.0, -1.4]; // where the ghost waits afterwards
const B: V3 = [0.45, 2.35, 1.25];
const PUMPKIN: V3 = [-2.25, 0, 1.0];
const CLOCK: V3 = [-1.05, 1.0, 0.18];
const BOARD: V3 = [2.6, 0, -0.35];
const BOARD_ROT = -0.42;

const MASCOT_FACE: V3 = [M[0], M[1] + 0.72, M[2] + 0.3];
const MIC: V3 = [M[0] + 0.35, M[1] + 0.5, M[2] + 0.5];

/** World position of an agenda row. */
function rowWorld(row: number): V3 {
  const cy = ROW_TOP + row * ROW_H + (ROW_H - 16) / 2;
  const panelH = (1.56 * BOARD_H) / 820;
  const ly = BOARD_CENTER_Y + (0.5 - cy / BOARD_H) * panelH;
  return [BOARD[0] + 0.08 * Math.sin(BOARD_ROT), ly, BOARD[2] + 0.08 * Math.cos(BOARD_ROT)];
}

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const between = (f: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (f - a) / (b - a))));

/* ------------------------------------------------------------------ camera */

type Key = { f: number; eye: V3; look: V3; focus: V3; fov?: number };

const GHOST_FACE: V3 = [G[0], G[1] + 0.7, G[2]];
const BAT_FACE: V3 = [B[0], B[1] + 0.05, B[2]];
const BOARD_MID: V3 = [BOARD[0], 1.55, BOARD[2]];

const KEYS: Key[] = [
  { f: 0, eye: [0.4, 8.5, 18.5], look: [0.3, 0.9, 0], focus: MASCOT_FACE, fov: 30 },
  { f: GHOST_IN + 4, eye: [0.3, 3.6, 11.0], look: [0.1, 1.7, 0.3], focus: MASCOT_FACE },
  { f: GHOST_SAYS, eye: [0.8, 3.15, 9.8], look: [0.35, 2.05, 0.6], focus: GHOST_FACE },
  { f: GHOST_REPLY - 6, eye: [0.9, 3.1, 9.2], look: [0.35, 2.05, 0.6], focus: GHOST_FACE },
  { f: GHOST_REPLY + 14, eye: [-0.3, 2.75, 8.6], look: [0.1, 1.95, 0.4], focus: MASCOT_FACE },
  { f: CARD1 + 2, eye: [-0.4, 2.7, 8.2], look: [0.1, 1.92, 0.4], focus: MASCOT_FACE },
  { f: SLOT1 + 2, eye: [1.25, 2.5, 7.6], look: [2.4, 1.55, -0.3], focus: rowWorld(1) },
  { f: BAT_IN + 8, eye: [1.15, 2.55, 7.8], look: [2.3, 1.6, -0.3], focus: rowWorld(1) },
  { f: BAT_SAYS - 4, eye: [0.8, 3.3, 9.8], look: [0.3, 2.2, 0.6], focus: BAT_FACE },
  { f: BAT_REPLY - 6, eye: [0.9, 3.25, 9.2], look: [0.3, 2.2, 0.6], focus: BAT_FACE },
  { f: BAT_REPLY + 14, eye: [-0.3, 2.75, 8.6], look: [0.1, 1.95, 0.4], focus: MASCOT_FACE },
  { f: CARD2 + 2, eye: [-0.4, 2.7, 8.2], look: [0.1, 1.92, 0.4], focus: MASCOT_FACE },
  { f: SLOT2 + 2, eye: [1.25, 2.4, 7.6], look: [2.4, 1.5, -0.3], focus: rowWorld(6) },
  { f: RUSH + 22, eye: [2.0, 4.0, 12.4], look: [1.5, 1.7, 0.4], focus: [0.8, 1.8, 0.9] },
  { f: DAWN - 4, eye: [1.7, 3.8, 11.8], look: [1.4, 1.7, 0.3], focus: [0.8, 1.8, 0.7] },
  { f: DAWN + 44, eye: [-2.6, 7.4, 12.6], look: [-0.4, 1.2, -0.8], focus: MASCOT_FACE, fov: 32 },
  { f: MORNING + 4, eye: [-1.0, 3.0, 8.4], look: [-0.5, 1.75, 0.2], focus: MASCOT_FACE, fov: 30 },
  { f: MORNING + 72, eye: [-0.6, 2.8, 7.6], look: [-0.6, 1.6, 0.4], focus: MASCOT_FACE },
  { f: SIGN - 4, eye: [1.25, 2.5, 7.6], look: [2.4, 1.55, -0.3], focus: BOARD_MID },
  { f: HW_DURATION, eye: [1.1, 2.7, 8.4], look: [2.3, 1.55, -0.3], focus: BOARD_MID },
];

function camAt(f: number) {
  let a = KEYS[0];
  let b = KEYS[KEYS.length - 1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (f >= KEYS[i].f && f <= KEYS[i + 1].f) {
      a = KEYS[i];
      b = KEYS[i + 1];
      break;
    }
  }
  const k = f <= a.f ? 0 : f >= b.f ? 1 : ease((f - a.f) / (b.f - a.f));
  const fovA = a.fov ?? fovAt(a.f);
  const fovB = b.fov ?? fovAt(b.f);
  const eye = lerp3(a.eye, b.eye, k);
  // a slow handheld drift
  eye[0] += Math.sin(f / 47) * 0.05;
  eye[1] += Math.cos(f / 59) * 0.035;
  return { eye, look: lerp3(a.look, b.look, k), focus: lerp3(a.focus, b.focus, k), fov: fovA + (fovB - fovA) * k };
}

/** The last fov set at or before a keyframe. */
function fovAt(f: number) {
  let fov = 30;
  for (const k of KEYS) {
    if (k.f > f) break;
    if (k.fov) fov = k.fov;
  }
  return fov;
}

const projCam = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.1, 100);
/** Where a world point lands on the 1080x1920 frame. */
function project(f: number, p: V3) {
  const c = camAt(f);
  projCam.fov = c.fov;
  projCam.updateProjectionMatrix();
  projCam.position.set(...c.eye);
  projCam.lookAt(...c.look);
  projCam.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(projCam);
  return { x: ((v.x + 1) / 2) * 1080, y: ((1 - v.y) / 2) * 1920 };
}

function Camera({ f }: { f: number }) {
  const { camera } = useThree();
  const c = camAt(f);
  const cam = camera as THREE.PerspectiveCamera;
  cam.fov = c.fov;
  cam.updateProjectionMatrix();
  cam.position.set(...c.eye);
  cam.lookAt(...c.look);
  return null;
}

/* ------------------------------------------------------------- characters */

function mascotPose(f: number, fps: number): MascotPose {
  const awake = spring({ frame: f - WAKE, fps, config: { damping: 11, stiffness: 220 } });
  const blink = [150, 268, 372, 520, 668, 760].some((b) => f >= b && f < b + 5) ? 0.1 : 1;
  const breathe = f < WAKE ? Math.sin(f / 13) * 0.12 : 0;

  // the wake-up hop: crouch, jump, land
  let squash = breathe;
  if (f >= WAKE - 8 && f < WAKE) squash = interpolate(f, [WAKE - 8, WAKE], [0, 0.7]);
  else if (f >= WAKE && f < WAKE + 14) squash = interpolate(f, [WAKE, WAKE + 4, WAKE + 14], [-0.6, -0.3, 0]);
  else if (f >= WAKE + 14 && f < WAKE + 30) squash = 0.55 * Math.exp(-(f - WAKE - 14) / 5) * Math.cos((f - WAKE - 14) * 0.7);

  const talking = (a: number, b: number) => (f >= a && f < b ? 0.35 + 0.65 * Math.abs(Math.sin((f - a) * 0.5)) : 0);
  const talk = talking(GHOST_REPLY + 12, GHOST_REPLY + 50) + talking(BAT_REPLY + 12, BAT_REPLY + 48) + RUSH_CARDS.reduce((s, c) => s + talking(c - 12, c - 2), 0);
  const mic = Math.min(1, talk > 0 ? 1 : 0) + (f >= GHOST_REPLY && f < CARD1 ? 0.5 : 0) + (f >= BAT_REPLY && f < CARD2 ? 0.5 : 0);

  const happyPulse = (a: number, len: number) => (f >= a && f < a + len ? Math.sin(((f - a) / len) * Math.PI) : 0);
  let happy = Math.max(happyPulse(CARD1, 40), happyPulse(CARD2, 40), happyPulse(RUSH_CARDS[4], 60));
  if (f >= MORNING + 58) happy = Math.min(1, (f - MORNING - 58) / 8);

  // looks toward whoever is talking
  let turn = 0.05;
  if (f >= GHOST_IN + 30) turn = interpolate(f, [GHOST_IN + 30, GHOST_IN + 46], [0.05, 0.5], clamp);
  if (f >= CARD1) turn = interpolate(f, [CARD1, CARD1 + 16], [0.5, 0.75], clamp);
  if (f >= BAT_IN + 12) turn = interpolate(f, [BAT_IN + 12, BAT_IN + 28], [0.75, 0.5], clamp);
  if (f >= CARD2) turn = interpolate(f, [CARD2, CARD2 + 16], [0.5, 0.75], clamp);
  if (f >= RUSH) turn = interpolate(f, [RUSH, RUSH + 20], [0.75, 0.45], clamp);
  if (f >= DAWN) turn = interpolate(f, [DAWN, DAWN + 30], [0.45, 0.15], clamp);

  const yawn = f >= MORNING + 4 && f < MORNING + 36 ? Math.sin(((f - MORNING - 4) / 32) * Math.PI) : 0;
  const wave = f >= MORNING + 58 ? Math.min(1, (f - MORNING - 58) / 10) : happyPulse(CARD1 - 2, 30) * 0.6 + happyPulse(CARD2 - 2, 30) * 0.6;

  return {
    open: f < WAKE ? 0 : awake * blink * (1 - yawn * 0.85),
    happy,
    talk,
    squash: squash + yawn * -0.25,
    turn,
    lean: f < WAKE ? Math.sin(f / 26) * 0.04 : Math.sin(f / 21) * 0.02,
    wave,
    mic: Math.min(1, mic),
    yawn,
  };
}

/** Height of the hop above the counter. */
function mascotHop(f: number) {
  if (f >= WAKE && f < WAKE + 14) return Math.sin(((f - WAKE) / 14) * Math.PI) * 0.55;
  const tiny = (a: number) => (f >= a && f < a + 10 ? Math.sin(((f - a) / 10) * Math.PI) * 0.15 : 0);
  return tiny(SLOT1 - 4) + tiny(SLOT2 - 4) + RUSH_CARDS.reduce((s, c) => s + tiny(c + FLY - 4), 0) + tiny(MORNING + 60);
}

function ghostState(f: number) {
  const t = f / HW_FPS;
  const enter = between(f, GHOST_IN, GHOST_IN + 46);
  const start: V3 = [-3.8, 3.0, -4.8];
  let p = lerp3(start, G, enter);
  // a little swoop on the way in
  p[1] += Math.sin(enter * Math.PI) * 0.6;
  const leave = between(f, CARD2 - 150, CARD2 - 110);
  p = lerp3(p, G_WAIT, leave);
  p[1] += Math.sin(t * 2.4) * 0.06;
  const mood = f >= CARD1 + 4 ? Math.min(1, (f - CARD1 - 4) / 6) : 0;
  const fade = 1 - between(f, DAWN + 10, DAWN + 50);
  const rotY = enter < 1 ? 0.9 - enter * 1.45 : leave > 0 ? -0.55 + leave * 0.9 : -0.55 + Math.sin(t * 1.3) * 0.08;
  return { p: [p[0], p[1] + between(f, DAWN + 10, DAWN + 50) * 1.4, p[2]] as V3, mood, fade, rotY, t };
}

function batState(f: number) {
  const t = f / HW_FPS;
  const enter = between(f, BAT_IN, BAT_IN + 34);
  const start: V3 = [4.6, 3.6, 2.6];
  let p = lerp3(start, B, enter);
  p[1] += Math.sin(enter * Math.PI) * 0.35;
  const exit = between(f, SLOT2 + 6, SLOT2 + 50);
  p = lerp3(p, [-2.9, 4.6, -6.0], exit);
  p[1] += Math.sin(t * 5.2) * 0.07;
  const mood = f >= CARD2 + 4 ? Math.min(1, (f - CARD2 - 4) / 6) : 0;
  return { p, mood, t, rotY: enter < 1 ? -1.2 + enter * 0.75 : exit > 0 ? -0.45 - exit * 2.2 : -0.45, show: f >= BAT_IN && exit < 1 };
}

/** The three small ghosts that queue during the rush. */
function queueState(f: number, i: number) {
  const t = f / HW_FPS + i * 1.7;
  const spots: V3[] = [
    [G[0] - 0.05, G[1] - 0.15, G[2]],
    [1.75, 1.35, 1.95],
    [2.55, 1.2, 2.7],
  ];
  const myTurn = RUSH_CARDS[[0, 1, 3][i]];
  const enter = between(f, RUSH + i * 8, RUSH + 34 + i * 8);
  // queue position advances as those in front leave
  const ahead = [0, 1, 3].slice(0, i).filter((c) => f >= RUSH_CARDS[c] + 6).length;
  let slot = i - ahead;
  const prevTurn = i > 0 ? RUSH_CARDS[[0, 1, 3][i - 1]] + 6 : 0;
  const moveK = i > 0 ? between(f, prevTurn, prevTurn + 14) : 1;
  let p: V3;
  if (ahead > 0) p = lerp3(spots[slot + 1] ?? spots[slot], spots[slot], moveK);
  else p = spots[slot];
  p = lerp3([4.8, 1.8, 3.6], p, enter);
  const leave = between(f, myTurn + 4, myTurn + 34);
  p = lerp3(p, [-1.2 + i * 0.9, 4.2, -3.5], leave);
  p[1] += Math.sin(t * 2.6) * 0.05;
  const mood = f >= myTurn ? 1 : 0;
  slot = Math.max(0, slot);
  return { p, mood, t, show: f >= RUSH && leave < 1, fade: 1 - leave };
}

/* ----------------------------------------------------------------- scene */

const MOTES = (() => {
  let seed = 5;
  const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 70 }, () => ({ p: [-3.5 + r() * 8, 0.4 + r() * 4, -3 + r() * 9] as V3, s: 0.012 + r() * 0.02, ph: r() * 6.28 }));
})();

/** Dust drifting through the lamp light; out of focus it turns into soft bokeh. */
function Motes({ t, dawn }: { t: number; dawn: number }) {
  const mesh = useMemo(() => new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), MOTES.length), []);
  const m = new THREE.Matrix4();
  MOTES.forEach((d, i) => {
    const x = d.p[0] + Math.sin(t * 0.3 + d.ph) * 0.25;
    const y = d.p[1] + Math.sin(t * 0.21 + d.ph * 2) * 0.2 + ((t * 0.04 + d.ph) % 1) * 0.3;
    const z = d.p[2] + Math.cos(t * 0.25 + d.ph) * 0.25;
    const tw = 0.6 + 0.4 * Math.sin(t * 2.1 + d.ph * 3);
    m.makeScale(d.s * tw, d.s * tw, d.s * tw).setPosition(x, y, z);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  (mesh.material as THREE.MeshBasicMaterial).color.set("#FFD9A6").multiplyScalar(1.6 + dawn * 0.8);
  return <primitive object={mesh} />;
}

function Scene() {
  const f = useCurrentFrame();
  const [fxReady, setFxReady] = useState(false);
  const { fps } = useVideoConfig();
  const t = f / fps;
  const dawn = between(f, DAWN, DAWN + 70);
  const cam = camAt(f);
  const pose = mascotPose(f, fps);
  const hop = mascotHop(f);
  const ghost = ghostState(f);
  const bat = batState(f);
  const night = 1427 + f / 110;
  const minutes = night + between(f, DAWN, DAWN + 64) * (1920 - night);
  const pumpkinGlow = (1 - dawn * 0.85) * (0.92 + 0.08 * Math.sin(t * 9) * Math.sin(t * 5.3));

  // the hat comes off in the morning and lands on the clock
  const toss = between(f, MORNING + 34, MORNING + 58);
  const onHead: V3 = [M[0] + 0.04, M[1] + hop + 1.22 * (1 - pose.squash * 0.11), M[2]];
  const onClock: V3 = [CLOCK[0], CLOCK[1] + 0.475, CLOCK[2]];
  const hatP = lerp3(onHead, onClock, toss);
  hatP[1] += Math.sin(toss * Math.PI) * 1.1;

  const bg = new THREE.Color("#0A1120").lerp(new THREE.Color("#6A4E44"), dawn);
  const sky = new THREE.Color("#3A4F86").lerp(new THREE.Color("#FFE0BE"), dawn);
  const ground = new THREE.Color("#1A120C").lerp(new THREE.Color("#5A3A28"), dawn);
  return (
    <>
      <Camera f={f} />
      <color attach="background" args={[bg.r, bg.g, bg.b]} />
      <fog attach="fog" args={[bg, 12, 34]} />

      <hemisphereLight args={[sky, ground, 0.55 + dawn * 1.3]} />
      <directionalLight position={[2, 4, 8]} intensity={dawn * 1.3} color="#FFE6CC" />
      <directionalLight position={[-6, 7, -6]} intensity={1.6 * (1 - dawn)} color="#A9C2FF" />
      <spotLight
        position={[3.6, 6.8, 4.2]}
        angle={0.55}
        penumbra={0.85}
        intensity={90 * (1 - dawn * 0.55)}
        decay={1.6}
        distance={20}
        color="#FFC48A"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-5, 5, -7]}
        intensity={dawn * 4.2}
        color="#FFB070"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />

      <Room dawn={dawn} />
      <Motes t={t} dawn={dawn} />
      <Counter />
      <group position={CLOCK} rotation={[0, 0.38, 0]}>
        <DeskClock minutes={minutes} glow={between(f, DAWN, DAWN + 64)} />
      </group>
      <group position={PUMPKIN} rotation={[0, 0.25, 0]}>
        <Pumpkin glow={pumpkinGlow} />
      </group>
      <group position={BOARD} rotation={[0, BOARD_ROT, 0]}>
        <Board f={f} slots={SLOTS} morning={between(f, MORNING + 20, MORNING + 50)} />
      </group>
      {[
        [-1.1, 0.07, 1.7],
        [-0.55, 0.07, 2.1],
        [0.35, 0.07, 1.85],
        [1.25, 0.07, 1.55],
        [-1.6, 0.07, 2.4],
        [0.9, 0.07, 2.6],
        [-0.2, 1.07, 0.42],
        [0.6, 1.07, 0.35],
      ].map((p, i) => (
        <group key={i} position={p as V3}>
          <Candy i={i} />
        </group>
      ))}

      <group position={[M[0], M[1] + hop, M[2]]}>
        <Mascot pose={pose} />
      </group>
      <group position={hatP} rotation={[Math.sin(toss * Math.PI) * 0.5, pose.turn * (1 - toss) + toss * (0.38 + Math.PI * 2), -0.14 * (1 - toss) + pose.lean * (1 - toss)]} scale={0.82}>
        <WitchHat />
      </group>

      {ghost.fade > 0.01 && f >= GHOST_IN ? (
        <group position={ghost.p} rotation={[0, ghost.rotY, Math.sin(ghost.t * 1.7) * 0.06]}>
          <Ghost t={ghost.t} mood={ghost.mood} ache={1} fade={ghost.fade} />
          <pointLight position={[0, 0.7, 0.6]} color={MINT} intensity={1.1 * ghost.fade} distance={3} decay={1.6} />
        </group>
      ) : null}

      {bat.show ? (
        <group position={bat.p} rotation={[0, bat.rotY, Math.sin(bat.t * 3) * 0.08]}>
          <Bat t={bat.t} mood={bat.mood} />
        </group>
      ) : null}

      {[0, 1, 2].map((i) => {
        const q = queueState(f, i);
        if (!q.show) return null;
        const fade = Math.min(q.fade, 1 - between(f, DAWN + 10, DAWN + 50));
        return (
          <group key={i} position={q.p} rotation={[0, -0.6, 0]} scale={0.62}>
            <Ghost t={q.t} mood={q.mood} fade={fade} tint={["#9FFFE8", "#C9B6FF", "#FFD9A8"][i]} />
          </group>
        );
      })}

      {CARD_ROWS.map(({ at, row }, i) => {
        if (f < at || f > at + FLY + 2) return null;
        const k = between(f, at, at + FLY);
        const to = rowWorld(row);
        const p = lerp3(MIC, to, k);
        p[1] += Math.sin(k * Math.PI) * 0.9;
        const s = interpolate(k, [0, 0.15, 0.85, 1], [0.2, 1, 1, 0.5]);
        return (
          <group key={i} position={p} rotation={[0, BOARD_ROT * k + (1 - k) * 0.3, Math.sin(k * Math.PI) * 0.5]} scale={s}>
            <FlyCard glow={k} />
          </group>
        );
      })}

      {/* the dawn: a ring of light runs over the table */}
      {f >= DAWN + 4 && f < DAWN + 46 ? (
        <mesh position={[M[0], 1.03, M[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={interpolate(f, [DAWN + 4, DAWN + 46], [0.2, 9])}>
          <torusGeometry args={[1, 0.012, 8, 96]} />
          <meshBasicMaterial color={new THREE.Color("#FFD9A0").multiplyScalar(4)} toneMapped={false} transparent opacity={interpolate(f, [DAWN + 4, DAWN + 14, DAWN + 46], [0, 1, 0])} />
        </mesh>
      ) : null}

      {FX !== "none" ? (
        <EffectComposer multisampling={FX.includes("ms") ? 4 : 0} ref={(c: unknown) => { if (c && !fxReady) setFxReady(true); }}>
          {FX.includes("dof") || FX === "all" ? <DepthOfField target={cam.focus} worldFocusRange={1.4} bokehScale={f >= SIGN ? 3 + between(f, SIGN, SIGN + 30) * 6 : 3.2} /> : <></>}
          {FX.includes("bloom") || FX === "all" ? <Bloom luminanceThreshold={0.92} luminanceSmoothing={0.2} intensity={0.85} mipmapBlur radius={0.72} /> : <></>}
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <Vignette offset={0.28} darkness={0.62} />
        </EffectComposer>
      ) : null}
      <FxFirstFrame ready={fxReady || FX === "none"} />
    </>
  );
}

/**
 * The effect composer sets itself up one commit after the canvas, so the
 * first frame a tab renders would come out blank: hold that frame until the
 * composer exists, then draw it.
 */
function FxFirstFrame({ ready }: { ready: boolean }) {
  const { advance } = useThree();
  const [handle] = useState(() => delayRender("effect composer"));
  useEffect(() => {
    if (!ready) return;
    advance(performance.now());
    continueRender(handle);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ---------------------------------------------------------------- overlays */

function Caption({ from, to, label, title, sub, subColor = MINT }: { from: number; to: number; label: string; title: string; sub?: string; subColor?: string }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from - 2 || f > to + 10) return null;
  const inn = spring({ frame: f - from, fps, config: { damping: 15, stiffness: 150 } });
  const out = interpolate(f, [to - 4, to + 8], [0, 1], clamp);
  const subIn = spring({ frame: f - from - 10, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 190, pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,6,12,0.62) 0%, rgba(4,6,12,0.35) 22%, rgba(4,6,12,0) 34%)", opacity: Math.min(1, inn * 1.5) * (1 - out) }} />
      <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 7, color: ORANGE, opacity: inn * (1 - out), textShadow: "0 2px 18px rgba(0,0,0,0.8)" }}>{label}</div>
      <div
        style={{
          marginTop: 16,
          fontFamily: HEADING,
          fontWeight: 700,
          fontSize: 96,
          lineHeight: 1.02,
          color: "#FFF8EE",
          textAlign: "center",
          letterSpacing: -2,
          maxWidth: 940,
          transform: `translateY(${(1 - inn) * 50 - out * 30}px)`,
          opacity: Math.min(1, inn * 1.4) * (1 - out),
          textShadow: "0 6px 40px rgba(4,8,18,0.95)",
        }}
      >
        {title}
      </div>
      {sub ? (
        <div style={{ marginTop: 18, fontFamily: BODY, fontWeight: 500, fontSize: 46, color: subColor, textAlign: "center", maxWidth: 900, opacity: subIn * (1 - out), transform: `translateY(${(1 - subIn) * 24}px)`, textShadow: "0 4px 30px rgba(4,8,18,0.95)" }}>
          {sub}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}

/**
 * A speech bubble pinned above whoever is talking. Receptio's replies type out
 * after a moment of "...".
 */
function Bubble({ from, to, who, text, anchor, reply }: { from: number; to: number; who: string; text: string; anchor: (f: number) => V3; reply?: boolean }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f > to + 8) return null;
  const pop = spring({ frame: f - from, fps, config: { damping: 12, stiffness: 200 } });
  const out = interpolate(f, [to - 2, to + 8], [0, 1], clamp);
  const { x, y } = project(f, anchor(f));
  const W = 760;
  const left = Math.min(1080 - 64 - W, Math.max(64, x - W / 2));
  const tail = Math.min(W - 70, Math.max(70, x - left));
  const typing = reply && f - from < 14;
  const shown = reply ? Math.floor(Math.max(0, f - from - 14) * 2.6) : text.length;
  const bg = reply ? "rgba(14,20,31,0.94)" : "rgba(255,251,245,0.97)";
  const fg = reply ? "#F4F1EA" : "#1A1622";
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: y,
        width: W,
        transform: `translateY(-100%) translateY(${-40 - (1 - pop) * 30}px) scale(${0.85 + pop * 0.15 - out * 0.1})`,
        transformOrigin: `${tail}px 100%`,
        opacity: Math.min(1, pop * 1.5) * (1 - out),
      }}
    >
      <div
        style={{
          background: bg,
          border: reply ? `3px solid ${MINT}` : "none",
          borderRadius: 40,
          padding: "26px 36px 30px",
          boxShadow: reply ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${MINT}55` : "0 20px 60px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: reply ? MINT : "#C2410C", marginBottom: 8 }}>{who.toUpperCase()}</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 46, lineHeight: 1.22, color: fg, minHeight: 56 }}>
          {typing ? (
            <span style={{ letterSpacing: 6 }}>{".".repeat(1 + (Math.floor((f - from) / 4) % 3))}</span>
          ) : (
            <>
              {text.slice(0, shown)}
              <span style={{ opacity: 0 }}>{text.slice(shown)}</span>
            </>
          )}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: tail - 22,
          bottom: -24,
          width: 0,
          height: 0,
          borderLeft: "22px solid transparent",
          borderRight: "22px solid transparent",
          borderTop: `26px solid ${reply ? MINT : bg}`,
        }}
      />
    </div>
  );
}

/** "z z z" over the sleeping mascot. */
function Snore() {
  const f = useCurrentFrame();
  if (f > WAKE + 4) return null;
  const out = interpolate(f, [WAKE - 6, WAKE + 2], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[0, 1, 2, 3].map((i) => {
        const k = ((f + i * 22) % 88) / 88;
        const { x, y } = project(f, [M[0] + 0.45 + k * 0.5, M[1] + 1.55 + k * 1.0, M[2]]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontFamily: HEADING,
              fontWeight: 700,
              fontSize: 40 + k * 40,
              color: "#E8F0FF",
              opacity: Math.sin(k * Math.PI) * out * 0.9,
              transform: `rotate(${-12 + k * 20}deg)`,
              textShadow: "0 0 20px rgba(160,200,255,0.6)",
            }}
          >
            z
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function SignOff() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < SIGN - 4) return null;
  const veil = interpolate(f, [SIGN - 4, SIGN + 16], [0, 1], clamp);
  const a = spring({ frame: f - SIGN - 6, fps, config: { damping: 15 } });
  const b = spring({ frame: f - SIGN - 16, fps, config: { damping: 15 } });
  const c = spring({ frame: f - SIGN - 26, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 50% 35%, rgba(30,22,14,0.88) 0%, rgba(6,9,16,0.97) 75%)", opacity: veil }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 220 }}>
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 7, color: ORANGE, opacity: a }}>TURA DE NOAPTE · 24/7</div>
        <div style={{ marginTop: 22, fontFamily: HEADING, fontWeight: 700, fontSize: 92, lineHeight: 1.02, letterSpacing: -2, color: "#FFF8EE", textAlign: "center", maxWidth: 940, opacity: a, transform: `translateY(${(1 - a) * 40}px)` }}>
          Clienții scriu și noaptea.
          <br />
          <span style={{ color: MINT }}>Receptio răspunde.</span>
        </div>
        <Img src={staticFile("halloween/logo-dark.png")} style={{ marginTop: 56, width: 440, opacity: b, transform: `translateY(${(1 - b) * 30}px)` }} />
        <div
          style={{
            marginTop: 40,
            fontFamily: BODY,
            fontWeight: 700,
            fontSize: 42,
            color: "#1A1208",
            background: ORANGE,
            padding: "20px 46px",
            borderRadius: 999,
            boxShadow: `0 18px 60px ${ORANGE}77`,
            opacity: c,
            transform: `scale(${0.85 + c * 0.15})`,
          }}
        >
          Solicită un demo · receptio.ro
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------- sound */

/** One sound effect at a frame. */
function Sfx({ at, name, volume = 1, trimAfter }: { at: number; name: string; volume?: number; trimAfter?: number }) {
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(`halloween/${name}.wav`)} volume={volume} trimAfter={trimAfter} />
    </Sequence>
  );
}

/**
 * Real recordings only (Freesound, CC0; see public/halloween/CREDITS.md), no
 * music: Alexandru adds a trending track in the app.
 */
function Sound() {
  const dings = ["ding0", "ding2", "ding4", "ding5", "ding7"];
  return (
    <>
      <Audio
        src={staticFile("halloween/night.wav")}
        volume={(f) => interpolate(f, [0, 12, DAWN + 10, DAWN + 50], [0, 0.42, 0.42, 0], clamp)}
      />
      <Sfx at={4} name="owl" volume={0.75} />
      <Audio src={staticFile("halloween/tick.wav")} trimAfter={GHOST_IN + 6} volume={(f) => interpolate(f, [0, 6, GHOST_IN - 8, GHOST_IN + 4], [0, 0.55, 0.55, 0], clamp)} />

      <Sfx at={GHOST_IN - 4} name="ghost" volume={0.32} />
      <Sfx at={WAKE - 6} name="wake" volume={0.55} />
      <Sfx at={WAKE} name="hop" volume={0.55} />
      <Sfx at={GHOST_SAYS} name="pop" volume={0.75} />
      <Sfx at={GHOST_REPLY + 2} name="blip" volume={0.45} />
      <Sfx at={GHOST_REPLY + 16} name="sent" volume={0.65} />
      <Sfx at={CARD1 - 2} name="whoosh" volume={0.6} />
      <Sfx at={SLOT1} name="ding4" volume={0.5} />

      <Sfx at={BAT_IN - 2} name="batwings" volume={0.75} />
      <Sfx at={BAT_IN + 28} name="squeak" volume={0.5} />
      <Sfx at={BAT_SAYS} name="pop" volume={0.75} />
      <Sfx at={BAT_REPLY + 2} name="blip" volume={0.45} />
      <Sfx at={BAT_REPLY + 16} name="sent" volume={0.65} />
      <Sfx at={CARD2 - 2} name="whoosh" volume={0.6} />
      <Sfx at={CARD2 + 6} name="squeak" volume={0.45} />
      <Sfx at={SLOT2} name="ding7" volume={0.5} />
      <Sfx at={SLOT2 + 8} name="batwings" volume={0.5} />

      <Sfx at={RUSH} name="ghosts" volume={0.22} />
      {RUSH_CARDS.map((at) => (
        <Sfx key={`w${at}`} at={at - 2} name="whoosh2" volume={0.28} />
      ))}
      {RUSH_CARDS.map((at, i) => (
        <Sfx key={`d${at}`} at={at + FLY} name={dings[i]} volume={0.42} />
      ))}

      <Sfx at={DAWN} name="sparkle" volume={0.8} />
      <Sequence from={DAWN + 2} durationInFrames={62} layout="none">
        <Audio src={staticFile("halloween/tick.wav")} playbackRate={3} volume={(f) => interpolate(f, [0, 6, 50, 62], [0, 0.4, 0.4, 0], clamp)} />
      </Sequence>
      <Sequence from={DAWN + 36} layout="none">
        <Audio src={staticFile("halloween/birds.wav")} volume={(f) => interpolate(f, [0, 30, 220, 250], [0, 0.55, 0.55, 0.2], clamp)} />
      </Sequence>
      <Sfx at={MORNING - 6} name="rooster" volume={0.42} />
      <Sfx at={MORNING + 4} name="yawn" volume={0.6} />
      <Sfx at={MORNING + 34} name="whoosh" volume={0.5} />
      <Sfx at={MORNING + 57} name="plop" volume={0.6} />
      <Sfx at={MORNING + 60} name="hop" volume={0.45} />
      <Sfx at={MORNING + 62} name="wink" volume={0.45} />

      <Sfx at={SIGN - 4} name="whoosh2" volume={0.5} />
      <Sfx at={SIGN + 14} name="wink" volume={0.4} />
      <Sfx at={SIGN + 26} name="ding12" volume={0.35} />
    </>
  );
}

export default function Halloween3D() {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, 14], [1, 0], clamp);
  const ghostHead = (fr: number): V3 => {
    const g = ghostState(fr);
    return [g.p[0], g.p[1] + 1.15, g.p[2]];
  };
  const batHead = (fr: number): V3 => {
    const b = batState(fr);
    return [b.p[0], b.p[1] + 0.45, b.p[2]];
  };
  const mascotHead = (fr: number): V3 => [M[0], M[1] + 1.45 + mascotHop(fr), M[2]];
  return (
    <AbsoluteFill style={{ background: "#060910" }}>
      <ThreeCanvas flat width={width} height={height} shadows camera={{ fov: 30, position: [0, 2, 9], near: 0.1, far: 80 }} gl={{ antialias: false }}>
        <Scene />
      </ThreeCanvas>

      <Snore />
      <Caption from={8} to={GHOST_IN + 20} label="NOAPTEA DE HALLOWEEN · 23:47" title="Clinica e închisă." sub="Recepția, nu." />
      <Bubble from={GHOST_SAYS} to={GHOST_REPLY - 2} who="Fantoma Gigi" text="Am mâncat prea multe bomboane. Mă doare o măsea!" anchor={ghostHead} />
      <Bubble from={GHOST_REPLY + 2} to={CARD1 + 8} who="Receptio" text="Vai! Vă programez mâine la 10:00, la dr. Ionescu." anchor={mascotHead} reply />
      <Bubble from={BAT_SAYS} to={BAT_REPLY - 2} who="Contele V." text="Mi s-a ciobit un colț. Aveți loc după apus?" anchor={batHead} />
      <Bubble from={BAT_REPLY + 2} to={CARD2 + 8} who="Receptio" text="Sigur! Mâine la 19:30, pe întuneric." anchor={mascotHead} reply />
      <Caption from={RUSH + 10} to={DAWN - 4} label="TOATĂ NOAPTEA" title="Fiecare mesaj primește răspuns." />
      <Caption from={MORNING + 8} to={SIGN - 8} label="08:00 · DIMINEAȚA" title="Agenda e plină." sub="Iar tu ai dormit." subColor="#FFE7C2" />
      <SignOff />
      <AbsoluteFill style={{ background: "#000", opacity: fadeIn, pointerEvents: "none" }} />
      <Sound />
    </AbsoluteFill>
  );
}
