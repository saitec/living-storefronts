/* After Dark. Four floor plans for 57 pieces, all moved by scroll. Layout ideas studied from serotoninn.com; words, names and code are ours. */

/* One scroll loop for everything that moves. fn gets 0 to 1 across an element's own height, eased a little behind the finger. */
const Move = (() => {
  let list = [], raf = 0; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = () => { raf = 0; let more = false; const H = innerHeight; list = list.filter(o => o.e.isConnected);
    for (const o of list) { const r = o.e.getBoundingClientRect(); if (!r.height || r.bottom < -H || r.top > H * 2) continue;
      const goal = o.pass ? (H - r.top) / (H + r.height) : -r.top / Math.max(1, r.height - H), g = Math.min(1, Math.max(0, goal));
      o.p = o.p === undefined || still ? g : o.p + (g - o.p) * .2; if (Math.abs(g - o.p) < .0004) o.p = g; else more = true; if (o.p !== o.was) { o.was = o.p; o.fn(o.p, r); } }
    if (more) kick(); };
  const kick = () => { raf ||= requestAnimationFrame(tick); };
  addEventListener('scroll', kick, { capture: true, passive: true }); addEventListener('resize', () => { list.forEach(o => o.was = undefined); kick(); });
  return { on(e, fn, pass) { if (e) { list.push({ e, fn, pass }); kick(); } }, kick };
})();
const span = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
/* The flip: the old picture folds flat into the top edge while the new one stands up from the bottom. */
const flip = (els, at) => els.forEach((e, i) => { const d = at - i, k = d <= -1 || d >= 1 ? 0 : d < 0 ? 1 + d : 1 - d; e.style.visibility = k ? 'visible' : 'hidden'; e.style.transform = `translateY(${-clamp(d, -1, 1) * 100}%)`; });
const hold = (x, rest = .55) => { const i = Math.floor(x); return i + span(rest, 1, x - i); };

const LOOKED = [['', 'After dark', 'sunna'], ['1', 'Flying buttress', 'archtrousers'], ['2', 'High voltage', 'yellow'], ['3', 'Witching hour', 'velvetwitch'], ['4', 'Line of best fit', 'linen'], ['5', 'Navy seal', 'navytop']];
const KINDS = [['Dresses', 'dress'], ['Corsets', 'corsets'], ['Tops', 'tops'], ['Coats', 'coats'], ['Trousers', 'bottoms'], ['Bodysuits', 'bodys'], ['Skirts', 'skirts'], ['Accessories', 'accsess']];
const nv = (src, poster, cls = '', eager) => `<video class="${cls}" muted loop playsinline preload="none" data-play="${src}"${poster ? ` poster="${poster}"` : ''} aria-hidden="true"></video>`;
const TWIN = { olive: 'navytop', legwarmers: 'furtop', witch: 'patent', ecru: 'crinkle', candy: 'velvetbra', rose: 'velvetbra', mermaid: 'gloria', knit: 'backless', leatherpants: 'leatherbra' }, solo = l => { const had = new Set(); return l.filter(c => { const t = TWIN[c.id] || c.id; return !had.has(t) && had.add(t); }); };   // several pieces share a photo: one per row
const apart = l => { const rest = [...l], out = [], kin = (a, b) => a && (a.id.slice(0, 4) === b.id.slice(0, 4) || a.real.split(' ').slice(-1)[0] === b.real.split(' ').slice(-1)[0] && a.real[0] === b.real[0]); while (rest.length) { const i = rest.findIndex(c => !kin(out.at(-1), c)); out.push(rest.splice(Math.max(0, i), 1)[0]); } return out; };
const paint = (t, attrs = '') => `<button class="paint" ${attrs}><span>${t}</span></button>`;

