/* Six floor plans. Every New Store walks into a different one with different stock.
   k = { P page, wide(i), port(i), title(i), goods(n), card, some, count, tail } */
const NX = '<button class="nx pv" aria-label="Previous"><svg viewBox="0 0 20 20"><path d="M12 4l-6 6 6 6"/></svg></button><button class="nx" aria-label="Next"><svg viewBox="0 0 20 20"><path d="M8 4l6 6-6 6"/></svg></button>';
const slide = (inner, label) => `<div class="slide"><div class="rail" tabindex="0" role="group" aria-label="${label}">${inner}</div>${NX}</div>`;
const img = (src, pos) => `<img loading="lazy" decoding="async" src="${src}" alt=""${pos ? ` style="object-position:${pos}"` : ''}>`;
const col = (k, i, n, c = '') => `<section class="col ${c}"><div class="hd"><h2>${k.title(i)}</h2><button class="btn" data-find="all">Shop now</button></div>${slide(k.goods(n).map(k.card).join(''), k.title(i))}</section>`;
const wide = (w, end) => `<section class="wide${end ? ' end' : ''}">${img(w.src, w.pos)}<h2>${w.h}</h2>${end ? '' : `<p>${w.p}</p>`}<button class="btn" data-find="all">Shop now</button></section>`;

window.LAYOUTS = {
  classic: { name: 'The Classic', html: k => `${col(k, 0, 10)}${wide(k.wide(0))}${col(k, 1, 10)}${wide(k.wide(1), 1)}
    <section class="trio">${['We recatalog.', 'We reshoot.', 'We resell.'].map((t, i) => `<button data-find="all">${img(k.port(i))}<span class="n">${t}</span><span class="s">Shop now</span></button>`).join('')}</section>${col(k, 2, 10, 'best')}${k.worn()}${k.film()}${k.marks()}` },

  gallery: { name: 'The Long Walk', html: k => { const g = k.goods(8), pair = a => `<div class="duo2">${a.map(k.card).join('')}</div>`, room = (w, i) => `<figure class="big">${img(w.src, w.pos)}<figcaption><b>${w.h}</b>${w.p}</figcaption></figure>`;
    return `<section class="walk"><div class="slide"><div class="rail track" tabindex="0" role="group" aria-label="The long walk"><h2 class="mega">${k.title(0)}</h2>${pair(g.slice(0, 2))}${room(k.wide(0))}${pair(g.slice(2, 4))}<figure class="tall">${img(k.port(0))}</figure><h2 class="mega">Keep walking.</h2>${pair(g.slice(4, 6))}${room(k.wide(1))}${pair(g.slice(6, 8))}<figure class="tall">${img(k.port(1))}</figure><h2 class="mega">${k.title(1)}</h2></div>${NX}</div></section>${k.marks()}${col(k, 2, 10, 'best')}${k.film()}${k.worn()}`; } },

  bento: { name: 'The Bento Box', html: k => { const g = k.goods(9), c = (x, s) => `<div class="t ${s}">${k.card(x)}</div>`, p = (w, s) => `<button class="t pic ${s}" data-find="all">${img(w.src, w.pos)}<span>${w.h}</span></button>`;
    return `<section class="bento">${p(k.wide(0), 'x4')}${c(g[0], '')}<div class="t two2"><div class="word"><h2>${k.title(0)}</h2><button class="btn" data-find="all">See all</button></div><div class="word dark"><h2>We own the outcome.</h2></div></div>${c(g[1], '')}${p({ src: k.port(0), h: k.title(1) }, '')}${p(k.wide(1), 'x4')}${c(g[2], '')}${c(g[3], '')}${p({ src: k.port(1), h: k.title(2) }, '')}${c(g[4], '')}${p(k.wide(2), 'x4')}${c(g[5], '')}${c(g[6], '')}</section>${k.worn()}${k.film()}${k.marks()}`; } },

  cinema: { name: 'The Matinee', html: k => `<section class="cinema">${[0, 1, 2].map(i => { const w = k.wide(i); return `<div class="scene">${img(w.src, w.pos)}<div class="cap"><h2>${w.h}</h2><p>${w.p}</p></div><div class="props">${k.goods(3).map(k.card).join('')}</div></div>`; }).join('')}</section>${k.marks()}${col(k, 0, 10)}${k.worn()}` },

  index: { name: 'The Index', html: k => `<section class="index"><p class="lead">${k.count} things. Point at one.</p><ol>${k.goods(12).map(c => `<li><button data-id="${c.id}" data-peek="${k.pic(c)}"><span class="nm">${c.name}</span><span class="th"><img loading="lazy" decoding="async" src="${k.pic(c)}" alt=""></span><span class="pr">${k.rs(c.price)}</span></button></li>`).join('')}</ol><img class="peek" alt="" aria-hidden="true"></section>${wide(k.wide(0))}${k.film()}${col(k, 1, 10)}${k.worn()}${k.marks()}` },

  collage: { name: 'The Cutting Room', html: k => { const g = k.goods(7), pc = (x, s) => `<div class="pc ${s}">${k.card(x)}</div>`;
    return `<section class="collage"><figure class="a">${img(k.port(0))}</figure><h2 class="h1">${k.title(0)}</h2>${pc(g[0], 'b')}${pc(g[1], 'c')}<figure class="d">${img(k.wide(0).src, k.wide(0).pos)}<figcaption>${k.wide(0).h}</figcaption></figure>${pc(g[2], 'e')}<h2 class="h2">${k.title(1)}</h2><figure class="f">${img(k.port(1))}</figure>${pc(g[3], 'g')}${pc(g[4], 'h')}<figure class="i">${img(k.wide(1).src, k.wide(1).pos)}<figcaption>${k.wide(1).h}</figcaption></figure></section>${k.film()}${col(k, 2, 10)}${k.marks()}${k.worn()}`; } },
};
