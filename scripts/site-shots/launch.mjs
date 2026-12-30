import { createRequire } from 'node:module';
import { rmSync, cpSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { localeFolder } from '../../lib/i18n.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const REPO = new URL('../../', import.meta.url).pathname, here = `${process.env.WORK}/`;
// The extension as it is in the repository; the only patch grants the stand-in MeTube beforehand.
/** What the quick button says once the video is in MeTube, in that language. */
export const playText = (lang) => JSON.parse(readFileSync(`${REPO}_locales/${localeFolder(lang)}/messages.json`)).popupPlay.message;
export async function launch(lang, port, name, { width = 1280, height = 800 } = {}) {
  const ext = `${here}ext-${name}`, dir = `${here}prof-${name}`;
  for (const d of [ext, dir]) rmSync(d, { recursive: true, force: true });
  mkdirSync(ext);
  for (const f of ['manifest.json', 'background.js', '_locales', 'content', 'icons', 'lib', 'options', 'overlay', 'popup', 'sw', 'ui', 'vendor']) cpSync(REPO + f, `${ext}/${f}`, { recursive: true });
  const m = JSON.parse(readFileSync(`${ext}/manifest.json`));
  m.host_permissions.push('https://metube.example.com/*');
  writeFileSync(`${ext}/manifest.json`, JSON.stringify(m));
  const c = await chromium.launchPersistentContext(dir, { channel: 'chromium', ignoreHTTPSErrors: true, viewport: { width, height }, deviceScaleFactor: 2, colorScheme: 'light', args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, `--lang=${lang}`, '--no-proxy-server', '--ignore-certificate-errors', '--autoplay-policy=no-user-gesture-required', '--force-device-scale-factor=2', `--host-resolver-rules=MAP metube.example.com:443 127.0.0.1:${port + 1}, MAP * 127.0.0.1:${port}`], env: { ...process.env, LANGUAGE: lang.replace('-', '_') } });
  const sw = c.serviceWorkers()[0] || (await c.waitForEvent('serviceworker'));
  await sw.evaluate(() => new Promise((r) => setTimeout(r, 600)));
  await sw.evaluate((s) => chrome.storage.local.set({ settings: s }), { baseUrl: 'https://metube.example.com' });
  return { c, sw, id: sw.url().split('/')[2], close: () => Promise.race([c.close(), new Promise((r) => setTimeout(r, 2500))]) };
}
/** Centre of a button inside the extension's closed shadow roots, by its text. */
export async function quick(page) {
  const cdp = await page.context().newCDPSession(page);
  return async (match) => {
    const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
    const out = [];
    const text = (n) => (n.nodeName === '#text' ? n.nodeValue : (n.children || []).map(text).join(''));
    const walk = (n, on) => {
      if (n.nodeName === 'METUBE-QUICK') { if ((n.attributes || []).includes('hidden')) return; on = true; }
      if (on && n.nodeName === 'BUTTON') out.push({ t: text(n).trim(), n: n.backendNodeId });
      for (const k of [...(n.children || []), ...(n.shadowRoots || [])]) walk(k, on);
    };
    walk(root, false);
    const boxes = [];
    for (const b of out.filter((x) => match(x.t))) {
      const m = await cdp.send('DOM.getBoxModel', { backendNodeId: b.n }).catch(() => null);
      if (m) { const [x, y, , , x2, y2] = m.model.border; boxes.push({ t: b.t, x: (x + x2) / 2, y: (y + y2) / 2, w: x2 - x, h: y2 - y }); }
    }
    return boxes;
  };
}
