// The recording behind the page's demo, one language: node film.mjs <language> <port>. Run through shoot.sh; cut.py edits it.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { launch, playText, quick } from './launch.mjs';
import { start, state, FILMS, finished } from './servers.mjs';
const lang = process.argv[2], port = +process.argv[3], stop = start(lang, port), dir = `${process.env.WORK}/film-${lang}`;
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
const { c, close } = await launch(lang, port, `f-${lang}`);
state.done.push(finished(FILMS[1]));
const p = await c.newPage(); await p.goto('https://www.youtube.com/'); await p.waitForTimeout(3000);
const q = await quick(p), cdp = await c.newCDPSession(p), frames = [], mouse = [], marks = {};
let at = { x: 900, y: 690 };
const now = () => Date.now() / 1000, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (click) => mouse.push([now(), at.x, at.y, click ? 1 : 0]);
async function to(x, y, ms) {
  const a = at, t0 = Date.now();
  for (;;) { const k = Math.min(1, (Date.now() - t0) / ms), e = k * k * (3 - 2 * k); at = { x: a.x + (x - a.x) * e, y: a.y + (y - a.y) * e }; await p.mouse.move(at.x, at.y); log(); if (k === 1) return; await sleep(12); }
}
const click = async () => { log(true); await p.mouse.click(at.x, at.y); };
const find = async (text, side = 640) => { for (let i = 0; i < 80; i++) { const b = (await q((t) => t === text || (text === '1080p' && t.includes(text)))).filter((b) => b.x < side && b.x < 400); if (b[0]) return b[0]; await sleep(100); } throw new Error(`no ${text}`); };
cdp.on('Page.screencastFrame', (f) => { const n = `${dir}/${String(frames.length).padStart(4, '0')}.jpg`; writeFileSync(n, Buffer.from(f.data, 'base64')); frames.push([f.metadata.timestamp, n]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await p.mouse.move(at.x, at.y); log();
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 2560, maxHeight: 1600, everyNthFrame: 1 });
marks.start = now(); await sleep(700);
await to(250, 235, 900); await sleep(250);
let b = await find('1080p'); await to(b.x, b.y, 600); await sleep(250);
state.step = 21; marks.send = now(); await click(); await sleep(500); await to(300, 250, 700);
b = await find(playText(lang)); marks.ready = now(); await sleep(500); await to(b.x, b.y, 600); await sleep(250); marks.play = now(); await click(); await sleep(1300);
const f = p.frames().find((x) => x.url().includes('overlay.html'));
const r = await f.locator('media-time-range').boundingBox();
await to(r.x + 10 + (r.width - 20) * 0.5, r.y + r.height / 2, 900); await sleep(150); marks.seek = now(); await click(); await sleep(500); await to(1000, 640, 700); await sleep(3300);
marks.end = now();
await cdp.send('Page.stopScreencast'); writeFileSync(`${dir}/log.json`, JSON.stringify({ frames, mouse, marks }));
console.log(lang, frames.length, Object.entries(marks).map(([k, v]) => `${k} ${(v - marks.start).toFixed(1)}`).join(' '));
await close(); stop(); process.exit();
