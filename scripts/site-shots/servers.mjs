// Two local HTTPS servers for the captures: a stand-in for YouTube's pages (its own markup, drawn here) and a
// MeTube that answers /version, /history, /add, /delete and serves the film. No request leaves the machine.
import { readFileSync, statSync, openSync, readSync, closeSync } from 'node:fs';
import https from 'node:https';
const at = (f) => new URL(f, import.meta.url);
const work = (f) => `${process.env.WORK}/${f}`; // what shoot.sh prepared: certificate, film, font
const tls = { key: readFileSync(work('key.pem')), cert: readFileSync(work('cert.pem')) };
const FILM = work('spring.webm');

// Blender's open films, CC BY.
export const FILMS = [
  { id: 'WhWc3b3KhnY', key: 'spring', title: 'Spring - Blender Open Movie', year: 2019, len: '7:44' },
  { id: 'Y-rmzh0PI3c', key: 'cosmos', title: 'Cosmos Laundromat - First Cycle', year: 2015, len: '12:10' },
  { id: 'SkVqJ1SGeL0', key: 'llama', title: 'Caminandes 3: Llamigos', year: 2016, len: '2:30' },
  { id: 'aqz-KE-bpKQ', key: 'bunny', title: 'Big Buck Bunny 60fps 4K', year: 2014, len: '10:35' },
  { id: 'lqiN98z6Dak', key: 'glass', title: 'Glass Half - Blender animated cartoon', year: 2015, len: '3:13' },
  { id: 'R6MlUcmOul8', key: 'tears', title: 'Tears of Steel - Blender VFX Open Movie', year: 2012, len: '12:14' },
];
const W = {
  en: { search: 'Search', home: 'Home', subs: 'Subscriptions', you: 'You', all: 'All', chips: ['Animation', 'Short films', 'Blender', 'Recently uploaded'], sub: 'Subscribe', like: 'Like', share: 'Share', save: 'Save' },
  fr: { search: 'Rechercher', home: 'Accueil', subs: 'Abonnements', you: 'Vous', all: 'Tous', chips: ['Animation', 'Courts métrages', 'Blender', 'Mis en ligne récemment'], sub: 'S’abonner', like: 'J’aime', share: 'Partager', save: 'Enregistrer' },
  de: { search: 'Suchen', home: 'Startseite', subs: 'Abos', you: 'Mein YouTube', all: 'Alle', chips: ['Animation', 'Kurzfilme', 'Blender', 'Kürzlich hochgeladen'], sub: 'Abonnieren', like: 'Mag ich', share: 'Teilen', save: 'Speichern' },
  es: { search: 'Buscar', home: 'Inicio', subs: 'Suscripciones', you: 'Tú', all: 'Todos', chips: ['Animación', 'Cortometrajes', 'Blender', 'Subidos recientemente'], sub: 'Suscribirme', like: 'Me gusta', share: 'Compartir', save: 'Guardar' },
  it: { search: 'Cerca', home: 'Home', subs: 'Iscrizioni', you: 'Tu', all: 'Tutti', chips: ['Animazione', 'Cortometraggi', 'Blender', 'Caricati di recente'], sub: 'Iscriviti', like: 'Mi piace', share: 'Condividi', save: 'Salva' },
  'pt-BR': { search: 'Pesquisar', home: 'Início', subs: 'Inscrições', you: 'Você', all: 'Tudo', chips: ['Animação', 'Curtas-metragens', 'Blender', 'Enviados recentemente'], sub: 'Inscrever-se', like: 'Gostei', share: 'Compartilhar', save: 'Salvar' },
  ja: { search: '検索', home: 'ホーム', subs: '登録チャンネル', you: 'マイページ', all: 'すべて', chips: ['アニメーション', '短編映画', 'Blender', '最近アップロードされた動画'], sub: 'チャンネル登録', like: '高評価', share: '共有', save: '保存' },
  'zh-CN': { search: '搜索', home: '首页', subs: '订阅', you: '我', all: '全部', chips: ['动画', '短片', 'Blender', '最近上传'], sub: '订阅', like: '赞', share: '分享', save: '保存' },
};
const ic = (d, s = 24, x = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${x}>${d}</svg>`;
const I = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', subs: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M6 6h12M8 3h8M10.500 12.500v4l3.500-2z"/>', you: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',
  like: '<path d="M7 11v9H4v-9zM7 11l4-8c2 0 2.500 1.500 2 3.500L12.500 9H19l-1.500 9.500c-.2 1-1 1.500-2 1.500H7"/>', share: '<path d="M13 5l7 6-7 6v-3.500C8 13.500 5.500 15 4 18c0-5 3-9 9-9.500z"/>', save: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="butt"/>', next: '<path d="M6 5l9 7-9 7zM18 5v14" fill="currentColor"/>', vol: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9c1.500 1.500 1.500 4.500 0 6"/>',
  cc: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10.500c-2-1-3.500 0-3.500 1.500s1.500 2.500 3.500 1.500M17 10.500c-2-1-3.500 0-3.500 1.500s1.500 2.500 3.500 1.500"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>', full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
};
const img = (f) => `https://i.ytimg.com/vi/${f.id}/hq720.jpg`;
const thumb = (f) => `<a class="th" href="/watch?v=${f.id}"><img src="${img(f)}" alt=""><span class="len">${f.len}</span></a>`;
const card = (f) => `<div class="card">${thumb(f)}<div class="meta"><span class="av">B</span><div><a class="t" href="/watch?v=${f.id}" title="${f.title}">${f.title}</a><p>Blender Studio<br>${f.year}</p></div></div></div>`;

const page = (lang) => {
  const w = W[lang];
  const watch = (f) => `<div class="w"><div><div id="movie_player"><video src="/film.webm" muted preload="auto"></video><div class="ytp-chrome-bottom"><div class="line"><i></i></div><div class="ctl"><div class="l">${ic(I.pause)}${ic(I.next)}${ic(I.vol)}<span>3:52 / ${f.len}</span></div><div class="ytp-right-controls"><button>${ic(I.cc)}</button><button>${ic(I.gear)}</button><button>${ic(I.full)}</button></div></div></div></div><h1>${f.title}</h1><div class="under"><span class="av big">B</span><div class="ch"><b>Blender Studio</b></div><button class="sub">${w.sub}</button><div id="top-level-buttons-computed"><button>${ic(I.like, 20)}${w.like}</button><button>${ic(I.share, 20)}${w.share}</button><button>${ic(I.save, 20)}${w.save}</button></div></div></div><div class="side">${FILMS.filter((x) => x !== f).map(card).join('')}</div></div>`;
  const home = `<div class="rail"><a>${ic(I.home)}${w.home}</a><a>${ic(I.subs)}${w.subs}</a><a>${ic(I.you)}${w.you}</a></div><div class="main"><div class="chips"><b>${w.all}</b>${w.chips.map((c) => `<span>${c}</span>`).join('')}</div><div class="grid">${FILMS.map(card).join('')}</div></div>`;
  return `<!doctype html><html lang="${lang}"><head><title>YouTube</title><style>
@font-face{font-family:Roboto;src:url(/roboto.woff2);font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#0f0f0f;color:#f1f1f1;font:14px/1.4 Roboto,Arial}a{color:inherit;text-decoration:none}button{font:500 14px Roboto;color:inherit}
#mast{position:fixed;inset:0 0 auto;height:56px;background:#0f0f0f;z-index:2020;display:flex;align-items:center;gap:18px;padding:0 24px}#mast b{font-size:19px;letter-spacing:-.6px}.q{margin:0 auto;width:480px;height:40px;border:1px solid #303030;border-radius:20px;display:flex;align-items:center;justify-content:space-between;padding:0 0 0 18px;color:#888;overflow:hidden;background:#121212}.q svg{width:62px;height:40px;padding:9px 0;background:#222;color:#f1f1f1}
.av{flex:none;width:36px;height:36px;border-radius:50%;background:#265787;display:grid;place-items:center;font-weight:600;color:#fff}.av.me{width:32px;height:32px;background:#6b4b9a}.av.big{width:40px;height:40px}
#app{padding-top:56px}.rail{position:fixed;left:0;top:56px;width:84px;padding-top:4px}.rail a{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:10px;padding:16px 0}
.main{margin-left:84px;padding:0 24px 24px 12px}.chips{display:flex;gap:12px;height:56px;align-items:center}.chips>*{background:#272727;border-radius:8px;padding:6px 12px;font-weight:500}.chips b{background:#f1f1f1;color:#0f0f0f}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px 16px;padding-top:12px}.th{position:relative;display:block}.th img{width:100%;aspect-ratio:16/9;display:block;border-radius:12px;object-fit:cover}.len{position:absolute;right:8px;bottom:8px;background:#000c;padding:1px 5px;border-radius:4px;font-size:12px;font-weight:500}
.meta{display:flex;gap:12px;padding-top:12px}.t{font-size:16px;font-weight:500;line-height:22px;display:block}.meta p{margin:4px 0 0;color:#aaa;line-height:20px}
.w{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:24px;padding:20px 24px}#movie_player{position:relative;background:#000;aspect-ratio:16/9;overflow:hidden;border-radius:12px}#movie_player video{width:100%;height:100%;display:block}
.ytp-chrome-bottom{position:absolute;left:12px;right:12px;bottom:0;padding-bottom:4px}#movie_player:after{content:"";position:absolute;inset:auto 0 0;height:110px;background:linear-gradient(#0000,#000b);pointer-events:none}.ytp-chrome-bottom{z-index:2}.line{height:4px;background:#fff4;border-radius:2px}.line i{display:block;width:50%;height:100%;background:#f03;border-radius:2px}
.ctl{display:flex;justify-content:space-between;height:48px}.ctl .l{display:flex;align-items:center;gap:16px;padding-left:4px;font-size:13px}.ytp-right-controls{display:flex;height:48px;align-items:center}.ytp-right-controls button{width:46px;height:48px;padding:0;background:none;border:0;display:grid;place-items:center}
h1{font-size:20px;line-height:28px;margin:12px 0}.under{display:flex;align-items:center;gap:12px}.under button{height:36px;border:0;border-radius:18px;background:#272727;padding:0 16px;display:flex;align-items:center;gap:6px}.under .sub{background:#f1f1f1;color:#0f0f0f;margin-left:12px}#top-level-buttons-computed{display:flex;gap:8px;margin-left:auto}
.side .card{display:grid;grid-template-columns:168px 1fr;gap:8px;margin-bottom:10px}.side .th img{border-radius:8px}.side .meta{padding:0}.side .av{display:none}.side .t{font-size:14px;line-height:20px}.side p{font-size:12px;line-height:18px}
</style></head><body><div id="mast">${ic(I.menu)}<b>YouTube</b><div class="q">${w.search}${ic(I.search)}</div><span class="av me">A</span></div><div id="app"></div><script>
const P=trustedTypes.createPolicy('yt',{createHTML:s=>s}),FILMS=${JSON.stringify(FILMS)},HOME=${JSON.stringify(home)},WATCH=${JSON.stringify(Object.fromEntries(FILMS.map((f) => [f.id, watch(f)])))};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;e.preventDefault();history.pushState({},'',a.href);render()});addEventListener('popstate',render);
function render(){const u=new URL(location.href),id=u.searchParams.get('v'),f=FILMS.find(x=>x.id==id);document.title=f?f.title+' - YouTube':'YouTube';app.innerHTML=P.createHTML(f?WATCH[id]:HOME);const v=document.querySelector('video');if(v)v.currentTime=232;scrollTo(0,0);document.dispatchEvent(new CustomEvent('yt-navigate-finish'))}
render()</script></body></html>`;
};

const send = (res, code, type, body, h = {}) => { res.writeHead(code, { 'content-type': type, ...h }); res.end(body); };
const size = statSync(FILM).size;
function range(req, res) {
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || 'bytes=0-');
  const a = +m[1], b = Math.min(m[2] ? +m[2] : size - 1, a + 3e6, size - 1), buf = Buffer.alloc(b - a + 1), fd = openSync(FILM);
  readSync(fd, buf, 0, buf.length, a); closeSync(fd);
  send(res, 206, 'video/webm', buf, { 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${b}/${size}`, 'content-length': buf.length });
}
export const state = { queue: [], done: [], step: 0 };
export const item = (f, x = {}) => ({ id: f.id, url: `https://www.youtube.com/watch?v=${f.id}`, title: f.title, download_type: 'video', quality: '1080', format: 'mp4', folder: '', timestamp: Date.now() * 1e6, ...x });
export const finished = (f) => item(f, { status: 'finished', percent: 100, filename: `${f.id}.webm`, size: 184e6 });
export function start(lang, port) {
  const yt = https.createServer(tls, (req, res) => {
    if (req.headers.host.startsWith('i.ytimg')) return send(res, 200, 'image/jpeg', readFileSync(at(`thumbs/${FILMS.find((f) => req.url.includes(f.id)).key}.jpg`)));
    if (req.url === '/roboto.woff2') return send(res, 200, 'font/woff2', readFileSync(work('roboto.woff2')));
    if (req.url === '/film.webm') return range(req, res);
    send(res, 200, 'text/html;charset=utf-8', page(lang), { 'content-security-policy': "require-trusted-types-for 'script'" });
  }).listen(port);
  const mt = https.createServer(tls, (req, res) => {
    let b = '';
    req.on('data', (d) => { b += d; }).on('end', () => {
      const json = (o) => send(res, 200, 'application/json', JSON.stringify(o)), u = req.url.split('?')[0];
      if (u === '/version') return json({ version: '2026.12.1', 'yt-dlp': '2026.12.20' });
      if (u === '/history') {
        for (const q of [...state.queue]) {
          if (state.step) Object.assign(q, { percent: (q.percent || 0) + state.step, status: 'downloading' });
          if (q.percent >= 100) { state.queue.splice(state.queue.indexOf(q), 1); state.done.push(finished(FILMS.find((f) => f.id === q.id))); }
        }
        return json({ queue: state.queue, pending: [], done: state.done });
      }
      if (u === '/add') { const id = new URL(JSON.parse(b).url).searchParams.get('v'); state.queue.push(item(FILMS.find((f) => f.id === id), { status: 'downloading', percent: 0, speed: 9e6, eta: 14 })); return json({ status: 'ok' }); }
      if (u === '/delete') { state.done = []; return json({ status: 'ok' }); }
      if (u.endsWith('.webm')) return range(req, res);
      if (u.endsWith(`.${lang}.vtt`)) return send(res, 200, 'text/vtt;charset=utf-8', `WEBVTT\n\n00:03:40.000 --> 00:04:30.000\n[${lang === 'fr' ? 'Musique' : 'Music'}]\n`);
      send(res, 404, 'text/plain', '');
    });
  }).listen(port + 1);
  return () => { for (const s of [yt, mt]) { s.close(); s.closeAllConnections(); } };
}
