# Joins the locked header (header/index.html) with the bodies and footers in src/.   python3 build.py
#   site/index.html   header, bodies and footers: the whole page
#   site/dev.html     bodies and footers only, with a stand-in for the menu bar: opens at once, for working
import os, re

HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
SRC, OUT = HERE + 'src/', HERE + 'site/'


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def write(path, text):
    # in one go, so that a page that is being served is never half written
    with open(path + '.tmp', 'w', encoding='utf-8') as f:
        f.write(text)
    os.replace(path + '.tmp', path)


def inside_monitor(css):
    """Puts .win in front of every rule of the covers: the monitors' own styles win over whatever page they sit in."""
    out, i = [], 0
    for m in re.finditer(r'([^{}]+)\{', css):
        sel = m.group(1)
        out.append(css[i:m.start()])
        i = m.end()
        lead = sel[:len(sel) - len(sel.lstrip())]
        t = re.sub(r'/\*.*?\*/', '', sel, flags=re.S).strip()
        if t.startswith('@') or re.match(r'^(from|to|[\d.]+%)', t):
            out.append(sel + '{')
            continue
        out.append(lead + ','.join(p.strip() if p.strip().startswith('.win') else '.win ' + p.strip() for p in t.split(',')) + '{')
    return ''.join(out) + css[i:]


def css(name):
    t = re.sub(r'/\*.*?\*/', '', read(SRC + name), flags=re.S)             # comments stay in src/
    t = '\n'.join(l.strip() for l in t.split('\n') if l.strip())
    return inside_monitor(t) if name.startswith('covers') else t


def js(name):
    return '\n'.join(l for l in read(SRC + name).split('\n') if l.strip() and not l.lstrip().startswith('//'))


bodies = [b for b in ['aa', 'ab', 'ac', 'ad', 'ae'] + list('abcdefghijklmnopqrstuvwxyz') if os.path.exists(SRC + b + '.js')]
# a body of two letters can be made of several files: aa.js, aa-1.js, aa-2.js ... (see src/hood.js)
def files(b, end):
    return ([b + end] if os.path.exists(SRC + b + end) else []) + sorted(f for f in os.listdir(SRC) if f.startswith(b + '-') and f.endswith(end) and len(b) > 1)


styles = '\n'.join(css(f) for f in ['base.css', 'covers.css', 'covers-1.css', 'covers-2.css', 'covers-calm.css', 'man.css', 'main.css', 'story.css', 'hood.css']
                   + [f for b in bodies for f in files(b, '.css')] + ['foot-1.css', 'foot-2.css'])
script = 'window.BODIES={};\n' + '\n'.join(js(f) for f in ['data.js', 'covers.js', 'covers-1.js', 'covers-2.js', 'covers-calm.js', 'man.js', 'guydata.js', 'guy.js', 'hood.js', 'foot-1.js', 'foot-2.js', 'foot.js', 'main.js', 'story.js']
                                         + [f for b in bodies for f in files(b, '.js')]) + '\nSite.start();'
page = '<style>\n' + styles + '\n</style>\n<section class="rest" id="rest"><div id="bd"></div><div id="ft"></div></section>'


def font(name):
    return '<link rel="preload" href="fonts/%s.woff2" as="font" type="font/woff2" crossorigin>' % name


# ---- the whole page
h = read(HERE + 'header/index.html')
MARK = '<section class="rest" id="rest">'
assert h.count(MARK) == 1, 'the header page has no single place for the body'
a = h.index(MARK)
b = h.index('</section>', a) + len('</section>')
h = h[:a] + page + '<button id="oth" hidden></button>' + h[b:]
# the styles of the first draft of the body go
i, j = h.index('.rest{position:relative;color:#0B2E63;background:#EAF1F8'), h.index('/* the five from the concept sheets */')
h = h[:i] + h[j:]
h = re.sub(r'<title>.*?</title>', '<title>Portfolio: bodies and footers</title>', h, count=1)
# the header asks for four fonts itself; the monitors also need the medium weight
h = h.replace('</head>', font('inter-tight-latin-500-normal') + '\n</head>', 1)
k = h.rindex('</body>') if '</body>' in h else len(h)
h = h[:k] + '<script>\n' + script + '\n</script>\n' + h[k:]
write(OUT + 'index.html', h)

# ---- the same without the header
faces = ''.join("@font-face{font-family:'%s';font-weight:%d;src:url(fonts/%s.woff2) format('woff2');font-display:swap}" % f for f in [
    ('Instrument Serif', 400, 'instrument-serif-latin-400-normal'), ('Hurricane', 400, 'hurricane-latin-400-normal'),
    ('Inter Tight', 400, 'inter-tight-latin-400-normal'), ('Inter Tight', 500, 'inter-tight-latin-500-normal'), ('Inter Tight', 600, 'inter-tight-latin-600-normal')])
BAR = '''
*{box-sizing:border-box}html{scrollbar-width:none}html::-webkit-scrollbar{display:none}body{margin:0;background:#EAF1F8;color:#0B2E63}
#top{position:fixed;left:0;right:0;top:0;height:78px;z-index:41;pointer-events:none;display:flex;align-items:center;justify-content:space-between;padding:0 60px;font:600 17px/1.2 'Inter Tight',sans-serif;color:#0B2E63}
#top::before{content:'';position:absolute;z-index:-1;left:36px;right:36px;top:9px;height:58px;border-radius:99px;background:rgba(251,253,255,.86);box-shadow:0 10px 30px rgba(11,46,99,.15)}
#top .links{display:flex;gap:40px;font-weight:500;font-size:14.5px}
#top .cta{pointer-events:auto;cursor:pointer;font-size:14px;padding:11px 22px;border-radius:99px;background:#0B2E63;color:#fff}
@media (max-aspect-ratio:9/10){#top{height:60px;padding:0 14px 0 27px;font-size:15px}#top::before{left:9px;right:9px;top:5px;height:50px}#top .links{display:none}#top .cta{font-size:13px;padding:10px 19px}}'''
nav = '<div id="top" class="on bar"><span class="brand">Ritvik Vasundh</span><nav class="links" aria-label="Sections"><span>Work</span><span>Approach</span><span>Contact</span></nav><span class="cta">Connect</span></div>'
write(OUT + 'dev.html', '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>dev</title>'
      + ''.join(map(font, ['instrument-serif-latin-400-normal', 'hurricane-latin-400-normal', 'inter-tight-latin-400-normal', 'inter-tight-latin-500-normal', 'inter-tight-latin-600-normal']))
      + '<style>' + faces + BAR + '</style></head><body>' + page + nav + '<script>\n' + script + '\n</script></body></html>')
print('bodies', ' '.join(bodies), '| index.html', len(h) // 1024, 'KB | styles', len(styles) // 1024, 'KB | script', len(script) // 1024, 'KB')
