/* Seven worlds, one engine. A page is data: a cast that turns on scroll, scenes, products, titles.
   Generated goods live at g/<id>.webp, their turntables at c/<id>.mp4. */
const goods = (page, rows) => rows.trim().split('\n').map(r => { const [id, name, kind, world, price, line, real, facts] = r.trim().split('|');
  return { page, id, name, kind, world, price: +price, line, real, n: 1, g: 1, facts: Object.fromEntries(facts.split(';').map(f => f.split(':'))) }; });

window.GOODS = [
...goods('electronics', `
headphones|Head of Listening|Audio|crimson|18900|Hears what shoppers mean.|Crimson over-ear headphones|Colour:Oxblood lacquer;Band:Woven jacquard;Battery:40 hours;Port:USB-C;Weight:268 g
speaker|Loud and Clearance|Audio|emerald|24500|Moves air. Moves stock.|Green portable speaker|Colour:Cream and emerald;Height:34 cm;Battery:18 hours;Strap:Leather;Water:Splash safe
camera|Focus Group|Cameras|indigo|64000|Everybody gets a say.|Indigo compact camera|Colour:Silver and indigo;Sensor:26 megapixels;Lens:23 mm;Screen:Tilting;Weight:478 g
kettle|Hot Leads|Kitchen|saffron|9800|From cold to boiling.|Orange gooseneck kettle|Colour:Matte saffron;Capacity:900 ml;Power:1200 W;Handle:Walnut;Boils in:4 minutes
console|Game Changer|Play|ivory|12900|Four buttons. No notes.|Cream handheld console|Colour:Cream;Buttons:Crimson;Screen:3.5 inch;Battery:12 hours;Port:USB-C
watch|Dwell Time|Wearables|emerald|21000|Stay as long as you like.|Emerald wristwatch|Dial:Emerald;Case:39 mm steel;Strap:Woven;Movement:Automatic;Water:50 m
fan|Our Biggest Fan|Home|emerald|11500|Blows competitors away.|Teal table fan|Colour:Teal enamel;Blades:Brass;Diameter:30 cm;Speeds:3;Noise:32 dB
turntable|The Flywheel|Audio|indigo|38000|Goes round. Comes back.|Indigo record player|Colour:Indigo;Base:Walnut;Speeds:33 and 45;Drive:Belt;Output:Phono, line
earbuds|Word of Ear|Audio|crimson|8900|The best kind of marketing.|Crimson wireless earbuds|Colour:Crimson lacquer;Battery:28 hours with case;Fit:Three sizes;Port:USB-C
desklamp|Bright Idea|Home|ivory|7600|Somebody had to have one.|Brass desk lamp|Arm:Solid brass;Shade:Pleated ivory;Height:46 cm;Bulb:E27
mixer|Media Mix|Kitchen|saffron|42000|Folds everything in.|Yellow stand mixer|Colour:Mustard;Bowl:4.8 litres;Speeds:10;Power:500 W
hub|Hub and Spoken|Home|ivory|6900|Says less. Does more.|Fabric smart speaker|Cover:Woven ivory;Width:14 cm;Works with:Matter;Mic:Hardware mute`),
...goods('furniture', `
chair|Chair, Person|Seating|crimson|86000|Runs the meeting.|Crimson embroidered chair|Colour:Crimson;Frame:Carved walnut;Work:Hand embroidery;Width:68 cm;Height:118 cm
lamp|Highlight Reel|Lighting|ivory|32000|Only shows the good bits.|Teak floor lamp|Stem:Turned teak;Shade:Pleated silk;Height:158 cm;Bulb:E27
cabinet|Cabinet Reshuffle|Storage|noir|124000|New faces. Same power.|Black cane cabinet|Colour:Ebonised oak;Doors:Woven cane;Height:190 cm;Width:84 cm;Shelves:4
armchair|Comfort Zone|Seating|ivory|72000|Never leave it.|Ivory boucle armchair|Colour:Ivory;Cover:Wool boucle;Cushion:Block print;Width:88 cm;Base:Oak
stool|Three-Legged Funnel|Seating|saffron|9500|Still stands up.|Teak stool|Wood:Solid teak;Height:45 cm;Width:36 cm;Finish:Oil
sidetable|Table Stakes|Tables|emerald|28000|The least you can do.|Green marble side table|Top:Green marble;Base:Fluted walnut;Height:52 cm;Width:46 cm
canechair|The Sit‑uation Room|Seating|crimson|18500|Where decisions get made.|Cane dining chair|Back:Woven cane;Seat:Crimson wool;Height:82 cm;Frame:Beech
sideboard|Board Approval|Storage|saffron|96000|Passed unanimously.|Walnut sideboard|Wood:Walnut;Inlay:Brass arches;Width:140 cm;Height:74 cm
archmirror|Self-Improvement|Decor|indigo|34000|Recursive, if you add another.|Indigo arched mirror|Frame:Carved, indigo;Height:175 cm;Width:62 cm;Stand:Folding
pouffe|Soft Launch|Seating|crimson|12400|Lands gently.|Patchwork pouffe|Cover:Kantha patchwork;Height:38 cm;Width:55 cm;Fill:Recycled cotton
shelf|Shelf Life|Storage|noir|58000|Longer than most.|Dark oak bookshelf|Wood:Dark oak;Rods:Brass;Height:200 cm;Shelves:5
sofa|Couch Commerce|Seating|emerald|148000|Where the buying happens.|Emerald velvet sofa|Colour:Emerald;Cover:Cotton velvet;Width:172 cm;Seats:2`),
...goods('cpg', `
can|Can Convert|Drinks|crimson|140|And does.|Red floral sparkling drink|Flavour:Pomegranate, rose;Size:250 ml;Sugar:4 g;Caffeine:None
crunch|Crunch Time|Pantry|crimson|420|Best before the meeting.|Chilli crisp|Size:220 g;Heat:Medium;Vegan:Yes;Goes on:Everything
lather|Lather, Rinse, Reorder|Care|saffron|680|Subscription built in.|Amber hand wash|Size:500 ml;Scent:Vetiver, neem;Skin:Sensitive;Refill:Yes
munch|Snackable Content|Snacks|indigo|180|Finish the whole feed.|Masala snack mix|Size:150 g;Made with:Chickpea, millet;Baked:Yes;Vegan:Yes
choc|Raising the Bar|Snacks|emerald|350|Set higher every quarter.|Dark chocolate bar|Cocoa:72%;Origin:Idukki;Size:80 g;Vegan:Yes
tea|Brand Equi-tea|Drinks|crimson|890|Steeped in it.|Loose leaf tea tin|Leaf:Second flush Assam;Size:100 g;Tin:Reusable;Cups:About 40
serum|Drop Culture|Care|ivory|1450|One at a time.|Face serum|Active:10% niacinamide;Size:30 ml;Skin:All types;Fragrance:None
coffee|Grounds for Reorder|Drinks|saffron|720|Case closed.|Coffee beans|Roast:Medium;Origin:Chikmagalur;Size:250 g;Notes:Jaggery, orange
honey|Sticky Content|Pantry|saffron|560|Nobody bounces.|Raw forest honey|Size:400 g;Source:Wild forest;Filtered:No;Lid:Cotton
paste|Brush with Fame|Care|ivory|240|Twice a day.|Botanical toothpaste|Size:100 g;Flavour:Clove, mint;Fluoride:Yes;Tube:Aluminium
soap|The Soft Sell|Care|emerald|290|Slips right in.|Green neem soap|Size:125 g;Made with:Neem, olive oil;Cured:6 weeks;Wrap:Paper
oil|Well-Oiled Funnel|Pantry|saffron|980|No friction at checkout.|Cold-pressed oil|Size:750 ml;Pressed:Cold, single;Bottle:Glass;Use:Salads, finishing`),
...goods('marketplaces', `
sneaker|Sole Trader|Style|ivory|8900|Works alone. Sells in pairs.|Embroidered high-top sneaker|Upper:Cream canvas;Work:Hand embroidery;Sole:Gum rubber;Sizes:36 to 46
backpack|Carry the Category|Style|emerald|14500|Does all the heavy lifting.|Olive roll-top backpack|Colour:Olive;Cover:Waxed canvas;Size:24 litres;Straps:Leather
vase|Perceived Vase Value|Home|indigo|11800|Worth more in good light.|Blue and white vase|Colour:Cobalt on white;Height:42 cm;Made:Hand painted;Care:Wipe clean
horse|First Mover|Kids|emerald|22000|Still rocking.|Painted rocking horse|Wood:Mango;Paint:Water based;Age:2 and up;Holds:35 kg
shades|Shady Competitors|Style|saffron|6400|You won’t see them.|Tortoiseshell sunglasses|Frame:Acetate;Lens:UV 400;Fit:Medium;Width:142 mm
mat|On a Roll|Sport|crimson|4200|Third quarter running.|Yoga mat with strap|Thickness:5 mm;Length:183 cm;Base:Natural rubber;Strap:Woven crimson
uke|The Small Gig Economy|Play|saffron|7800|Four strings attached.|Painted ukulele|Size:Concert;Body:Mahogany;Strings:Nylon;Case:Included
pot|Melting Pot|Home|emerald|13500|Everyone’s in it.|Teal cast iron pot|Colour:Teal;Capacity:4.2 litres;Knob:Brass;Hob:All, with induction
notebook|Booked Solid|Desk|crimson|1900|Not a free page left.|Embroidered notebook|Cover:Crimson cloth;Pages:192, dotted;Size:A5;Work:Embroidery
fig|Organic Growth|Home|emerald|3600|No paid media.|Fiddle leaf fig|Height:70 cm;Light:Bright, indirect;Water:Weekly;Pot:Hand painted
helmet|Head Start|Sport|ivory|9200|Before anyone else moves.|Cream bicycle helmet|Colour:Cream;Trim:Leather;Sizes:S to L;Weight:410 g
throw|Throw It In|Home|emerald|5400|Closes the deal.|Handwoven green blanket|Colour:Emerald and ivory;Fibre:Merino wool;Size:130 by 180 cm;Made:Handloom`)];

