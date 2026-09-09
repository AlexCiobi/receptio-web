import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { cameraAt, motionBlur } from "./camera";
import { Screen } from "./Screen";
import { Kinetic } from "./Kinetic";
import { Outcome } from "./Outcome";
import { SignOff } from "./SignOff";
import { BRAND, GREEN, INK_DEEP, RED } from "../theme";

export const LAUNCH_FPS = 30;
export const LAUNCH_DURATION = 450;

/** Which state the handset's display is in, by frame. */
function screenState(f: number) {
  if (f < 68) return "ringing" as const;
  if (f < 132) return "missed" as const;
  if (f < 222) return "answered" as const;
  return "chat" as const;
}

/** The room tint follows the story: brand, then alarm, then brand, then green. */
function tint(f: number) {
  if (f < 68) return BRAND;
  if (f < 132) return RED;
  if (f < 222) return BRAND;
  if (f < 340) return GREEN;
  return BRAND;
}

/**
 * One continuous take.
 *
 * The device exists in a 3D room for the whole 15 seconds; the camera flies
 * around it (see `camera.ts`) and the display changes underneath. Nothing
 * cross-fades — the cuts are whips, and the blur comes from the camera's own
 * measured speed.
 */
export default function Launch() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cam = cameraAt(frame);
  const blur = motionBlur(frame);
  const glow = tint(frame);

  // The device leaves the frame near the end so the outcome can own it.
  const exit = spring({ frame: frame - 332, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: INK_DEEP, overflow: "hidden" }}>
      {/* Room light, driven by the same tint as the story. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 45%, ${glow}30, transparent 68%)`,
          transition: "none",
        }}
      />
      <Grid frame={frame} />

      {/* The stage */}
      <AbsoluteFill
        style={{
          perspective: 1400,
          perspectiveOrigin: "50% 50%",
          filter: blur > 0.4 ? `blur(${blur}px)` : undefined,
          opacity: 1 - exit,
        }}
      >
        <AbsoluteFill
          style={{
            transformStyle: "preserve-3d",
            transform: [
              `translate3d(${cam.x}px, ${cam.y}px, ${cam.z}px)`,
              `rotateX(${cam.rotX}deg)`,
              `rotateY(${cam.rotY}deg)`,
              `rotateZ(${cam.rotZ}deg)`,
            ].join(" "),
          }}
        >
          <Screen state={screenState(frame)} frame={frame} fps={fps} glow={glow} />
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Type flies past the camera, in front of the device. */}
      <Kinetic frame={frame} fps={fps} />

      <Outcome frame={frame} fps={fps} />
      <SignOff frame={frame} fps={fps} />

      {/* A hard flash on each whip, so the cut lands. */}
      <Flash frame={frame} />
    </AbsoluteFill>
  );
}

/** Perspective floor grid: gives the camera moves something to read against. */
function Grid({ frame }: { frame: number }) {
  const cam = cameraAt(frame);
  return (
    <AbsoluteFill style={{ perspective: 1400, opacity: 0.25 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${cam.x * 0.4}px, ${260 + cam.y * 0.4}px, ${cam.z * 0.5}px) rotateX(74deg) rotateZ(${cam.rotY * 0.2}deg)`,
          backgroundImage:
            "linear-gradient(rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.25) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          backgroundPosition: `0 ${(frame * 1.6) % 120}px`,
          maskImage: "radial-gradient(ellipse 55% 60% at 50% 40%, #000, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 55% 60% at 50% 40%, #000, transparent 75%)",
        }}
      />
    </AbsoluteFill>
  );
}

const WHIPS = [68, 132, 222, 340];

function Flash({ frame }: { frame: number }) {
  const near = WHIPS.find((w) => frame >= w - 1 && frame <= w + 5);
  if (near === undefined) return null;

  const o = interpolate(frame - near, [-1, 0, 5], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#ffffff", opacity: o, mixBlendMode: "overlay" }} />
  );
}
