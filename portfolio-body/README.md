# Portfolio: bodies and footers

Work in progress for the page below the illustrated header. Five different bodies and two footers sit under the same header, with a small switcher at the bottom to compare them. Not used on the live site.

## Look at it

    cd site && python3 -m http.server 8000

- `http://localhost:8000/index.html#a1` is the whole page: header, body `a`, footer `1`. Letters `a` to `e` are the bodies, `1` and `2` the footers.
- `http://localhost:8000/dev.html#b2` is the same without the header. It opens much faster, use it while working.
- `http://localhost:8000/header-only.html` is the header page as approved, with the first sky and window display under it.

## On a phone, without hosting anything

Open this link. It is a free page that shows a file straight from the public branch, so nothing is deployed and the live site is not involved:

https://htmlpreview.github.io/?https://github.com/retvq/Portfolio/blob/body-variants/portfolio-body/site/index.html

Add `#a1` to `#e2` at the end to land on one pair, for example `...site/index.html#b2`. New pushes show up after about five minutes.

## Change it

Edit files in `src/`, then run `python3 build.py` (plain Python, nothing to install). It joins `header/index.html` with `src/` into `site/index.html` and `site/dev.html`. Do not edit those two by hand.

| Path | What it is |
| --- | --- |
| `header/index.html` | The locked header page. Do not change. |
| `src/data.js` | Every fact and every story text, in one place |
| `src/base.css` | Colours, fonts, the painted sky, the window |
| `src/covers.js`, `covers.css` | The seven moving project covers |
| `src/main.js`, `main.css` | Sky helper, scroll loop, menu, preview switcher |
| `src/story.js` | The story sheet that opens for each project |
| `src/a.js` to `e.js` with `.css` | One body each |
| `src/foot.js`, `foot.css` | Both footers |
| `site/sc/` | Skies, drifting clouds, flowers |
| `art/` | Scripts that paint the skies (numpy, opencv, pillow) |
| `tools/` | Screenshot and checking scripts (playwright, pillow) |
| `stills/` | Pictures of every body and footer |

## Check it

    cd tools
    python3 shoot.py "dev.html#a1" 1440 900 1 out.jpg "#rest@0,#rest@0+1,.f1@0+0.7" 1500 8
    python3 shoot.py "dev.html#a1" 360 682 2 out.jpg "#rest@0" 1500 8
    python3 sizes.py 360,768,1366 abcde
    python3 flow.py 1440 900 1 out.jpg abcde "-1.2,-0.5,0"

`shoot.py` takes: page, width, height, pixel ratio, output, places (`selector@index+screens`), wait in ms, second at which to freeze the covers. Set `CHROME` if Chrome is somewhere unusual.

Fonts are Instrument Serif, Hurricane, Inter Tight and Newsreader, all under the SIL Open Font License.
