/**
 * Cross-browser smoke check.
 *
 * Renders the homepage in real WebKit (Safari) and Chromium, at desktop and
 * iPhone sizes, at two scroll positions, and reports console errors, WebGL
 * availability and horizontal overflow. Screenshots land in .browser-check/.
 *
 *   npm run check:browsers          (dev server must be on :3333)
 */
import { webkit, chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";

const URL = process.env.CHECK_URL ?? "http://localhost:3333";
const OUT = ".browser-check";
mkdirSync(OUT, { recursive: true });

const results = [];

for (const [engine, launcher] of [["safari", webkit], ["chrome", chromium]]) {
  const browser = await launcher.launch();

  for (const [name, opts] of [
    ["desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }],
    ["iphone", devices["iPhone 14 Pro"]],
  ]) {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

    await page.goto(URL, { waitUntil: "load" });
    await page.waitForTimeout(5000);

    const base = await page.evaluate(() => {
      let webgl = false;
      try {
        const c = document.createElement("canvas");
        webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {}
      return {
        webgl,
        canvases: document.querySelectorAll("canvas").length,
        overflowsX:
          document.documentElement.scrollWidth > window.innerWidth + 1,
      };
    });

    for (const p of [0, 0.34]) {
      await page.evaluate((p) => {
        const t = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: t * p, behavior: "instant" });
      }, p);
      await page.waitForTimeout(2400);
      await page.screenshot({ path: `${OUT}/${engine}-${name}-${p}.png` });
    }

    results.push({ engine, name, ...base, errors: errors.slice(0, 5) });
    await ctx.close();
  }
  await browser.close();
}

console.table(results.map((r) => ({ ...r, errors: r.errors.length })));
const failed = results.filter((r) => !r.webgl || r.overflowsX || r.errors.length);
if (failed.length) {
  console.error("\nFAILURES:", JSON.stringify(failed, null, 2));
  process.exit(1);
}
console.log("\nAll engines clean.");
