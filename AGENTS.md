# For agents

A shop that rebuilds itself. Plain JavaScript and CSS, no framework, no packages.

```bash
sh build.sh                                   # joins src/ into site/site.js and site/site.css
cd site && python3 -m http.server 4655
```

## Where things are

- `src/`: **edit here.** `catalog.js` products, `layouts.js` floor plans, `pdp.js` product pages, `splash.js` the opening, `dark.js` and `nights.js` After Dark, `gpu.js` the turning pictures.
- `site/`: what gets published. `site.js` and `site.css` are made by `build.sh`. The rest of `site/` (pictures, fonts, `index.html`) is real source.
- `design-system/`: tokens, floor plans, motion, voice and taste. Read `1-start-here.md` first.
- `pack.py <new folder>`: makes a smaller copy for hosts with a file limit.

## Rules

1. Commit `src/` and the rebuilt `site/` together.
2. A new script in `src/` has to be added to the list in `build.sh`. Order matters.
3. Any product has to work in every floor plan and on every product page.
4. **The product stays the product.** Never show a feature the thing doesn't have.
5. The agent view answers from the record or says it doesn't know. It never guesses.
6. README section 8 says what's real and what isn't. Keep it honest.

## Done means

Running `sh build.sh` again changes nothing. You refreshed until you'd seen all six floor plans, opened a product, flipped Human to Agent, and did it again at phone width with a clean console. GitHub Pages serves `main`, with no check first.
