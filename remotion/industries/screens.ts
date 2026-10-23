/**
 * Phone screens for the four businesses: ringing, the call as it happens,
 * and the booking it ended in. Drawn per frame on a 2D canvas.
 */

import { SCREEN_H, SCREEN_W } from "../social3d/screens";

const BRAND = "#7C3AED";
const GREEN = "#22c55e";
const TEXT = "#F6F3FF";
const DIM = "#B4ACCB";

type Ctx = CanvasRenderingContext2D;

export type Biz = {
  key: string;
  time: string; // the phone's clock when it rings
  name: string; // on the phone
  label: string; // caption
  accent: string;
  caller: string;
  ask: string; // what the caller says, shown as text
  reply: string; // what Receptio says (also spoken)
  booked: [string, string]; // two lines on the confirmation
};

function round(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx: Ctx, text: string, maxWidth: number) {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > maxWidth && line) {
      out.push(line);
      line = w;
    } else line = next;
  }
  if (line) out.push(line);
  return out;
}

function ground(ctx: Ctx, accent: string, time: string) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, "#1a1040");
  g.addColorStop(1, "#07040f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const r = ctx.createRadialGradient(SCREEN_W / 2, 360, 20, SCREEN_W / 2, 360, 420);
  r.addColorStop(0, `${accent}40`);
  r.addColorStop(1, `${accent}00`);
  ctx.fillStyle = r;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.fillStyle = TEXT;
  ctx.font = "600 26px 'DM Sans', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(time, 44, 58);
  ctx.textAlign = "right";
  ctx.fillText("5G  ▮▮▮", SCREEN_W - 44, 58);
  ctx.textAlign = "left";
}

export function drawRinging(ctx: Ctx, t: number, b: Biz) {
  ground(ctx, b.accent, b.time);
  const cx = SCREEN_W / 2;
  const cy = 420;
  ctx.textAlign = "center";
  ctx.fillStyle = DIM;
  ctx.font = "500 27px 'DM Sans', sans-serif";
  ctx.fillText(`Apel de intrare · ${b.name}`, cx, 210);
  for (let i = 0; i < 3; i++) {
    const phase = (t * 0.9 + i / 3) % 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 92 + phase * 120, 0, Math.PI * 2);
    ctx.strokeStyle = b.accent;
    ctx.globalAlpha = (1 - phase) * 0.6;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.fillStyle = "#3b2a7a";
  ctx.fill();
  ctx.fillStyle = TEXT;
  ctx.font = "700 60px 'Bricolage Grotesque', sans-serif";
  ctx.fillText(b.caller.split(" ").map((w) => w[0]).join(""), cx, cy + 21);
  ctx.font = "700 50px 'Bricolage Grotesque', sans-serif";
  ctx.fillText(b.caller, cx, 620);
  const pulse = 1 + Math.sin(t * 9) * 0.05;
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(150, 1070, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.arc(SCREEN_W - 150, 1070, 62 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = "left";
}

/** The call: Receptio on the line, the caller's question, her answer. */
export function drawTalk(ctx: Ctx, t: number, b: Biz, askAt: number, replyAt: number) {
  ground(ctx, b.accent, b.time);
  ctx.fillStyle = BRAND;
  ctx.beginPath();
  ctx.arc(76, 140, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = TEXT;
  ctx.font = "700 30px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Receptio", 122, 132);
  ctx.fillStyle = GREEN;
  ctx.font = "600 23px 'DM Sans', sans-serif";
  ctx.fillText(`● În apel · ${b.name}`, 122, 166);

  const speaking = t >= replyAt;
  for (let i = 0; i < 34; i++) {
    const x = 50 + i * ((SCREEN_W - 100) / 33);
    const amp = speaking ? 0.25 + 0.75 * Math.abs(Math.sin(t * 7.3 + i * 0.7) * Math.sin(t * 2.1 + i * 0.31)) : 0.12;
    const h = 10 + amp * 70;
    ctx.fillStyle = speaking ? b.accent : "#4b4370";
    round(ctx, x - 4, 270 - h / 2, 8, h, 4);
    ctx.fill();
  }

  ctx.font = "500 29px 'DM Sans', sans-serif";
  let y = 400;
  const bubble = (side: "user" | "ai", text: string, at: number) => {
    if (t < at) return;
    const a = Math.min(1, (t - at) / 0.22);
    const lines = wrap(ctx, text, 380);
    const w = Math.max(...lines.map((s) => ctx.measureText(s).width)) + 46;
    const h = lines.length * 40 + 32;
    const x = side === "ai" ? 40 : SCREEN_W - 40 - w;
    ctx.globalAlpha = a;
    ctx.fillStyle = side === "ai" ? "#2a1d63" : "#3a3360";
    round(ctx, x, y + (1 - a) * 22, w, h, 24);
    ctx.fill();
    ctx.fillStyle = TEXT;
    lines.forEach((s, i) => ctx.fillText(s, x + 23, y + (1 - a) * 22 + 46 + i * 40));
    ctx.globalAlpha = 1;
    y += h + 20;
  };
  bubble("user", b.ask, askAt);
  bubble("ai", b.reply, replyAt);
}

/** Done: what is now in the diary. */
export function drawBooked(ctx: Ctx, t: number, b: Biz, at: number) {
  ground(ctx, b.accent, b.time);
  const a = Math.min(1, Math.max(0, (t - at) / 0.3));
  const cx = SCREEN_W / 2;
  ctx.textAlign = "center";
  ctx.globalAlpha = a;
  ctx.beginPath();
  ctx.arc(cx, 470, 120 * (0.8 + a * 0.2), 0, Math.PI * 2);
  ctx.fillStyle = "rgba(34,197,94,0.18)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, 470, 86, 0, Math.PI * 2);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.strokeStyle = "#062b14";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 38, 472);
  ctx.lineTo(cx - 8, 502);
  ctx.lineTo(cx + 42, 440);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.font = "700 58px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Programat", cx, 680);
  ctx.font = "500 32px 'DM Sans', sans-serif";
  ctx.fillStyle = DIM;
  ctx.fillText(b.booked[0], cx, 742);
  ctx.fillText(b.booked[1], cx, 790);
  ctx.fillStyle = b.accent;
  ctx.font = "600 28px 'DM Sans', sans-serif";
  ctx.fillText(b.name, cx, 880);
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
}
