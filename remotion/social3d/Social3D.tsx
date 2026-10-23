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

import { BODY, BRAND, BRAND_LIGHT, GREEN, HEADING, INK_DEEP, SIGNAL, TEXT } from "../theme";
import { Card, Headset, Phone, useCanvasTexture, useImages } from "./models";
import {
  CARD_H,
  CARD_W,
  SCREEN_H,
  SCREEN_W,
  drawCall,
  drawDiary,
  drawImage,
  drawIncoming,
  type Booking,
  type Line,
} from "./screens";

export const SOCIAL_FPS = 30;
export const SOCIAL_DURATION = 645; // 21.5 s

/** The story, in frames. */
const AT = {
  pickup: 96, // Receptio answers
  question: 240, // the caller asks for a slot
  answer: 352, // she gives it
  channels: 392, // phone, WhatsApp, site chat: all of it lands in the diary
  end: 540, // sign-off
};

const LINES: Line[] = [
  { side: "ai", text: "Bună seara! Ați sunat la Clinica DentPlus. Cu ce vă pot ajuta?", at: (AT.pickup + 8) / SOCIAL_FPS },
  { side: "user", text: "Bună seara! Aveți loc mâine pentru o consultație?", at: (AT.question + 4) / SOCIAL_FPS },
  { side: "ai", text: "Da, mâine la 11:30, cu dr. Ionescu. Vă programez?", at: (AT.answer + 6) / SOCIAL_FPS },
];

const BOOKINGS: Booking[] = [
  { time: "10:00", name: "Ana Popescu", what: "Albire", via: "Chat pe site", at: 420 / SOCIAL_FPS },
  { time: "11:30", name: "Ioana Marin", what: "Consultație", via: "Telefon, 21:40", at: 470 / SOCIAL_FPS },
  { time: "15:30", name: "Elena Radu", what: "Detartraj", via: "WhatsApp", at: 500 / SOCIAL_FPS },
];

type V3 = [number, number, number];
type Pose = { p: V3; r: V3; s: number };
type Key = [number, Pose];

const ease = Easing.bezier(0.65, 0, 0.35, 1);

/** Where something is at `f`, eased between its keyframes. */
function poseAt(f: number, keys: Key[]): Pose {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, a] = keys[i];
    const [f1, b] = keys[i + 1];
    if (f <= f1) {
      const k = ease((f - f0) / (f1 - f0));
      const mix = (x: number, y: number) => x + (y - x) * k;
      return {
        p: [mix(a.p[0], b.p[0]), mix(a.p[1], b.p[1]), mix(a.p[2], b.p[2])],
        r: [mix(a.r[0], b.r[0]), mix(a.r[1], b.r[1]), mix(a.r[2], b.r[2])],
        s: mix(a.s, b.s),
      };
    }
  }
  return keys[keys.length - 1][1];
}

const P = (p: V3, r: V3 = [0, 0, 0], s = 1): Pose => ({ p, r, s });

const PHONE: Key[] = [
  [0, P([0, -0.3, 0], [-0.12, 0.18, 0], 1.05)],
  [AT.pickup - 6, P([0, -0.3, 0], [-0.12, -0.12, 0], 1.05)],
  [AT.pickup + 24, P([0, -1.25, 0.3], [-0.08, 0.1, 0], 0.9)],
  [AT.question, P([0, -1.3, 0.3], [-0.06, -0.08, 0], 0.9)],
  [AT.question + 40, P([0, -2.0, -1.8], [-0.1, 0.2, 0], 0.78)],
  [AT.channels - 30, P([0, -2.0, -1.8], [-0.1, -0.2, 0], 0.78)],
  [AT.channels + 6, P([-1.0, -0.9, 0], [-0.05, 0.42, 0], 0.88)],
  [AT.end - 10, P([-0.95, -0.9, 0], [-0.05, 0.3, 0], 0.88)],
  [AT.end + 26, P([0, -1.0, 0.4], [-0.06, 0, 0], 0.98)],
  [SOCIAL_DURATION, P([0, -1.0, 0.4], [-0.06, -0.22, 0], 0.98)],
];

const HEADSET: Key[] = [
  [0, P([0, 10, -2.5], [0.4, -0.6, 0], 0.74)],
  [AT.pickup - 14, P([0, 10, -2.5], [0.4, -0.6, 0], 0.74)],
  [AT.pickup + 14, P([0, 1.7, -0.6], [0.08, 0.25, 0], 0.74)],
  [AT.question, P([0, 1.75, -0.6], [0.08, -0.25, 0], 0.74)],
  [AT.question + 40, P([0, 0.55, 0.5], [-0.2, 0.5, 0], 0.8)],
  [AT.channels - 30, P([0, 0.55, 0.5], [-0.2, 0.8, 0], 0.8)],
  [AT.channels + 10, P([0, 13, -3], [0.4, 1.4, 0], 0.7)],
  [SOCIAL_DURATION, P([0, 13, -3], [0.4, 1.4, 0], 0.7)],
];

