/* The living PDP. Six pages for every product, dealt so the same one never comes up twice in a row.
   Shapes studied from Farak, Moncler, Loewe, Graza, Nothing and the fashion campaign page.
   Every product also has an agent view: the same facts, read the way software reads them. */
const FACTS = {
  angrakha: 'Fabric:100% organic cotton;Work:Hand embroidery;Print:Mud resist, wooden block;Dye:Natural pigment;Time:100 hours by hand;Buttons:Wood;Fit:Relaxed, unisex',
  organza: 'Fabric:Sheer cotton organza;Work:Hand embroidery;Colour:Crimson and black;Fit:Relaxed, unisex',
  crimsonpants: 'Fabric:100% Kala cotton;Dye:Bagru;Work:Zardozi, dabka, beads;Colour:Crimson;Fit:Relaxed, wide leg',
  emeraldpants: 'Fabric:100% cotton;Work:Aari embroidery;Finish:Spray;Colour:Forest green;Fit:Relaxed, wide leg',
  roseskirt: 'Fabric:Kala cotton;Work:Zardozi, dabka, beads;Colour:Sage, red roses;Lining:Block printed;Fit:Relaxed, women’s',
  mango: 'Fabric:Organic cotton French terry;Print:Screen print, spray paint;Fit:Relaxed, unisex',
  junglepants: 'Fabric:100% cotton;Print:Blue floral block print;Work:Flat knit, patches;Colour:Black and blue;Fit:Relaxed, unisex',
  midnight: 'Fabric:100% silk slub;Print:Hand block print;Work:Dabka embroidery;Colour:Midnight blue;Fit:Regular',
  sapphirehood: 'Fabric:Poly-cotton fleece;Print:Hand block print;Work:Kantha throughout;Logo:Hand embroidered;Fit:Relaxed, unisex',
  argentino: 'Fabric:Organic cotton French terry;Print:Block printed stripes;Work:Hand embroidered number;Finish:Spray dye;Fit:Relaxed, unisex',
  indigojkt: 'Style:Contoured jacket;Colour:Indigo;Made:By hand',
  sanganeri: 'Fabric:Heavyweight cotton fleece;Print:Floral block, screen;Work:Hand embroidery;Colour:Soft ivory;Fit:Relaxed, unisex',
  ivorykurta: 'Fabric:100% silk slub;Print:Block print;Work:Hand-done dabka;Colour:Ivory, blue, brown;Fit:Regular',
  royal: 'Fabric:100% silk slub;Print:Block print;Colour:Soft ivory;Fit:Regular',
  sanganerkurta: 'Fabric:100% silk crepe;Print:Sanganer block print;Work:Couching, dabka;Fit:Regular',
  greyscale: 'Fabric:100% silk slub;Print:Block print;Work:Hand-done dabka;Colour:Ivory and grey;Fit:Regular',
  mirror: 'Fabric:Organic cotton French terry;Work:Mirror work, by hand;Colour:White;Fit:Relaxed, unisex',
  embroidered: 'Fabric:100% cotton;Work:Hand embroidery, patches;Colour:Black and turquoise;Closure:Button front;Fit:Relaxed, unisex',
  dichotomy: 'Fabric:100% silk crepe;Print:Digital;Colour:Black and white;Fit:Regular',
  trompe: 'Fabric:100% silk crepe;Print:Trompe l’oeil;Colour:Earth tones;Fit:Regular',
  anarkali: 'Style:Anarkali jacket;Colour:Black;Made:By hand',
  safarhood: 'Fabric:Heavyweight cotton fleece;Print:Floral block print;Detail:Chest patch;Hood:Adjustable;Fit:Relaxed, unisex',
  time: 'Style:Printed T-shirt;Colour:Black',
  safartee: 'Fabric:Organic cotton French terry;Print:Block and screen;Fit:Relaxed, unisex',
  paniya: 'Fabric:Handwoven cotton;Work:Paniya embroidery;Colour:Black;Fit:Relaxed, unisex',
  bandhanipants: 'Fabric:Cotton slub;Work:Appliqué, pearl, stone;Colour:Ivory, red, turquoise;Fit:Relaxed, wide leg',
  cherry: 'Pattern:Pink, cream and brown check;Closure:Button front;Pockets:Patch;Fit:Oversized, unisex',
  pattern: 'Fabric:100% cotton, handwoven;Print:Paisley and floral block;Colour:Brown plaid;Trim:Black collar and cuffs;Fit:Relaxed, unisex',
  kadwa: 'Fabric:Organic cotton French terry;Print:Screen print, spray paint;Fit:Relaxed, unisex',
  daydream: 'Fabric:100% organic cotton;Print:Digital;Fit:Oversized',
  stonewash: 'Fabric:Organic cotton French terry;Dye:Natural;Work:Embroidered patches;Fit:Relaxed, unisex',
  burning: 'Fabric:Khadi cotton;Print:Hand block, hand painted;Work:Kantha embroidery;Weaving:36 hours;Fit:Oversized'
};
CATALOG.forEach(c => { if (FACTS[c.id]) c.facts = Object.fromEntries(FACTS[c.id].split(';').map(f => f.split(/:(.*)/).slice(0, 2))); });

