/* The point, made on the page: a store that remakes itself in front of you, what KTLG does to one product,
   and what this store has learned about you. Every store carries the same four sections. */
/* Six plans as boxes, in percent of the window. W, V pictures, T title, 0 to 6 products, n names. Anything left out fades. */
const SIX = {
  classic: { paper: '#ffffff', W: [0, 0, 100, 60], T: [2.4, 47, 60, 5.4, 'l', '#fff'], 0: [0, 62, 19.6, 38], 1: [20.1, 62, 19.6, 38], 2: [40.2, 62, 19.6, 38], 3: [60.3, 62, 19.6, 38], 4: [80.4, 62, 19.6, 38] },
  bento: { paper: '#f4ecdf', W: [1, 1.8, 48.5, 47.6], 0: [50.5, 1.8, 24, 47.6], 4: [77.5, 18, 19.5, 30.5], T: [77, 5, 20.5, 3.6, 'l'], 1: [1, 51.2, 24, 47], 2: [26, 51.2, 23.5, 47], V: [50.5, 51.2, 24, 47], 3: [75.5, 51.2, 23.5, 47] },
  cinema: { paper: '#000000', W: [0, 0, 100, 100], T: [3, 62, 52, 9, 'l', '#fff'], 0: [65, 62, 10, 31], 1: [76, 62, 10, 31], 2: [87, 62, 10, 31] },
  index: { paper: '#e6ebe4', names: 1, 0: [60, 7, 25, 86], 1: [90, 20, 6, 11], 2: [90, 35.6, 6, 11], 3: [90, 51.2, 6, 11], 4: [90, 66.8, 6, 11], 5: [90, 82.4, 6, 11] },
  gallery: { paper: '#f1e3df', T: [3, 9, 24, 6.4, 'l'], 0: [3, 54, 13, 38], 1: [18, 47, 13, 38], W: [34, 13, 37, 62], 2: [74, 8, 11, 35], 3: [87, 24, 11, 35], 4: [74, 52, 11, 35] },
  collage: { paper: '#e6e9ef', W: [0, 0, 70, 67], 0: [73, 3, 24, 46], 1: [73, 51, 24, 46], T: [3, 74, 66, 9, 'l'] } };
const TALL = {
  classic: { paper: '#ffffff', W: [0, 0, 100, 46], T: [5, 44, 90, 10, 'l', '#fff'], 0: [0, 48, 49.5, 52], 1: [50.5, 48, 49.5, 52] },
  bento: { paper: '#f4ecdf', W: [2, 1.4, 96, 32], 0: [2, 34.6, 47, 32], 4: [57, 49.5, 35, 16.5], T: [54, 36.6, 42, 8, 'l'], 1: [51, 67.6, 47, 31], V: [2, 67.6, 47, 31] },
  cinema: { paper: '#000000', W: [0, 0, 100, 100], T: [6, 44, 88, 16, 'l', '#fff'], 0: [6, 72, 28, 23], 1: [36, 72, 28, 23], 2: [66, 72, 28, 23] },
  index: { paper: '#e6ebe4', names: 1, 0: [82, 5, 13, 9], 1: [82, 20.6, 13, 9], 2: [82, 36.2, 13, 9], 3: [82, 51.8, 13, 9], 4: [82, 67.4, 13, 9], 5: [82, 83, 13, 9] },
  gallery: { paper: '#f1e3df', T: [6, 5, 48, 10, 'l'], 0: [6, 30, 36, 30], 1: [58, 6, 36, 30], W: [50, 41, 50, 34], 2: [6, 65, 36, 30], 3: [58, 79, 30, 20] },
  collage: { paper: '#e6e9ef', 0: [4, 3, 45, 40], 1: [51, 3, 45, 40], T: [5, 46, 90, 11, 'l'], W: [0, 62, 100, 38] } };
const RED = '#dc3022', INK = '#0b0909', row6 = (x, y, w, h, s, n = 6) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, [x + s * i, y, w, h]]));
Object.assign(SIX, {
  tear: { paper: '#ffffff', w: 'After dark', 0: [37, 2, 26, 98], T: [1, 37, 98, 29, 'c', RED, 64] },
  pages: { paper: '#efefee', w: 'Back pages' },
  spell: { paper: '#fff9f6', w: 'Possible' },
  reel: { paper: '#000000', w: 'After dark', W: [0, 0, 100, 100], T: [1, 36, 98, 29, 'c', '#fff', 64] } });
