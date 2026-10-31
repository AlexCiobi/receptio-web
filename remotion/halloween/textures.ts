/**
 * Everything flat in the Halloween scene: the agenda board, the desk clock,
 * the counter front, the pumpkin's face, the table grain and the window sky.
 * Drawn on 2D canvases and used as textures; every drawing is a function of
 * its inputs, so a render is the same every time.
 */

type Ctx = CanvasRenderingContext2D;

export const ORANGE = "#FF8A2A";
export const MINT = "#7DF9D9";
export const NIGHT = "#0B1322";

function round(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A small seeded random, so the grain and stars land in the same place every render. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const BOARD_W = 820;
export const BOARD_H = 1080;

export type Slot = { time: string; who: string; what: string; at: number };

/** Where each row sits on the board, in canvas pixels (centre of the row). */
export const ROW_TOP = 236;
export const ROW_H = 104;

/**
 * The clinic's agenda for tomorrow. Rows are empty until their booking lands
 * (`at`, in frames); a fresh row glows for a moment, then settles.
 */
export function drawBoard(ctx: Ctx, f: number, slots: Slot[], morning: number) {
  const g = ctx.createLinearGradient(0, 0, 0, BOARD_H);
  g.addColorStop(0, "#17202F");
  g.addColorStop(1, "#0E141F");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BOARD_W, BOARD_H);

  ctx.textBaseline = "middle";
  ctx.fillStyle = ORANGE;
  ctx.font = "500 30px 'JetBrains Mono', monospace";
  ctx.fillText("CLINICA DENTPLUS", 56, 70);
  ctx.fillStyle = "#F4F1EA";
  ctx.font = "700 64px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Agenda de mâine", 54, 140);

  const booked = slots.filter((s) => f >= s.at).length;
  slots.forEach((s, i) => {
    const y = ROW_TOP + i * ROW_H;
    const on = f >= s.at;
    const fresh = on ? Math.max(0, 1 - (f - s.at) / 26) : 0;
    round(ctx, 40, y, BOARD_W - 80, ROW_H - 16, 22);
    if (on) {
      ctx.fillStyle = `rgba(125,249,217,${0.13 + fresh * 0.5})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(125,249,217,${0.45 + fresh * 0.55})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = "rgba(244,241,234,0.18)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const cy = y + (ROW_H - 16) / 2;
    ctx.fillStyle = on ? "#F4F1EA" : "rgba(244,241,234,0.35)";
    ctx.font = "500 34px 'JetBrains Mono', monospace";
    ctx.fillText(s.time, 70, cy);
    if (on) {
      ctx.font = "700 34px 'DM Sans', sans-serif";
      ctx.fillStyle = "#F4F1EA";
      ctx.fillText(s.who, 210, cy - 16);
      ctx.font = "400 27px 'DM Sans', sans-serif";
      ctx.fillStyle = "rgba(244,241,234,0.7)";
      ctx.fillText(s.what, 210, cy + 21);
      // the tick
      ctx.beginPath();
      ctx.arc(BOARD_W - 96, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = MINT;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(BOARD_W - 107, cy + 1);
      ctx.lineTo(BOARD_W - 99, cy + 9);
      ctx.lineTo(BOARD_W - 84, cy - 8);
      ctx.strokeStyle = "#0E141F";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    } else {
      ctx.font = "400 30px 'DM Sans', sans-serif";
      ctx.fillText("liber", 210, cy);
    }
  });

  const y = ROW_TOP + slots.length * ROW_H + 18;
  ctx.fillStyle = morning > 0 ? `rgba(255,138,42,${0.2 + morning * 0.8})` : "rgba(255,138,42,0.2)";
  round(ctx, 40, y, BOARD_W - 80, 92, 46);
  ctx.fill();
  ctx.fillStyle = morning > 0.5 ? "#1A1208" : "#F4F1EA";
  ctx.font = "700 38px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(booked === slots.length ? `${booked} programări noi · plin` : `${booked} programări noi`, BOARD_W / 2, y + 47);
  ctx.textAlign = "left";
}

/** Digits of a small flip clock. `minutes` since midnight, any real number. */
export function drawClock(ctx: Ctx, minutes: number, glow: number) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  ctx.fillStyle = "#0A0A0E";
  ctx.fillRect(0, 0, W, H);
  const m = ((Math.floor(minutes) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, "0");
  const mm = String(m % 60).padStart(2, "0");
  const digits = [hh[0], hh[1], mm[0], mm[1]];
  const cw = 104;
  const gap = 14;
  const x0 = (W - (cw * 4 + gap * 3 + 40)) / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  digits.forEach((d, i) => {
    const x = x0 + i * (cw + gap) + (i >= 2 ? 40 : 0);
    round(ctx, x, 30, cw, H - 60, 14);
    ctx.fillStyle = "#1C1C24";
    ctx.fill();
    ctx.fillStyle = "#000";
    ctx.fillRect(x, H / 2 - 2, cw, 4);
    ctx.fillStyle = `rgba(255,${150 + glow * 40},${70 + glow * 60},1)`;
    ctx.font = "700 150px 'JetBrains Mono', monospace";
    ctx.fillText(d, x + cw / 2, H / 2 + 6);
  });
  ctx.fillStyle = ORANGE;
  const cx = x0 + 2 * (cw + gap) + 13;
  ctx.beginPath();
  ctx.arc(cx, H / 2 - 30, 9, 0, Math.PI * 2);
  ctx.arc(cx, H / 2 + 30, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = "left";
}

/** Front of the reception counter: the clinic's tooth mark and name. */
export function drawCounter(ctx: Ctx) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#EFE6D6");
  g.addColorStop(1, "#D9CBB3");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // vertical slats
  for (let x = 0; x < W; x += 64) {
    ctx.fillStyle = "rgba(120,90,60,0.08)";
    ctx.fillRect(x, 0, 3, H);
  }
  ctx.save();
  ctx.translate(W / 2 - 250, H / 2);
  tooth(ctx, 0, 0, 1.0, "#2C7A6B");
  ctx.restore();
  ctx.fillStyle = "#24302E";
  ctx.textBaseline = "middle";
  ctx.font = "700 108px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("DentPlus", W / 2 - 170, H / 2 - 14);
  ctx.font = "500 40px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#6B5A44";
  ctx.fillText("RECEPȚIE", W / 2 - 166, H / 2 + 70);
}

function tooth(ctx: Ctx, x: number, y: number, s: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(-70, -60);
  ctx.bezierCurveTo(-110, -60, -100, 10, -78, 40);
  ctx.bezierCurveTo(-60, 70, -58, 105, -40, 110);
  ctx.bezierCurveTo(-20, 115, -18, 50, 0, 50);
  ctx.bezierCurveTo(18, 50, 20, 115, 40, 110);
  ctx.bezierCurveTo(58, 105, 60, 70, 78, 40);
  ctx.bezierCurveTo(100, 10, 110, -60, 70, -60);
  ctx.bezierCurveTo(40, -60, 25, -45, 0, -45);
  ctx.bezierCurveTo(-25, -45, -40, -60, -70, -60);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/** A neon tooth for the back wall, on a transparent canvas. */
export function drawNeonTooth(ctx: Ctx) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W / 2, H / 2 - 10);
  ctx.scale(1.5, 1.5);
  ctx.beginPath();
  ctx.moveTo(-70, -60);
  ctx.bezierCurveTo(-110, -60, -100, 10, -78, 40);
  ctx.bezierCurveTo(-60, 70, -58, 105, -40, 110);
  ctx.bezierCurveTo(-20, 115, -18, 50, 0, 50);
  ctx.bezierCurveTo(18, 50, 20, 115, 40, 110);
  ctx.bezierCurveTo(58, 105, 60, 70, 78, 40);
  ctx.bezierCurveTo(100, 10, 110, -60, 70, -60);
  ctx.bezierCurveTo(40, -60, 25, -45, 0, -45);
  ctx.bezierCurveTo(-25, -45, -40, -60, -70, -60);
  ctx.closePath();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 9;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
}

/**
 * The pumpkin's colour and glow maps, laid out for a SphereGeometry: the face
 * sits at u = 0.25 (facing +z) on the equator.
 */
export function drawPumpkin(color: Ctx, glow: Ctx) {
  const W = color.canvas.width;
  const H = color.canvas.height;
  const r = rng(7);
  const g = color.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#B9561A");
  g.addColorStop(0.5, "#F07D24");
  g.addColorStop(1, "#A34A16");
  color.fillStyle = g;
  color.fillRect(0, 0, W, H);
  for (let i = 0; i < 400; i++) {
    color.fillStyle = `rgba(255,200,120,${r() * 0.06})`;
    color.fillRect(r() * W, r() * H, 2 + r() * 6, 30 + r() * 80);
  }
  glow.fillStyle = "#000";
  glow.fillRect(0, 0, W, H);

  const face = (ctx: Ctx, fill: string) => {
    ctx.fillStyle = fill;
    const cx = W * 0.25;
    const cy = H * 0.5;
    const tri = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x - s, y + s * 0.6);
      ctx.lineTo(x + s, y + s * 0.6);
      ctx.lineTo(x, y - s * 0.9);
      ctx.closePath();
      ctx.fill();
    };
    tri(cx - 62, cy - 52, 34);
    tri(cx + 62, cy - 52, 34);
    tri(cx, cy - 4, 16);
    // jagged grin
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy + 20);
    ctx.quadraticCurveTo(cx, cy + 70, cx + 120, cy + 20);
    ctx.lineTo(cx + 95, cy + 70);
    ctx.lineTo(cx + 60, cy + 58);
    ctx.lineTo(cx + 40, cy + 92);
    ctx.lineTo(cx + 12, cy + 74);
    ctx.lineTo(cx - 12, cy + 96);
    ctx.lineTo(cx - 40, cy + 74);
    ctx.lineTo(cx - 62, cy + 98);
    ctx.lineTo(cx - 95, cy + 70);
    ctx.closePath();
    ctx.fill();
  };
  face(color, "#2A1206");
  face(glow, "#FFC266");
}

/** Wood grain for the table top, tiled. */
export function drawWood(ctx: Ctx) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const r = rng(3);
  ctx.fillStyle = "#6E4A2E";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) {
    const y = r() * H;
    const a = 0.03 + r() * 0.08;
    ctx.strokeStyle = r() > 0.5 ? `rgba(40,22,10,${a})` : `rgba(200,150,100,${a * 0.7})`;
    ctx.lineWidth = 1 + r() * 4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 32) ctx.lineTo(x, y + Math.sin(x / 140 + i) * 6 + Math.sin(x / 37 + i * 3) * 1.5);
    ctx.stroke();
  }
  // planks
  for (let y = 0; y < H; y += H / 4) {
    ctx.fillStyle = "rgba(20,10,4,0.5)";
    ctx.fillRect(0, y, W, 3);
  }
}

/** Night sky that warms into morning; `dawn` 0..1. */
export function drawSky(ctx: Ctx, dawn: number) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * dawn)).join(",")})`;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, mix([8, 14, 34], [120, 170, 230]));
  g.addColorStop(0.7, mix([22, 34, 70], [255, 196, 140]));
  g.addColorStop(1, mix([40, 46, 80], [255, 160, 100]));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const r = rng(11);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(255,255,255,${(0.3 + r() * 0.7) * (1 - dawn)})`;
    ctx.fillRect(r() * W, r() * H * 0.7, 2, 2);
  }
  // the moon sets, the sun comes up
  ctx.fillStyle = `rgba(240,240,255,${1 - dawn})`;
  ctx.beginPath();
  ctx.arc(W * 0.66, H * (0.3 + dawn * 0.5), 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(8,14,34,${1 - dawn})`;
  ctx.beginPath();
  ctx.arc(W * 0.66 + 20, H * (0.3 + dawn * 0.5) - 12, 40, 0, Math.PI * 2);
  ctx.fill();
  if (dawn > 0) {
    const sy = H * (1.1 - dawn * 0.45);
    const sg = ctx.createRadialGradient(W * 0.35, sy, 10, W * 0.35, sy, 260);
    sg.addColorStop(0, `rgba(255,236,190,${dawn})`);
    sg.addColorStop(0.25, `rgba(255,200,120,${dawn * 0.8})`);
    sg.addColorStop(1, "rgba(255,160,90,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, H);
  }
}
