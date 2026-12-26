# Changing something

You need Python and a browser. That's all.

## Common jobs

| I want to | Go to |
|---|---|
| Add or fix a product | `src/catalog.js`, one line each |
| Change a floor plan | `src/layouts.js` |
| Change a product page | `src/pdp.js` and `src/pdp.css` |
| Change After Dark | `src/dark.js`, `src/nights.js`, `src/nights.css` |
| Make a store for a new client | "To make a store" in [design-system/1-start-here.md](design-system/1-start-here.md) |
| Fix the README | The pencil on GitHub |

## Then

```bash
sh build.sh
```

```bash
cd site && python3 -m http.server 4655
```

Open http://localhost:4655 and refresh a few times. Every refresh is another store, so one look isn't enough. Try a phone-sized window too.

Commit `src/` and `site/` together, then push. It's live in a minute or two.

## If a bad version goes live

`git revert <commit>` and push. The old version comes back the same way the bad one arrived.

## You see this, do that

| You see | Do |
|---|---|
| Your change isn't there | Run `sh build.sh` |
| Your change vanished | You edited `site/site.js`. Edit `src/` |
| A product looks odd in one plan only | It's missing a picture that plan needs |

Pictures: only ones we made or have a yes for. Write whose they are in [THIRD-PARTY.md](THIRD-PARTY.md).
