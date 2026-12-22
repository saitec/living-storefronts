/* Generates a store on every visit, plays the opening from scroll, and remembers what you lingered on. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
CATALOG.forEach(c => c.page = 'fashion'); const TURN = ['cherry', 'dil', 'folk', 'frostbite', 'pattern', 'sanganeri', 'safarhood', 'ghunghat', 'headphones', 'speaker', 'camera', 'kettle', 'chair', 'lamp', 'cabinet', 'armchair', 'can', 'crunch', 'lather', 'munch', 'sneaker', 'backpack', 'vase', 'horse'];
const ALL = [...CATALOG, ...GOODS, ...NIGHTS], by = id => ALL.find(c => c.id === id), pic = (c, i = 1) => c.night ? `s/${c.id}-${Math.min(i, c.n)}.webp` : c.g ? `g/${c.id}.webp` : `m/${c.id}-${Math.min(i, c.n)}.webp`;
let here = 'fashion', P = PAGES.fashion, C = CATALOG;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = () => innerWidth <= 900;
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rs = n => 'Rs. ' + n.toLocaleString('en-IN'), clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- memory, this browser only ---------- */
const KEY = 'ktlg-living-1', blank = () => ({ visits: 0, open: [], cast: [], looks: {}, bag: [], last: 0, met: 0 });
let me = blank(); try { me = { ...me, ...JSON.parse(localStorage.getItem(KEY)) }; me.bag = me.bag.filter(([id]) => by(id)); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
const liked = () => Object.entries(me.looks).filter(([id, s]) => by(id) && s > 1.2).sort((a, b) => b[1] - a[1]).map(([id]) => by(id));
const look = (id, s) => { me.looks[id] = (me.looks[id] || 0) + s; save(); };
let born = performance.now();
const deal = (key, all, n) => { me[key] ||= []; me[key] = me[key].filter(x => all.includes(x)); const out = []; while (out.length < n) { if (!me[key].length) { me[key] = mix(all.filter(x => !out.includes(x))); if (me[key].length > 1 && me[key][0] === me[key + '.']) me[key].push(me[key].shift()); } out.push(me[key].shift()); } me[key + '.'] = out.at(-1); return out; };

/* ---------- what a store is made of ---------- */
const WOMEN = ['ghunghat', 'gulbaagh', 'roseskirt', 'burning'];
const is = k => c => k === 'all' || (k === 'women' ? WOMEN.includes(c.id) : k === 'tops' ? ['T-shirt', 'Shirt'].includes(c.kind) : c.kind === k);
const LOOKS = [['Muse', 'laal', 'c/look-face.webp', '“Red. Handmade. Dramatic.”'], ['Instinct', 'royal', 'm/hero-167.webp', '“A wedding, but no suit.”'], ['Grokbot', 'shehzaada', 'm/hero-202.webp', '“The loudest jacket you have.”'], ['Gemini', 'ghunghat', 'm/hero-204.webp', '“A hoodie for a gala.”'], ['Minis', 'emeraldkurta', 'm/emeraldkurta-1.webp', '“Paisley. Dark. Silk.”'], ['ChatGPT', 'laal', 'c/look-arch.webp', '“Something for the snow.”'], ['Dots', 'kesariya', 'm/kesariya-1.webp', '“Orange, for a daytime party.”'], ['Claude', 'faded', 'm/faded-1.webp', '“Kala cotton. Block printed.”'], ['Duet', 'gulbaagh', 'm/gulbaagh-1.webp', '“Roses, in 3D.”']];

const card = c => { if (c.night) return nightCard(c); if (c.g) return `<button class="card" data-id="${c.id}"><div class="shot">${`<img loading="lazy" decoding="async" src="${pic(c)}" alt="${c.real}">`}${TURN.includes(c.id) ? `<video class="two" muted loop playsinline preload="none" data-src="c/${c.id}.mp4"></video>` : ''}</div><div class="meta"><span>${c.name}</span><span>${rs(c.price)}</span></div></button>`;
  const v = c.clip ? `<video class="two" muted loop playsinline preload="none" data-src="${c.clip}"></video>` : c.g || c.n < 2 ? '' : `<img class="two" decoding="async" data-v="${c.id}" alt="">`;
  return `<button class="card" data-id="${c.id}"><div class="shot"><img loading="lazy" decoding="async" src="${pic(c)}" alt="${c.real}">${v}</div><div class="meta"><span>${c.name}</span><span>${rs(c.price)}</span></div></button>`; };
const NINE = ['Muse', 'Instinct', 'Grokbot', 'Gemini', 'Minis', 'ChatGPT', 'Dots', 'Claude', 'Duet'], SCENE = { headphones: 'g/p-listen.webp', camera: 'g/p-camera.webp', chair: 'g/p-chair.webp', lamp: 'g/p-lamp.webp', armchair: 'g/w-lamp.webp', can: 'g/p-can.webp', lather: 'g/p-lather.webp', kettle: 'g/w-kettle.webp', speaker: 'g/w-speaker.webp', cabinet: 'g/w-cabinet.webp', crunch: 'g/w-crunch.webp' };
const above = n => { const s = n > 50000 ? 10000 : n > 10000 ? 5000 : n > 2000 ? 1000 : 100; return (Math.floor(n / s) + 1) * s; };

/* ---------- media for the opening ---------- */
const stage = window.Stage?.($('#stage')); let gl = !!stage; if (!gl) $('#pin').classList.add('nogl');
const film = { el: null, still: -1, aspect: 2.667, fx: .72 }, view = { mode: 'mid', paper: [1, 1, 1] }; let cast = [], token = 0;
const nap = ms => new Promise(r => setTimeout(r, ms));
function clip(src, poster) { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto' }); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); if (poster) v.poster = poster; if (src) v.src = src; return v; }
const put = (key, el) => { if (!gl) return; try { stage.put(key, el); } catch (e) { gl = false; $('#pin').classList.add('nogl'); } };

async function person(p, mine) {                      // whole file in memory, so every frame is a short seek
  p.v = clip(); $('#reel').append(p.v);
  try { const b = await (await fetch(`c/${p.id}.mp4`)).blob(); if (mine !== token) return; p.url = URL.createObjectURL(b); p.v.src = p.url; await new Promise((ok, no) => { p.v.onloadeddata = ok; p.v.onerror = no; }); }
  catch { p.v.src = `c/${p.id}.mp4`; await new Promise(r => { p.v.onloadeddata = r; setTimeout(r, 6000); }); }
  if (mine !== token) return; p.ready = true; put(p.id, p.v);
  p.v.onseeked = () => { p.busy = false; if (mine === token) put(p.id, p.v); };
}
async function openWith(kind) {
  const mine = ++token; cast.forEach(p => { p.v?.removeAttribute('src'); p.url && URL.revokeObjectURL(p.url); }); film.el?.pause?.(); $('#reel').textContent = '';
  const pool = P.cast || TURN.filter(id => by(id).page === here); cast = (here === 'fashion' ? [...deal('cast', pool.filter(x => x !== 'ghunghat'), 3), 'ghunghat'] : deal('cast:' + here, pool, 4)).map(id => ({ id, c: by(id), t: 0 }));
  if (kind === 'film') {
    const f = small() ? 'snow-m' : 'snow', v = clip(`c/${f}.mp4`, `c/${f}.webp`); v.loop = true; v.autoplay = !calm;
    Object.assign(film, { el: v, still: -1, aspect: small() ? .75 : 2.667, fx: small() ? .5 : .72 });
    const i = new Image(); i.src = `c/${f}.webp`; await Promise.race([i.decode().catch(() => {}), nap(1500)]); if (mine !== token) return; if (i.naturalWidth) put('film', i);
    const up = () => { if (mine !== token || film.el !== v) return; if (on) put('film', v); v.requestVideoFrameCallback?.(up); }; v.requestVideoFrameCallback ? v.requestVideoFrameCallback(up) : v.ontimeupdate = () => film.el === v && put('film', v);
    $('#reel').prepend(v); if (!calm) v.play().catch(() => {});
  } else {
    const w = P.wides[+kind], i = new Image(); i.src = w.src; await Promise.race([i.decode().catch(() => {}), nap(2500)]); if (mine !== token) return; if (i.naturalWidth) { put('film', i); Object.assign(film, { el: i, still: w.lift, aspect: i.naturalWidth / i.naturalHeight, fx: parseFloat(w.pos) / 100 }); } $('#reel').prepend(i);
  }
  $('#pin').classList.add('live'); wake();
  (async () => { for (const p of cast) { if (p === cast[1]) while (s < .04 && mine === token) await nap(150); if (mine !== token) return; await person(p, mine); } })();   // one after another, after the first frame is up
}

/* ---------- the opening, driven by scroll ---------- */
let W = innerWidth, H = innerHeight, s = 0, on = true, raf = 0, tagged = -1;
const says = $$('.say'), first = $('#first'), tag = $('#tag'), root = $('.open');
const size = () => { if (gl) [W, H] = stage.size(); else { W = innerWidth; H = $('#pin').clientHeight; } wake(); };
const where = () => clamp(-root.getBoundingClientRect().top / ((root.offsetHeight - H) / 4.62), 0, 4.62);
function frame(now) {
  raf = 0; if (!on || document.hidden) return;
  const goal = where(); s += (goal - s) * (calm ? 1 : .16); if (Math.abs(goal - s) < .0004) s = goal;
  const T = now / 1000, small_ = small(), bh = small_ ? Math.min(W * (here === 'fashion' ? 1.56 : 1.4), H * .74) : H * .93, bw = bh * 864 / 1156, mode = small_ ? 'mid' : view.mode, box = [mode === 'left' ? W * .07 : mode === 'right' ? W * .93 - bw : (W - bw) / 2, 0, bw, bh];
  const k = ease(0, .62, s), rect = [box[0] * k, 0, W + (bw - W) * k, H + (bh - H) * k];
  const i = clamp(Math.floor(s - .55), 0, 3), next = Math.min(i + 1, 3), change = i < 3 ? ease(i + 1.36, i + 1.74, s) : 0;
  // each person turns once across their stretch of scroll, with a breath of movement at rest
  cast.forEach((p, j) => { if (!p.ready || p.busy || (j !== i && !(j === next && s > i + 1.2) && !(j === 0 && s < .7))) return;
    const d = (p.v.duration || 6) - .1, q = clamp((s - (j + .5)) / 1.12), idle = calm ? 0 : Math.sin(T * .7 + j) * .16;
    const t = clamp((j === 3 ? q * .62 : q) * d + idle, 0, d); if (Math.abs(t - p.v.currentTime) > .03) { p.busy = true; p.v.currentTime = t; setTimeout(() => p.busy = false, 400); } });
  if (cast.length) {
    const ready = cast[0].ready, enter = ready ? ease(.42, .8, s) : 0;
    if (gl) stage.draw({ T: T % 1000, rect, box, aF: film.aspect, fx: film.fx, still: film.still, paper: view.paper, scan: P.scan ? .5 + .56 * Math.sin(calm ? 0 : T * .55) : -9, enter, change: cast[next].ready ? change : 0, a: cast[i].id, b: cast[next].id });
    else { const all = [...$('#reel').children]; if (all[0]) all[0].style.opacity = 1; all.slice(1).forEach((e, j) => e.style.opacity = j === i ? enter : j === next ? change : 0); }
  }
  first.style.opacity = 1 - ease(.02, .22, s); first.style.visibility = s > .22 ? 'hidden' : 'visible';
  says.forEach((e, j) => { const a = ease(j + .5, j + .82, s), z = j === 3 ? 0 : ease(j + 1.28, j + 1.5, s), v = a * (1 - z); e.style.visibility = v > .01 ? 'visible' : 'hidden'; if (v <= .01) return;
    const [l, r] = e.children, t = r.lastElementChild; l.style.opacity = r.style.opacity = v; t.style.opacity = v * ease(j + .74, j + .95, s); });
  const w = s < .7 ? -1 : change > .5 ? next : i; if (w !== tagged) { tagged = w; if (w >= 0) { const c = cast[w].c; tag.dataset.id = c.id; tag.classList.toggle('rec', !!P.scan); tag.innerHTML = P.scan ? `<b>${c.real}</b>${Object.entries({ ...c.facts, Price: rs(c.price), 'In stock': 'Yes' }).slice(-6).map(([k, v]) => `<span><i>${k}</i>${v}</span>`).join('')}` : `${c.name}<span>${c.line} ${rs(c.price)}</span><u>${here === 'fashion' ? 'Shop this look' : 'Pick it up'}</u>`; } }
  const tv = ease(.72, .9, s); tag.style.opacity = tv; tag.style.visibility = tv ? 'visible' : 'hidden';
  if (!calm || s !== goal) raf = requestAnimationFrame(frame);
}
function wake() { if (!raf && on) raf = requestAnimationFrame(frame); }
new IntersectionObserver(([e]) => { on = e.isIntersecting; if (film.still >= 0 || !film.el) { if (on) wake(); return; } on ? (calm || film.el.play().catch(() => {}), wake()) : film.el.pause(); }).observe($('#pin'));
new ResizeObserver(size).observe($('#pin')); addEventListener('resize', size); document.addEventListener('visibilitychange', wake);
let dirty = false; const bar = $('#bar'), up = $('#up');
const scrolled = () => { dirty = false; const y = scrollY; bar.classList.toggle('solid', y > 60); up.classList.toggle('on', y > root.offsetHeight - innerHeight * .5); up.style.setProperty('--p', y / (document.documentElement.scrollHeight - innerHeight)); wake(); };
addEventListener('scroll', () => { if (!dirty) { dirty = true; requestAnimationFrame(scrolled); } }, { passive: true });

/* ---------- generate a store ---------- */
const PAPER = [['#ffffff', 'a'], ['#f4ecdf', 'b'], ['#e6ebe4', 'c'], ['#f1e3df', 'd'], ['#e6e9ef', 'e']], rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
let plan = 'classic';
const worn = () => { const list = here === 'fashion' ? mix(LOOKS) : (() => { const g = mix(C.filter(c => SCENE[c.id])).concat(mix(C.filter(c => !SCENE[c.id]))); return mix(NINE).map((n, i) => { const c = g[i % g.length]; return [n, c.id, SCENE[c.id] || pic(c), `“${c.real}, under ${rs(above(c.price)).replace('Rs. ', '')}.”`]; }); })();
  return `<section class="worn"><h2>Shoppable By</h2>${slide(list.map(([who, id, src, q]) => `<button class="look" data-id="${id}"><div><img loading="lazy" decoding="async" src="${src}" alt="${by(id).real}"><i>Shop this</i></div><b>${who}</b><p>${q}</p></button>`).join(''), 'Shoppable by')}</section>`; };
const filmHTML = () => `<section class="film">${here === 'fashion' ? '<video id="rsi" muted loop playsinline preload="none" poster="c/snow.webp" aria-hidden="true"></video>' : img(here === 'team' ? 'g/w-studio.webp' : 'g/w-mirrors.webp')}<div><h2>Welcome to RSI CRO</h2><p>Recursive self-improvement. The store watches, restyles and relearns. On a loop.</p><button class="btn" data-you>See what it learned <span aria-hidden="true">→</span></button></div></section>`;
/* Four lines, one direction. A drawing of the promise, so no scale and no figures. */
const RISE = [['Revenue', 95, 0], ['Delight', 71, 1.9], ['Engagement', 48, 3.6], ['Dwell time', 27, 5.2]], climb = (top, p, t) => 2 + (top - 2) * (Math.exp(2.3 * t) - 1) / (Math.exp(2.3) - 1) + Math.sin(t * 17 + p) * 2.1 * Math.sin(t * Math.PI);
const marks = () => `<section class="own"><h2>We own the outcome.</h2><div class="plot" role="img" aria-label="Revenue, delight, engagement and dwell time, all rising"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${RISE.map(([, top, p]) => `<path vector-effect="non-scaling-stroke" d="M${Array.from({ length: 121 }, (_, i) => `${(i / 1.2).toFixed(2)} ${(100 - climb(top, p, i / 120)).toFixed(2)}`).join('L')}"/>`).join('')}</svg>${RISE.map(([n]) => `<b><i></i><span>${n}</span></b>`).join('')}</div></section>`;
function rise(e) {                                      // the lines draw once, when they come into view
  const svg = e.querySelector('svg'), tips = [...e.querySelectorAll('b')], at = t => { svg.style.clipPath = `inset(-20px ${100 - t * 100}% -20px 0)`; tips.forEach((b, i) => { b.style.left = `calc(var(--w) * ${t})`; b.style.top = 100 - climb(RISE[i][1], RISE[i][2], t) + '%'; b.classList.toggle('on', t > .97); }); };
  if (calm) return at(1); at(0);
  new IntersectionObserver(([x], io) => { if (!x.isIntersecting) return; io.disconnect(); const t0 = performance.now(); (function go(now) { const q = clamp((now - t0) / 2400); at(1 - (1 - q) ** 3); if (q < 1 && e.isConnected) requestAnimationFrame(go); })(t0); }, { threshold: .45 }).observe(e.querySelector('.plot'));
}

function build() {
  if (P.night) { Object.assign(rootOpen, { hidden: true }); $('#shop').className = 'nights'; $('#shop').innerHTML = NIGHTPLANS[plan].html({ goods: n => mix(C).slice(0, n) }) + nightFoot(); wire(); nightWire($('#shop')); return; } rootOpen.hidden = false;
  // stock the shelves, then pick a floor plan
  const likes = liked().filter(c => C.includes(c)), fav = likes[0], wides = mix(P.wides), ports = mix(P.ports), titles = mix(P.titles);
  if (fav) titles.unshift(mix([`Because of ${fav.name}`, `More Like ${fav.name}`, 'We Saw You Looking', 'Back by Your Demand'])[0]);
  let pile = [...(fav ? [fav, ...mix(C.filter(c => c !== fav && c.kind === fav.kind)).slice(0, 2)] : [])]; pile.push(...mix(C.filter(c => !pile.includes(c))));
  const goods_ = n => { const out = []; while (out.length < Math.min(n, C.length)) { if (!pile.length) pile = mix(C.filter(c => !out.includes(c))); out.push(pile.shift()); } return out; };
  const k = { P, wide: i => wides[i % wides.length], port: i => ports[i % ports.length], title: i => titles[i % titles.length], goods: goods_, card, pic, rs, count: C.length, worn, film: filmHTML, marks };
  $('#shop').className = 'plan-' + plan; $('#shop').innerHTML = (P.scan ? agentsHTML() : '') + LAYOUTS[plan].html(k); wire();
}
function wire() {
  $$('#shop .slide').forEach(d => { const r = d.firstElementChild, [p, n] = d.querySelectorAll('.nx'), at = () => { p.disabled = r.scrollLeft < 8; n.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; };
    [[p, -1], [n, 1]].forEach(([b, k]) => b.onclick = () => r.scrollBy({ left: k * r.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' })); r.addEventListener('scroll', at, { passive: true }); p.disabled = true; });
  $$('.own').forEach(rise);
  const rv = $('#rsi'); if (rv) { const io = new IntersectionObserver(([e]) => { if (!rv.isConnected) return io.disconnect(); if (e.isIntersecting && !calm) { rv.src ||= 'c/snow.mp4'; rv.play().catch(() => {}); } else rv.pause(); }, { rootMargin: '300px' }); io.observe(rv); }
  const ix = $('.index'); if (ix) { const pk = ix.querySelector('.peek'); ix.onpointermove = e => { if (e.pointerType === 'touch') return; const b = e.target.closest('[data-peek]'), q = ix.getBoundingClientRect(); pk.classList.toggle('on', !!b); if (b && pk.getAttribute('src') !== b.dataset.peek) pk.src = b.dataset.peek; pk.style.translate = `${e.clientX - q.left}px ${e.clientY - q.top}px`; }; ix.onpointerleave = () => pk.classList.remove('on'); }
  if (P.scan) askWire();
}

/* ---------- agents: ask the catalog something ---------- */
const HUES = { crimson: 'red|crimson|maroon|burgundy|rose', indigo: 'blue|indigo|navy', emerald: 'green|emerald|teal|olive', ivory: 'white|cream|ivory|beige', noir: 'black|dark', saffron: 'orange|yellow|saffron|brown|gold|teak|wood' };
const ASKS = ['Red headphones, under 20,000', 'A green sofa for two', 'Vegan snack, nothing over 400', 'Hand embroidered jacket', 'Blue camera with a tilting screen', 'White chair, under 80,000', 'Coffee from Chikmagalur', 'Something for a two year old', 'Orange kettle that boils fast'];
const WORDS = { chair: 'seating', sofa: 'sofa', couch: 'sofa', seat: 'seating', light: 'lamp', drink: 'drinks', soda: 'drink', snack: 'snack', shoes: 'sneaker', shoe: 'sneaker', bag: 'backpack', two: '', year: 'kids', old: '', kid: 'kids', child: 'kids', toy: 'kids', fast: 'boils', present: '' };
function read(q) {
  const s = ' ' + q.toLowerCase().replace(/,(?=\d{3})/g, '') + ' ', pm = s.match(/(?:under|below|less than|over|upto|up to|max|within)\s*(?:rs\.?|₹|inr)?\s*(\d+(?:\.\d+)?)\s*(k)?/), cap = pm ? pm[1] * (pm[2] ? 1000 : 1) : 0, hue = Object.keys(HUES).find(h => new RegExp(`\\b(${HUES[h]})\\b`).test(s));
  const words = [...new Set(s.replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !/^(the|and|for|with|under|below|over|less|than|max|within|nothing|something|anything|that|has|have|from|want|need|please|find|get|any|some|two|old|really|very|inr)$/.test(w) && !(hue && new RegExp(`^(${HUES[hue]})$`).test(w))))];
  const hits = ALL.map(c => { const f = [c.real, c.kind, ...Object.entries(c.facts || {}).flat()].join(' ').toLowerCase(), why = []; let n = 0;
    if (cap) { if (c.price > cap) return null; why.push(`${rs(c.price)}, under ${cap.toLocaleString('en-IN')}`); }
    if (hue) { if (c.world !== hue && !new RegExp(`\\b(${HUES[hue]})\\b`).test(f)) return null; n += 1; why.push('Colour matches'); }
    for (const w of words) { const root = w.replace(/s$/, ''), alt = WORDS[w]; if (f.includes(root) || (alt && f.includes(alt))) { n += c.real.toLowerCase().includes(root) ? 3 : 2; const e = Object.entries(c.facts || {}).find(([k, v]) => (k + ' ' + v).toLowerCase().includes(root)); why.push(e ? `${e[0]}: ${e[1]}` : c.kind); } }
    return (words.length ? n > (hue ? 1 : 0) : n || cap) ? { c, n, why: [...new Set(why)] } : null; }).filter(Boolean).sort((a, b) => b.n - a.n || a.c.price - b.c.price);
  const top = hits[0]?.n || 0; return hits.filter(h => h.n >= top - 1).slice(0, 4); }
const agentsHTML = () => { const c = by(mix(['headphones', 'camera', 'kettle', 'chair', 'vase', 'backpack'])[0]);
  return `<section class="ask" id="ask"><h2>Shop like an agent.</h2><form><label class="vh" for="want">Your request</label><input id="want" autocomplete="off" value="${ASKS[0]}"><button class="btn">Ask</button></form><div class="chips">${NINE.map((n, i) => `<button type="button" data-ask="${i}">${n}</button>`).join('')}</div><div class="found" id="found" aria-live="polite"></div></section>
  <section class="steps"><h2>How they shop</h2><ol><li><b>Ask</b>A person says what they want. Once.</li><li><b>Shortlist</b>The agent reads every record it can find.</li><li><b>Compare</b>Facts against facts. Pretty words sit out.</li><li><b>Buy</b>The clearest listing wins.</li></ol></section>
  <section class="record"><div class="was"><h2>What you uploaded</h2><img loading="lazy" decoding="async" src="${pic(c)}" alt=""><p>${{ headphones: 'red headphone new 2', camera: 'camera blue best quality', kettle: 'kettle orange FINAL', chair: 'chair royal look', vase: 'vase (blue) copy', backpack: 'bag green v3' }[c.id]}</p></div><div class="now"><h2>What we hand the agent</h2><dl>${Object.entries({ Name: c.real, Type: c.kind, ...c.facts, Price: rs(c.price), 'In stock': 'Yes', Returns: '14 days' }).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>`; };
let asked = 0; const ask = (q, who) => { const h = read(q), f = $('#found'), n = ++asked; f.innerHTML = `<p class="think">${who || 'Your agent'} is reading ${ALL.length} records.</p>`; setTimeout(() => { if (n !== asked || !f.isConnected) return;
    f.innerHTML = h.length ? `<p class="think">${h.length === 1 ? 'One match' : h.length + ' matches'}. ${h[0].c.name} gets picked first.</p><div class="res">${h.map(({ c, why }) => `<div>${card(c)}<ul>${why.slice(0, 3).map(w => `<li>${w}</li>`).join('')}</ul></div>`).join('')}</div>` : '<p class="think">No record matches. That’s how a sale disappears. Try “green, under 10,000”.</p>'; }, calm ? 0 : 520); };
const askWire = () => { const f = $('#ask form'); f.onsubmit = e => { e.preventDefault(); ask($('#want').value); }; $('.chips').onclick = e => { const b = e.target.closest('[data-ask]'); if (!b) return; $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#want').value = ASKS[b.dataset.ask]; ask(ASKS[b.dataset.ask], b.textContent); }; ask(ASKS[0]); };

const rootOpen = $('.open'), plansOf = page => PAGES[page].plans || LAYOUTS;
async function generate(page = here) {
  here = page; P = PAGES[page]; C = P.all ? ALL : P.mix ? [...ALL.filter(c => c.page === page), ...mix(ALL.filter(c => c.page !== page)).slice(0, 24)] : ALL.filter(c => c.page === page);
  born = performance.now(); me.visits++; const fresh = !me['plan:' + page];
  if (fresh && page === 'fashion') { me['plan:' + page] = ['classic', ...mix(Object.keys(LAYOUTS).filter(x => x !== 'classic'))]; me['open:' + page] = ['film', ...mix(P.wides.map((_, i) => '' + i))]; }
  [plan] = deal('plan:' + page, Object.keys(plansOf(page)), 1); if (P.night) return night(page, fresh); const [kind] = deal('open:' + page, [...(P.film ? ['film'] : []), ...P.wides.map((_, i) => '' + i)], 1);
  const first_ = fresh && page === 'fashion', [mode] = first_ ? ['mid'] : deal('mode', ['mid', 'left', 'right', 'loud'], 1), [paper] = first_ || mode === 'loud' ? ['#ffffff'] : deal('paper', PAPER.map(x => x[0]), 1);
  Object.assign(view, { mode, paper: rgb(paper) }); document.documentElement.style.setProperty('--paper', paper); $('#pin').dataset.mode = mode; document.documentElement.dataset.page = page;
  $('h1').textContent = P.h; document.title = page === 'fashion' ? 'KTLG living storefront' : `${P.name}, KTLG living storefront`;
  says.forEach((e, i) => { const [l, r, x] = P.say[i], fit = t => `--fs:${Math.min(13.5, 158 / t.length).toFixed(2)}vw`; e.innerHTML = `<p class="l" style="${fit(l)}">${l}</p><p class="r" style="${fit(r)}">${r}<small>${x}</small></p>`; });
  $$('[data-go]').forEach(a => a.dataset.go === page ? (a.setAttribute('aria-current', 'page'), a.closest('.cats') && (a.parentNode.scrollLeft = a.offsetLeft - 90)) : a.removeAttribute('aria-current')); tagged = -1;
  build(); save(); await openWith(kind); hem();
}
async function night(page) {
  ++token; cast = []; film.el?.pause?.(); film.el = null; $('#reel').textContent = ''; document.documentElement.style.setProperty('--paper', '#fff9f6'); document.documentElement.dataset.page = page; document.title = 'After Dark, KTLG living storefront';
  $$('[data-go]').forEach(a => a.dataset.go === page ? (a.setAttribute('aria-current', 'page'), a.closest('.cats') && (a.parentNode.scrollLeft = a.offsetLeft - 90)) : a.removeAttribute('aria-current')); build(); save(); document.documentElement.dataset.top = $('#shop > [data-top]').dataset.top;
  await Promise.race([sets($('#shop > section')), nap(4000)]); const i = $('#shop img'); if (i) await Promise.race([i.decode().catch(() => {}), nap(1800)]);
}
const curtainEl = $('#curtain'), wordEl = $('#word'), curtain = Curtain(curtainEl); let busy = false;
async function through(fn) {                            // fade to black, change the world, fade back
  if (busy) return; busy = true; if (calm) { await fn(); busy = false; return; }
  const c = curtainEl; ($('dialog[open]:last-of-type') || document.body).append(c);
  await curtain.shut(); const host = await fn(); (host || document.body).append(c); await curtain.open(); document.body.append(c); busy = false;
}
const leave = () => { me.last = Math.round((performance.now() - born) / 1000); save(); };
const top_ = () => { $$('dialog[open]').forEach(d => d.close()); scrollTo({ top: 0, behavior: 'instant' }); s = 0; };
let away = false; const another = async () => { if (busy || away) return; away = true; leave(); me.met++; const nextPlan = (me['plan:' + here] || [])[0]; let ready;
  const go = Splash.next(new Promise(r => ready = r), me.visits + 1, plansOf(here)[nextPlan]?.name || 'All new.'); top_(); generate().finally(ready); await go; scrolled(); $('#live').textContent = `A new store is ready. ${plansOf(here)[plan].name}.`; away = false; };
const goTo = (page, e, push = 1) => { if (!PAGES[page] || busy) return; if (page === here) { top_(); return; } leave(); if (push) try { history.pushState(null, '', '#/' + page); } catch {}
  wordEl.textContent = PAGES[page].name; through(async () => { top_(); delete document.documentElement.dataset.top; await generate(page); scrolled(); $('#live').textContent = PAGES[page].name; }, e).then(() => wordEl.textContent = ''); };
addEventListener('popstate', () => goTo(route(), null, 0)); const route = () => { const p = location.hash.replace(/^#\/?/, ''); return PAGES[p] ? p : door; };
const [door] = deal('door', ['nights', 'fashion', 'electronics', 'furniture', 'cpg', 'marketplaces'], 1); // the same link opens a different store on every visit; its floor plan is dealt too

/* ---------- product room, finder, side panels ---------- */
const room = $('#room'), finder = $('#finder'), side = $('#side'), X = '<button class="ic x" data-close aria-label="Close"><svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16"/></svg></button>';
/* a product's gallery travels as one file, and sets off as soon as a finger or pointer shows interest */
const packs = {}, views = c => packs[c.id] ||= !c.g && c.n < 2 ? Promise.resolve() : !window.PACKED ? Promise.resolve(c.v = Object.fromEntries(Array.from({ length: c.g ? 4 : c.n }, (_, i) => [i + 1, c.g ? `d/${c.id}-${i + 1}.webp` : pic(c, i + 1)]).slice(c.g ? 0 : 1))) : fetch(`p/${c.id}.json`).then(r => r.ok ? r.json() : Promise.reject()).then(v => { c.v = v; }).catch(() => { delete packs[c.id]; });
let hint; const keen = e => { const b = e.target.closest?.('[data-id]'), c = b && by(b.dataset.id); clearTimeout(hint); if (c) hint = setTimeout(() => views(c).then(() => c.v && $$(`img[data-v="${c.id}"]:not([src])`).forEach(i => { i.src = c.v[2]; })), e.type === 'pointerover' ? 90 : 0); };
['pointerover', 'pointerdown', 'focusin'].forEach(t => document.addEventListener(t, keen, { passive: true }));
function show(id, e) { const c = by(id); look(id, 5); through(async () => {
  if (side.open) side.close(); await Promise.race([views(c), nap(6000)]); if (!room.open) room.showModal(); const first = pdp.draw(c); if (first) await Promise.race([new Promise(r => first.tagName === 'IMG' ? first.decode().then(r, r) : first.onloadeddata = r), nap(900)]); return room; }, e); }
room.addEventListener('click', pdp.click); room.addEventListener('close', () => room.querySelectorAll('video').forEach(v => v.pause()));
function spin(v) { let x = null, t = 0; v.onpointerdown = e => { x = e.clientX; t = v.currentTime; v.pause(); v.setPointerCapture(e.pointerId); }; v.onpointermove = e => { if (x === null || v.seeking) return; const d = v.duration || 1; v.currentTime = (((t + (e.clientX - x) / v.clientWidth * d * 1.2) % d) + d) % d; }; v.onpointerup = v.onpointercancel = () => { x = null; }; }
let kind = 'all'; const fill = () => { const w = $('#q').value.toLowerCase().split(/\s+/).filter(Boolean), l = C.filter(c => is(kind)(c) && w.every(x => [c.name, c.line, c.real, c.kind, c.world, ...Object.values(c.facts || {})].join(' ').toLowerCase().includes(x))); $('#grid').innerHTML = l.length ? l.map(card).join('') : '<p>Nothing yet. Try “silk”.</p>'; };
const find = (k, e, focus) => through(async () => { kind = k; $('#q').value = ''; fill(); if (side.open) side.close(); if (!finder.open) finder.showModal(); finder.scrollTop = 0; focus ? $('#q').focus() : finder.focus(); return finder; }, e);
const panel = (html, left) => { side.className = left ? 'left' : ''; side.innerHTML = `<div class="side">${X}${html}</div>`; if (!side.open) side.showModal(); };
const count = () => { const n = me.bag.length; $('#count').textContent = n; $('#count').hidden = !n; };
const bagPanel = () => panel(me.bag.length ? `<h2>Your bag</h2>${here === 'nights' && by(me.bag.at(-1)[0]).night ? '<img class="wide1" src="s/success-m.webp" alt="">' : ''}${me.bag.map(([id, z], i) => `<div class="it"><img src="${pic(by(id))}" alt=""><span>${by(id).name}<br>${z}. ${rs(by(id).price)}</span><button data-drop="${i}">Remove</button></div>`).join('')}<dl style="margin-top:18px"><div><dt>Total</dt><dd>${rs(me.bag.reduce((a, [id]) => a + by(id).price, 0))}</dd></div></dl><a class="btn" href="https://ktlg.ai">Get a store like this</a>` : here === 'nights' ? '<h2>Your bag is empty.</h2><img class="wide1" src="s/error-m.webp" alt=""><p class="nt">That’s the only mistake here.</p>' : '<h2>Your bag is empty.</h2><p class="nt">The store will try harder next time.</p>');
const youPanel = () => { const l = liked(), f = t => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}`; panel(`<h2>What this store knows</h2><dl>${[['Stores you’ve met', me.visits], ['Time in this one', f((performance.now() - born) / 1000)], ...(me.last ? [['Time in the last one', f(me.last)]] : []), ['You lean toward', l[0]?.name || 'Still watching'], ['So next time', l[0] ? `More ${l[0].kind.toLowerCase()}s, up first` : 'A new guess']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button class="btn" data-new>Make the next one</button><p class="nt">Kept in this browser only.</p>`); };
const menu = () => panel(`<nav>${Object.entries(PAGES).map(([k, p]) => `<a href="#/${k}" data-go="${k}"${k === here ? ' aria-current="page"' : ''}>${p.name}</a>`).join('')}</nav>${P.kinds.length ? `<h3>${P.name}</h3><nav class="sm"><button data-find="all">Everything</button>${P.kinds.map(([k, n]) => `<button data-find="${k}">${n}</button>`).join('')}</nav>` : ''}<nav class="sm"><button data-intro>Play the intro</button><a href="https://ktlg.ai">Get a deep dive</a></nav>`, true);

document.addEventListener('click', e => { const q = x => e.target.closest(x); let b;
  if (b = q('[data-size]')) panel(`<h2>Measure once</h2><img class="wide1" src="s/size-${b.dataset.size}.webp" alt="Where to measure"><p class="nt">Tape flat, not tight. Between two sizes, take the bigger one and more pasta.</p>`); else if (b = q('[data-new]')) another(e); else if (b = q('[data-go]')) { e.preventDefault(); goTo(b.dataset.go, e); } else if (b = q('[data-intro]')) { side.open && side.close(); top_(); Splash.intro(Promise.resolve()); } else if (q('[data-you]')) youPanel(); else if (b = q('[data-find]')) find(b.dataset.find, e); else if (b = q('[data-id]')) show(b.dataset.id, e);
  else if (b = q('.sz button')) $$('.sz button').forEach(z => z.setAttribute('aria-pressed', z === b));
  else if (b = q('[data-add]')) { const box = b.closest('dialog') || document, z = box.querySelector('.sz [aria-pressed=true]')?.textContent || 'One'; for (let i = +(box.querySelector('.qty output')?.textContent || 1); i--;) me.bag.push([b.dataset.add, z]); look(b.dataset.add, 8); count(); bagPanel(); }
  else if (b = q('[data-drop]')) { me.bag.splice(+b.dataset.drop, 1); save(); count(); bagPanel(); }
  else if (b = q('[data-close]')) { const d = b.closest('dialog'); d === side ? d.close() : through(async () => { d.close(); d.querySelector('video')?.pause(); return finder.open ? finder : null; }, e); }
  else if (e.target === side) side.close();
  else if (b = q('a[href^="#"]')) { e.preventDefault(); const h = b.getAttribute('href'), y = h === '#say-1' ? (root.offsetHeight - H) / 4.62 : h === '#top' ? 0 : $(h).offsetTop - 62; scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); } });
$('#menuBtn').onclick = menu; $('#findBtn').onclick = e => find('all', e, true); $('#youBtn').onclick = youPanel; $('#bagBtn').onclick = bagPanel; $('#q').oninput = fill;
up.onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
$('#forget').onclick = () => { me = { ...blank(), visits: 1, open: me.open, cast: me.cast }; save(); count(); $('#live').textContent = $('#forget').textContent = 'Forgotten.'; };

/* ---------- watching: hover dwell on desktop, centre dwell on touch ---------- */
const since = {};
document.addEventListener('pointerover', e => { const c = e.target.closest?.('.card'); if (!c || c.contains(e.relatedTarget) || e.pointerType === 'touch') return; since[c.dataset.id] = performance.now(); const v = c.querySelector('video'); if (v) { v.src ||= v.dataset.src; v.play().catch(() => {}); } });
document.addEventListener('pointerout', e => { const c = e.target.closest?.('.card'); if (!c || c.contains(e.relatedTarget)) return; c.querySelector('video')?.pause(); const t = (performance.now() - since[c.dataset.id]) / 1000; delete since[c.dataset.id]; if (t > .7) look(c.dataset.id, Math.min(t, 10)); });

/* ---------- after dark: the last page, torn ---------- */
const nightFoot = () => `<section class="n-foot"><svg class="mark" aria-hidden="true"><use href="#ktlg"/></svg><img class="who" loading="lazy" src="s/cut-2.webp" alt="A woman in a faux fur top and leather trousers, side on"><div><h2>Your store should work harder than you do.</h2><p>${paint('Make another store', 'data-new')}<a href="https://ktlg.ai">Get a deep dive</a></p></div><nav aria-label="All the stores">${Object.entries(PAGES).map(([k, p]) => `<a href="#/${k}" data-go="${k}">${p.name}</a>`).join('')}</nav></section>`;

/* ---------- the hem: a photograph of embroidered cloth ---------- */
const CLOTHS = ['g/x-crimson.webp', 'g/x-indigo.webp', 'g/x-velvet.webp'];
const hem = () => { $('footer').style.backgroundImage = `url(${deal('cloth', CLOTHS, 1)[0].replace('.webp', innerHeight > innerWidth ? '-tall.webp' : '.webp')})`; };

/* ---------- WhatsApp: country code and number, digits only ---------- */
const WHATSAPP = '';
$('#wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi KTLG. I want a store that works harder than I do.')}`;

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
addEventListener('pagehide', leave); window.up = 1; size(); count();
(async () => { let seen = false; try { seen = sessionStorage.ktlg; sessionStorage.ktlg = 1; } catch {} here = route(); let ready; const up = new Promise(r => ready = r);
  if (seen) { me.met++; const n = me.visits + 1, plan_ = plansOf(here)[(me['plan:' + here] || [])[0]]?.name || PAGES[here].name, go = Splash.next(up, n, plan_); generate(here).finally(ready); await go; }
  else { const go = Splash.intro(up); generate(here).finally(ready); await go; } scrolled(); })();