const STORY = {
  headphones: 'Lacquer you can see your face in. A woven band that forgets it’s there. Forty hours, then a coffee, then forty more.',
  speaker: 'Ribbed like a column, dressed like a sofa. Turn the brass dial and the whole table leans in.',
  camera: 'Small enough for a jacket. Serious enough for the front page. The screen tips up, so you can shoot from the hip.',
  kettle: 'A slow, thin pour from a fast, hot kettle. Walnut where your hand goes, so it never bites back.',
  console: 'Four crimson buttons and a screen the size of a biscuit. Fits a coat pocket. Outlasts a flight.',
  watch: 'A green you notice from across the car. Wind it by wearing it.',
  fan: 'Brass blades, teal cage, barely a whisper. It moves the air and leaves your papers alone. Mostly.',
  turntable: 'Lower the needle. Wait for the crackle. Walnut underneath, so the bass has somewhere to sit.',
  earbuds: 'Two drops of crimson lacquer in a case that snaps shut like a good compact.',
  desklamp: 'A brass arm that bends to the page, and a pleated shade that keeps the light to itself.',
  mixer: 'Heavy enough to stay put. Yellow enough to leave out. Ten speeds between a fold and a frenzy.',
  hub: 'Wrapped in wool-like weave, with one small light. Ask it something, or press the switch and it stops listening.',
  chair: 'Walnut carved by hand, crimson wool stitched with vines. Sit down once and it’s your chair.',
  lamp: 'Teak spheres, stacked like good news. The silk shade turns any corner into the good corner.',
  cabinet: 'Cane doors, brass arches, four shelves. Closed, it’s furniture. Open, it’s a party.',
  armchair: 'Round enough to curl up in. The indigo cushion is block printed, so no two sit the same.',
  stool: 'Three legs, one slab of teak. A seat until ten, a bedside table after.',
  sidetable: 'Green marble on fluted walnut. Room for one cup, one book and nothing you have to answer.',
  canechair: 'Cane that gives a little. Wool that gives a little more. Buy four and dinner runs late.',
  sideboard: 'Two brass arches across one run of walnut. The mess goes inside. The vase goes on top.',
  archmirror: 'Flowers carved all the way round, stained indigo. Lean it, step back, fix the collar.',
  pouffe: 'Old cottons, new stitches. Put your feet up, or a tray, or a cat.',
  shelf: 'Dark oak held up by thin lines of brass. Two metres of somewhere to put things.',
  sofa: 'Velvet you’ll stroke without noticing. Two seats, or one person lying down properly.',
  can: 'Pomegranate first, rose after. Four grams of sugar and none of the caffeine. Best out of the ice.',
  crunch: 'Garlic, chilli, sesame and noise. Start with an egg. You’ll finish with a spoon.',
  lather: 'Vetiver, neem and a proper brass pump. Leaves your hands clean and faintly expensive.',
  munch: 'Roasted chickpea and puffed millet, tossed in masala. Baked, loud and gone by the credits.',
  choc: 'Cocoa from Idukki, snapped not melted. Seventy-two percent, so one square does it.',
  tea: 'Second flush Assam: malt, a little honey, no bitterness. When it’s gone, keep the tin.',
  serum: 'Ten percent niacinamide, no perfume. One drop, both cheeks, done.',
  coffee: 'Grown in Chikmagalur, roasted to the middle. Jaggery up front, orange at the end.',
  honey: 'From wild forest hives, never filtered. It will set in winter. That’s how you know.',
  paste: 'Clove first, then mint. Roll the aluminium from the bottom like you were taught.',
  soap: 'Neem and olive oil, left alone for six weeks. The paisley lasts longer than you’d think.',
  oil: 'Pressed once, cold. Pour it at the end, when you can still taste it.',
  sneaker: 'Every vine is stitched by hand, so your left and right are cousins, not twins.',
  backpack: 'Waxed canvas that likes the rain, straps that soften with use. Holds a laptop and a change of plan.',
  vase: 'Cobalt painted freehand, then fired. Good with gladioli. Good with nothing.',
  horse: 'Mango wood, painted flower by flower, with a bell so you know where they are.',
  shades: 'Tortoiseshell acetate and warm brown lenses. Everything looks like the last day of a holiday.',
  mat: 'Grips when you don’t. Natural rubber below, a crimson strap to carry it home.',
  uke: 'Mahogany, four nylon strings, flowers round the sound hole. Three chords and you’re the entertainment.',
  pot: 'Heavy lid, slow heat, brass knob. Goes from the hob to the middle of the table.',
  notebook: 'Dotted pages, a cloth cover, flowers in thread. Nice enough to ruin on page one.',
  fig: 'Bright corner, one drink a week. The pot is painted by hand. The rest is up to you.',
  helmet: 'Cream shell, leather trim. Looks like a film. Works like a helmet.',
  throw: 'Merino, woven on a handloom, fringed by hand. For the sofa, the balcony, the person who says they’re not cold.'
};
const CARE = { nights: 'Dry clean only. Hang it, don’t fold it. Keep it away from candles and exes.', fashion: 'Dry clean. Store folded, out of the sun. Handwork likes a cotton bag.', electronics: 'Wipe with a soft, dry cloth. Keep the box, just in case.', furniture: 'Dust with a dry cloth. Keep out of direct sun and off damp floors.', cpg: 'Keep somewhere cool and dry, with the lid on.', marketplaces: 'Wipe or spot clean. Air it now and then.' };
const TINT = { crimson: ['#f1e2de', '#6b1420'], indigo: ['#dfe5ee', '#1e3155'], emerald: ['#dde6de', '#173d2e'], ivory: ['#efe9df', '#4b4136'], noir: ['#e5e2de', '#1b1a19'], saffron: ['#f5e6cc', '#8f480d'] };