Object.assign(TALL, {
  tear: { paper: '#ffffff', w: 'After dark', 0: [12, 2, 76, 90], T: [1, 72, 98, 27.5, 'c', RED, 30] },
  pages: { paper: '#efefee', w: 'Back pages' },
  spell: { paper: '#fff9f6', w: 'Possible' },
  reel: { paper: '#000000', w: 'After dark', W: [0, 0, 100, 100], T: [1, 73, 98, 27.5, 'c', '#fff', 30] } });
const ORDER = () => P.night ? ['reel', 'tear', 'pages', 'spell'] : ['classic', 'bento', 'cinema', 'index', 'gallery', 'collage'];

/* two After Dark floors are pages in themselves, so their previews are the real first screens, smaller */
const mock_ = `<div class="mock a"><h4>Back</h4><h4>Pages</h4><div>${Array.from({ length: 12 }, (_, i) => `<img decoding="async" src="s/look-${i + 1}.webp" alt="">`).join('')}</div><img class="cr" decoding="async" src="s/crown.webp" alt=""></div><div class="mock b"><h4>Everything is</h4><div class="word">${'POSSIBLE'.split('').map((l, i) => `<figure data-b="letters/l-${i === 3 ? 3 : i + 1}" class="${l === 'I' ? 'i' : ''}"><div class="cloth"></div><img class="fig" data-b="letters/p-${i + 1}" alt=""></figure>`).join('')}</div></div>`;
/* ---------- 1. watch it remake itself ---------- */
const FOR = { classic: 'For browsers', bento: 'For quick picks', cinema: 'For dreamers', index: 'For list makers', gallery: 'For wanderers', collage: 'For collectors', reel: 'For film lovers', tear: 'For the undecided', pages: 'For page turners', spell: 'For show-offs' };
const remakeHTML = k => { const g = (k.peek || k.goods)(7), [a, b] = k.pair, L_ = k.like?.(a.src) || g;
  return `<section class="remake" id="remake"><header><h2>Watch it remake itself.</h2><div><p>Same products. A new store for every shopper.</p><button class="btn" data-full>Open this one full size</button></div></header>
  <div class="win" aria-hidden="true" data-t="${k.word}" data-h="${a.h || ''}"><i class="W">${`<img decoding="async" src="${a.src}" alt="" style="object-position:${a.pos || '50% 20%'}">${film_(a.src, a.pos)}`}</i><i class="V"><img decoding="async" src="${b.src}" alt="" style="object-position:${b.pos || '50% 20%'}"></i>${g.map((c, i) => `<i class="p" data-k="${i}"><img decoding="async" src="${pic(c)}" data-g="${pic(c)}"${i < 3 ? ` data-l="${pic(L_[i])}"` : ''} alt="">${!c.night && (c.clip || TURN.includes(c.id)) ? `<video class="two" muted loop playsinline preload="none" data-src="${c.clip || `c/${c.id}.mp4`}"></video>` : ''}</i><s data-k="${i}">${c.name}</s>`).join('')}<b class="T">${k.word}</b>${P.night ? mock_ : ''}</div>
  <div class="tabs" role="group" aria-label="Floor plans" style="--n:${ORDER().length}">${ORDER().map((p, i) => `<button data-six="${p}"><span>${FOR[p]}</span>${plansOf(here)[p].name}</button>`).join('')}</div></section>`; };