const NS = {
  tear: k => `<section class="n-tear" data-top="ink"><div class="n-pin"><img class="grey" src="s/hero-grey.webp" alt="" fetchpriority="high"><img class="colour" src="s/hero-colour.webp" alt="A woman in a black folded jumpsuit and red glasses, torn from grey into colour" fetchpriority="high"><img class="rip" src="s/rip-v.webp" alt="">
    ${LOOKED.slice(1).map(([n], i) => i ? `<img class="lk" src="s/hero-${n}.webp" alt="" decoding="async">` : `<img class="lk first1" src="s/hero-1.webp" alt="" decoding="async">`).join('')}
    <p class="tl">Colour is what<br>we do with it.</p><p class="tr">Grey is what<br>you sent us.</p><div class="bigs">${LOOKED.map(([, t, id], i) => i ? `<button class="bw" data-id="${id}" tabindex="-1">${t}</button>` : `<h1 class="bw">${t}</h1>`).join('')}</div></div></section>`,

  late: k => `<section class="n-late"><h2 class="n-h">Just in <em>(up late)</em></h2>${slide(solo(k.goods(12)).slice(0, 9).map((c, i) => nightCard(c, i % 3 === 0 && 'Up late')).join(''), 'Just in')}</section>`,

  film: (k, n = 1, a = 'Dressed <em>(to sell)</em>', b = 'The lights went off. <i>The store stayed on.</i> Somebody still wanted a blazer.') => `<section class="n-film">${nv(`s/film-${n}.mp4`, n === 2 ? 's/film-2.webp' : `s/film-${n}-p.webp`)}<h2>${a}</h2><p>${b}</p></section>`,

  doors: k => `<section class="n-doors"><h2 class="n-h">Pick a door <em>(any door)</em></h2>${slide(KINDS.map(([n, f]) => `<button class="door" data-find="${n}"><img decoding="async" data-b="doors/k-${f}-1" alt=""><img class="two" decoding="async" data-b="doors/k-${f}-2" alt=""><b>${n}</b><i>${NIGHTS.filter(c => c.kind === n).length}</i></button>`).join(''), 'Departments')}</section>`,

  versus: k => `<section class="n-versus"><div class="n-pin"><button class="rt1" data-find="Corsets"><img loading="lazy" src="s/best-2.webp" alt="A woman in a black faux leather corset"><span class="cap"><b>Corsets</b><i>bad idea</i></span></button><div class="tearoff"><button class="left" data-find="Dresses"><img loading="lazy" src="s/best-1.webp" alt="A woman in a metallic blue mini dress"><span class="cap"><b>Dresses</b><i>good idea</i></span></button></div><img class="rip" src="s/rip-v.webp" alt="" loading="lazy"></div></section>`,

  loud: k => `<section class="n-loud"><img class="spray" loading="lazy" src="s/paint-bold.webp" alt=""><button class="her" data-id="linen" aria-label="${by_('linen').name}"><img loading="lazy" src="s/bold.webp" alt="A woman crouching in a printed linen dress"></button><h2>Some catalogs<br>whisper.</h2><p>This one <em>(doesn’t)</em></p></section>`,

  kiss: (k, n = 2) => `<section class="n-kiss" data-kiss><div class="n-pin"><h2>Kiss the old</h2><div class="lip">${nv(`s/film-${n}.mp4`, n > 2 ? `s/film-${n}-p.webp` : `s/film-${n}.webp`)}</div><p>store goodbye.</p></div></section>`,

  spell: k => `<section class="n-spell" data-top="ink"><div class="n-pin"><h1>Everything is</h1><div class="word" aria-label="Possible" role="img">${'POSSIBLE'.split('').map((l, i) => `<figure data-b="letters/l-${i === 3 ? 3 : i + 1}" class="${l === 'I' ? 'i' : ''}">${i === 3 ? '<img class="st" data-b="letters/d-3" alt="">' : `<img class="st" data-b="letters/d-${i + 1}" alt="">`}<div class="cloth">${nv(`s/v-${i + 1}.mp4`)}</div><img class="fig" data-b="letters/p-${i + 1}" alt=""></figure>`).join('')}</div><p>A sample store. <span>Made by KTLG.</span></p></div></section>`,

  pages: k => `<section class="n-pages" data-top="ink"><h1 class="n-side l">Back</h1><h2 class="n-side r">Pages</h2><div class="lay">${Array.from({ length: 12 }, (_, i) => `<button ${LOOKID[i + 1] ? `data-id="${LOOKID[i + 1]}"` : 'data-find="all"'} aria-label="${LOOKID[i + 1] ? by_(LOOKID[i + 1]).name : 'See everything'}"><img ${i > 5 ? 'loading="lazy"' : ''} decoding="async" src="s/look-${i + 1}.webp" alt=""></button>`).join('')}<img class="crown" src="s/crown.webp" alt=""><img class="heart" src="s/heart.webp" alt=""></div></section>`,

  rows: k => { const R = [['First in', NIGHTS.filter(c => /^(sunna|plum|dune|moon|arch|jersey)/.test(c.id)), 'Big shapes, dark cloth, <i>no small talk.</i>'], ['Last out', NIGHTS.filter(c => /fur|leather|vinyl|patent|mesh|sparkle|lurex|witch|leg/.test(c.id)), 'Shiny, furry and <i>still dancing at four.</i>'], ['Silk stockings', NIGHTS.filter(c => /silk/i.test(c.facts.Fabric || '')), 'Everything that <i>slides off a chair.</i>']];
    return `<section class="n-rows">${R.slice(0, 2).map(([t, l, p], i) => `<div class="rw" data-dir="${i % 2 ? 1 : -1}"><header><h2>${t}</h2><span>${solo(l).length} pieces</span></header><div class="belt">${apart((m => m.length > 6 ? m : [...m, ...m])(solo(mix(l)))).slice(0, 14).map(c => `<button data-id="${c.id}" aria-label="${c.name}"><img loading="lazy" decoding="async" src="s/${c.id}-1.webp" alt=""></button>`).join('')}</div><p>${p}</p></div>`).join('')}</section>`; },

  blue: k => `<section class="n-blue"><div><h2>Made for whoever’s already late.</h2><p><i>Three in the morning.</i> Somebody is still shopping. Your store is still trying things on.</p></div><img loading="lazy" decoding="async" src="s/blue-w.webp" alt="A woman in an enormous blue dress against black"><figure><img loading="lazy" decoding="async" src="s/runway.webp" alt="A runway finale in a church, black and white"></figure></section>`,

  coat: k => `<section class="n-coat"><div class="ics" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<img data-b="icons/i-${i + 1}" alt="">`).join('')}</div><button class="her" data-id="furcoat" aria-label="Bear With Me"><img loading="lazy" decoding="async" src="s/coat.webp" alt="A woman in a huge black faux fur coat"></button><h2>Handle<br>with</h2><h2 class="b">no<br>care.</h2></section>`,

  wall: k => `<section class="n-wall" id="n-wall"><header><h2 class="n-h">The lot <em>(${NIGHTS.length})</em></h2><div class="opt"><div role="group" aria-label="Department">${['All', ...KINDS.map(x => x[0])].map((n, i) => `<button data-nk="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div role="group" aria-label="Order">${[['', 'As it comes'], ['up', 'Low to high'], ['down', 'High to low']].map(([v, n], i) => `<button data-ns="${v}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="dens" role="group" aria-label="Size of the pictures">${[2, 4, 8].map(n => `<button data-nd="${n}" aria-pressed="${n === 4}" aria-label="${n} across">${'<i></i>'.repeat(n === 2 ? 1 : n === 4 ? 4 : 9)}</button>`).join('')}</div></div></header><div class="lot" data-d="4"></div>${paint('Show the rest', 'data-nm')}</section>`
};
const LOOKID = { 3: 'furcoat', 4: 'shoulders', 7: 'furhat', 8: 'freedom' }, by_ = id => NIGHTS.find(c => c.id === id);
const nightCard = (c, tag) => `<button class="card nc" data-id="${c.id}"><div class="shot"><img loading="lazy" decoding="async" src="${pic(c)}" alt="${c.real}">${c.film ? `<video class="two" muted loop playsinline preload="none" data-src="s/${c.id}.mp4"></video>` : `<img class="two" decoding="async" data-v="${c.id}" alt="">`}${tag ? `<span class="late">${tag}</span>` : ''}</div><div class="meta"><span>${c.name}</span><span>${rs(c.price)}</span></div></button>`;

const NIGHTPLANS = {
  tear: { name: 'The Tear', html: k => NS.tear(k) + NS.late(k) + NS.film(k) + NS.versus(k) + NS.loud(k) + NS.doors(k) + NS.wall(k) },
  pages: { name: 'The Back Pages', html: k => NS.pages(k) + (k.fav ? NS.late(k) : '') + NS.rows(k) + NS.blue(k) + NS.doors(k) + NS.coat(k) + NS.wall(k) },
  spell: { name: 'Spelled Out', html: k => NS.spell(k) + NS.film(k, 2, 'Out of <em>(office)</em>', 'Three guests, one dinner. <i>Every look is for sale.</i>') + NS.late(k) + NS.coat(k) + NS.versus(k) + NS.rows(k) + NS.wall(k) },
  reel: { name: 'The Late Show', html: k => `<section class="n-film top" data-top="white">${nv('s/film-1b.mp4', 's/film-1-q.webp')}<h1>After dark</h1><p>The catalog’s asleep.<br>The store isn’t.</p></section>` + NS.late(k) + NS.rows(k) + NS.loud(k) + NS.doors(k) + NS.wall(k) }
};
window.PAGES.nights = { name: 'After Dark', night: 1, plans: NIGHTPLANS, h: 'After dark', kinds: KINDS.map(x => [x[0], x[0]]), say: [], wides: [], ports: [], titles: ['Just in'] };
{ const { fashion, nights, ...rest } = window.PAGES, all = { fashion, nights, ...rest }; for (const k in window.PAGES) delete window.PAGES[k]; Object.assign(window.PAGES, all); }

/* ---------- what moves ---------- */
/* small pictures that always appear together travel as one file */
const sheet = {}, sets = el => Promise.all([...new Set([...el.querySelectorAll('[data-b]')].map(x => x.dataset.b.split('/')[0]))].map(n => (sheet[n] ||= !window.PACKED ? Promise.resolve(new Proxy({}, { get: (_, k) => k === "then" ? undefined : `s/${k}.${n === "icons" ? "svg" : "webp"}` })) : fetch(`b/${n}.json`).then(r => r.json())).then(v => el.querySelectorAll(`[data-b^="${n}/"]`).forEach(x => { const u = v[x.dataset.b.split('/')[1]]; x.removeAttribute('data-b'); if (x.tagName === 'IMG') x.src = u; else x.style.setProperty('--m', `url(${u})`); })).catch(() => { delete sheet[n]; })));
const nightWire = root => {
  const ahead = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; ahead.unobserve(e.target); e.target.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); sets(e.target); }), { rootMargin: '250% 0px' }); [...root.children].forEach(s => ahead.observe(s)); // a sideways row hides its photos from the browser's own early loading
  const $1 = s => root.querySelector(s), W = () => innerWidth, small = () => innerWidth <= 900;
  const eye = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: on }) => { if (!v.isConnected) return eye.unobserve(v); if (on) { v.src || (v.src = v.dataset.play); calm || v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' }); root.querySelectorAll('[data-play]').forEach(v => eye.observe(v));
  const edge = (el, rip, x) => { const w = Math.max(W(), innerHeight) * 1.35, h = el.clientHeight, s = `${w * 2}px ${h}px`, p = `${x - w}px 0`; el.style.webkitMaskSize = el.style.maskSize = s; el.style.webkitMaskPosition = el.style.maskPosition = p; rip.style.width = w * 2 + 'px'; rip.style.height = h + 'px'; rip.style.transform = `translateX(${x - w}px)`; };
  const t = $1('.n-tear'); if (t) { const c = $1('.n-tear .colour'), rip = $1('.n-tear .rip'), lk = [...root.querySelectorAll('.n-tear .lk')], bw = [...root.querySelectorAll('.n-tear .bw')], pr = [...root.querySelectorAll('.n-tear .tl,.n-tear .tr')]; lk.splice(2).forEach(e => e.remove()); bw.splice(3).forEach(e => e.remove());
    // the second look tears up through the first: same wall behind both, so the paper is the only seam
    const group = (cls, img, name) => { const d = document.createElement('div'), b = document.createElement('div'); d.className = 'leaf ' + cls; b.className = 'bigs'; b.append(document.createElement('i'), name); name.classList.add('on'); d.append(img, b); return d; }, under = group('under', lk[1], bw[2]), over = group('over', lk[0], bw[1]), rims = ['shade', 'rim'].map(c => { const e = document.createElement('i'); e.className = 'leaf ' + c; return e; }), pin = $1('.n-tear .n-pin'); rip.before(under, ...rims, over); bw[1].classList.remove('on');
    Move.on(t, p => { const x = p * 3, a = span(0, .8, x), at = span(1.25, 2.6, x), H = pin.clientHeight, sw = x > .86, y = H * (1.06 - 1.12 * at);
      edge(c, rip, W() * (small() ? .43 + .065 * a : .475 + .025 * a)); rip.style.opacity = sw ? 0 : 1; over.style.visibility = sw && at < .998 ? 'visible' : 'hidden'; bw[1].style.visibility = sw && at < .998 ? 'visible' : 'hidden'; bw[1].classList.toggle('on', sw); bw[0].classList.toggle('on', !sw); under.style.visibility = bw[2].style.visibility = at > .002 ? 'visible' : 'hidden';
      [over, rims[1], rims[0]].forEach((e, i) => { e.style.webkitMaskSize = e.style.maskSize = `100% ${H * 3}px`; e.style.webkitMaskPosition = e.style.maskPosition = `0 ${y - H * 1.5 + [0, 7, 15][i]}px`; }); rims.forEach(e => e.style.visibility = at > .002 && at < .998 ? 'visible' : 'hidden'); bw[1].tabIndex = sw && at < .5 ? 0 : -1; bw[2].tabIndex = at >= .5 ? 0 : -1; bw[1].style.pointerEvents = at < .3 ? '' : 'none'; pr.forEach(e => e.style.opacity = 1 - span(1, 1.4, x)); }); }
  const v = $1('.n-versus'); if (v) Move.on(v, p => { $1('.tearoff').classList.toggle('done', p > .62); edge($1('.tearoff'), $1('.n-versus .rip'), W() * (.82 - .64 * p)); });
  const b = $1('.n-loud'); if (b) Move.on(b, p => { const q = span(.1, .4, p) * 116, m = `linear-gradient(100deg,#000 ${q - 16}%,transparent ${q}%)`; $1('.spray').style.webkitMaskImage = $1('.spray').style.maskImage = m; }, 1);
  const s = $1('.n-spell'); if (s) { const fs = [...s.querySelectorAll('.word figure')], fill_ = t => fs.forEach((f, i) => f.style.setProperty('--q', ease(i * .07, i * .07 + .5, t))); if (calm) fill_(2); else { let t0 = 0; (function go(now) { if (!s.isConnected) return; if (away || busy || !$('#splash').hidden) t0 = 0; else t0 ||= now; const t = t0 ? (now - t0) / 1000 : 0; fill_(t); if (t < 1.1) requestAnimationFrame(go); })(0); } }   // the word dresses itself the moment you arrive
  root.querySelectorAll('.rw').forEach(r => { const belt = r.querySelector('.belt'), d = +r.dataset.dir; Move.on(r, p => { const o = belt.scrollWidth - W(); belt.style.transform = `translateX(${d < 0 ? -o * p * .5 : -o * (1 - p) * .5}px)`; }, 1); });
  const lot = $1('.lot'); if (lot) { let kind = 'All', sort = '', all = small() ? 8 : 12, order = (w => [...w, ...mix(NIGHTS.filter(c => !w.includes(c)))])(liked().filter(c => c.night).slice(0, 3)); const more = $1('[data-nm]');
    const fill = () => { let l = order.filter(c => kind === 'All' || c.kind === kind); if (sort) l = [...l].sort((a, z) => (a.price - z.price) * (sort === 'up' ? 1 : -1)); more.hidden = l.length <= all; lot.innerHTML = l.slice(0, all).map(c => nightCard(c)).join(''); };
    $1('.n-wall').addEventListener('click', e => { const q = x => e.target.closest(x); let z; const press = z => z.parentNode.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === z));
      if (z = q('[data-nk]')) { kind = z.dataset.nk; press(z); fill(); } else if (z = q('[data-ns]')) { sort = z.dataset.ns; press(z); fill(); } else if (z = q('[data-nd]')) { press(z); lot.dataset.d = z.dataset.nd; } else if (q('[data-nm]')) { all = 99; fill(); } }); fill(); }
  kissWire(root);
};
/* A picture inside a pair of lips. Scroll, and the lips open until the picture is the page. */
const kissWire = root => root.querySelectorAll('[data-kiss]').forEach(e => { const lip = e.querySelector('.lip'), [a, , b] = e.querySelector('.n-pin').children; Move.on(e, p => { const q = span(.08, .8, p), w = innerWidth, h = innerHeight, base = Math.min(w * .52, 560), size = base + (Math.max(w, h * 1.35) * 2.6 - base) * q * q; lip.style.webkitMaskSize = lip.style.maskSize = q > .985 ? '900vmax' : size + 'px auto'; a.style.opacity = b.style.opacity = 1 - span(.2, .36, p); }); });

