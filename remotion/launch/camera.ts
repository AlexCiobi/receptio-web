import { interpolate } from "remotion";

/**
 * A single camera path for the whole video.
 *
 * The first cut of this video was five cross-faded cards: only the text
 * changed and the phone sat dead centre throughout. Here the camera never
 * stops — it pushes in, whips around the device, punches through the screen —
 * and every scene is a position on one continuous path.
 */

export type Cam = {
  z: number;
  x: number;
  y: number;
  /** degrees */
  rotY: number;
  rotX: number;
  rotZ: number;
};

type Key = { at: number } & Cam;

/**
 * Keyframes in frames. Between them the motion is eased; the gaps that are
 * only a few frames wide are the whips, and they are what produces the blur.
 */
const KEYS: Key[] = [
  { at: 0, z: -1500, x: 0, y: 40, rotY: 34, rotX: -10, rotZ: -6 },
  { at: 55, z: -260, x: 0, y: 0, rotY: 12, rotX: -3, rotZ: -2 },
  // whip: the call drops
  { at: 68, z: -180, x: 0, y: 0, rotY: -46, rotX: 4, rotZ: 5 },
  { at: 76, z: -340, x: 30, y: -10, rotY: 16, rotX: -2, rotZ: -3 },
  { at: 118, z: -520, x: -40, y: 10, rotY: -6, rotX: 3, rotZ: 2 },
  // whip: Receptio picks up
  { at: 132, z: -120, x: 0, y: 0, rotY: 52, rotX: -6, rotZ: -7 },
  { at: 146, z: -300, x: -20, y: 0, rotY: -14, rotX: 2, rotZ: 2 },
  { at: 205, z: -420, x: 40, y: -14, rotY: 18, rotX: -5, rotZ: -3 },
  // punch through the screen into WhatsApp
  { at: 222, z: 260, x: 0, y: 0, rotY: 0, rotX: 0, rotZ: 0 },
  { at: 240, z: -360, x: 0, y: 20, rotY: -10, rotX: 5, rotZ: 2 },
  { at: 320, z: -300, x: 0, y: -30, rotY: 8, rotX: -4, rotZ: -2 },
  // the device leaves; the outcome takes the frame
  { at: 340, z: -2200, x: -260, y: 0, rotY: -70, rotX: 10, rotZ: 12 },
  { at: 450, z: -2600, x: -300, y: 0, rotY: -80, rotX: 12, rotZ: 14 },
];

function ease(t: number) {
  // Fast out of a keyframe, settling in — reads as a camera being flung and
  // then caught, rather than a linear slide.
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function cameraAt(frame: number): Cam {
  let a = KEYS[0];
  let b = KEYS[KEYS.length - 1];

  for (let i = 0; i < KEYS.length - 1; i++) {
    if (frame >= KEYS[i].at && frame <= KEYS[i + 1].at) {
      a = KEYS[i];
      b = KEYS[i + 1];
      break;
    }
  }
  if (frame >= KEYS[KEYS.length - 1].at) return KEYS[KEYS.length - 1];

  const span = b.at - a.at || 1;
  const t = ease(Math.min(1, Math.max(0, (frame - a.at) / span)));

  const mix = (k: keyof Cam) => a[k] + (b[k] - a[k]) * t;

  return {
    z: mix("z"),
    x: mix("x"),
    y: mix("y"),
    rotY: mix("rotY"),
    rotX: mix("rotX"),
    rotZ: mix("rotZ"),
  };
}

/**
 * Blur from how fast the camera is actually moving.
 *
 * Sampling the path one frame back and taking the delta means the blur is
 * derived from the motion rather than hand-keyed per scene, so it stays
 * correct if the keyframes above are retimed.
 */
export function motionBlur(frame: number) {
  const now = cameraAt(frame);
  const prev = cameraAt(Math.max(0, frame - 1));

  const dz = Math.abs(now.z - prev.z);
  const dr = Math.abs(now.rotY - prev.rotY) + Math.abs(now.rotZ - prev.rotZ);
  const dxy = Math.abs(now.x - prev.x) + Math.abs(now.y - prev.y);

  const speed = dz * 0.09 + dr * 1.5 + dxy * 0.5;
  return interpolate(speed, [2, 40], [0, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