function remakeWire() {
  const e = $('#remake'); if (!e) return; const plans = ORDER(), win = e.querySelector('.win'), tabs = [...e.querySelectorAll('[data-six]')], T = win.querySelector('.T'); let at = -1, timer = 0, seen = false, held_ = false;
  const set = (el, b) => { el.style.opacity = b ? 1 : 0; if (b) { el.style.left = b[0] + '%'; el.style.top = b[1] + '%'; el.style.width = b[2] + '%'; if (el !== T) el.style.height = b[3] + '%'; } };
  const go = i => { at = i; const key = plans[i], S = (small() ? TALL : SIX)[key]; win.style.background = key === plan && key !== 'cinema' && !S.w ? 'var(--paper)' : S.paper; win.dataset.paper = S.paper; win.dataset.plan = key;
    set(win.querySelector('.W'), S.W); set(win.querySelector('.V'), S.V); set(T, S.T); T.textContent = S.w || (key === 'cinema' && win.dataset.h) || win.dataset.t; if (S.T) { const z = S.T[3]; T.style.fontSize = `min(${z}cqw, ${S.T[6] || z * (small() ? .86 : 1.75)}cqh)`; if (key === 'collage') { const t = T.cloneNode(true); t.style.cssText = T.style.cssText + ';transition:none;visibility:hidden'; win.append(t); let f = parseFloat(getComputedStyle(t).fontSize); const room_ = win.clientHeight * (small() ? .145 : .235); while (t.scrollHeight > room_ && f > 12) t.style.fontSize = (f *= .94) + 'px'; T.style.fontSize = f + 'px'; t.remove(); }   // a long title shrinks to fit its row
      T.style.textAlign = S.T[4] === 'c' ? 'center' : 'left'; T.style.color = S.T[5] || '#212121'; if (key === 'cinema') { T.style.top = 'auto'; T.style.bottom = small() ? '31%' : '9%'; if (!small()) T.style.width = '38%'; } else T.style.bottom = 'auto'; }
    win.querySelectorAll('.p').forEach(p => { set(p, S[p.dataset.k]); const m = p.firstChild, u = key === 'cinema' && m.dataset.l || m.dataset.g; if (m.getAttribute('src') !== u) m.src = u; }); win.querySelectorAll('s').forEach(n => { const j = +n.dataset.k; n.style.opacity = S.names && j < 6 ? 1 : 0; n.style.top = `${small() ? 6 + j * 15.6 : 4.4 + j * 15.6}%`; });
    tabs.forEach((t, j) => t.setAttribute('aria-pressed', j === i)); };
  const tick = () => { clearTimeout(timer); if (!calm && seen && e.isConnected) timer = setTimeout(() => { go((at + 1) % plans.length); tick(); }, 2600); };
  tabs.forEach((t, i) => t.onclick = () => { go(i); seen = false; held_ = true; clearTimeout(timer); });
  win.classList.add('still'); go((plans.indexOf(plan) + 1) % plans.length); if (P.night) sets(e); requestAnimationFrame(() => win.classList.remove('still')); const io = new IntersectionObserver(([x]) => { if (!e.isConnected) return io.disconnect(); seen = x.isIntersecting && !held_; tick(); }, { threshold: .45 }); io.observe(win);
  addEventListener('resize', () => e.isConnected && go(at), { passive: true });
}

/* ---------- 2. what KTLG does, shown on one product ---------- */
const ONE = { fashion: ['mango', 'kadwa', 'stonewash'], electronics: ['headphones', 'camera', 'kettle'], furniture: ['armchair', 'lamp'], cpg: ['can', 'lather', 'crunch'], marketplaces: ['sneaker', 'backpack', 'vase'], agents: ['headphones', 'sneaker', 'armchair'], team: ['camera', 'armchair', 'can'], nights: ['blazer'] };
const RAW = { ghunghat: 'red hoodie womens 2', laal: 'jacket red snow', royal: 'kurta new FINAL', headphones: 'red headphone new 2', camera: 'camera blue best', kettle: 'kettle orange FINAL', chair: 'chair royal look', lamp: 'lamp wood tall', armchair: 'sofa white 1 seat', can: 'can red design v3', lather: 'soap bottle brown', crunch: 'chilli jar (1)', sneaker: 'shoe flower side', backpack: 'bag green v3', vase: 'vase (blue) copy', mango: 'tshirt green yellow', kadwa: 'white tee (3)', stonewash: 'brown tshirt new', blazer: 'blazer stripe navy 1', furcoat: 'coat black big', freedom: 'blue body top 2', shoulders: 'black dress short' };
/* what anyone can see in the photo, written down */
const SEEN = { mango: { Type: 'T-shirt', Colour: 'Green into yellow', Neck: 'Crew', Sleeve: 'Short', Print: 'Front and back' }, kadwa: { Type: 'T-shirt', Colour: 'White, red print', Neck: 'Crew', Sleeve: 'Short', Print: 'Front and back' }, stonewash: { Type: 'T-shirt', Colour: 'Stone, plum print', Neck: 'Crew', Sleeve: 'Short', Print: 'Front and back' } };
const SHOT = { mango: ['m/mango-3.webp'], kadwa: ['m/kadwa-3.webp'], stonewash: ['m/stonewash-4.webp'], blazer: ['s/film-1-c.webp', 's/blazer-8.webp'], furcoat: ['s/look-3.webp'], freedom: ['s/look-8.webp'], shoulders: ['s/look-4.webp'] }, LIST = { blazer: 6, furcoat: 3, freedom: 2, shoulders: 2 };
const howHTML = () => { const c = by(mix(ONE[here])[0]), f = Object.entries({ Name: c.real, ...(c.facts || SEEN[c.id]), Price: rs(c.price), 'In stock': 'Yes' }).slice(0, 7);
  return `<section class="how" id="how"><header><h2>One flat photo in. A whole store out.</h2><p>KTLG does all of it for you. You approve the look.</p></header><ol>
    <li class="raw"><h3>You send this.</h3><div class="box"><img loading="lazy" decoding="async" src="${pic(c)}" alt="${c.real}, as a plain photo"><code>${RAW[c.id]}.jpg</code></div></li>
    <li class="rec"><h3>We recatalog.</h3><div class="box"><dl>${f.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></li>
    <li class="sho"><h3>We reshoot.</h3><div class="box" data-shots="${c.id}"></div></li>
    <li class="rel"><h3>We relist.</h3><button class="box" data-id="${c.id}"><img loading="lazy" decoding="async" src="${pic(c, LIST[c.id] || 1)}" alt=""><span><b>${c.name}</b>${rs(c.price)}</span><em>Open its page</em></button></li></ol>
    <p class="again">Then we do it again, a little better.</p></section>`; };
