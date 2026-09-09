import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {
  BODY,
  BRAND,
  BRAND_LIGHT,
  DIM,
  GREEN,
  HEADING,
  INK,
  RED,
  SIGNAL,
  TEXT,
} from "../theme";

/* ------------------------------------------------------------------ atoms */

export function Backdrop({ tint = BRAND }: { tint?: string }) {
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 45%, ${tint}33, transparent 65%)`,
        }}
      />
    </AbsoluteFill>
  );
}

/** A phone body the scenes can put content inside. */
export function Handset({
  children,
  glow = BRAND,
  scale = 1,
  x = 0,
}: {
  children?: React.ReactNode;
  glow?: string;
  scale?: number;
  x?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: "50%",
        transform: `translate(-50%,-50%) scale(${scale})`,
        width: 420,
        height: 860,
        borderRadius: 58,
        background: "#0d0920",
        border: "3px solid #3b3358",
        boxShadow: `0 0 120px ${glow}55, inset 0 0 60px rgba(0,0,0,0.6)`,
        overflow: "hidden",
      }}
    >
      {/* Dynamic Island */}
      <div
        style={{
          position: "absolute",
          top: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: 116,
          height: 34,
          borderRadius: 18,
          background: "#000",
          zIndex: 5,
        }}
      />
      {children}
    </div>
  );
}

/** The live waveform, driven by frame so it renders deterministically. */
export function Wave({
  frame,
  colour,
  level,
  bars = 22,
  width = 6,
  gap = 9,
  height = 78,
}: {
  frame: number;
  colour: string;
  level: number;
  bars?: number;
  width?: number;
  gap?: number;
  height?: number;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap, height }}>
      {Array.from({ length: bars }, (_, i) => {
        const wave = Math.sin(frame / 4 + i * 0.6) * 0.5 + 0.5;
        const h = Math.max(6, (0.18 + wave * 0.82) * height * level);
        return (
          <div
            key={i}
            style={{
              width,
              height: h,
              borderRadius: width,
              background: colour,
              opacity: 0.45 + wave * 0.55,
            }}
          />
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------- scene one */

/** 21:40. Nobody answers. */
export function MissedCall() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  // The handset shakes while it rings, then stops dead when the call drops.
  const ringing = frame < 52;
  const shake = ringing ? Math.sin(frame / 1.6) * 7 * Math.min(1, frame / 8) : 0;
  const dropped = frame >= 52;
  const dropIn = spring({ frame: frame - 52, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      <Backdrop tint={dropped ? RED : BRAND} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${shake}px)`,
          opacity: enter,
        }}
      >
        <Handset glow={dropped ? RED : BRAND} scale={0.82}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 26,
              padding: 40,
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: "50%",
                background: dropped ? "#3a1f2c" : "#2a2050",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 52,
              }}
            >
              {dropped ? "📵" : "📞"}
            </div>

            <div
              style={{
                fontFamily: HEADING,
                fontWeight: 600,
                fontSize: 34,
                color: TEXT,
                textAlign: "center",
              }}
            >
              {dropped ? "Apel pierdut" : "Apel în așteptare"}
            </div>
            <div style={{ fontFamily: BODY, fontSize: 25, color: DIM }}>
              21:40 · Sâmbătă
            </div>

            {dropped && (
              <div
                style={{
                  marginTop: 8,
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: `1px solid ${RED}66`,
                  background: `${RED}18`,
                  fontFamily: BODY,
                  fontSize: 22,
                  color: RED,
                  opacity: dropIn,
                }}
              >
                Clientul sună în altă parte
              </div>
            )}
          </div>
        </Handset>
      </div>

      <Caption
        text={dropped ? "Recepția e închisă." : "Cineva sună."}
        sub={dropped ? "Apelul se pierde." : ""}
      />
    </AbsoluteFill>
  );
}

/* -------------------------------------------------------------- scene two */

/** Recepta picks up on the first ring. */
export function Answered() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 190 } });

  return (
    <AbsoluteFill>
      <Backdrop tint={BRAND} />

      <div style={{ opacity: enter }}>
        <Handset glow={BRAND} scale={0.82}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
              padding: 40,
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: "50%",
                background: `radial-gradient(circle at 38% 32%, ${BRAND_LIGHT}, ${BRAND} 55%)`,
                boxShadow: `0 0 60px ${BRAND}aa`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: HEADING,
                fontWeight: 700,
                fontSize: 46,
                color: "#fff",
                transform: `scale(${1 + Math.sin(frame / 9) * 0.04})`,
              }}
            >
              R
            </div>

            <div
              style={{
                fontFamily: HEADING,
                fontWeight: 600,
                fontSize: 32,
                color: TEXT,
              }}
            >
              Recepta răspunde
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: BODY,
                fontSize: 22,
                color: GREEN,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: GREEN,
                }}
              />
              Apel activ · 00:02
            </div>

            <Wave frame={frame} colour={SIGNAL} level={enter} />
          </div>
        </Handset>
      </div>

      <Caption text="Recepta răspunde." sub="La primul apel, la orice oră." />
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------ scene three */

const CHAT: readonly { side: "ai" | "user"; text: string }[] = [
  { side: "ai", text: "Bună seara! Cu ce vă pot ajuta?" },
  { side: "user", text: "Aș vrea o programare mâine." },
  { side: "ai", text: "Am liber la 10:00 sau la 14:30." },
  { side: "user", text: "La 10 e perfect." },
];

