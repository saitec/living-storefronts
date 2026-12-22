# KTLG design tokens

## Two moods
| | Main store | After Dark |
|---|---|---|
| Feel | Quiet, editorial, lots of white | Loud, torn paper, night out |
| Headline font | Inter 400 | Anton, sized to 80%, all capitals |
| Body font | Jost 400 and 500 | Inter 700 |
| Buttons | Lato 400, 10px, capitals | Same, plus a brush-stroke button |
| Paper | One of five | #fff9f6 |
| Ink | #212121 | #0b0909 |
| Accent | None. The photo is the colour | Red #dd2f24 |

## Type (measured at 1440 wide)
- Logo: KTLG drawn as thin strokes, 118 x 18. Never set in a font.
- Main h1 and big h2: 28px, line height 1.2, letter spacing .025em.
- Row titles: 22px.
- Body: 13px / 1.45, letter spacing .975px.
- Store links: Jost 500, 11px, capitals.
- Lines beside the scroll figures: clamp(38px, 4.6vw, 80px), line height 1.02, letter spacing -.022em.
- After Dark headlines: clamp(46px, 7.4vw, 132px), line height .84.
- After Dark asides: small red words in brackets, half size and raised, as in "Just in (up late)".
- After Dark body: clamp(13px, 1.05vw, 17px), bold, with the punchline in red.
- Loader: 12px terminal type on black with one blinking dot.

## Colour
- Ink #212121. Grey text #646464. Button hover #4d3b35. Bag count #a11f33.
- Papers, one dealt per store: #ffffff, #f4ecdf, #e6ebe4, #f1e3df, #e6e9ef.
- Opening scene behind the film: #0a0606.
- Product photos sit on white and multiply into the paper colour, so cut-outs never show a box.

## Space and shape
- Page gutter 32px. Header 62px. Row header 66px.
- Product card: 23.53% of the row (a little over four show), 3:4 photo.
- No rounded cards, borders or shadows. The one shadow is on the round arrow buttons.
- Buttons are square: 10px capitals, padding 8px 13px, solid ink.
- Phone layout starts at 900px and below.

## Section heights at 1440
Hero 900, product rows 566, wide picture 630, three-up 720, best sellers 573, worn-by 715, film 675, footer 360 + 109.

## Easing
`cubic-bezier(.2, .7, .1, 1)`. Header .45s. Hovers .25s. Loader fade .42s.