const pdp = (() => {
  const SEEN = ['in use', 'close up', 'on its own', 'at home'], pick = a => a[Math.random() * a.length | 0];
  const arrow = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d ? 'M4 10h12M11 5l5 5-5 5' : 'M16 10H4M9 5l-5 5 5 5'}"/></svg>`;
  const ARR = `<div class="arr"><button data-step="-1" aria-label="Previous photo">${arrow(0)}</button><button data-step="1" aria-label="Next photo">${arrow(1)}</button></div>`;
  const shots = c => { const l = (c.g ? SEEN.map((s, i) => [c.v?.[i + 1], `${c.real}, ${s}`]) : Array.from({ length: c.n }, (_, i) => [i ? c.v?.[i + 1] : pic(c), `${c.real}, view ${i + 1}`])).filter(x => x[0]); return l.length ? l : [[pic(c), c.real]]; };
  let n = 0; const ph = (s, cls = '') => `<figure class="ph ${cls}" style="--i:${n++}"><img src="${s[0]}" alt="${s[1]}" decoding="async"></figure>`;

  /* parts every page is made from */
  const day = c => c.night ? '' : ' day';   // poster type and paint belong to After Dark; the other stores wear their own
  const guide = c => c.night ? `<button class="sg" data-size="${c.id === 'furhat' || c.id === 'dunewrap' ? 'hat' : 'body'}">Size guide</button>` : '';
  const turn = c => c.night ? (c.film ? `<div class="ph turn nf" style="--i:${n++}"><video src="s/${c.id}.mp4" poster="${pic(c)}" autoplay muted loop playsinline aria-label="${c.real}, moving. Drag to play."></video><small>Drag to play</small></div>` : '') : TURN.includes(c.id) ? `<div class="ph turn" style="--i:${n++}"><video src="c/${c.id}.mp4" poster="${pic(c)}" autoplay muted playsinline onended="this.currentTime=0" aria-label="${c.real}, turning. Drag to turn."></video><small>Drag to turn</small></div>` : c.g ? `<div class="ph turn" style="--i:${n++}"><img src="${pic(c)}" alt="${c.real}"></div>` : '';
  const SZ = ['XS', 'S', 'M', 'L'], sizes = c => { const s = c.facts.Sizes, m = s.match(/^(\w+) to (\w+)$/); return m ? SZ.slice(SZ.indexOf(m[1]), SZ.indexOf(m[2]) + 1) : s.split(', '); };
  const opts = c => { const z = c.page === 'fashion' ? ['S', 'M', 'L', 'XL'] : c.night ? sizes(c) : c.id === 'sneaker' ? ['38', '40', '42', '44'] : c.id === 'helmet' ? ['S', 'M', 'L'] : null;
    return z ? `<div class="sz${z.length < 2 ? ' solo' : ''}" role="group" aria-label="Size">${z.map((v, i) => `<button aria-pressed="${i === Math.min(1, z.length - 1)}">${v}</button>`).join('')}</div>` : `<div class="qty" role="group" aria-label="Quantity"><button data-qty="-1" aria-label="One less">−</button><output>1</output><button data-qty="1" aria-label="One more">+</button></div>`; };
  const add = (c, price) => `<button class="btn" data-add="${c.id}"><span>Add to bag</span>${price ? `<span>${rs(c.price)}</span>` : ''}</button>`;
  const facts = c => `<dl>${Object.entries({ What: c.real, ...c.facts }).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const story = c => STORY[c.id] || TOLD[c.id] || [...new Set(['Fabric', 'Pattern', 'Style', 'Print', 'Work', 'Time', 'Weaving', 'Fit'].map(k => c.facts?.[k] && (k === 'Weaving' ? c.facts[k] + ' of weaving' : c.facts[k])).filter(Boolean))].slice(0, 4).join('. ') + '.';
  const acc = (c, open = 1) => `<div class="acc"><details${open ? ' open' : ''}><summary>Details</summary>${facts(c)}</details><details><summary>Care</summary><p>${CARE[c.page]}</p></details><details><summary>Delivery and returns</summary><p>${c.facts?.['Ready in'] ? (/now/.test(c.facts['Ready in']) ? 'Ships now.' : `Made for you. Ready in ${c.facts['Ready in']}.`) : 'Packed within two days.'} Fourteen days to change your mind.</p></details></div>`;
  const kin = (c, k = 4) => { const all = ALL.filter(x => x.page === c.page && x.id !== c.id); return [...mix(all.filter(x => x.world === c.world)), ...mix(all.filter(x => x.world !== c.world))].slice(0, k); };
  const goes = c => `<section class="goes"><h3>Goes with it</h3><div class="row">${kin(c).map(card).join('')}</div></section>`;
  const trio = l => `<section class="trio">${l.map(s => ph(s)).join('')}</section>`;
  const tags = c => Object.entries(c.facts || {}).slice(0, 3).map(([k, v]) => v === 'Yes' ? k : c.g && v.length < 14 ? `${k} ${/\d/.test(v) ? v : v.toLowerCase().replace(/^usb-c/, m => m.toUpperCase())}` : v);
  const head = c => `<h2>${c.name}</h2><p class="ln">${c.line}</p>`;

  /* nine pages */
  const PAGES6 = {
    rail: { name: 'The Long Rail', html: (c, S) => `<section class="p-rail"><div class="strip" tabindex="0" role="group" aria-label="Photos">${ph(S[0])}${S[1] ? ph(S[1]) : ''}${turn(c)}${S.slice(2).map(s => ph(s)).join('')}</div><aside class="buy"><div class="hd2"><h2>${c.name}</h2><b>${rs(c.price)}</b></div><p class="tags">${c.g ? tags(c).map(t => `<span style="white-space:nowrap">${t}</span>`).join(' · ') : c.line}</p><p>${story(c)}</p>${opts(c)}${add(c)}${acc(c, 0)}</aside>${ARR}</section>${goes(c)}` },
    pair: { name: 'Two Panels', html: (c, S) => `<section class="p-pair"><div class="strip" tabindex="0" role="group" aria-label="Photos">${turn(c)}${S.map(s => ph(s)).join('')}</div>${ARR}</section><section class="pmid"><p class="lead2">${story(c)}</p>${acc(c)}</section>${goes(c)}<div class="slim"><h2>${c.name}</h2><b>${rs(c.price)}</b>${opts(c)}${add(c)}</div>` },
    name: { name: 'The Big Name', html: (c, S) => `<section class="p-name"><h2 class="mega2${c.name.length > 13 ? ' lg' : ''}">${c.name}</h2><div class="tiles">${S.map(s => ph(s)).join('')}${S.length % 2 ? turn(c) || ph(S[0]) : ''}</div><aside><div><p class="ln">${c.line}</p><p>${story(c)}</p>${acc(c, 0)}</div><div>${opts(c)}<div class="split"><button data-mode="agent">Let an agent read it</button>${add(c, 1)}</div></div></aside></section>${goes(c)}` },
    half: { name: 'Half and Half', html: (c, S) => `<section class="p-half"><div class="left"><div class="one">${ph(S[0])}</div><div class="dots">${S.map((s, i) => `<button data-shot="${s[0]}" aria-label="Photo ${i + 1}" aria-pressed="${!i}"><img src="${s[0]}" alt=""></button>`).join('')}</div></div><div class="right">${head(c)}<p class="pr">${rs(c.price)}</p><div class="box"><ul>${Object.entries(c.facts || {}).slice(0, 3).map(([k, v]) => `<li><span>${k}</span> ${v}</li>`).join('')}</ul><div class="sibs">${[c, ...kin(c, 3)].map(x => `<button${x === c ? ' aria-current="true"' : ` data-id="${x.id}"`}><img src="${pic(x)}" alt=""><span>${x.name}</span></button>`).join('')}</div>${opts(c)}${add(c)}</div>${STORY[c.id] || TOLD[c.id] ? `<p>${story(c)}</p>` : ''}${acc(c, 0)}</div></section>${goes(c)}` },
    round: { name: 'All Round', ok: c => TURN.includes(c.id) || c.g || c.film, html: (c, S) => { const f = Object.entries(c.facts || {}).slice(0, 6), h = Math.ceil(f.length / 2), col = l => `<dl>${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`; return `<section class="p-round${c.name.length > 15 ? ' long' : ''}"><h2>${c.name}</h2>${c.night ? `<div class="ph turn still"><img src="${pic(c)}" alt="${c.real}" decoding="async"></div>` : turn(c)}${col(f.slice(0, h))}${col(f.slice(h))}<div class="foot2"><p class="ln">${c.line}</p>${opts(c)}${add(c, 1)}</div></section>${trio(S.slice(0, 3))}<section class="pmid"><p class="lead2">${story(c)}</p>${acc(c, 0)}</section>${goes(c)}`; } },
    cover: { name: 'The Cover', html: (c, S) => `<section class="p-cover">${ph(S[0])}<div class="deep"><h2>${c.name.replace(/\S+-\S+/, '<span class="nb">$&</span>')}</h2><div><p class="ln">${c.line}</p><p>${story(c)}</p>${opts(c)}${add(c, 1)}</div></div></section><section class="p-two">${ph(S[1 % S.length])}<div>${turn(c) || ph(S[2 % S.length])}</div></section><section class="pmid">${acc(c)}</section>${goes(c)}` },
    flat: { name: 'The Fold', html: (c, S) => { const L = [...S.slice(0, 2).map(s => ph(s)), turn(c), ...S.slice(2, 8).map(s => ph(s))].filter(Boolean); return `<section class="p-flat${day(c)}"><div class="folds" style="--n:${L.length}"><div class="pile">${L.join('')}<span class="at"></span></div><div class="pbar"><b>${c.name}</b><span>${rs(c.price)}</span><button class="btn" data-add="${c.id}">Add to bag</button></div></div><aside><h2>${c.name}</h2><p class="red">${c.night ? `(${rs(c.price)})` : rs(c.price)}</p><p class="ln">${c.line}</p>${guide(c)}${opts(c)}<button class="btn brush" data-add="${c.id}"><span>Add to bag</span></button><p>${story(c)}</p>${acc(c, 0)}</aside></section>${goes(c)}`; } },
    torn: { name: 'Torn in Two', ok: c => c.g || c.n > 1, html: (c, S) => `<section class="p-torn${day(c)}"><div class="two1" data-torn>${ph(S[1])}<div class="edge">${ph(S[0])}</div><input type="range" min="30" max="70" value="50" aria-label="Move the tear"><h2 class="${c.name.length > 13 ? 'lg' : ''}">${c.name}<small>${rs(c.price)}</small></h2></div><div class="under"><div><p class="ln">${c.line}</p><p>${story(c)}</p></div><div>${guide(c)}${opts(c)}${add(c, 1)}</div><div>${acc(c, 0)}</div></div></section>${S.length > 3 || turn(c) ? `<section class="trio">${turn(c)}${S.slice(2, turn(c) ? 4 : 5).map(s => ph(s)).join('')}</section>` : ''}${goes(c)}` },
    spread: { name: 'The Centrefold', html: (c, S) => `<section class="p-spread${day(c)}"><div class="pg a">${ph(S[0])}</div><div class="pg b"><h2>${c.name}</h2><p class="ln">${c.line}</p><p>${story(c)}</p><div class="pics">${ph(S[1 % S.length])}${turn(c) || ph(S[2 % S.length])}</div><div class="ord">${guide(c)}${opts(c)}<button class="btn brush" data-add="${c.id}"><span>Add to bag, <b>${rs(c.price)}</b></span></button></div></div></section><section class="pmid">${acc(c)}</section>${goes(c)}` }
  };

  /* ---------- the agent's side ---------- */
  const Q = { Battery: 'How long does it last on a charge?', Fabric: 'What is it made of?', Work: 'How is it decorated?', Print: 'How was it printed?', Dye: 'What dye did they use?', Fit: 'How does it fit?', 'Ready in': 'How soon can I have it?', Time: 'How long did it take to make?', Colour: 'What colour is it, really?', Weight: 'How heavy is it?', Width: 'How wide is it?', Height: 'How tall is it?', Size: 'What size is it?', Vegan: 'Is it vegan?', Sugar: 'How much sugar?', Heat: 'How hot is it?', Water: 'Can it get wet?', Port: 'What does it charge with?', Screen: 'What’s the screen like?', Capacity: 'How much does it hold?', Noise: 'Can I sleep next to it?', Skin: 'Will it suit my skin?', Origin: 'Where is it from?', Age: 'What age is it for?', Cover: 'What is it covered in?', Wood: 'What wood is it?', Sole: 'What’s the sole made of?', Lens: 'Do they block UV?', Frame: 'What’s the frame made of?', Light: 'How much sun does it need?', Fluoride: 'Does it have fluoride?', Doors: 'What are the doors made of?', Hob: 'Does it work on induction?', Cocoa: 'How dark is it?', Notes: 'What does it taste like?', Scent: 'What does it smell like?', Fibre: 'What is it woven from?', Holds: 'How much weight can it take?', Speeds: 'How many speeds?', Sizes: 'What sizes does it come in?', Movement: 'Does it need winding?' };
  const asks = c => { const f = Object.entries(c.facts || {}), l = mix(f.filter(([k]) => Q[k])).slice(0, 2), half = Math.max(50, Math.floor(c.price / 2 / 50) * 50);
    return [{ q: `${c.real}, under ${rs(above(c.price)).replace('Rs.\u00a0', '')}.`, a: `Found it. ${c.name}, ${rs(c.price)}.`, hit: ['name', 'price', 'stock'] }, ...l.map(([k, v]) => ({ q: k === 'Lens' && !/glass/i.test(c.kind + c.real) ? 'What lens is it?' : Q[k], a: `${v}.`, hit: [k] })), { q: `Anything like it under ${half.toLocaleString('en-IN')}?`, a: (w => `Not this one. It’s ${rs(c.price)}. ${w ? `${w.name} is ${rs(w.price)}.` : 'Nothing in this store is that low.'}`)(ALL.filter(x => x.page === c.page && x.id !== c.id && x.price < half).sort((x, y) => (y.kind === c.kind) - (x.kind === c.kind) || y.price - x.price)[0]), hit: ['price'], no: 1 }, { q: 'What goes with it?', a: 'It doesn’t say, so I won’t guess.', hit: ['pair'], gap: 1 }]; };
  const data = (c, mate) => ({ '@context': 'https://schema.org', '@type': 'Product', sku: 'KTLG-' + c.id.toUpperCase(), name: c.real, alternateName: c.name, category: c.kind, description: story(c), image: shots(c).map((_, i) => `${c.id}-${i + 1}.webp`), offers: { '@type': 'Offer', price: c.price, priceCurrency: 'INR', availability: 'https://schema.org/InStock' }, additionalProperty: Object.entries(c.facts || {}).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })), ...(mate ? { isRelatedTo: { '@type': 'Product', name: mate.real, sku: 'KTLG-' + mate.id.toUpperCase() } } : {}) });
  const row = (k, key, v, d = 1, end = ',') => `<li data-k="${k}" style="--d:${d}"><i>"${key}"</i>: ${typeof v === 'number' ? `<b>${v}</b>` : `<b>"${v}"</b>`}${end}</li>`, raw = (t, d = 0) => `<li style="--d:${d}">${t}</li>`;
  const record = c => [raw('{'), row('type', '@type', 'Product'), row('name', 'name', c.real), row('alt', 'alternateName', c.name), row('kind', 'category', c.kind), row('img', 'image', `${shots(c).length} photos, all described`), raw('<i>"offers"</i>: {', 1), row('price', 'price', c.price, 2), row('cur', 'priceCurrency', 'INR', 2), row('stock', 'availability', 'InStock', 2, ''), raw('},', 1), raw('<i>"additionalProperty"</i>: {', 1), ...Object.entries(c.facts || {}).map(([k, v]) => row(k, k, v, 2)), raw('},', 1), `<li data-k="pair" class="gap" style="--d:1"><i>"isRelatedTo"</i>: <b>missing. Ask what goes with it.</b></li>`, raw('}')].join('');
  const agentHTML = c => `<header><h2>Same product.<br>Read by <span id="who">${me.agent || 'Claude'}</span>.</h2><div class="nine" role="group" aria-label="Choose an agent">${NINE.map(a => `<button data-agent="${a}" aria-pressed="${a === (me.agent || 'Claude')}">${a}</button>`).join('')}</div></header>
    <div class="cols"><section class="sees"><h3>What it sees</h3><div>${shots(c).map(s => `<figure><img src="${s[0]}" alt="${s[1]}"><figcaption>${s[1]}</figcaption></figure>`).join('')}</div></section>
    <section class="reads"><h3>What it reads<button data-copy>Copy</button></h3><ol>${record(c)}</ol></section>
    <section class="says"><h3>What it’s asked</h3><div class="asks">${asks(c).map((a, i) => `<button data-ask="${i}">${a.q}</button>`).join('')}</div><div class="reply" aria-live="polite"><p></p><button class="fill" data-fill hidden>Fill the gap</button></div><button class="btn" data-buy>Let <span class="who">${me.agent || 'Claude'}</span> buy it</button><ul class="log" aria-live="polite"></ul></section></div>
    <p class="end">People get the photos. Agents get the facts.<br>One page, always both.</p>`;

  let now = null, list = [], mate = null, run = 0;
  const type = async (el, t) => { const r = ++run; if (calm) { el.textContent = t; return true; } el.textContent = ''; for (const ch of t) { if (r !== run) return false; el.textContent += ch; await nap(14); } return true; };
  const ask = async i => { const a = list[i], box = room.querySelector('.reply'); if (!a) return; room.querySelectorAll('[data-ask]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ask === i)); room.querySelectorAll('.reads .hit').forEach(l => l.classList.remove('hit'));
    const f = room.querySelector('[data-fill]'); f.hidden = true; room.querySelector('[data-buy]').hidden = !!a.no; a.hit.forEach(k => room.querySelector(`.reads li[data-k="${CSS.escape(k)}"]`)?.classList.add('hit')); if (await type(box.firstChild, a.a) && a.gap && !mate) f.hidden = false; };
  const fill = async () => { mate = kin(now, 1)[0]; const li = room.querySelector('.gap'), i = list.findIndex(a => a.gap); li.classList.remove('gap'); li.querySelector('b').textContent = `"${mate.real}"`; list[i].a = `${mate.name}. ${mate.real}, ${rs(mate.price)}.`; ld(); room.querySelector('[data-fill]').hidden = true; await ask(i); };
  const buy = async b => { const c = now, log = room.querySelector('.log'), z = c.page === 'fashion' ? 'M' : 'One'; b.disabled = true; log.innerHTML = ''; for (const [t, v] of [['Read the product', c.real], ['Checked the price', rs(c.price)], ['Checked stock', 'In stock'], ['Added to bag', z === 'One' ? '1' : `1, size ${z}`]]) { if (now !== c || !log.isConnected) return; log.insertAdjacentHTML('beforeend', `<li><span>${t}</span><b>${v}</b></li>`); await nap(calm ? 0 : 420); } if (now !== c || !log.isConnected) return; me.bag.push([c.id, z]); save(); count(); log.insertAdjacentHTML('beforeend', '<li class="done">Done. Nobody tapped a thing.</li>'); log.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); b.disabled = false; };
  const ld = () => { const s = room.querySelector('#ld'); if (s) s.textContent = JSON.stringify(data(now, mate), null, 2); };
  const mode = m => { if (!now) return; room.dataset.mode = m; run++; room.querySelectorAll('.tg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m)); const av = room.querySelector('.av'), hv = room.querySelector('.hv'); hv.hidden = m === 'agent'; av.hidden = m !== 'agent'; room.scrollTop = 0; { const st = room.querySelector('.st'); if (st && m === 'agent') st.innerHTML = 'The same page, for an agent.'; else if (st) st.innerHTML = st.dataset.h || 'A page made for you.'; } const v = hv.querySelector('video'); if (m === 'agent') { v?.pause(); av.innerHTML = agentHTML(now); list = asks(now); mate = null; ld(); av.querySelectorAll('[data-ask]').forEach((b, i) => b.textContent = list[i].q); const c = now; nap(calm ? 0 : 1100).then(() => { if (now === c && room.dataset.mode === 'agent' && !av.querySelector('[data-ask][aria-pressed=true]')) ask(0); }); } else v?.play().catch(() => {}); };
  const status = async (c, p) => { const el = room.querySelector('.st'); if (!calm) for (const t of ['Choosing photos', 'Setting the page', 'Writing it up']) { if (room.dataset.mode !== 'agent') el.textContent = t; await nap(420); if (now !== c || !el.isConnected) return; } el.dataset.h = `A page made for you.<span> ${p.name}.</span>`; if (room.dataset.mode !== 'agent') el.innerHTML = el.dataset.h; };

  const draw = c => { now = c; n = 0; mate = null; const names = Object.keys(PAGES6).filter(k => !PAGES6[k].ok || PAGES6[k].ok(c)), key = deal('pdp', names, 1)[0], p = PAGES6[key]; save();
    let S = shots(c); if (c.g) { const lead = c.id === 'chair' ? 0 : pick([0, 2]); S = [S[lead], ...mix(S.filter((_, i) => i !== lead))]; } else S = [S[0], ...mix(S.slice(1))];
    const [t, d] = TINT[c.world] || TINT.ivory; room.style.setProperty('--tint', t); room.style.setProperty('--deep', d); room.dataset.page = key; room.classList.toggle('worn-in', c.page === 'fashion');
    room.classList.toggle('late', !!c.night);
    room.innerHTML = `<div class="bar2"><p class="st"></p><div class="tg" role="group" aria-label="Who is reading"><button data-mode="human" aria-pressed="true">Human</button><button data-mode="agent" aria-pressed="false">Agent</button></div><div class="rt"><button data-again>New page</button>${X.replace('ic x', 'ic')}</div></div><div class="hv">${p.html(c, S)}<section class="sign"><h3>This page remakes itself too.</h3><p>Open it again and it’s a different page. Same product, new photos up front, new layout.</p><button class="btn" data-again>Show me another</button></section></div><div class="av" hidden></div><script type="application/ld+json" id="ld"></` + `script>`;
    room.dataset.mode = 'human'; room.scrollTop = 0; ld(); status(c, p); const v = room.querySelector('.turn video'); if (v) spin(v); nightPdp(room); return room.querySelector('.ph img, .ph video'); };
  const step = (b) => { const s = b.closest('section').querySelector('.strip'), f = s.children[1]; s.scrollBy({ left: b.dataset.step * (f?.offsetWidth || s.clientWidth), behavior: calm ? 'auto' : 'smooth' }); };
  const click = e => { const q = s => e.target.closest?.(s); let b;
    if (b = q('button[data-mode]')) mode(b.dataset.mode); else if (q('[data-again]')) { look(now.id, 2); draw(now); }
    else if (b = q('[data-step]')) step(b); else if (b = q('[data-qty]')) { const o = b.parentNode.querySelector('output'); o.textContent = clamp(+o.textContent + +b.dataset.qty, 1, 9); const p = room.querySelector('[data-add] span + span, [data-add] b'); if (p) p.textContent = rs(now.price * +o.textContent); }
    else if (b = q('[data-shot]')) { const i = room.querySelector('.one img'); i.src = b.dataset.shot; room.querySelectorAll('[data-shot]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    else if (b = q('[data-agent]')) { me.agent = b.dataset.agent; save(); room.querySelectorAll('[data-agent]').forEach(x => x.setAttribute('aria-pressed', x === b)); room.querySelectorAll('#who,.who').forEach(x => x.textContent = me.agent); const on = +(room.querySelector('[data-ask][aria-pressed=true]')?.dataset.ask ?? -1); ask((on + 1) % list.length); }
    else if (b = q('[data-ask]')) ask(+b.dataset.ask); else if (q('[data-fill]')) fill(); else if (b = q('[data-buy]')) buy(b);
    else if (b = q('[data-copy]')) { const t = room.querySelector('#ld').textContent; navigator.clipboard?.writeText(t).then(() => b.textContent = 'Copied', () => b.textContent = 'Couldn’t copy'); }
    else return; e.stopPropagation(); };
  return { draw, click, pages: PAGES6 };
})();
