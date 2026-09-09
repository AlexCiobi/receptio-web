import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage();
const b64 = readFileSync('/tmp/ref.mp4').toString('base64');
await p.setContent(`<body style="margin:0;background:#000"><video id=v src="data:video/mp4;base64,${b64}"></video></body>`);
const times = [0.4, 2, 4, 6, 8, 11, 14, 18, 22, 26, 30, 34, 38];
for (const t of times) {
  const png = await p.evaluate(async (t) => {
    const v = document.getElementById('v');
    await new Promise(r => { if (v.readyState >= 2) r(); else v.onloadeddata = r; });
    v.currentTime = t;
    await new Promise(r => { v.onseeked = r; setTimeout(r, 900); });
    const c = document.createElement('canvas');
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext('2d').drawImage(v, 0, 0);
    return c.toDataURL('image/jpeg', 0.72).split(',')[1];
  }, t);
  writeFileSync(`/tmp/ref-${String(t).padStart(4,'0')}.jpg`, Buffer.from(png, 'base64'));
}
console.log('frames written');
await b.close();
