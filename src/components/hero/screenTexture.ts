import * as THREE from "three";

/**
 * Draws the live-call UI onto a canvas so the phone's screen shows the product
 * instead of glowing as a flat coloured slab.
 *
 * Returns a texture plus a `draw(time, level)` you can call each frame; the
 * waveform is animated, everything else is static.
 */
export type Line = { side: "ai" | "user"; text: string; text2?: string };

export function createScreenTexture(
  business = "Clinica DentPlus",
  script?: Line[],
) {
  const W = 512;
  const H = 1024;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const bubbles: Line[] = script ?? [
    { side: "ai", text: "Bună ziua, ați sunat la", text2: business + "." },
    { side: "user", text: "Aș vrea o programare", text2: "pentru o consultație." },
    { side: "ai", text: "Am liber marți la 10:00", text2: "sau joi la 14:30." },
    { side: "user", text: "Marți la 10 e perfect." },
    { side: "ai", text: "V-am programat marți,", text2: "ora 10:00. Trimit SMS." },
  ];

  function roundRect(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw(time: number, level: number) {
    // Background
    ctx.fillStyle = "#0a0518";
    ctx.fillRect(0, 0, W, H);

    // Dynamic Island — the single clearest "this is an iPhone" cue.
    ctx.fillStyle = "#000000";
    roundRect(W / 2 - 62, 26, 124, 36, 18);
    ctx.fill();
    // camera dot inside it
    ctx.fillStyle = "#101828";
    ctx.beginPath();
    ctx.arc(W / 2 + 40, 44, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e2a44";
    ctx.beginPath();
    ctx.arc(W / 2 + 40, 44, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Header
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(58, 132, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 25px system-ui, sans-serif";
    ctx.fillText("R", 49, 141);

    ctx.font = "600 27px system-ui, sans-serif";
    ctx.fillText("Receptio AI", 100, 126);

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(108, 150, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "400 20px system-ui, sans-serif";
    ctx.fillText("Apel activ", 122, 157);

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.font = "400 20px ui-monospace, monospace";
    ctx.fillText("00:09", 400, 136);

    // Waveform
    const cx = W / 2;
    const cy = 246;
    const bars = 26;
    for (let i = 0; i < bars; i++) {
      const wave =
        Math.sin(time * 3 + i * 0.7) * 0.5 + 0.5;
      const h = 8 + wave * 52 * (0.35 + level * 0.65);
      const x = cx - (bars * 9) / 2 + i * 9;
      ctx.fillStyle = `rgba(255,255,255,${0.3 + wave * 0.45})`;
      roundRect(x, cy - h / 2, 4.5, h, 2.5);
      ctx.fill();
    }

    // Divider
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(36, 304);
    ctx.lineTo(W - 36, 304);
    ctx.stroke();

    // Transcript
    let y = 344;
    ctx.font = "400 21px system-ui, sans-serif";
    for (const b of bubbles) {
      const isAi = b.side === "ai";
      const lines = b.text2 ? 2 : 1;
      const bh = 34 + lines * 28;
      const bw = 320;
      const x = isAi ? 36 : W - 36 - bw;

      ctx.fillStyle = isAi ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.055)";
      roundRect(x, y, bw, bh, 18);
      ctx.fill();

      if (isAi) {
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        ctx.font = "600 14px system-ui, sans-serif";
        ctx.fillText("RECEPTA", x + 20, y + 24);
      }

      ctx.fillStyle = isAi ? "#ffffff" : "rgba(255,255,255,0.72)";
      ctx.font = "400 21px system-ui, sans-serif";
      ctx.fillText(b.text, x + 20, y + (isAi ? 50 : 38));
      if (b.text2) ctx.fillText(b.text2, x + 20, y + (isAi ? 78 : 66));

      y += bh + 18;
    }

    // home indicator
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    roundRect(W / 2 - 70, H - 26, 140, 6, 3);
    ctx.fill();

    texture.needsUpdate = true;
  }

  draw(0, 0.5);

  return { texture, draw, dispose: () => texture.dispose() };
}
