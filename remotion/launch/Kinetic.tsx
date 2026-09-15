import { AbsoluteFill, interpolate, spring } from "remotion";
import { BODY, DIM, HEADING, RED, TEXT } from "../theme";

/**
 * Type that travels with the camera rather than sitting under it.
 *
 * Each line flies in from depth, holds, then leaves past the lens. Big enough
 * to crop at the frame edge, so it reads as a caption you fly through.
 */
const LINES: {
  at: number;
  hold: number;
  text: string;
  sub?: string;
  colour?: string;
  size?: number;
}[] = [
  { at: 8, hold: 52, text: "21:40", sub: "Recepția e închisă.", size: 128 },
  { at: 74, hold: 48, text: "Apel pierdut", sub: "Clientul sună în altă parte.", colour: RED, size: 96 },
  { at: 140, hold: 60, text: "Receptio răspunde", sub: "La primul apel.", size: 92 },
  { at: 244, hold: 62, text: "Și pe WhatsApp", sub: "Aceleași date, același răspuns.", size: 90 },
];

export function Kinetic({ frame, fps }: { frame: number; fps: number }) {
  const anyVisible = LINES.some(
    (l) => frame >= l.at - 6 && frame <= l.at + l.hold + 22,
  );

  return (
    <AbsoluteFill style={{ perspective: 1200 }}>
      {anyVisible && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(8,6,20,0.92) 0%, rgba(8,6,20,0.72) 20%, transparent 42%)",
          }}
        />
      )}
      {LINES.map((l) => {
        const local = frame - l.at;
        if (local < -6 || local > l.hold + 22) return null;

        const enter = spring({
          frame: local,
          fps,
          config: { damping: 190, stiffness: 90 },
        });
        const leave = spring({
          frame: local - l.hold,
          fps,
          config: { damping: 200, stiffness: 110 },
        });

        // In from far, out past the lens.
        const z = interpolate(enter, [0, 1], [-900, 0]) + leave * 800;
        const opacity = enter * (1 - leave);
        const blurPx = (1 - enter) * 14 + leave * 16;

        return (
          <AbsoluteFill
            key={l.text}
            style={{
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: 78,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                transform: `translateZ(${z}px)`,
                opacity,
                filter: blurPx > 0.5 ? `blur(${blurPx}px)` : undefined,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: HEADING,
                  fontWeight: 700,
                  fontSize: l.size ?? 130,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: l.colour ?? TEXT,
                  textShadow: "0 20px 90px rgba(0,0,0,0.85)",
                }}
              >
                {l.text}
              </div>
              {l.sub ? (
                <div
                  style={{
                    marginTop: 22,
                    fontFamily: BODY,
                    fontSize: 40,
                    color: DIM,
                    textShadow: "0 12px 60px rgba(0,0,0,0.9)",
                  }}
                >
                  {l.sub}
                </div>
              ) : null}
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
}