const DIARY: Key[] = [
  [0, P([5, -0.6, 0.4], [0, -0.6, 0], 0.88)],
  [AT.channels - 4, P([5, -0.6, 0.4], [0, -0.6, 0], 0.88)],
  [AT.channels + 22, P([1.05, -0.55, 0.5], [0, -0.38, 0], 0.88)],
  [AT.end - 10, P([1.0, -0.55, 0.5], [0, -0.28, 0], 0.88)],
  [AT.end + 14, P([5, -0.4, 0.5], [0, -0.7, 0], 0.88)],
];

/** Vibration while the phone rings unanswered: three bursts. */
function buzz(f: number) {
  if (f >= AT.pickup - 6) return 0;
  const inBurst = f % 32 < 18;
  return inBurst ? Math.sin(f * 2.7) * 0.035 : 0;
}

/** How far the headset is taken apart: opens as she listens, closes for the channels. */
function spreadAt(f: number) {
  const open = interpolate(f, [AT.question + 8, AT.question + 58], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const close = interpolate(f, [AT.channels - 34, AT.channels - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return 0.6 * ease(open) * (1 - ease(close));
}

/** She is speaking: the sound rings run. */
function voiceAt(f: number) {
  const on = (a: number, b: number) => (f >= a && f <= b ? 1 : 0);
  return Math.max(on(AT.pickup + 2, AT.pickup + 138), on(AT.answer, AT.answer + 154));
}

function Camera({ f }: { f: number }) {
  const { camera } = useThree();
  const orbit = interpolate(f, [AT.question, AT.question + 70, AT.channels - 20, AT.channels + 10], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const push = interpolate(f, [0, AT.pickup], [17.5, 16], { extrapolateRight: "clamp", easing: ease });
  const angle = orbit * 0.42 + Math.sin(f / 70) * 0.04;
  const dist = push - orbit * 1.2;
  camera.position.set(Math.sin(angle) * dist, 0.6 + orbit * 0.7, Math.cos(angle) * dist);
  camera.lookAt(0, 1.05, 0);
  return null;
}

function Scene({ images }: { images: Record<string, HTMLImageElement> }) {
  const f = useCurrentFrame();
  const t = f / SOCIAL_FPS;
  const screen = useCanvasTexture(SCREEN_W, SCREEN_H);
  const diary = useCanvasTexture(CARD_W, CARD_H);

  if (f < AT.pickup) drawIncoming(screen.ctx, t);
  else if (f < AT.channels) drawCall(screen.ctx, t, AT.pickup / SOCIAL_FPS, LINES);
  else if (f < AT.end) drawImage(screen.ctx, images["chat-mobile.png"]);
  else drawImage(screen.ctx, images["site-mobile.png"]);
  screen.texture.needsUpdate = true;
  drawDiary(diary.ctx, t, BOOKINGS);
  diary.texture.needsUpdate = true;

  const phone = poseAt(f, PHONE);
  const head = poseAt(f, HEADSET);
  const card = poseAt(f, DIARY);
  const b = buzz(f);
  const float = Math.sin(t * 1.3) * 0.06;

  return (
    <>
      <Camera f={f} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 7, 9]} intensity={2.0} color="#d6c9ff" />
      <directionalLight position={[-7, -3, 5]} intensity={0.9} color={SIGNAL} />
      <pointLight position={[0, 1.5, -3]} intensity={14} color={BRAND} distance={12} />

      <group position={[phone.p[0] + b, phone.p[1] + float, phone.p[2]]} rotation={[phone.r[0], phone.r[1], phone.r[2] + b * 1.5]} scale={phone.s}>
        <Phone texture={screen.texture} />
      </group>

      <group position={[head.p[0], head.p[1] - float, head.p[2]]} rotation={head.r} scale={head.s}>
        <Headset spread={spreadAt(f)} t={t} voice={voiceAt(f)} />
      </group>

      <group position={[card.p[0], card.p[1] + float * 0.6, card.p[2]]} rotation={card.r} scale={card.s}>
        <Card texture={diary.texture} />
      </group>

      {/* dust in the light, for depth */}
      {Array.from({ length: 26 }, (_, i) => {
        const x = Math.sin(i * 12.9898) * 3.2;
        const y = ((Math.cos(i * 78.233) * 5 + t * (0.08 + (i % 5) * 0.03)) % 9) - 3.5;
        const z = -2 - (i % 7) * 0.6;
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.025 + (i % 3) * 0.012, 8, 8]} />
            <meshBasicMaterial color={i % 4 === 0 ? SIGNAL : BRAND_LIGHT} transparent opacity={0.45} />
          </mesh>
        );
      })}
    </>
  );
}

