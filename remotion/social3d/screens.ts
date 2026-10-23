/**
 * What the phone and the diary card show, drawn on a 2D canvas each frame and
 * used as a texture. Everything is a function of the frame, so a render is
 * the same every time.
 */

export const SCREEN_W = 585;
export const SCREEN_H = 1266;

const INK = "#0d0822";
const BRAND = "#7C3AED";
const BRAND_LIGHT = "#a78bfa";
const SIGNAL = "#22d3ee";
const GREEN = "#22c55e";
const TEXT = "#F6F3FF";
const DIM = "#B4ACCB";

type Ctx = CanvasRenderingContext2D;

function round(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function statusBar(ctx: Ctx, time = "21:40") {
  ctx.fillStyle = TEXT;
  ctx.font = "600 26px 'DM Sans', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(time, 44, 58);
  ctx.textAlign = "right";
  ctx.fillText("5G  ▮▮▮", SCREEN_W - 44, 58);
  ctx.textAlign = "left";
}

function wrap(ctx: Ctx, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** An incoming call nobody at the clinic is there to take. `t` in seconds. */
export function drawIncoming(ctx: Ctx, t: number) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, "#1c1145");
  g.addColorStop(1, "#07040f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  statusBar(ctx);

  ctx.textAlign = "center";
  ctx.fillStyle = DIM;
  ctx.font = "500 26px 'DM Sans', sans-serif";
  ctx.fillText("Apel de intrare · Clinica DentPlus", SCREEN_W / 2, 210);

  const cx = SCREEN_W / 2;
  const cy = 420;
  for (let i = 0; i < 3; i++) {
    const phase = (t * 0.9 + i / 3) % 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 92 + phase * 120, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(167,139,250,${(1 - phase) * 0.55})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.fillStyle = "#3b2a7a";
  ctx.fill();
  ctx.fillStyle = TEXT;
  ctx.font = "700 64px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("PN", cx, cy + 22);

  ctx.font = "700 50px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Pacient nou", cx, 620);
  ctx.fillStyle = DIM;
  ctx.font = "500 28px 'DM Sans', sans-serif";
  ctx.fillText("mobil · 0744 ••• 312", cx, 666);

  // Decline / accept, the accept one breathing.
  const pulse = 1 + Math.sin(t * 9) * 0.05;
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(150, 1070, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.arc(SCREEN_W - 150, 1070, 62 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = TEXT;
  ctx.font = "600 24px 'DM Sans', sans-serif";
  ctx.fillText("Respinge", 150, 1170);
  ctx.fillText("Răspunde", SCREEN_W - 150, 1170);
  ctx.textAlign = "left";
}

export type Line = { side: "ai" | "user"; text: string; at: number };

/** The call as Receptio takes it: timer, live voice, what was said. */
export function drawCall(ctx: Ctx, t: number, since: number, lines: Line[]) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, "#160d3a");
  g.addColorStop(1, INK);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  statusBar(ctx);

  // Header: who picked up.
  ctx.fillStyle = BRAND;
  ctx.beginPath();
  ctx.arc(76, 140, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = TEXT;
  ctx.font = "700 30px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Receptio", 122, 132);
  ctx.fillStyle = GREEN;
  ctx.font = "600 23px 'DM Sans', sans-serif";
  const secs = Math.max(0, Math.floor(t - since));
  ctx.fillText(`● În apel · 00:${String(secs).padStart(2, "0")}`, 122, 166);

  // Live voice: bars that move while she speaks.
  const bars = 34;
  for (let i = 0; i < bars; i++) {
    const x = 50 + i * ((SCREEN_W - 100) / (bars - 1));
    const amp = 0.25 + 0.75 * Math.abs(Math.sin(t * 7.3 + i * 0.7) * Math.sin(t * 2.1 + i * 0.31));
    const h = 10 + amp * 70;
    const grad = ctx.createLinearGradient(0, 270 - h / 2, 0, 270 + h / 2);
    grad.addColorStop(0, SIGNAL);
    grad.addColorStop(1, BRAND_LIGHT);
    ctx.fillStyle = grad;
    round(ctx, x - 4, 270 - h / 2, 8, h, 4);
    ctx.fill();
  }

  // Transcript, newest at the bottom.
  ctx.font = "500 27px 'DM Sans', sans-serif";
  let y = 390;
  for (const line of lines) {
    if (t < line.at) continue;
    const appear = Math.min(1, (t - line.at) / 0.25);
    const text = wrap(ctx, line.text, 360);
    const w = Math.max(...text.map((s) => ctx.measureText(s).width)) + 44;
    const h = text.length * 38 + 30;
    const x = line.side === "ai" ? 40 : SCREEN_W - 40 - w;
    ctx.globalAlpha = appear;
    ctx.fillStyle = line.side === "ai" ? "#2a1d63" : "#3a3360";
    round(ctx, x, y + (1 - appear) * 20, w, h, 22);
    ctx.fill();
    ctx.fillStyle = TEXT;
    text.forEach((s, i) => ctx.fillText(s, x + 22, y + (1 - appear) * 20 + 44 + i * 38));
    ctx.globalAlpha = 1;
    y += h + 18;
  }
}

/** A real screenshot, filling the screen. */
export function drawImage(ctx: Ctx, img: HTMLImageElement) {
  ctx.drawImage(img, 0, 0, SCREEN_W, SCREEN_H);
}

export const CARD_W = 760;
export const CARD_H = 900;

export type Booking = { time: string; name: string; what: string; via: string; at: number };

/** Tomorrow's diary filling up by itself. */
export function drawDiary(ctx: Ctx, t: number, rows: Booking[]) {
  const g = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  g.addColorStop(0, "#1d1450");
  g.addColorStop(1, "#0c0726");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.fillStyle = BRAND_LIGHT;
  ctx.font = "600 30px 'DM Sans', sans-serif";
  ctx.fillText("AGENDA · MÂINE", 56, 92);
  ctx.fillStyle = TEXT;
  ctx.font = "700 54px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Programări noi", 56, 160);

  let y = 220;
  for (const r of rows) {
    if (t < r.at) continue;
    const a = Math.min(1, (t - r.at) / 0.3);
    ctx.globalAlpha = a;
    const x = 40 + (1 - a) * 60;
    ctx.fillStyle = "rgba(167,139,250,0.12)";
    round(ctx, x, y, CARD_W - 80, 130, 26);
    ctx.fill();
    ctx.fillStyle = TEXT;
    ctx.font = "700 44px 'Bricolage Grotesque', sans-serif";
    ctx.fillText(r.time, x + 30, y + 80);
    ctx.font = "600 32px 'DM Sans', sans-serif";
    ctx.fillText(r.name, x + 190, y + 58);
    ctx.fillStyle = DIM;
    ctx.font = "500 26px 'DM Sans', sans-serif";
    ctx.fillText(`${r.what} · ${r.via}`, x + 190, y + 98);
    ctx.fillStyle = GREEN;
    ctx.beginPath();
    ctx.arc(x + CARD_W - 130, y + 65, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    y += 150;
  }

  ctx.fillStyle = "rgba(34,197,94,0.14)";
  round(ctx, 40, CARD_H - 170, CARD_W - 80, 120, 26);
  ctx.fill();
  ctx.fillStyle = GREEN;
  ctx.font = "700 40px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Apeluri ratate: 0", 80, CARD_H - 95);
}
