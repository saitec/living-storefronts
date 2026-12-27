/* Six floor plans. Every New Store walks into a different one with different stock.
   k = { P page, wide(i), port(i), title(i), goods(n), card, some, count, tail } */
const NX = '<button class="nx pv" aria-label="Previous"><svg viewBox="0 0 20 20"><path d="M12 4l-6 6 6 6"/></svg></button><button class="nx" aria-label="Next"><svg viewBox="0 0 20 20"><path d="M8 4l6 6-6 6"/></svg></button>';
const slide = (inner, label) => `<div class="slide"><div class="rail" tabindex="0" role="group" aria-label="${label}">${inner}</div>${NX}</div>`;
/* a picture that has a film gets it laid over the top */
const film_ = (src, pos) => /^c\/snow/.test(src) ? `<video class="mv" muted loop playsinline preload="none" data-src="${src.replace('.webp', '.mp4')}" aria-hidden="true"${pos ? ` style="object-position:${pos}"` : ''}></video>` : '';
const img = (src, pos) => `<img loading="lazy" decoding="async" src="${src}" alt=""${pos ? ` style="object-position:${pos}"` : ''}>${film_(src, pos)}`;
const col = (k, i, n, c = '') => `<section class="col ${c}"><div class="hd"><h2>${k.title(i)}</h2>${i ? '' : '<button class="btn" data-find="all">See everything</button>'}</div>${slide(k.goods(n).map(k.card).join(''), k.title(i))}</section>`;
const wide = w => w ? `<section class="wide">${img(w.src, w.pos)}<h2>${w.h}</h2><p>${w.p}</p></section>` : '';

window.LAYOUTS = {
  classic: { name: 'The Classic', html: k => `${col(k, 0, 10)}${wide(k.wide(0))}${col(k, 1, 10)}${wide(k.wide(1))}${k.count > 14 ? col(k, 2, 10, 'best') : ''}` },

  gallery: { name: 'The Long Walk', html: k => { const g = k.goods(8), c = (x, s) => `<div class="${s}">${k.card(x)}</div>`, p = (i, s) => `<figure class="${s}">${img(k.port(i))}</figure>`;
    return `<section class="walk"><h2 class="mega m1">${k.title(0)}</h2>${p(0, 'q1')}${c(g[0], 'c1')}${c(g[1], 'c2')}</section>${wide(k.wide(0))}<section class="walk b">${p(1, 'q1')}<h2 class="mega m1">Keep walking.</h2>${c(g[2], 'c1')}${c(g[3], 'c2')}</section>${wide(k.wide(1))}${col(k, 2, 10)}`; } },

  bento: { name: 'The Bento Box', html: k => { const g = k.goods(7), c = (x, s = '') => `<div class="t ${s}">${k.card(x)}</div>`, w = i => k.wide(i) ? `<button class="t pic x4" data-find="all">${img(k.wide(i).src, k.wide(i).pos)}<span>${k.wide(i).h}</span></button>` : '', p = (i, t = '') => `<button class="t pic" data-find="all">${img(k.port(i))}${t ? `<span>${t}</span>` : ''}</button>`;
    return `<section class="bento">${w(0)}${c(g[0])}<div class="t word"><h2>${k.title(0)}</h2><img loading="lazy" decoding="async" src="${k.pic(g[5])}" alt=""><button class="btn" data-find="all">See everything</button></div>${c(g[1])}${p(0, k.title(1))}${w(1)}${c(g[2])}${c(g[3])}${p(1, k.title(2))}${c(g[4])}</section>`; } },

  cinema: { name: 'The Matinee', html: k => { const used = [], props = [0, 1, 2].map(i => { const l = k.wide(i) && k.like(k.wide(i).src, used) || k.peek(12).filter(c => !used.includes(c)).slice(0, 3); used.push(...l); return l; }), shelf = col(k, 0, 10); return `<section class="cinema">${[0, 1, 2].filter(i => k.wide(i)).map(i => { const w = k.wide(i); return `<div class="scene">${img(w.src, w.pos)}<div class="cap"><h2>${w.h}</h2><p>${w.p}</p></div><div class="props">${props[i].map(k.card).join('')}</div></div>`; }).join('')}</section>${shelf}`; } },

  index: { name: 'The Index', html: k => `<section class="index"><p class="lead">${Math.min(12, k.count)} things. Pick one.</p><ol>${k.goods(12).map(c => `<li><button data-id="${c.id}" data-peek="${k.pic(c)}"><span class="nm">${c.name}</span><span class="th"><img loading="lazy" decoding="async" src="${k.pic(c)}" alt=""></span><span class="pr">${k.rs(c.price)}</span></button></li>`).join('')}</ol><img class="peek" alt="" aria-hidden="true"></section>${wide(k.wide(0))}${col(k, 1, 10)}` },

  collage: { name: 'The Cutting Room', html: k => { const g = k.goods(6), pc = (x, s) => `<div class="pc ${s}">${k.card(x)}</div>`, w = (i, s) => k.wide(i) ? `<figure class="${s}">${img(k.wide(i).src, k.wide(i).pos)}<figcaption>${k.wide(i).h}. ${k.wide(i).p}</figcaption></figure>` : '';
    return `<section class="collage"><figure class="a">${img(k.port(0))}</figure><h2 class="h1">${k.title(0)}</h2>${pc(g[0], 'b')}${pc(g[1], 'c')}${w(0, 'd')}${pc(g[2], 'e')}${g[5] ? pc(g[5], 'j') : ''}<h2 class="h2">${k.title(1)}</h2><figure class="f">${img(k.port(1))}</figure>${pc(g[3], 'g')}${pc(g[4], 'h')}${w(1, 'i')}</section>`; } },
};
