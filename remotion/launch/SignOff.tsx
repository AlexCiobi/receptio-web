import { AbsoluteFill, interpolate, spring } from "remotion";
import { BODY, BRAND, BRAND_LIGHT, DIM, HEADING, TEXT } from "../theme";

/** The site's own mark, so the ending matches the page. */
function Mark({ size = 110 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path
        d="M7.5 15.5a13.5 13.5 0 0 1 12-8"
        stroke={BRAND}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect x="4" y="15" width="5" height="8" rx="2.5" fill={BRAND} />
      <path
        d="M14 14.5a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4.2l-3.4 4.2a.6.6 0 0 1-1.05-.38V25.5H18a4 4 0 0 1-4-4v-7Z"
        stroke={TEXT}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="20.5" cy="18" r="1.35" fill={TEXT} />
      <circle cx="26.5" cy="18" r="1.35" fill={TEXT} />
    </svg>
  );
}

export function SignOff({ frame, fps }: { frame: number; fps: number }) {
  const start = 396;
  if (frame < start - 4) return null;

  const pop = spring({ frame: frame - start, fps, config: { damping: 170, stiffness: 100 } });
  const line = spring({ frame: frame - start - 10, fps, config: { damping: 200 } });
  const url = spring({ frame: frame - start - 20, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 26,
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.72, 1])})`,
          filter: `blur(${(1 - pop) * 12}px)`,
        }}
      >
        <Mark size={110} />
        <div
          style={{
            fontFamily: HEADING,
            fontWeight: 600,
            fontSize: 104,
            letterSpacing: "-0.035em",
            color: TEXT,
          }}
        >
          receptio
        </div>
      </div>

      <div
        style={{
          marginTop: 30,
          fontFamily: BODY,
          fontSize: 38,
          color: DIM,
          opacity: line,
          transform: `translateY(${interpolate(line, [0, 1], [24, 0])}px)`,
        }}
      >
        Recepționerul AI care răspunde non-stop
      </div>

      <div
        style={{
          marginTop: 40,
          padding: "16px 40px",
          borderRadius: 999,
          border: `1px solid ${BRAND}88`,
          background: `${BRAND}26`,
          fontFamily: BODY,
          fontSize: 30,
          color: BRAND_LIGHT,
          opacity: url,
          transform: `translateY(${interpolate(url, [0, 1], [18, 0])}px)`,
        }}
      >
        receptio.ro
      </div>
    </AbsoluteFill>
  );
}
