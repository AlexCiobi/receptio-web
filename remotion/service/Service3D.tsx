// three.js objects are mutated on every frame by design; the render is a pure function of the frame.
/* eslint-disable react-hooks/immutability */
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useEffect, useState } from "react";
import * as THREE from "three";

import { BODY, HEADING } from "../theme";
import { DeskClock, FlyCard, Mascot, type MascotPose } from "../halloween/models";
import { MINT, ORANGE, type Slot } from "../halloween/textures";
import { BOARD_CENTER_Y, BOARD_H, LandlinePhone, MapPin, ROW_H, ROW_TOP, TodayBoard } from "../telefon/models";
import { Creeper, ServiceDesk, ServiceRoom } from "./models";

const mono = loadMono("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });
const MONO = mono.fontFamily;

export const SVC_FPS = 30;
export const SVC_DURATION = 660; // 22 s

/* ---------------------------------------------------------------- timeline */

// part 1: without Receptio (0 to 12 s)
const RINGS1 = [96, 150, 204]; // the phone rings three times, nobody answers
const RING_LEN = 38;
const ROLL = 250; // the pins leave
const CUT = 360; // 12 s: same frame, now with Receptio
// part 2: with Receptio (12 to 22 s)
const MASC_IN = 374;
const RINGS2 = [420, 484, 536];
const CARD_AT = [450, 506, 558]; // the pin turns into a booking card
const FLY = 24;
const LAND = CARD_AT.map((c) => c + FLY); // 474, 530, 582
const SIGN = 600;

/* ------------------------------------------------------------------- world */

type V3 = [number, number, number];
const P: V3 = [0.55, 1.0, 0.4]; // the phone
const CLOCK: V3 = [-0.4, 1.0, 0.38];
const M: V3 = [0.05, 1.0, -0.3]; // the mascot
const CREEPER: V3 = [-2.1, 0, 0.9];
const BOARD: V3 = [2.25, 0, -0.35];
const BOARD_ROT = -0.42;
const PIN_Y = 1.55;

const SLOTS: Slot[] = [
  { time: "14:00", who: "", what: "", at: 99999 },
  { time: "15:00", who: "", what: "", at: 99999 },
  { time: "16:00", who: "Client nou", what: "schimb de ulei", at: LAND[0] },
  { time: "17:00", who: "Client nou", what: "plăcuțe de frână", at: LAND[1] },
  { time: "18:00", who: "Client nou", what: "roți de iarnă", at: LAND[2] },
  { time: "19:00", who: "", what: "", at: 99999 },
];
const CARD_ROWS = [2, 3, 4];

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

type Key = { f: number; eye: V3; look: V3; focus: V3; fov: number };

const PHONE_FOCUS: V3 = [P[0], P[1] + 0.3, P[2]];
const KEYS: Key[] = [
  // opens low and wide on the workshop, then settles on the desk
  { f: 0, eye: [-0.9, 3.4, 10.2], look: [-0.3, 1.95, -1.0], focus: CLOCK, fov: 32 },
  { f: 70, eye: [-0.2, 3.0, 8.6], look: [0.1, 1.8, -0.3], focus: CLOCK, fov: 30 },
  { f: 100, eye: [0.3, 2.6, 7.0], look: [0.2, 1.65, 0.3], focus: PHONE_FOCUS, fov: 30 },
  { f: 244, eye: [0.3, 2.6, 7.0], look: [0.2, 1.65, 0.3], focus: PHONE_FOCUS, fov: 30 },
  { f: 330, eye: [0.35, 2.7, 7.8], look: [0.1, 1.55, -0.2], focus: PHONE_FOCUS, fov: 30 },
  { f: CUT - 1, eye: [0.35, 2.7, 7.8], look: [0.1, 1.55, -0.2], focus: PHONE_FOCUS, fov: 30 },
  { f: CUT, eye: [-0.9, 3.4, 10.2], look: [-0.3, 1.95, -1.0], focus: CLOCK, fov: 32 },
  { f: 418, eye: [0.45, 2.5, 7.6], look: [0.2, 1.5, -0.1], focus: PHONE_FOCUS, fov: 30 },
  { f: 450, eye: [1.2, 2.4, 9.6], look: [1.2, 1.4, 0], focus: [1.1, 1.5, 0.2], fov: 36 },
  { f: 590, eye: [1.2, 2.4, 9.4], look: [1.2, 1.4, 0], focus: rowWorld(3), fov: 36 },
  { f: SIGN - 2, eye: [1.2, 2.5, 7.6], look: [2.1, 1.55, -0.3], focus: rowWorld(3), fov: 30 },
  { f: SVC_DURATION, eye: [1.1, 2.7, 8.4], look: [2.0, 1.55, -0.3], focus: rowWorld(3), fov: 30 },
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
  const k = f <= a.f ? 0 : f >= b.f ? 1 : b.f - a.f <= 1 ? 1 : ease((f - a.f) / (b.f - a.f));
  const eye = lerp3(a.eye, b.eye, k);
  eye[0] += Math.sin(f / 47) * 0.04;
  eye[1] += Math.cos(f / 59) * 0.03;
  return { eye, look: lerp3(a.look, b.look, k), focus: lerp3(a.focus, b.focus, k), fov: a.fov + (b.fov - a.fov) * k };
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

/* ------------------------------------------------------------ state per frame */

/** 0..1 while the phone is ringing (shakes), per part. */
function ringing(f: number) {
  for (const r of RINGS1) if (f >= r && f < r + RING_LEN) return 1;
  for (const r of RINGS2) if (f >= r && f < r + 10) return 1;
  return 0;
}

/** How far the handset is lifted: only in part 2, the mascot answers. */
function handsetLift(f: number) {
  let lift = 0;
  RINGS2.forEach((r, i) => {
    lift = Math.max(lift, between(f, r + 10, r + 20) * (1 - between(f, CARD_AT[i] + 4, CARD_AT[i] + 16)));
  });
  return lift;
}

function mascotPose(f: number, fps: number): MascotPose {
  const talking = (a: number, b: number) => (f >= a && f < b ? 0.35 + 0.65 * Math.abs(Math.sin((f - a) * 0.5)) : 0);
  const talk = RINGS2.reduce((s, r, i) => s + talking(r + 20, CARD_AT[i] - 2), 0);
  const happyPulse = (a: number, len: number) => (f >= a && f < a + len ? Math.sin(((f - a) / len) * Math.PI) : 0);
  let happy = Math.max(...LAND.map((l) => happyPulse(l, 30)));
  if (f >= SIGN - 20) happy = Math.max(happy, Math.min(1, (f - SIGN + 20) / 10));
  const blink = [452, 520, 575].some((b) => f >= b && f < b + 5) ? 0.1 : 1;
  const pop = spring({ frame: f - MASC_IN, fps, config: { damping: 11, stiffness: 220 } });
  return {
    open: pop * blink,
    happy,
    talk,
    squash: f >= MASC_IN && f < MASC_IN + 24 ? 0.5 * Math.exp(-(f - MASC_IN) / 5) * Math.cos((f - MASC_IN) * 0.7) : 0,
    turn: 0.3 + between(f, SIGN - 30, SIGN) * 0.4,
    lean: Math.sin(f / 21) * 0.02,
    wave: f >= SIGN + 10 ? Math.min(1, (f - SIGN - 10) / 10) : 0,
    mic: talk > 0 ? 1 : 0,
    yawn: 0,
  };
}

/* ----------------------------------------------------------------- scene */

function Scene() {
  const f = useCurrentFrame();
  const [fxReady, setFxReady] = useState(false);
  const { fps } = useVideoConfig();
  const t = f / fps;
  const cam = camAt(f);
  const pose = mascotPose(f, fps);
  const mascotScale = f >= MASC_IN ? Math.min(1, spring({ frame: f - MASC_IN, fps, config: { damping: 12, stiffness: 180 } })) : 0;
  const hopY = f >= MASC_IN && f < MASC_IN + 14 ? Math.sin(((f - MASC_IN) / 14) * Math.PI) * 0.5 : 0;
  const lift = handsetLift(f);
  // the creeper rolls a little on its own, as if the mechanic had just pushed off
  const creeperRoll = Math.sin(t * 0.9) * 0.03;

  const day = "#E6EEF5";
  return (
    <>
      <Camera f={f} />
      <color attach="background" args={[0.9, 0.93, 0.96]} />
      <fog attach="fog" args={[day, 16, 44]} />
      <hemisphereLight args={["#F3F8FF", "#8F8A80", 2.2]} />
      <directionalLight position={[2, 5, 8]} intensity={1.4} color="#FFFFFF" />
      <directionalLight
        position={[-5, 7, 4]}
        intensity={2.4}
        color="#F4F8FF"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />

      <ServiceRoom />
      <ServiceDesk />
      <group position={CREEPER}>
        <Creeper roll={creeperRoll} />
      </group>
      <group position={CLOCK} rotation={[0, 0.3, 0]}>
        <DeskClock minutes={13 * 60 + 10} glow={0} />
      </group>
      <group position={BOARD} rotation={[0, BOARD_ROT, 0]}>
        <TodayBoard f={f} slots={SLOTS} title="SERVICE AUTO · AGENDA" />
      </group>
      <group position={P} rotation={[0, -0.25, 0]}>
        <LandlinePhone ring={ringing(f)} lift={lift} t={t} />
      </group>

      {f >= MASC_IN ? (
        <group position={[M[0], M[1] + hopY, M[2]]} scale={mascotScale}>
          <Mascot pose={pose} />
        </group>
      ) : null}

      {/* part 1: three missed calls, three pins that leave */}
      {RINGS1.map((r, i) => {
        if (f < r) return null;
        const appear = Math.min(1, spring({ frame: f - r, fps, config: { damping: 10, stiffness: 200 } }));
        const rollK = between(f, ROLL + i * 12, ROLL + i * 12 + 60);
        const start: V3 = [P[0] - 0.35 + i * 0.35, PIN_Y + Math.sin(t * 2 + i) * 0.04, P[2]];
        const end: V3 = [7, 1.1, 1.0];
        const p = lerp3(start, end, rollK * rollK);
        p[1] = start[1] + (1.1 - start[1]) * Math.min(1, rollK * 4) + Math.abs(Math.sin(rollK * Math.PI * 4)) * 0.25 * rollK;
        return (
          <group key={i} position={p} rotation={[0, 0, rollK * 9]} scale={appear}>
            <MapPin />
          </group>
        );
      })}

      {/* part 2: the pin turns into a booking */}
      {RINGS2.map((r, i) => {
        if (f < r || f > LAND[i] + 2) return null;
        const appear = Math.min(1, spring({ frame: f - r, fps, config: { damping: 10, stiffness: 200 } }));
        const k = between(f, CARD_AT[i], LAND[i]);
        const start: V3 = [P[0] + 0.55, 1.45, P[2] + 0.25];
        const to = rowWorld(CARD_ROWS[i]);
        const cp = lerp3(start, to, k);
        cp[1] += Math.sin(k * Math.PI) * 0.9;
        const pinScale = f < CARD_AT[i] ? appear : Math.max(0, 1 - (f - CARD_AT[i]) / 6);
        const cardScale = f < CARD_AT[i] ? 0 : interpolate(k, [0, 0.15, 0.85, 1], [0.2, 1, 1, 0.5]);
        return (
          <group key={i}>
            <group position={start} scale={pinScale}>
              <MapPin />
            </group>
            {cardScale > 0 ? (
              <group position={cp} rotation={[0, BOARD_ROT * k + (1 - k) * 0.3, Math.sin(k * Math.PI) * 0.5]} scale={cardScale}>
                <FlyCard glow={k} />
              </group>
            ) : null}
          </group>
        );
      })}

      <EffectComposer multisampling={0} ref={(c: unknown) => { if (c && !fxReady) setFxReady(true); }}>
        <DepthOfField target={cam.focus} worldFocusRange={2.2} bokehScale={2.4} />
        <Bloom luminanceThreshold={0.95} luminanceSmoothing={0.2} intensity={0.5} mipmapBlur radius={0.7} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <Vignette offset={0.3} darkness={0.35} />
      </EffectComposer>
      <FxFirstFrame ready={fxReady} />
    </>
  );
}

/** The composer sets itself up one commit after the canvas: hold the first frame until it exists. */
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

function Caption({ from, to, label, title, size = 96 }: { from: number; to: number; label?: string; title: string; size?: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from - 2 || f > to + 10) return null;
  const inn = spring({ frame: f - from, fps, config: { damping: 15, stiffness: 150 } });
  const out = interpolate(f, [to - 4, to + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 190, pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,24,0.7) 0%, rgba(10,14,24,0.34) 24%, rgba(10,14,24,0) 38%)", opacity: Math.min(1, inn * 1.5) * (1 - out) }} />
      {label ? <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 64, letterSpacing: 7, color: ORANGE, opacity: inn * (1 - out), textShadow: "0 2px 18px rgba(0,0,0,0.8)" }}>{label}</div> : null}
      <div
        style={{
          marginTop: 16,
          fontFamily: HEADING,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.02,
          color: "#FFF8EE",
          textAlign: "center",
          letterSpacing: -2,
          maxWidth: 940,
          transform: `translateY(${(1 - inn) * 50 - out * 30}px)`,
          opacity: Math.min(1, inn * 1.4) * (1 - out),
          textShadow: "0 6px 40px rgba(10,14,24,0.95)",
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
}

/** Receptio's reply, typed out above the mascot. */
function Bubble({ from, to, text }: { from: number; to: number; text: string }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f > to + 8) return null;
  const pop = spring({ frame: f - from, fps, config: { damping: 12, stiffness: 200 } });
  const out = interpolate(f, [to - 2, to + 8], [0, 1], clamp);
  const { x, y } = project(f, [M[0], M[1] + 1.55, M[2]]);
  const W = 760;
  const left = Math.min(1080 - 64 - W, Math.max(64, x - W / 2));
  const tail = Math.min(W - 70, Math.max(70, x - left));
  const typing = f - from < 10;
  const shown = Math.floor(Math.max(0, f - from - 10) * 2.2);
  return (
    <div style={{ position: "absolute", left, top: y, width: W, transform: `translateY(-100%) translateY(${-30 - (1 - pop) * 30}px) scale(${0.85 + pop * 0.15 - out * 0.1})`, transformOrigin: `${tail}px 100%`, opacity: Math.min(1, pop * 1.5) * (1 - out) }}>
      <div style={{ background: "rgba(14,20,31,0.94)", border: `3px solid ${MINT}`, borderRadius: 40, padding: "26px 36px 30px", boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${MINT}55` }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: MINT, marginBottom: 8 }}>RECEPTIO</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 46, lineHeight: 1.22, color: "#F4F1EA", minHeight: 56 }}>
          {typing ? (
            <span style={{ letterSpacing: 6 }}>{".".repeat(1 + (Math.floor((f - from) / 3) % 3))}</span>
          ) : (
            <>
              {text.slice(0, shown)}
              <span style={{ opacity: 0 }}>{text.slice(shown)}</span>
            </>
          )}
        </div>
      </div>
      <div style={{ position: "absolute", left: tail - 22, bottom: -24, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `26px solid ${MINT}` }} />
    </div>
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
      <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 50% 35%, rgba(24,30,44,0.9) 0%, rgba(8,11,18,0.97) 75%)", opacity: veil }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 220 }}>
        <div style={{ fontFamily: HEADING, fontWeight: 700, fontSize: 92, lineHeight: 1.04, letterSpacing: -2, color: "#FFF8EE", textAlign: "center", maxWidth: 940, opacity: a, transform: `translateY(${(1 - a) * 40}px)` }}>
          Clientul a sunat.
          <br />
          <span style={{ color: MINT }}>A primit programare.</span>
        </div>
        <Img src={staticFile("halloween/logo-dark.png")} style={{ marginTop: 56, width: 440, opacity: b, transform: `translateY(${(1 - b) * 30}px)` }} />
        <div style={{ marginTop: 40, fontFamily: BODY, fontWeight: 700, fontSize: 42, color: "#1A1208", background: ORANGE, padding: "20px 46px", borderRadius: 999, boxShadow: `0 18px 60px ${ORANGE}77`, opacity: c, transform: `scale(${0.85 + c * 0.15})` }}>
          Solicită un demo · receptio.ro
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------- sound */

function Sfx({ at, src, volume = 1, len, loop }: { at: number; src: string; volume?: number; len?: number; loop?: boolean }) {
  return (
    <Sequence from={at} durationInFrames={len} layout="none">
      <Audio src={staticFile(src)} loop={loop} volume={len ? (f) => volume * interpolate(f, [len - 6, len], [1, 0], clamp) : volume} />
    </Sequence>
  );
}

/**
 * Real recordings only (Freesound, CC0; credits in public/service/CREDITS.md and the other sound folders),
 * no music, no voice. The workshop ambience runs under the whole clip.
 */
function Sound() {
  return (
    <>
      {/* workshop ambience, whole clip */}
      {/* part 1: the clock ticks while nobody answers */}
      <Sfx at={8} src="halloween/tick.wav" volume={0.35} len={RINGS1[0] - 8} loop />
      {RINGS1.map((r) => (
        <Sfx key={r} at={r} src="social3d/ring.wav" volume={0.8} len={RING_LEN} />
      ))}
      {/* the phone buzzes against the desk, the pin pops up */}
      {RINGS1.map((r) => (
        <Sfx key={`v${r}`} at={r} src="social3d/vibrate.wav" volume={0.45} len={RING_LEN} />
      ))}
      {RINGS1.map((r) => (
        <Sfx key={`pp${r}`} at={r + 2} src="halloween/plop.wav" volume={0.5} />
      ))}
      {RINGS1.map((r, i) => (
        <Sfx key={`wr${r}`} at={ROLL + i * 12} src="halloween/whoosh2.wav" volume={0.22} />
      ))}
      <Sfx at={CUT - 2} src="halloween/blip.wav" volume={0.4} />
      {/* part 2 */}
      <Sfx at={MASC_IN} src="halloween/hop.wav" volume={0.6} />
      <Sfx at={MASC_IN + 4} src="halloween/sparkle.wav" volume={0.3} />
      {RINGS2.map((r) => (
        <Sfx key={r} at={r} src="social3d/ring.wav" volume={0.8} len={12} />
      ))}
      {RINGS2.map((r) => (
        <Sfx key={`p${r}`} at={r + 10} src="halloween/pop.wav" volume={0.5} />
      ))}
      {CARD_AT.map((c) => (
        <Sfx key={`w${c}`} at={c - 2} src="halloween/whoosh.wav" volume={0.5} />
      ))}
      {CARD_AT.map((c) => (
        <Sfx key={`s${c}`} at={c + 4} src="halloween/plop.wav" volume={0.4} />
      ))}
      {LAND.map((l, i) => (
        <Sfx key={`d${l}`} at={l} src={["halloween/ding4.wav", "halloween/ding7.wav", "halloween/ding9.wav"][i]} volume={0.5} />
      ))}
      {[452, 520, 575].map((b) => (
        <Sfx key={`k${b}`} at={b} src="halloween/wink.wav" volume={0.25} />
      ))}
      <Sfx at={SIGN + 6} src="social3d/sent.wav" volume={0.45} />
      <Sfx at={SIGN + 26} src="halloween/ding12.wav" volume={0.4} />
    </>
  );
}

export default function Service3D() {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, 10], [1, 0], clamp);
  const dip = f < CUT ? interpolate(f, [CUT - 16, CUT - 2], [0, 1], clamp) : interpolate(f, [CUT + 2, CUT + 16], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#0A0E18" }}>
      <ThreeCanvas flat width={width} height={height} shadows camera={{ fov: 30, position: [0, 2, 9], near: 0.1, far: 80 }} gl={{ antialias: false }}>
        <Scene />
      </ThreeCanvas>
      <Caption from={6} to={RINGS1[0] - 8} label="13:10" title="Toți sunt la masă." />
      <Caption from={RINGS1[0]} to={ROLL - 6} title="Mecanicul are mâinile în motor." size={88} />
      <Caption from={ROLL + 4} to={CUT - 14} title="Apelul pierdut nu mai sună a doua oară." size={84} />
      <Caption from={CUT + 12} to={RINGS2[0] - 4} title="Acum, cu Receptio." />
      <Bubble from={RINGS2[0] + 16} to={LAND[0] + 6} text="Vă programez azi la 16:00." />
      <SignOff />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fadeIn, dip), pointerEvents: "none" }} />
      <Sound />
    </AbsoluteFill>
  );
}
