import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

const BRAND = "#7C3AED";
const BRAND_LIGHT = "#a78bfa";
const SIGNAL = "#22d3ee";
const INK = "#060212";
const DIM = "rgba(255,255,255,0.5)";

const FONT = '"DM Sans", system-ui, -apple-system, sans-serif';
const HEADING = '"Bricolage Grotesque", system-ui, sans-serif';

/** The three ways a customer reaches a business. */
const CHANNELS = [
  { label: "Telefon", detail: "Sună la 21:40", y: -230 },
  { label: "WhatsApp", detail: "„Aveți liber joi?”", y: 0 },
  { label: "Chat pe site", detail: "Vizitator nou", y: 230 },
] as const;

function ChannelCard({
  label,
  detail,
  y,
  delay,
}: {
  label: string;
  detail: string;
  y: number;
  delay: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, stiffness: 90 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: `calc(50% + ${y}px)`,
        transform: `translateY(-50%) translateX(${interpolate(enter, [0, 1], [-70, 0])}px)`,
        opacity: enter,
        width: 340,
        padding: "26px 30px",
        borderRadius: 20,
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(167,139,250,0.16)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div style={{ fontFamily: HEADING, fontSize: 30, fontWeight: 600, color: "#fff" }}>
        {label}
      </div>
      <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 8 }}>
        {detail}
      </div>
    </div>
  );
}

/** A pulse travelling from a channel card into the brain. */
function Wire({ y, delay }: { y: number; delay: number }) {
  const frame = useCurrentFrame();
  const local = frame - delay;

  const draw = interpolate(local, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = interpolate(local, [10, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const startX = 430;
  const endX = 830;
  const midY = 540;
  const startY = 540 + y;
  const path = `M ${startX} ${startY} C ${startX + 170} ${startY}, ${endX - 170} ${midY}, ${endX} ${midY}`;

  return (
    <svg
      width={1920}
      height={1080}
      style={{ position: "absolute", inset: 0 }}
      viewBox="0 0 1920 1080"
    >
      <path
        d={path}
        stroke="rgba(167,139,250,0.28)"
        strokeWidth={2}
        fill="none"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
      {pulse > 0 && pulse < 1 && (
        <circle r={7} fill={SIGNAL}>
          <animateMotion dur="0.01s" fill="freeze" keyPoints={`${pulse};${pulse}`} keyTimes="0;1" path={path} />
        </circle>
      )}
    </svg>
  );
}

/** The shared brain: one core, not three. */
function Brain({ delay }: { delay: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - delay, fps, config: { damping: 180 } });
  const breathe = Math.sin((frame - delay) / 14) * 0.03 + 1;

  return (
    <div
      style={{
        position: "absolute",
        left: 830,
        top: "50%",
        transform: `translate(-50%,-50%) scale(${enter * breathe})`,
        opacity: enter,
        width: 260,
        height: 260,
        borderRadius: "50%",
        background: `radial-gradient(circle at 38% 32%, ${BRAND_LIGHT}, ${BRAND} 45%, #4c1d95 100%)`,
        boxShadow: `0 0 90px ${BRAND}88, inset 0 0 60px rgba(255,255,255,0.14)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: HEADING,
          fontSize: 27,
          fontWeight: 600,
          color: "#fff",
          textAlign: "center",
          lineHeight: 1.25,
        }}
      >
        Un singur
        <br />
        creier
      </div>
    </div>
  );
}

function Outcome({ delay }: { delay: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const rows = [
    "Programare scrisă în calendar",
    "Confirmare trimisă pe WhatsApp",
    "Owner-ul notificat dacă e urgent",
  ];

  return (
    <div
      style={{
        position: "absolute",
        right: 90,
        top: "50%",
        transform: `translateY(-50%) translateX(${interpolate(enter, [0, 1], [70, 0])}px)`,
        opacity: enter,
        width: 480,
      }}
    >
      {rows.map((row, i) => {
        const rowIn = spring({
          frame: frame - delay - i * 9,
          fps,
          config: { damping: 200 },
        });
        return (
          <div
            key={row}
            style={{
              opacity: rowIn,
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "22px 26px",
              marginBottom: 14,
              borderRadius: 16,
              background: "rgba(34,197,94,0.07)",
              border: "1px solid rgba(34,197,94,0.2)",
              fontFamily: FONT,
              fontSize: 22,
              color: "#fff",
            }}
          >
            <span style={{ color: "#22c55e", fontSize: 26 }}>✓</span>
            {row}
          </div>
        );
      })}
    </div>
  );
}

export default function CallFlow() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" },
  );

  return (
    <AbsoluteFill style={{ background: INK, opacity: fadeOut }}>
      {/* ambient wash */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 45% 50%, rgba(124,58,237,0.14), transparent 60%)",
        }}
      />

      <Sequence from={0}>
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 90,
            fontFamily: HEADING,
            fontSize: 34,
            fontWeight: 600,
            color: "#fff",
          }}
        >
          Trei canale, un singur răspuns
        </div>
      </Sequence>

      {CHANNELS.map((c, i) => (
        <Wire key={c.label} y={c.y} delay={26 + i * 14} />
      ))}

      {CHANNELS.map((c, i) => (
        <ChannelCard key={c.label} {...c} delay={8 + i * 12} />
      ))}

      <Brain delay={54} />
      <Outcome delay={96} />
    </AbsoluteFill>
  );
}