/** The same conversation, continuing on WhatsApp. */
export function Chat() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Backdrop tint={GREEN} />

      <Handset glow={GREEN} scale={0.82}>
        {/* WhatsApp-style header */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 118,
            background: "#12261c",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "flex-end",
            gap: 14,
            padding: "0 24px 16px",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: BRAND,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: HEADING,
              fontWeight: 700,
              fontSize: 20,
              color: "#fff",
            }}
          >
            R
          </div>
          <div>
            <div style={{ fontFamily: HEADING, fontWeight: 600, fontSize: 21, color: TEXT }}>
              Recepta
            </div>
            <div style={{ fontFamily: BODY, fontSize: 16, color: GREEN }}>
              online
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 132,
            left: 20,
            right: 20,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {CHAT.map((m, i) => {
            const at = 8 + i * 18;
            const pop = spring({
              frame: frame - at,
              fps,
              config: { damping: 200, stiffness: 120 },
            });
            const isAi = m.side === "ai";
            return (
              <div
                key={m.text}
                style={{
                  alignSelf: isAi ? "flex-start" : "flex-end",
                  maxWidth: "82%",
                  padding: "13px 17px",
                  borderRadius: 18,
                  borderBottomLeftRadius: isAi ? 5 : 18,
                  borderBottomRightRadius: isAi ? 18 : 5,
                  background: isAi ? "#241a4d" : "#1e4034",
                  fontFamily: BODY,
                  fontSize: 20,
                  lineHeight: 1.35,
                  color: TEXT,
                  opacity: pop,
                  transform: `translateY(${interpolate(pop, [0, 1], [14, 0])}px)`,
                }}
              >
                {m.text}
              </div>
            );
          })}
        </div>

        {/* Confirmation, then the input bar: without them the lower half of
            the screen reads as a rendering bug rather than a chat. */}
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            bottom: 108,
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <div
            style={{
              maxWidth: "88%",
              padding: "13px 17px",
              borderRadius: 18,
              borderBottomLeftRadius: 5,
              background: "#241a4d",
              fontFamily: BODY,
              fontSize: 20,
              lineHeight: 1.35,
              color: TEXT,
              opacity: spring({ frame: frame - 80, fps, config: { damping: 200 } }),
            }}
          >
            Gata, mâine la 10:00. Trimit confirmarea. ✓
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            bottom: 30,
            height: 58,
            borderRadius: 29,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.09)",
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            fontFamily: BODY,
            fontSize: 19,
            color: "rgba(255,255,255,0.3)",
          }}
        >
          Scrie un mesaj
        </div>
      </Handset>

      <Caption text="Și pe WhatsApp." sub="Aceleași date, același răspuns." />
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------- scene four */

const DONE = [
  "Programare scrisă în calendar",
  "Confirmare trimisă clientului",
  "Zero apeluri pierdute",
];

export function Booked() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Backdrop tint={GREEN} />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
        }}
      >
        {DONE.map((row, i) => {
          const pop = spring({
            frame: frame - 6 - i * 12,
            fps,
            config: { damping: 200 },
          });
          return (
            <div
              key={row}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "24px 40px",
                width: 760,
                borderRadius: 20,
                background: "rgba(34,197,94,0.08)",
                border: "1px solid rgba(34,197,94,0.25)",
                fontFamily: BODY,
                fontSize: 32,
                color: TEXT,
                opacity: pop,
                transform: `translateX(${interpolate(pop, [0, 1], [40, 0])}px)`,
              }}
            >
              <span style={{ color: GREEN, fontSize: 34 }}>✓</span>
              {row}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/** The site's actual mark, so the sign-off matches the page. */
function Mark({ size = 84 }: { size?: number }) {
  return (
    <svg width={(size * 40) / 40} height={size} viewBox="0 0 40 40" fill="none">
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

/* ------------------------------------------------------------- scene five */

export function Sign() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 190 } });
  const line = spring({ frame: frame - 10, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      <Backdrop tint={BRAND} />

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: pop,
            transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
          }}
        >
          <Mark size={92} />
          <div
            style={{
              fontFamily: HEADING,
              fontWeight: 600,
              fontSize: 84,
              letterSpacing: "-0.03em",
              color: TEXT,
            }}
          >
            recepta
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            fontFamily: BODY,
            fontSize: 34,
            color: DIM,
            opacity: line,
            transform: `translateY(${interpolate(line, [0, 1], [16, 0])}px)`,
          }}
        >
          Recepționerul AI care răspunde non-stop
        </div>

        <div
          style={{
            marginTop: 34,
            padding: "14px 34px",
            borderRadius: 999,
            border: `1px solid ${BRAND}77`,
            background: `${BRAND}1f`,
            fontFamily: BODY,
            fontSize: 27,
            color: BRAND_LIGHT,
            opacity: line,
          }}
        >
          recepta.ro
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/* --------------------------------------------------------------- caption */

function Caption({ text, sub }: { text: string; sub?: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 6, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 92,
        textAlign: "center",
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: HEADING,
          fontWeight: 600,
          fontSize: 52,
          letterSpacing: "-0.02em",
          color: TEXT,
        }}
      >
        {text}
      </div>
      {sub ? (
        <div style={{ marginTop: 10, fontFamily: BODY, fontSize: 30, color: DIM }}>
          {sub}
        </div>
      ) : null}
    </div>
  );
}
