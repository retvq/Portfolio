# Portfolio: bodies and footers

Work in progress for the page below the illustrated header. Five different bodies and two footers sit under the same header, with a small switcher at the bottom to compare them. Not used on the live site.

## Look at it

    cd site && python3 -m http.server 8000

- `http://localhost:8000/index.html#a1` is the whole page: header, body `a`, footer `1`. Letters `a` to `e` are the bodies, `1` and `2` the footers.
- `http://localhost:8000/dev.html#b2` is the same without the header. It opens much faster, use it while working.
- `http://localhost:8000/header-only.html` is the header page as approved, with the first sky and window display under it.

## The guy in the hoodie (29 Dec 2026, the newest)

The person from the header, on the whole page, in five versions: bodies `aa`, `ab`, `ac`, `ad`, `ae`. On this branch the page opens on them; every older body is still in the switcher.

- `src/guy.js` and `src/guydata.js` are the figure and his movements, `src/hood.js` sends him from part to part. All five pages share them.
- `HOODIE.md` is the brief and the manual, `HOODIE-STATUS.md` says where each version stands.
- `site/index.html#ab2` opens version `ab` with footer 2, and so on.
- On a phone: https://htmlpreview.github.io/?https://github.com/retvq/Portfolio/blob/body-variants-hoodie/portfolio-body/site/index.html

## The little man (29 Dec 2026)

Ten very plain pages, each around one tiny drawn man who does the work: bodies `p`, `r`, `s`, `t`, `u`, `v`, `w`, `x`, `y`, `z`. On their branch the page opens on them; the ten calmer ones (`f` to `o`) and the first five (`a` to `e`) are still in the switcher.

- `src/man.js` and `src/man.css` are the figure: joints, poses, a walk, a climb. All ten pages share it.
- `LITTLE.md` is the brief and the manual of the figure, `LITTLE-STATUS.md` says where each page stands.
- `site/index.html#t2` opens body `t` with footer 2, and so on for every letter.
- On a phone: https://htmlpreview.github.io/?https://github.com/retvq/Portfolio/blob/body-variants-little/portfolio-body/site/index.html (add `#t2` and so on for one page). The link further down belongs to the first five and stays as it is.

## On a phone, without hosting anything

Open this link. It is a free page that shows a file straight from the public branch, so nothing is deployed and the live site is not involved:

https://htmlpreview.github.io/?https://github.com/retvq/Portfolio/blob/body-variants/portfolio-body/site/index.html

It opens on body `d` with footer 2. Add `#a1` to `#e2` at the end to land on one pair, for example `...site/index.html#b2`. New pushes show up after about five minutes.

## Change it

Edit files in `src/`, then run `python3 build.py` (plain Python, nothing to install). It joins `header/index.html` with `src/` into `site/index.html` and `site/dev.html`. Do not edit those two by hand.

| Path | What it is |
| --- | --- |
| `header/index.html` | The locked header page. Do not change. |
| `src/data.js` | Every fact with its source, every story, and the words of each body (`COPY.a` to `COPY.e`) |
| `src/base.css` | Colours, fonts, the painted sky, the window |
| `src/covers.js`, `covers.css` | What makes the monitors play |
| `src/covers-1.js`, `.css` | The scenes for UtilPulse, MeetingIQ, the CRM and UtilDraw |
| `src/covers-2.js`, `.css` | The scenes for DevHack, Smart India Hackathon and Multi-modal RAG |
| `src/main.js`, `main.css` | Sky helper, scroll loop, menu, preview switcher |
| `src/story.js`, `story.css` | The story sheet that opens for each project |
| `src/a.js` to `e.js` with `.css` | One body each |
| `src/foot-1.js`, `.css` | Petals into light. `WORD` near the top of the file is the name the petals settle into; an empty one ends without letters. `?word=off` in the address shows that ending. |
| `src/foot-2.js`, `.css` | Slow vignette blur |
| `site/sc/` | Skies and drifting clouds. `a-` and `b-` belong to those bodies. |
| `art/` | Scripts that paint the skies (numpy, opencv, pillow) |
| `tools/` | Screenshot and checking scripts (playwright, pillow) |
| `stills/` | Pictures of every body and footer |

To go live with one pair, change four places. In `build.py` leave only its letter in `for b in 'abcde'`, take the other footer out of the two file lists, and set the page title. In `src/foot.js` take out the other footer. In `start()` in `src/main.js` make the kept body and footer the default. Then take out the preview switcher in `src/main.js`, and run `tools/check.py`.

## Check it

    python3 tools/check.py a             everything that must be true before showing a body; fails loudly
    python3 tools/ui.py a phone          uses the menu, the switcher and the story sheets like a visitor
    python3 tools/sizes.py 360,768,1366 abcde
    python3 tools/perf.py a 4            scrolling on a phone four times slower than this machine
    python3 tools/tour.py "dev.html#a1" 360 682 2 /tmp/a      the whole body as pictures
    python3 tools/shoot.py "dev.html#a1" 1440 900 1 /tmp/a.jpg "#work, #approach"
    python3 tools/models.py 1366x650     opens every model of body d in every state and reports what is covered or cut off
    python3 tools/stills.py              takes the pictures of the bodies and footers in stills/ again
    python3 tools/flow.py 1440 900 1 /tmp/flow.jpg            the header running into each body
    python3 tools/film.py b1 phone /tmp/b.mp4                 films a body at reading pace, needs ffmpeg

Every script says in its first lines what it takes. They need `playwright` and `pillow`; set `CHROME` if Chrome is somewhere unusual.

Fonts are Instrument Serif, Hurricane, Inter Tight and Newsreader, all under the SIL Open Font License.
