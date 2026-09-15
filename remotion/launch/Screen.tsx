import { interpolate, spring } from "remotion";

import { BODY, BRAND, BRAND_LIGHT, DIM, GREEN, HEADING, RED, SIGNAL, TEXT } from "../theme";

export type ScreenState = "ringing" | "missed" | "answered" | "chat";

/**
 * The handset, built as a real object in the 3D stage: it has thickness, rails
 * and a back, so when the camera swings past it reads as a device rather than
 * a flat card.
 */
export function Screen({
  state,
  frame,
  fps,
  glow,
}: {
  state: ScreenState;
  frame: number;
  fps: number;
  glow: string;
}) {
  const W = 430;
  const H = 880;
  const D = 46;

  // Ringing shakes the body; everything else sits still.
  const shake =
    state === "ringing" ? Math.sin(frame / 1.5) * 8 * Math.min(1, frame / 6) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: W,
        height: H,
        marginLeft: -W / 2,
        marginTop: -H / 2,
        transformStyle: "preserve-3d",
        transform: `translateX(${shake}px)`,
      }}
    >
      {/* back shell, pushed behind the display so the body has depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateZ(${-D}px)`,
          borderRadius: 62,
          background: "linear-gradient(150deg, #241d3f, #14102a)",
          boxShadow: `0 0 200px ${glow}55`,
        }}
      />

      {/* side rails */}
      {[-1, 1].map((s) => (
        <div
          key={s}
          style={{
            position: "absolute",
            top: 26,
            bottom: 26,
            [s < 0 ? "left" : "right"]: -2,
            width: D,
            transformStyle: "preserve-3d",
            transform: `rotateY(${s * 90}deg) translateZ(${D / 2 - 2}px)`,
            background: "linear-gradient(180deg, #8e8aa8, #4a4468 40%, #8e8aa8)",
            borderRadius: 4,
          }}
        />
      ))}

      {/* display */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 62,
          background: "#08061a",
          border: "3px solid #3d3663",
          overflow: "hidden",
          boxShadow: `inset 0 0 80px rgba(0,0,0,0.7), 0 0 120px ${glow}44`,
        }}
      >
        <Island />
        <Display state={state} frame={frame} fps={fps} />
      </div>
    </div>
  );
}

function Island() {
  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        width: 122,
        height: 36,
        borderRadius: 19,
        background: "#000",
        zIndex: 10,
      }}
    />
  );
}

/* ---------------------------------------------------------------- states */

function Display({
  state,
  frame,
  fps,
}: {
  state: ScreenState;
  frame: number;
  fps: number;
}) {
  if (state === "ringing" || state === "missed") {
    return <CallScreen missed={state === "missed"} frame={frame} fps={fps} />;
  }
  if (state === "answered") return <Answered frame={frame} fps={fps} />;
  return <ChatScreen frame={frame} fps={fps} />;
}

function CallScreen({
  missed,
  frame,
  fps,
}: {
  missed: boolean;
  frame: number;
  fps: number;
}) {
  const pop = spring({ frame: frame - (missed ? 68 : 0), fps, config: { damping: 200 } });
  const ring = 1 + Math.sin(frame / 3) * 0.06;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
        padding: 44,
      }}
    >
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: missed ? "#3d1f2b" : "#2a2050",
          border: `2px solid ${missed ? RED : BRAND}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 66,
          transform: `scale(${missed ? 1 : ring})`,
        }}
      >
        {missed ? "📵" : "📞"}
      </div>

      <div
        style={{
          fontFamily: HEADING,
          fontWeight: 600,
          fontSize: 40,
          color: missed ? RED : TEXT,
          opacity: missed ? pop : 1,
        }}
      >
        {missed ? "Apel pierdut" : "Apel primit"}
      </div>
      <div style={{ fontFamily: BODY, fontSize: 27, color: DIM }}>21:40 · Sâmbătă</div>

      {!missed && (
        <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
          {[RED, GREEN].map((c) => (
            <div
              key={c}
              style={{
                width: 74,
                height: 74,
                borderRadius: "50%",
                background: c,
                opacity: c === GREEN ? 0.35 + Math.sin(frame / 4) * 0.25 : 0.85,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Answered({ frame, fps }: { frame: number; fps: number }) {
  const pop = spring({ frame: frame - 132, fps, config: { damping: 190 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
        padding: 44,
        opacity: pop,
      }}
    >
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: `radial-gradient(circle at 38% 32%, ${BRAND_LIGHT}, ${BRAND} 58%)`,
          boxShadow: `0 0 90px ${BRAND}cc`,
          transform: `scale(${1 + Math.sin(frame / 8) * 0.05})`,
        }}
      />

      <div style={{ fontFamily: HEADING, fontWeight: 600, fontSize: 38, color: TEXT }}>
        Receptio
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontFamily: BODY,
          fontSize: 25,
          color: GREEN,
        }}
      >
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: GREEN }} />
        Apel activ · 00:0{Math.min(9, Math.floor((frame - 132) / 12))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 9, height: 96 }}>
        {Array.from({ length: 21 }, (_, i) => {
          const w = Math.sin(frame / 3.2 + i * 0.62) * 0.5 + 0.5;
          return (
            <div
              key={i}
              style={{
                width: 7,
                height: Math.max(8, (0.2 + w * 0.8) * 96 * pop),
                borderRadius: 7,
                background: SIGNAL,
                opacity: 0.45 + w * 0.55,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

const CHAT = [
  { ai: true, t: "Bună seara! Cu ce vă pot ajuta?" },
  { ai: false, t: "Aș vrea o programare mâine." },
  { ai: true, t: "Am liber la 10:00 sau la 14:30." },
  { ai: false, t: "La 10 e perfect." },
  { ai: true, t: "Gata, mâine la 10:00. Trimit confirmarea." },
];

function ChatScreen({ frame, fps }: { frame: number; fps: number }) {
  const start = 228;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 122,
          background: "#0f2419",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "flex-end",
          gap: 15,
          padding: "0 26px 16px",
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: BRAND,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: HEADING,
            fontWeight: 700,
            fontSize: 21,
            color: "#fff",
          }}
        >
          R
        </div>
        <div>
          <div style={{ fontFamily: HEADING, fontWeight: 600, fontSize: 22, color: TEXT }}>
            Receptio
          </div>
          <div style={{ fontFamily: BODY, fontSize: 17, color: GREEN }}>online</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 138,
          left: 22,
          right: 22,
          display: "flex",
          flexDirection: "column",
          gap: 13,
        }}
      >
        {CHAT.map((m, i) => {
          const pop = spring({
            frame: frame - start - i * 15,
            fps,
            config: { damping: 200, stiffness: 140 },
          });
          return (
            <div
              key={m.t}
              style={{
                alignSelf: m.ai ? "flex-start" : "flex-end",
                maxWidth: "84%",
                padding: "14px 18px",
                borderRadius: 20,
                borderBottomLeftRadius: m.ai ? 6 : 20,
                borderBottomRightRadius: m.ai ? 20 : 6,
                background: m.ai ? "#271c53" : "#1e4034",
                fontFamily: BODY,
                fontSize: 21,
                lineHeight: 1.35,
                color: TEXT,
                opacity: pop,
                transform: `translateY(${interpolate(pop, [0, 1], [22, 0])}px) scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
              }}
            >
              {m.t}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          bottom: 32,
          height: 60,
          borderRadius: 30,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.09)",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          fontFamily: BODY,
          fontSize: 20,
          color: "rgba(255,255,255,0.28)",
        }}
      >
        Scrie un mesaj
      </div>
    </div>
  );
}