/* ---------- the three pages that move ---------- */
const nightPdp = room => {
  const f = room.querySelector('.folds'); if (f) { const pb = f.querySelector('.pbar'), bb = room.querySelector('.p-flat aside h2'); if (pb && bb) new IntersectionObserver(([x]) => pb.style.visibility = x.isIntersecting ? 'hidden' : '').observe(bb); const els = [...f.querySelectorAll('.pile > .ph')], at = f.querySelector('.at'); Move.on(f, p => { const x = hold(p * (els.length - 1), .45); flip(els, x); at.textContent = `${Math.round(x) + 1} / ${els.length}`; }); }
  const t = room.querySelector('[data-torn]'); if (t) { const e = t.querySelector('.edge'), r = t.querySelector('input'), N = 120, J = [], rip = (() => { let a = 0, b = 0; for (let i = 0; i < N; i++) { b = b * .82 + (Math.random() - .5) * .5; a = a * .97 + b; J.push(a * .5 + (Math.random() - .5) * .16); } })(), set = x => { e.style.setProperty('--cut', `polygon(0 0,${J.map((j, i) => `${x + j}% ${i / (N - 1) * 100}%`).join(',')},0 100%)`); e.style.setProperty('--lip', `polygon(0 0,${J.map((j, i) => `${x + j + .55 + Math.abs(J[(i + 31) % N]) * .7}% ${i / (N - 1) * 100}%`).join(',')},0 100%)`); };
    t.querySelectorAll('.ph').forEach(f => { const g = f.querySelector('img'); g.decode().then(() => { const x = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d'); x.drawImage(g, g.naturalWidth - 30, g.naturalHeight * .4, 20, 60, 0, 0, 1, 1); f.style.background = `rgb(${[...x.getImageData(0, 0, 1, 1).data].slice(0, 3)})`; }).catch(() => {}); });
    r.oninput = () => set(+r.value); if (calm) set(50); else { const t0 = performance.now(); (function go(now) { if (!r.isConnected || document.activeElement === r) return; const q = Math.min(1, (now - t0) / 1500); r.value = 94 - 44 * (1 - (1 - q) ** 3); set(+r.value); if (q < 1) requestAnimationFrame(go); })(t0); } }
};
