# KTLG living storefronts: start here

A store that builds itself again on every visit. One link, many stores. KTLG (ktlg.ai) uses it to show that a brand's whole storefront, from the photo to the product page, can be made, tested and remade by agents.

## See it
- Live, a new fashion store every time it opens: https://saitec.github.io/living-storefronts/
- Code, photos, films and the story: https://github.com/saitec/living-storefronts
- Add `#/nights`, `#/fashion`, `#/electronics`, `#/furniture`, `#/cpg`, `#/marketplaces` or `#/agents` to the live link to open one store.

## What is in this folder
1. **Start here** (this file): the idea, how the parts fit, how to rebuild it.
2. **Design tokens**: type, colour, spacing, buttons, breakpoints.
3. **Floor plans and product pages**: all 10 store layouts and all 9 product page layouts, section by section.
4. **Motion**: what moves, when, and what is banned.
5. **Stores and products**: the store list, the product record and all 155 sample products.
6. **Source**: every script and stylesheet as one readable file.
7. **Full kit**: a zip with the source, fonts, photos, films, screenshots and these notes.
8. Two rules, **KTLG store voice** and **KTLG storefront taste**: how it talks, and what was tried and turned down.
9. **Layouts and films** (subfolder): one board each for the stores, floor plans, After Dark, product pages and the agent view, plus the team film.

## Rebuild it
Unzip the full kit. Open `site/` with any local web server and it runs. Edit `src/`, run `build.sh`, then `python3 pack.py new-folder` to get one folder ready to host.

## How one visit works
1. The link is opened. It always opens on Fashion, and a new visitor sees the snow film first. After Dark, Electronics, Furniture, CPG and Marketplaces are in the menu.
2. The page deals a floor plan, then an opening, a paper colour, titles and stock. It works like a pack of cards: no floor plan repeats until all have been seen.
3. A black loader types the store number and the floor plan's name.
4. The page watches what gets lingered on. The next store puts more of that first. This stays in the visitor's browser.
5. Opening a product deals one of the product page layouts, with the photos in a new order.
6. A Human | Agent switch turns any product page into the record a shopping agent reads.

## To make a store for a new client
1. Swap the products: one line each (see Stores and products).
2. Swap the photos: a front photo, plus three or more extra views.
3. Write the headline, four pairs of scroll lines, three wide pictures and five section titles.
4. Leave the floor plans alone. They work with any stock.

## Speed rules
- Photos are WebP. Extra product photos travel as one file per product and start loading on hover or touch.
- Films load only when close to the screen. Rows load about two and a half screens early.

## Rights
Fashion pictures come from Farak and After Dark pictures from Serotoninn. Both brands said yes to sharing them here (December 2026). The pictures still belong to them, so ask before using them anywhere else. The electronics, furniture, CPG and marketplace pictures were generated for this project. All fonts are open (SIL Open Font License).