const vista = (src, h, p, lift = 0, pos = '50% 50%') => ({ src: src.startsWith('m/') ? src : /3$/.test(src) && innerHeight > innerWidth && !window.PACKED ? `d/${src.slice(0, -1)}-3.webp` : `g/w-${src}.webp`, h, p, lift, pos });
window.PAGES = {
  fashion: { name: 'Fashion', h: 'Your store should work harder than you do.', kinds: [['Jacket', 'Jackets'], ['Hoodie', 'Hoodies'], ['Kurta', 'Kurtas'], ['tops', 'T-shirts and shirts'], ['women', 'Women’s']],
    say: [['This is a', 'living store.', 'Generated the second you arrived.'], ['Everything here', 'wants your eye.', 'Placed for delight. For wow. For one more minute.'], ['Refresh it.', 'Meet another.', 'No two visits get the same store.'], ['Go ahead.', 'Shop around.', 'The next one learns from this one.']],
    film: true,
    wides: [vista('m/hero-168.webp', 'Dressed for the Algorithm', 'One shoot. Every shopper.', .075, '48% 12%'), vista('m/hero-205.webp', 'She Stops the Scroll', 'One look. The whole room turns.', .075, '50% 12%'), vista('m/hero-203.webp', 'Same Wardrobe, New Story', 'Restyled for whoever walks in.', .03, '50% 12%')],
    ports: ['m/hero-206.webp', 'm/hero-202.webp', 'm/hero-167.webp', 'm/hero-204.webp', 'c/look-face.webp', 'c/look-arch.webp'], titles: ['Scroll Stoppers', 'Dressed to Convert', 'Too Good to Bounce', 'Fresh Off the Agents', 'Click Bait, but Silk', 'In Mint Condition'] },
  electronics: { name: 'Electronics', h: 'Show the specs. Sell the feeling.', kinds: [['Audio', 'Audio'], ['Cameras', 'Cameras'], ['Kitchen', 'Kitchen'], ['Home', 'Home'], ['Play', 'Play'], ['Wearables', 'Wearables']],
    say: [['Every angle.', 'No studio.', 'One photo in. A full turn out.'], ['Same product.', 'New audience.', 'A commuter and a composer get different stores.'], ['Specs that', 'speak up.', 'Battery, ports, fit. Written where agents look.'], ['Go on.', 'Press something.', 'It wants to be touched.']],
    wides: [vista('listen', 'All Ears', 'It hears what shoppers mean.', 0, '50% 22%'), vista('speaker3', 'Turn It Up', 'The neighbours can shop too.'), vista('kettle3', 'Steam Ahead', 'From cold to boiling.')], ports: ['g/p-listen.webp', 'g/p-camera.webp', 'g/w-kettle3.webp', 'g/w-speaker3.webp'], titles: ['Currently Trending', 'Watt a Collection', 'Plugged In', 'Charged Up, Fairly', 'High Resolution'] },
  furniture: { name: 'Furniture', h: 'Every room is a showroom.', kinds: [['Seating', 'Seating'], ['Lighting', 'Lighting'], ['Storage', 'Storage'], ['Tables', 'Tables'], ['Decor', 'Decor']],
    say: [['Walk around', 'the whole thing.', 'Check the back. Nobody’s watching.'], ['No truck.', 'No set.', 'The room is generated. The furniture held still.'], ['Will it fit?', 'It already knows.', 'Width, depth, height. In the data, where agents look.'], ['Sit down.', 'Stay a while.', 'That’s the metric.']],
    wides: [vista('chair3', 'Take a Seat at the Top', 'Of every search.'), vista('lamp', 'In a Good Light', 'Only shows the good bits.', 0, '50% 48%'), vista('cabinet', 'Cabinet Reshuffle', 'New faces. Same power.')], ports: ['g/p-chair.webp', 'g/p-lamp.webp', 'g/w-cabinet.webp', 'd/chair-1.webp'], titles: ['Table Stakes', 'Sitting Pretty', 'Part of the Furniture', 'Room to Grow', 'Legs for Days'] },
  cpg: { name: 'CPG', noun: 'everyday goods', h: 'Win the shelf. Every shelf.', kinds: [['Drinks', 'Drinks'], ['Snacks', 'Snacks'], ['Pantry', 'Pantry'], ['Care', 'Care']],
    say: [['Three seconds', 'on a shelf.', 'Here, they stay for the whole spin.'], ['New flavour?', 'New store.', 'Same pack. A different craving.'], ['Every label', 'is legible.', 'To people, and to the agents who reorder for them.'], ['Go on.', 'Help yourself.', 'Take two. Everyone does.']],
    wides: [vista('can', 'Making a Splash', 'In every feed.'), vista('crunch3', 'Crunch Time', 'Best before the meeting.'), vista('lather3', 'Lather, Rinse, Reorder', 'Subscription built in.')], ports: ['g/p-can.webp', 'g/w-lather3.webp', 'g/w-crunch3.webp', 'g/w-can.webp'], titles: ['Aisle Be Back', 'Shelf-Made', 'In Good Taste', 'Repeat After Me', 'Fast Moving, Obviously'] },
  marketplaces: { name: 'Marketplaces', noun: 'a marketplace', h: 'A million listings. One good eye.', mix: 1, kinds: [['Style', 'Style'], ['Home', 'Home'], ['Sport', 'Sport'], ['Play', 'Play'], ['Kids', 'Kids'], ['Desk', 'Desk']],
    say: [['Every seller', 'looks like your best.', 'One standard, across every listing.'], ['Different sellers.', 'One store.', 'And it finally looks like one.'], ['Duplicates,', 'dealt with.', 'Matched, merged and named properly.'], ['Look around.', 'There’s more.', 'There is always more.']],
    wides: [vista('bazaar', 'Everything, in Order', 'The good kind of chaos.'), vista('stack', 'Stacked in Your Favour', 'Every category, holding up the next.', .1), vista('parcels', 'A Lot to Carry', 'We’ve got the catalog.', 0, '50% 24%')], ports: ['g/w-parcels.webp', 'g/w-stack.webp', 'g/p-camera.webp', 'g/p-chair.webp', 'g/p-can.webp'], titles: ['All Sorts', 'Seller Instinct', 'Mixed Company', 'Listing Slightly', 'The Odd Couple'] },
  agents: { name: 'Agents', hello: 'AI agents shop for people now. KTLG makes stores they can read, and this is a sample.', h: 'Your next customer isn’t human.', all: 1, scan: 1, cast: ['headphones', 'chair', 'sneaker', 'can', 'backpack', 'armchair', 'vase', 'kettle', 'folk'], kinds: [],
    say: [['Agents don’t browse.', 'They ask.', '“Red headphones, under 20,000.”'], ['You see a product.', 'They see a record.', 'A blank field is a lost sale.'], ['Vague gets skipped.', 'Exact gets picked.', 'So we write every fact down.'], ['Your agents are out.', 'Are you in stock?', 'Try one yourself, right below.']],
    wides: [vista('boutique', 'The Shoppers You Never See', 'They’re already inside.'), vista('bazaar', 'Every Shelf, Read in Seconds', 'Yours should be too.'), vista('parcels', 'Bought by Bots', 'Opened by people.', 0, '50% 24%')], ports: ['g/p-listen.webp', 'g/w-boutique.webp', 'g/p-chair.webp', 'g/w-parcels.webp', 'g/p-can.webp'], titles: ['Picked by Agents', 'Easy to Read', 'First on the Shortlist', 'Found, Then Bought'] },
  team: { name: 'How it works', hello: 'KTLG builds a store that remakes itself for every shopper, then runs it for you. The one you have stays up until ours beats it.', h: 'Meet the team that never wraps.', all: 1, cast: ['chair', 'headphones', 'sneaker', 'can', 'horse', 'speaker', 'folk', 'cherry'], kinds: [],
    say: [['You make', 'good things.', 'One plain photo of each is plenty.'], ['We make them', 'look it.', 'New words. New pictures. New pages.'], ['People look', 'longer.', 'Each store is built around whoever walked in.'], ['The store', 'gets better.', 'What it learns today, it uses tomorrow.']],
    wides: [vista('studio', 'The Shoot Never Ends', 'Nobody breaks for lunch.'), vista('mirrors', 'Better Than the Last One', 'And the one after that.'), vista('boutique', 'Open All Night', 'Someone, or something, is shopping.')], ports: ['g/w-studio.webp', 'g/w-mirrors.webp', 'g/p-camera.webp', 'g/p-lamp.webp', 'g/w-boutique.webp'], titles: ['Recently Recataloged', 'Our Best Work', 'Shot This Morning', 'Next in the Loop'] },
};