/** A caption: pops in, holds, leaves. */
export function Caption({ from, to, title, sub, accent = BRAND_LIGHT }: { from: number; to: number; title: string; sub?: string; accent?: string }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from - 2 || f > to + 8) return null;
  const inn = spring({ frame: f - from, fps, config: { damping: 14, stiffness: 160 } });
  const out = interpolate(f, [to - 6, to + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subIn = spring({ frame: f - from - 8, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, pointerEvents: "none" }}>
      <div
        style={{
          fontFamily: HEADING,
          fontWeight: 700,
          fontSize: 104,
          lineHeight: 1.02,
          color: TEXT,
          textAlign: "center",
          letterSpacing: -2,
          maxWidth: 940,
          transform: `translateY(${(1 - inn) * 60 - out * 40}px) scale(${0.92 + inn * 0.08})`,
          opacity: Math.min(1, inn * 1.4) * (1 - out),
          textShadow: "0 6px 40px rgba(12,6,40,0.9)",
        }}
      >
        {title}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: 22,
            fontFamily: BODY,
            fontWeight: 500,
            fontSize: 50,
            color: accent,
            textAlign: "center",
            maxWidth: 900,
            opacity: subIn * (1 - out),
            transform: `translateY(${(1 - subIn) * 30}px)`,
            textShadow: "0 4px 30px rgba(12,6,40,0.9)",
          }}
        >
          {sub}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}

function SignOff() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: f - AT.end - 10, fps, config: { damping: 15 } });
  const b = spring({ frame: f - AT.end - 22, fps, config: { damping: 15 } });
  if (f < AT.end) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 170, pointerEvents: "none" }}>
      <Img src={staticFile("social3d/logo-dark.png")} style={{ width: 520, opacity: a, transform: `translateY(${(1 - a) * 40}px)` }} />
      <div style={{ marginTop: 24, fontFamily: HEADING, fontWeight: 700, fontSize: 64, color: TEXT, textAlign: "center", lineHeight: 1.08, maxWidth: 900, opacity: a }}>
        Recepționerul AI care răspunde non-stop
      </div>
      <div
        style={{
          marginTop: 34,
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
      <Audio src={staticFile("social3d/ring.wav")} trimAfter={AT.pickup - 4} volume={(f) => interpolate(f, [0, 6, AT.pickup - 16, AT.pickup - 4], [0, 0.75, 0.75, 0], { extrapolateRight: "clamp" })} />
      {[0, 32, 64].map((at) => (
        <Sequence key={at} from={at} durationInFrames={30} layout="none">
          <Audio src={staticFile("social3d/vibrate.wav")} volume={0.6} />
        </Sequence>
      ))}
      <Sequence from={AT.pickup - 16} layout="none">
        <Audio src={staticFile("social3d/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={AT.pickup + 2} layout="none">
        <Audio src={staticFile("social3d/greeting.wav")} volume={1} />
      </Sequence>
      <Sequence from={AT.question} layout="none">
        <Audio src={staticFile("social3d/caller.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={AT.answer} layout="none">
        <Audio src={staticFile("social3d/answer.wav")} volume={1} />
      </Sequence>
      <Sequence from={AT.channels - 6} layout="none">
        <Audio src={staticFile("social3d/whoosh2.wav")} volume={0.6} />
      </Sequence>
      {BOOKINGS.map((b) => (
        <Sequence key={b.time} from={Math.round(b.at * SOCIAL_FPS)} layout="none">
          <Audio src={staticFile("social3d/pop.wav")} volume={0.55} />
        </Sequence>
      ))}
      <Sequence from={AT.end + 20} layout="none">
        <Audio src={staticFile("social3d/sent.wav")} volume={0.6} />
      </Sequence>
    </>
  );
}

export default function Social3D() {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  const images = useImages(["chat-mobile.png", "site-mobile.png"]);
  const warm = interpolate(f, [AT.channels, AT.channels + 30, AT.end, AT.end + 30], [0, 1, 1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: INK_DEEP }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 52%, ${BRAND}55, transparent 70%), radial-gradient(ellipse 60% 40% at 50% 100%, ${GREEN}${Math.round(warm * 40)
            .toString(16)
            .padStart(2, "0")}, transparent 70%)`,
        }}
      />
      {images ? (
        <ThreeCanvas linear width={width} height={height} camera={{ fov: 30, position: [0, 0.6, 17.5], near: 0.1, far: 100 }} gl={{ antialias: true }}>
          <Scene images={images} />
        </ThreeCanvas>
      ) : null}

      <Caption from={6} to={50} title="21:40." sub="Clinica e închisă." />
      <Caption from={52} to={AT.pickup - 4} title="Un pacient sună." sub="Și nimeni nu răspunde?" accent="#f87171" />
      <Caption from={AT.pickup + 4} to={AT.question - 6} title="Receptio răspunde." sub="Instant. La orice oră." />
      <Caption from={AT.question + 4} to={AT.channels - 8} title="Atent la fiecare cuvânt." sub="Fără pauze. Fără grabă." />
      <Caption from={AT.channels + 4} to={472} title="Telefon. WhatsApp. Chat." sub="Toate preluate, toate programate." />
      <Caption from={476} to={AT.end - 6} title="Zero apeluri ratate." sub="Agenda se umple singură." accent={GREEN} />
      <SignOff />
      <Sound />
    </AbsoluteFill>
  );
}