function howWire() {
  const e = $('[data-shots]'); if (!e) return; const c = by(e.dataset.shots), io = new IntersectionObserver(async ([x]) => { if (!x.isIntersecting) return; io.disconnect(); let l = SHOT[c.id]; if (!l) { await views(c); l = c.night ? Object.values(c.v || {}).slice(0, 4) : [1, 3, 4].map(i => c.v?.[i]).filter(Boolean); } if (!l?.length) l = [pic(c)];
    e.innerHTML = l.map((s, i) => `<img src="${s}" alt="${i ? '' : c.real + ', in a new scene'}"${i ? '' : ' class="on"'}>`).join(''); const im = [...e.children]; let i = 0;
    if (im.length > 1 && !calm) (function next() { setTimeout(() => { if (!e.isConnected) return; im[i].classList.remove('on'); im[i = (i + 1) % im.length].classList.add('on'); next(); }, 1900); })(); }, { rootMargin: '600px' }); io.observe(e);
}

/* ---------- 3. what it has learned about you, live ---------- */
const PANEL_ = [['#a11f33', '#8b1829'], ['#1f4a38', '#163a2b'], ['#23346b', '#1a2856'], ['#8a4212', '#73350c'], ['#5a1f45', '#481636'], ['#17464d', '#10373d']];
const learnHTML = () => { const i = Math.max(0, Object.keys(plansOf(here)).indexOf(plan)), [a, b] = P.night ? [['#b3211a', '#98180f'], ['#0b0909', '#1d1918']][i % 2] : PANEL_[i % 6]; return `<section class="learn${i % 2 ? ' flip' : ''}" id="learn" style="--la:${a};--lb:${b}"><div class="say2"><h2>${here === 'team' ? 'Every store' : 'This store'} learns from you.</h2><p>Look at something for a while and it comes back first, next time. Every store teaches the next.</p><button class="btn" data-new>Remake it</button></div><div class="read" aria-live="off"></div></section>`; };
function learnDraw() { const e = $('.learn .read'); if (!e) return; const m_ = mine_().slice(0, 4), l = m_.length ? m_ : [cast[Math.max(0, tagged)]?.c || by($('#shop [data-id]')?.dataset.id)].filter(Boolean), t = l[0], n = me.visits;
  e.innerHTML = `<dl><div><dt>Stores you’ve met</dt><dd>${n}</dd></div><div><dt>What held your eye</dt><dd class="eye">${l.length ? l.map(c => `<img src="${pic(c)}" alt="${c.name}">`).join('') : 'Still watching'}</dd></div><div><dt>So next time</dt><dd>${t ? `More like ${t.name}` : 'A fresh guess'}</dd></div></dl><small>Kept in this browser only.</small>`; }
const learnWire = () => { const e = $('.learn'); if (!e) return; learnDraw(); new IntersectionObserver(([x]) => x.isIntersecting && learnDraw(), { threshold: [.1, .5] }).observe(e); };

const storyWire = () => { remakeWire(); howWire(); learnWire(); };
