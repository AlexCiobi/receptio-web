import { AbsoluteFill, interpolate, spring } from "remotion";
import { BODY, GREEN, HEADING, TEXT } from "../theme";

const ROWS = [
  "Programare scrisă în calendar",
  "Confirmare trimisă clientului",
  "Zero apeluri pierdute",
];

/** The result, once the device has flown out of frame. */
export function Outcome({ frame, fps }: { frame: number; fps: number }) {
  const start = 338;
  const end = 392;
  if (frame < start - 4 || frame > end + 20) return null;

  const out = spring({ frame: frame - end, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        perspective: 1200,
        opacity: 1 - out,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {ROWS.map((row, i) => {
          const pop = spring({
            frame: frame - start - i * 9,
            fps,
            config: { damping: 180, stiffness: 130 },
          });
          return (
            <div
              key={row}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "30px 52px",
                width: 940,
                borderRadius: 24,
                background: "rgba(34,197,94,0.09)",
                border: "1px solid rgba(34,197,94,0.3)",
                fontFamily: BODY,
                fontSize: 40,
                color: TEXT,
                opacity: pop,
                transform: `translateX(${interpolate(pop, [0, 1], [-140, 0])}px) rotateY(${interpolate(pop, [0, 1], [26, 0])}deg)`,
                boxShadow: "0 30px 90px rgba(0,0,0,0.5)",
              }}
            >
              <span
                style={{
                  fontFamily: HEADING,
                  fontWeight: 700,
                  color: GREEN,
                  fontSize: 44,
                }}
              >
                ✓
              </span>
              {row}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
