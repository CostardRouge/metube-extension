// The picture a shared link shows (docs/og.png, 1200×630), drawn with the page's own font and capture.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const docs = new URL('../../docs/', import.meta.url);
const data = (file, type) => `data:${type};base64,${readFileSync(new URL(file, docs)).toString('base64')}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><style>
@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url(${data('fonts/archivo-latin.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#f4f4f3;color:#141414;font-family:Archivo;padding:52px 60px 0}
p{display:flex;align-items:center;gap:14px;font-size:27px;font-weight:700;font-stretch:112%}h1{margin:24px 0 36px;font-size:66px;line-height:1.02;font-weight:750;font-stretch:108%;letter-spacing:-.02em}
.shot{display:block;width:1080px;height:420px;object-fit:cover;object-position:0 0;border-radius:12px 12px 0 0;box-shadow:0 20px 60px #14141466}</style>
<p><img src="${data('icon.svg', 'image/svg+xml')}" width="44" height="44">MeTube Sender</p><h1>A download button on<br>every YouTube video</h1><img class="shot" src="${data('shots/en/demo.webp', 'image/webp')}">`);
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
await page.screenshot({ path: new URL('og.png', docs).pathname });
await browser.close();
