// The still captures, one language: node shoot.mjs <language> <port>. Run through shoot.sh.
import { launch, playText, quick } from './launch.mjs';
import { start, state, FILMS, finished, item } from './servers.mjs';
const lang = process.argv[2], port = +process.argv[3], stop = start(lang, port), S = 'https://www.youtube.com/';
const { c, sw, id, close } = await launch(lang, port, `s-${lang}`);
const out = (n) => `${process.env.WORK}/out/${lang}-${n}.png`, wait = (p, ms) => p.waitForTimeout(ms);
const [spring, cosmos, llama, bunny, glass] = FILMS;
state.done.push(finished(cosmos), finished(spring)); state.queue.push(item(llama, { status: 'downloading', percent: 64, speed: 9e6, eta: 8 }));
const p = await c.newPage(); p.setDefaultTimeout(6000);
await p.goto(S); await wait(p, 2500);
let q = await quick(p);
const b = await p.locator('.card .th').nth(3).boundingBox();
await p.mouse.move(b.x + 200, b.y + 90); await p.mouse.move(b.x + 210, b.y + 95); await wait(p, 400);
await p.screenshot({ path: out('home') });
console.log(lang, 'home', (await q(() => true)).map((x) => x.t).join(','), '|', await p.title());
// watch page, menu open
state.done = [finished(cosmos)];
await p.goto(`${S}watch?v=${spring.id}`); await wait(p, 3500); q = await quick(p);
let k = await q(() => true); console.log(lang, 'watch', JSON.stringify(k));
const main = k.filter((x) => x.y > 100 && x.x < 860); 
await p.mouse.click(main.at(-1).x, main.at(-1).y); await wait(p, 400); await p.screenshot({ path: out('watch') });
await p.keyboard.press('Escape');
// popup, over that page
const tab = await sw.evaluate(async () => (await chrome.tabs.query({ url: 'https://www.youtube.com/*' }))[0].id);
const o = await c.newPage(); o.setDefaultTimeout(6000); await o.setViewportSize({ width: 380, height: 580 });
await o.goto(`chrome-extension://${id}/popup/popup.html?tab=${tab}`); await wait(o, 1500);
await o.locator('#links-toggle').click().catch(() => {}); await wait(o, 200);
await o.locator('.item label').nth(0).click(); await o.locator('.item label').nth(2).click(); await wait(o, 200);
await o.screenshot({ path: out('popup'), fullPage: true });
// player
await p.bringToFront(); state.done.unshift(finished(spring)); await p.goto(S); await wait(p, 2800); q = await quick(p);
k = await q((t) => t === playText(lang)); k.sort((a, z) => a.x - z.x);
await p.mouse.click(k[0].x, k[0].y); await wait(p, 1800);
const f = p.frames().find((x) => x.url().includes('overlay.html'));
await f.evaluate(() => { const v = document.getElementById('video'); v.muted = true; v.currentTime = 233; }); await wait(p, 1500);
await f.evaluate(() => document.getElementById('video').pause()); await p.mouse.move(640, 500); await wait(p, 500); await p.screenshot({ path: out('player') });
await f.evaluate(() => { const v = document.getElementById('video'); v.currentTime = v.duration - .4; v.play(); }); await wait(p, 2500); await p.screenshot({ path: out('end') });
// settings
const s = await c.newPage(); await s.setViewportSize({ width: 1180, height: 820 }); await s.goto(`chrome-extension://${id}/options/options.html`); await wait(s, 1200);
for (const t of ['thumbs', 'player', 'menu', 'icon', 'title', 'server']) { await s.click(`#tab-${t}`); await s.mouse.move(2, 2); await wait(s, 250); await s.screenshot({ path: out(`set-${t}`) }); }
// the browser's extensions page
await s.setViewportSize({ width: 1000, height: 560 }); await s.goto('chrome://extensions'); await wait(s, 1200);
await s.evaluate(() => { document.querySelector('extensions-manager').shadowRoot.querySelector('extensions-toolbar').shadowRoot.querySelector('#devMode').click(); }).catch((e) => console.log(e.message.slice(0, 120)));
await wait(s, 500);
// The automated browser says it is managed by an organisation: not what a reader sees.
await s.evaluate(() => { const hide = (r) => { for (const e of r.querySelectorAll('*')) { if (/managed/i.test(e.id + e.className + e.tagName)) e.style.display = 'none'; if (e.shadowRoot) hide(e.shadowRoot); } }; hide(document); });
await wait(s, 300); await s.screenshot({ path: out('ext') });
await close(); stop(); process.exit();
