# The clouds that drift in front of the painted skies:  python3 art/clouds.py   (needs numpy and pillow; writes site/sc/cl1..3-<sky>.webp)
#
# Three clouds cut from the header's own cloud layer (art/in/mid.webp), cleaned and coloured for each of the six skies.
# A drifting cloud may only ever LIGHTEN the sky it crosses. So: leftovers of the old blue sky are taken out of the edges,
# the shadows are lifted to a colour that is lighter than that sky, and the edge is feathered like a brush would leave it.
import os
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = Image.open(HERE + '/in/mid.webp').convert('RGBA')
OUT = HERE + '/../site/sc/'
W, H = 560, 295

# where each cloud sits in the source picture: left, top, right, bottom
CUT = {1: (12, 0, 545, 222),        # a long bank with a small one beside it
       2: (566, 34, 1010, 262),     # one tall cloud trailing a wisp
       3: (736, 618, 1000, 762)}    # a low, round one: the far cloud

# per sky: shadow colour, light colour, how solid
INK = {'day': ('#CBD3DE', '#FFF9F0', .94),
       'white': ('#E1E8F0', '#FFFEFB', .92),
       'dawn': ('#EBE4EE', '#FFFBF5', .90),
       'gold': ('#E4D6C2', '#FFF8E8', .92),
       'dusk': ('#CDAECB', '#FFE9DC', .88),
       'night': ('#43568F', '#8496CB', .92)}


def rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def soft(a, r):                                       # gaussian blur of one channel, 0..1
    im = Image.fromarray((a.clip(0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    return np.asarray(im).astype(np.float32) / 255


def ramp(a, lo, hi):
    t = ((a - lo) / (hi - lo)).clip(0, 1)
    return t * t * (3 - 2 * t)


for n, box in CUT.items():
    c = SRC.crop(box)
    k = min((W - 36) / c.width, (H - 30) / c.height)
    c = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)
    pad = Image.new('RGBA', (W, H), (255, 255, 255, 0))
    pad.paste(c, ((W - c.width) // 2, (H - c.height) // 2))
    q = np.asarray(pad).astype(np.float32) / 255
    col, al = q[..., :3], q[..., 3]

    # old sky left in the edge is blue and dark: make it thinner
    blue = ramp(col[..., 2] - col[..., 0], .05, .22)
    al = al * (1 - .85 * blue)

    # light and shadow inside the cloud, from its own painting; near the edge the inside is carried outwards
    lum = col @ np.array([.3, .59, .11], np.float32)
    body = (al > .55).astype(np.float32)
    inner = soft(lum * body, 9) / np.maximum(soft(body, 9), 1e-3)
    lum = np.where(al > .55, lum, inner)
    lo, hi = np.percentile(lum[al > .5], (4, 97))
    t = ramp(lum, lo, hi)
    t = t * .85 + soft(t, 2.2) * .15

    # a brushed edge instead of a cut one, and all four sides of the picture run out to nothing
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    edge = ramp(x, 0, 60) * ramp(W - 1 - x, 0, 60) * ramp(y, 0, 14) * ramp(H - 1 - y, 0, 60)
    if n == 2:
        edge = edge * ramp(478 - x, 0, 70)            # the wisp of the tall one ends in a straight line in the source
    a = (soft(al, 1.6) * .6 + soft(al, 5) * .4)
    a = ramp(a, .06, .94) * edge

    # its base melts into the air, a little ragged, so that no outline closes underneath
    rows = np.nonzero(al.max(1) > .3)[0]
    top, foot = rows[0], rows[-1]
    rag = np.random.default_rng(n).normal(0, 1, (4, 12)).astype(np.float32)
    rag = np.asarray(Image.fromarray(rag).resize((W, H), Image.BICUBIC))
    down = (y - top) / (foot - top) + rag * .07
    a = a * (1 - ramp(down, .42, 1.0)) * (.94 + .06 * rag).clip(0, 1)

    for sky, (sh, li, solid) in INK.items():
        o = rgb(sh) * (1 - t[..., None]) + rgb(li) * t[..., None]
        im = Image.fromarray((np.dstack([o, a * solid]).clip(0, 1) * 255).round().astype(np.uint8), 'RGBA')
        im.save(OUT + 'cl%d-%s.webp' % (n, sky), quality=52, alpha_quality=100, method=6)
print('clouds', sum(os.path.getsize(OUT + 'cl%d-%s.webp' % (n, s)) for n in CUT for s in INK) // 1024, 'KB in', len(CUT) * len(INK), 'files')
