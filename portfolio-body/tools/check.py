# One command that says whether the page is fit to show.   python3 tools/check.py [bodies, abcde]
#
# FAILS (exit code 1) on
#   script and console errors, files that are missing            sideways scrolling at 10 sizes from 320 to 1920 wide
#   links and #anchors that lead nowhere, ids used twice         #work, #approach or #contact missing
#   a project that is not in a body, or a monitor id that does not exist
#   words that must not be on the page, em dashes, " - " as a dash, anything private
#   text that lies on other text in a monitor, at any of those sizes, and a monitor without room for its picture
#   a button or link that something else lies on              a class name that the header uses for itself
#   letters under 12px outside the monitors                       anything that still moves, or stays hidden, when the visitor asked for no motion
# NOTES, which do not fail: small touch targets, long phone text under 16px, letters under 10.5px in a monitor, text beyond the edge
import sys, os, re, time, collections
from urllib.parse import urlparse, unquote
from shot import *

bodies = sys.argv[1] if len(sys.argv) > 1 else 'abcde'
SIZES = [(320, 568), (360, 682), (390, 844), (667, 375), (844, 390), (768, 1024), (1024, 768), (1366, 650), (1440, 900), (1920, 1000)]      # two are phones on their side, 1366x650 is what a small laptop leaves

# whole words, in any case. "word*" also catches its endings.
NEVER = ['kubernetes', 'electron', '4x', '4×']
BUZZ = ['leverag*', 'seamless*', 'cutting-edge', 'cutting edge', 'robust*', 'empower*', 'unlock*', 'elevat*', 'game-chang*', 'state-of-the-art', 'synerg*',
        'revolutioni*', 'supercharg*', 'streamlin*', 'delve*', 'holistic*', 'world-class', 'best-in-class', 'next-gen*', 'passionate', 'harness*', 'tapestry', 'innovative']
PHONE = re.compile(r'(?<![\d.])(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)')
LIVE = 'https://retvq.github.io/Portfolio/'            # files there are the ones in the folder above this one
PROJECTS = ['utilpulse', 'meetingiq', 'crm', 'utildraw', 'devhack', 'sih', 'rag']


def pattern(words):
    return re.compile(r'(?<![\w-])(' + '|'.join(re.escape(w).replace(r'\*', r'[\w-]*') for w in words) + r')(?![\w])', re.I)


NEVER, BUZZ = pattern(NEVER), pattern(BUZZ)
found = collections.OrderedDict()                       # what -> where it was seen
notes = collections.OrderedDict()


def fail(what, where):
    found.setdefault(what, [])
    if where not in found[what]:
        found[what].append(where)


def note(what, where):
    notes.setdefault(what, [])
    if where not in notes[what]:
        notes[what].append(where)


# every piece of text with the size of its letters; the visible ones are marked
TEXT = r"""(root)=>{
  var out=[], w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), n, seen=new Map();
  function look(e){ var k=seen.get(e); if(!k){ var s=getComputedStyle(e), r=e.getClientRects(); k={px:parseFloat(s.fontSize),on:s.visibility!=='hidden'&&r.length>0&&r[0].width>1}; seen.set(e,k); } return k; }
  function name(e){ while(e&&!e.className&&e!==root) e=e.parentElement; return e&&typeof e.className==='string'?e.className.trim().split(/\s+/)[0]:(e?e.tagName:''); }
  while(n=w.nextNode()){
    var t=n.nodeValue.replace(/\s+/g,' ').trim(), e=n.parentElement; if(!t||!e||/^(SCRIPT|STYLE)$/.test(e.tagName)) continue;
    var k=look(e); out.push([t,Math.round(k.px*10)/10,k.on,!!e.closest('.win'),name(e),!!e.closest('svg')]);
  }
  root.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(function(e){ ['aria-label','title','alt','placeholder'].forEach(function(a){ var v=e.getAttribute(a); if(v) out.push([v,99,false,false,'@'+a,false]); }); });
  return out; }"""

LINKS = """(root)=>[...root.querySelectorAll('a')].map(a=>[a.getAttribute('href')||'',a.textContent.trim().slice(0,40),a.target,a.rel])"""

WIDE = """(W)=>{ var h=document.documentElement, over=Math.max(h.scrollWidth,innerWidth)-W, who=[];
  document.querySelectorAll('#bd *,#ft *,#sw *').forEach(function(e){
    var r=e.getBoundingClientRect(); if(r.width<2||r.right<=W+1.5&&r.left>=-1.5) return;
    for(var p=e.parentElement;p&&p!==h;p=p.parentElement){ var s=getComputedStyle(p); if(s.overflowX!=='visible'&&(over<=0||p.getBoundingClientRect().right<=W+1.5)) return; }
    var me=getComputedStyle(e); if(me.position==='fixed'||me.visibility==='hidden') return;
    var own=[...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim());
    if(over>0||own) who.push((typeof e.className==='string'&&e.className||e.tagName).split(' ')[0]+(own?' "'+e.textContent.trim().slice(0,24)+'"':'')+' '+Math.round(r.left)+'..'+Math.round(r.right)); });
  return [over,who.slice(0,4)]; }"""

SMALL = """()=>[...document.querySelectorAll('#bd a,#bd button,#ft a,#ft button,#sw button,.st-box a,.st-box button')].filter(function(e){ return !e.closest('.win')&&!e.closest('p')&&!e.disabled; }).map(function(e){
    var r=e.getBoundingClientRect(), a=getComputedStyle(e,'::after'), b=getComputedStyle(e,'::before'), h=r.height, w=r.width;
    [a,b].forEach(function(s){ if(s.content!=='none'&&s.position==='absolute'){ h=Math.max(h,parseFloat(s.height)||0); w=Math.max(w,parseFloat(s.width)||0); } });
    return [((typeof e.className==='string'&&e.className)||e.tagName).split(' ')[0]+' "'+e.textContent.trim().slice(0,20)+'"',Math.round(w),Math.round(h),r.width>0&&getComputedStyle(e).visibility!=='hidden']; }).filter(x=>x[3]&&(x[2]<43.5||x[1]<43.5)).map(x=>x[0]+' '+x[1]+'x'+x[2])"""

IDS = """()=>{ var c={}; document.querySelectorAll('[id]').forEach(e=>{c[e.id]=(c[e.id]||0)+1}); return Object.keys(c).filter(k=>c[k]>1); }"""

# Text on text. Every line of letters is a box of about the height of its small letters; two boxes that share a piece are a fault,
# unless something solid lies between them (a card that slides over another one).
CLASH = r"""
function clash(root){
  var LINES=[], w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), n, seen=new Map(), out=[];
  function name(e){ while(e!==root&&!(typeof e.className==='string'&&e.className||e.className&&e.className.baseVal)) e=e.parentElement; var c=e.className; return '.'+(c.baseVal!==undefined?c.baseVal:c).trim().split(/\s+/)[0]; }
  // how much of it shows, and the frame it is cut off by
  function look(e){
    var k=seen.get(e); if(k) return k;
    var s=getComputedStyle(e), up=e===root?{o:1,l:-1e6,t:-1e6,r:1e6,b:1e6}:look(e.parentElement), c={o:up.o*s.opacity*(s.display==='none'?0:1),l:up.l,t:up.t,r:up.r,b:up.b,v:s.visibility==='visible'};
    if((s.overflowX!=='visible'||s.clipPath!=='none')&&!(e instanceof SVGElement)){ var r=e.getBoundingClientRect(); c.l=Math.max(c.l,r.left); c.t=Math.max(c.t,r.top); c.r=Math.min(c.r,r.right); c.b=Math.min(c.b,r.bottom); }
    seen.set(e,c); return c;
  }
  while(n=w.nextNode()){
    var t=n.nodeValue.replace(/\s+/g,' ').trim(), e=n.parentElement; if(!t) continue;
    var k=look(e); if(k.o<.55||!k.v) continue;
    var g=document.createRange(); g.selectNodeContents(n);
    [].forEach.call(g.getClientRects(),function(r){
      var h=r.height*.27, m=(r.top+r.bottom)/2, b={e:e,t:t,h:2*h,l:Math.max(k.l,r.left),r:Math.min(k.r,r.right),a:Math.max(k.t,m-h),z:Math.min(k.b,m+h)};
      if(b.r-b.l>2&&b.z-b.a>h) LINES.push(b);
    });
  }
  function solid(m,pseudo){
    var s=getComputedStyle(m,pseudo||null); if(pseudo&&(s.content==='none'||s.position!=='absolute')) return false;
    var c=(s.backgroundColor.match(/[\d.]+/g)||[0,0,0,0]); return s.backgroundImage!=='none'||(c.length<4||+c[3]>.6)&&s.backgroundColor!=='transparent';
  }
  function between(a,b){
    var x=(Math.max(a.l,b.l)+Math.min(a.r,b.r))/2, y=(Math.max(a.a,b.a)+Math.min(a.z,b.z))/2;
    if(y<0||y>innerHeight||x<0||x>innerWidth) return true;                    // not on the screen: can't be judged
    var l=document.elementsFromPoint(x,y), i=l.indexOf(a.e), j=l.indexOf(b.e), low=i>j?a.e:b.e;
    if(i<0||j<0) return !(a.e instanceof SVGElement||b.e instanceof SVGElement);
    return l.slice(0,Math.max(i,j)).some(function(m){ return !m.contains(low)&&look0(m)>.6&&(solid(m)||solid(m,'::before')||solid(m,'::after')); });
  }
  function look0(m){ return root.contains(m)?look(m).o:0; }
  for(var i=0;i<LINES.length;i++) for(var j=i+1;j<LINES.length;j++){
    var a=LINES[i], b=LINES[j]; if(a.e===b.e||a.t===b.t) continue;                                                // the same words on themselves: a highlight
    var x=Math.min(a.r,b.r)-Math.max(a.l,b.l), y=Math.min(a.z,b.z)-Math.max(a.a,b.a);
    if(x<3||y<2||y<.3*Math.min(a.h,b.h)||between(a,b)) continue;
    out.push([name(a.e)+' '+name(b.e),'"'+a.t.slice(0,22)+'" on "'+b.t.slice(0,22)+'"']);
  }
  return out;
}"""
# the monitors with a moving cover: each one is built again on its own, in the size it has on the page, and looked at in seven moments.
# One moment can be a change of texts, so a fault has to be there in two
COVERS = """(ids)=>{""" + CLASH + """
  var st=document.createElement('style'), host=document.createElement('div'), done={}, out=[];
  st.textContent='#probe,#probe *{pointer-events:auto!important}#probe .scr{content-visibility:visible!important}'; document.head.appendChild(st);
  host.id='probe'; host.style.cssText='position:fixed;left:0;top:0;z-index:9999'; document.getElementById('bd').appendChild(host);
  var list=ids?ids.map(function(i){ var r=document.querySelector('.st-m').getBoundingClientRect(); return [WORK.find(w=>w.id===i).cover,r.width,r.height]; })
    :Covers.live().filter(C=>document.getElementById('bd').contains(C.win)).map(C=>[C.id,C.win.offsetWidth,C.win.offsetHeight]);
  list.forEach(function(l){
    var id=l[0], w=Math.round(l[1]), h=Math.round(l[2]), k=id+' '+w+'x'+h, hits={}; if(done[k]||w<80||h<60) return; done[k]=1;
    host.style.width=w+'px'; host.style.height=h+'px';
    var box=document.createElement('div'); box.style.cssText='position:absolute;inset:0'; host.appendChild(box);
    var C=Covers.mount(box,id); C.win.style.cssText='position:absolute;inset:0'; Covers.hold(C.win,true);
    [.08,.22,.36,.5,.64,.78,.9].forEach(function(p){
      Covers.at(C.win,C.T*p); var once={};
      for(var top=0;top<h;top+=innerHeight*.9){ host.style.top=-top+'px'; clash(C.win).forEach(function(c){ if(!once[c[0]]){ once[c[0]]=1; (hits[c[0]]=hits[c[0]]||[]).push(c[1]); } }); }
    });
    host.style.top=0; Covers.drop(host); host.innerHTML='';
    Object.keys(hits).forEach(function(c){ if(hits[c].length>1) out.push([k,hits[c][0]]); });
  });
  host.remove(); st.remove(); return out; }"""
# the monitors a body has built itself, where they stand
OWN = """(i)=>{""" + CLASH + """
  var l=[...document.querySelectorAll('#bd .win')].filter(e=>!e._C&&e.offsetWidth>80&&e.offsetHeight>60), e=l[i]; if(!e) return null;
  e.scrollIntoView({block:'center',behavior:'instant'});
  return new Promise(function(ok){ setTimeout(function(){
    var st=document.createElement('style'); st.textContent='#bd .win *{pointer-events:auto!important}#bd .win .scr{content-visibility:visible!important}'; document.head.appendChild(st);
    var r=clash(e).map(function(c){ return [((e.querySelector('.bar b')||e).textContent).slice(0,24)+' '+e.offsetWidth+'x'+e.offsetHeight,c[1]]; }); st.remove(); ok(r); },260); }); }"""

# where is each project? Its own monitor, or a button that opens its story next to one
WHERE = """(ids)=>{ var got={}; ids.forEach(function(id){
    var w=document.querySelectorAll('#bd .c-'+id+',#bd [data-cover="'+id+'"],#bd [data-cover^="'+id+'-"]').length, s=document.querySelectorAll('#bd [data-story="'+id+'"]').length;
    got[id]=[w,s]; }); return got; }"""


def words(list_, where):
    for t, px, on, win, name, svg in list_:
        short = t if len(t) < 60 else t[:57] + '...'
        for rx, what in ((NEVER, 'must never be written'), (BUZZ, 'buzzword'), (PHONE, 'looks like a phone number')):
            m = rx.search(t)
            if m:
                fail('%s: "%s"' % (what, m.group(0)), '%s, in "%s"' % (where, short))
        if '—' in t or '―' in t:
            fail('em dash: "%s"' % short, where)
        if re.search(r'\w\s+[-–]\s+\w', t) and not re.search(r'\d\s+[-–]\s+\d', t):
            fail('a dash used as a pause: "%s"' % short, where)
        if on and not svg and not name.startswith('@'):
            if not win and px < 12:
                fail('letters of %gpx outside a monitor: .%s "%s"' % (px, name, short[:30]), where)
            if win and px < 10.45:
                note('letters of %gpx in a monitor: .%s' % (px, name), where)
            if where.endswith('phone') and not win and len(t) > 70 and px < 16:
                note('long phone text of %gpx: .%s "%s"' % (px, name, short[:30]), where)


def links(pg, sel, where):
    root = pg.query_selector(sel)
    for href, text, target, rel in root.evaluate(LINKS):
        name = '"%s" to %s' % (text, href or '(nothing)')
        if not href or href == '#' or href.startswith('javascript:'):
            fail('link that leads nowhere: ' + name, where)
        elif href.startswith('#'):
            if not pg.evaluate('(i)=>!!document.getElementById(i)', href[1:]):
                fail('anchor that does not exist: ' + name, where)
        elif href.startswith('mailto:'):
            if not re.match(r'mailto:[^@\s]+@[^@\s]+\.\w+(\?.*)?$', href):
                fail('broken mail link: ' + name, where)
        elif href.startswith('tel:'):
            fail('a phone number: ' + name, where)
        else:
            path = None
            if href.startswith(LIVE):
                path = os.path.join(os.path.dirname(HERE), unquote(urlparse(href[len(LIVE):]).path))
            elif not re.match(r'https?://', href):
                path = os.path.join(SITE, unquote(urlparse(href).path))
            if path is not None and not os.path.isfile(path) and not os.path.isfile(os.path.join(path, 'index.html')):
                fail('link to a file that does not exist: ' + name, where)
            if href.startswith('http:'):
                fail('link without https: ' + name, where)
            if target == '_blank' and 'noopener' not in rel:
                note('new window without rel="noopener": ' + name, where)


def ride(pg, H):
    """Down the page in steps, so that everything that waits to be seen is loaded and shown."""
    y, end = 0, 1
    while y < end:
        y += H * .9
        end = pg.evaluate('(y)=>{scrollTo(0,y);return document.documentElement.scrollHeight-innerHeight}', y)
        pg.wait_for_timeout(45)


def clash(list_, where):
    for monitor, what in list_:
        fail('text on text in a monitor: ' + what, '%s, %s' % (where, monitor))


# every button and link of a body: somewhere on its way through the screen a press on its middle has to reach it
PRESS = ((360, 682), (844, 390), (1024, 768), (1440, 900), (1920, 1000))
DEAD = """async ()=>{ var wait=ms=>new Promise(f=>setTimeout(f,ms)), sw=document.getElementById('sw'); if(sw) sw.style.display='none';
    var free=e=>{ if(!e.offsetWidth||e.disabled||getComputedStyle(e).visibility==='hidden') return false; for(var p=e;p&&p.id!=='bd';p=p.parentElement) if(p.inert||p.getAttribute('aria-hidden')==='true') return false; return true; };
    var left=new Map([...document.querySelectorAll('#bd a,#bd button')].filter(free).map(e=>[e,'']));
    for(var y=0;left.size;y+=innerHeight*.22){ scrollTo(0,y); await wait(110);
      for(var e of [...left.keys()]){ var r=e.getBoundingClientRect(), x=r.left+r.width/2, m=r.top+r.height/2; if(m<1||m>innerHeight-1) continue;
        var t=document.elementFromPoint(x,m); if(t&&(t===e||e.contains(t))) left.delete(e); else if(t) left.set(e,'.'+String(t.className||t.tagName).split(' ')[0]); }
      if(y>document.documentElement.scrollHeight-innerHeight) break; }
    if(sw) sw.style.display=''; return [...left].filter(l=>free(l[0])).map(l=>'"'+(l[0].getAttribute('aria-label')||l[0].textContent).trim().slice(0,44)+'", under '+l[1]); }"""


# a monitor that is on the page but whose picture has no height
EMPTY = """()=>[...document.querySelectorAll('#bd .win')].filter(e=>e.offsetWidth>60&&e.querySelector('.scr')&&e.querySelector('.scr').offsetHeight<60)
    .map(e=>((e.querySelector('.bar b')||{}).textContent||e.className)+' '+e.offsetWidth+'x'+e.querySelector('.scr').offsetHeight)"""


def check_body(b, port, x):
    for W, H in ((360, 682), (1440, 900)):
        size = 'phone' if is_phone(W, H) else 'laptop'
        log = []
        pg = opened(b, W, H, 1, log)
        pg.goto('http://127.0.0.1:%d/site/dev.html#%s1' % (port, x))
        pg.wait_for_timeout(500)
        if pg.evaluate('()=>Site.state.b') != x:
            fail('body %s does not open' % x, size)
            return
        for f in (1, 2):
            where = 'body %s, footer %d, %s' % (x, f, size)
            if f == 2:
                pg.evaluate('()=>Site.foot(2)')
            ride(pg, H) if f == 1 else pg.evaluate('()=>scrollTo(0,1e7)')
            pg.wait_for_timeout(300)
            words(pg.query_selector('#ft').evaluate(TEXT), 'footer %d, %s' % (f, size))
            links(pg, '#ft', 'footer %d' % f)
            for sel, n in (('#bd #work', 'work'), ('#bd #approach', 'approach'), ('#ft #contact', 'contact')):
                if pg.evaluate('(s)=>document.querySelectorAll(s).length', sel) != 1:
                    fail('#%s has to be there exactly once' % n, where)
            for i in pg.evaluate(IDS):
                fail('id used twice: ' + i, where)
        where = 'body %s, %s' % (x, size)
        words(pg.query_selector('#bd').evaluate(TEXT), where)
        links(pg, '#bd', where)
        if size == 'phone':
            for t in pg.evaluate(SMALL):
                note('touch target under 44px: ' + t, where)
        for i in pg.evaluate("()=>[...document.querySelectorAll('[data-cover]')].map(e=>e.dataset.cover).filter(i=>!Covers.D[i])"):
            fail('monitor that does not exist: ' + i, where)
        for i in pg.evaluate("()=>[...document.querySelectorAll('[data-story]')].map(e=>e.dataset.story).filter(i=>!WORK.some(w=>w.id===i))"):
            fail('story that does not exist: ' + i, where)
        for i, (win, story) in pg.evaluate(WHERE, PROJECTS).items():
            if not win and not story:
                fail('project missing: ' + i, where)
            elif not win:
                note('project without a monitor of its own name: ' + i, where)
        # all the sizes
        for w, h in [z for z in SIZES if is_phone(*z) == is_phone(W, H)]:
            pg.set_viewport_size({'width': w, 'height': h})
            pg.wait_for_timeout(330)
            at = 'body %s at %dx%d' % (x, w, h)
            over, who = pg.evaluate(WIDE, w)
            if over > 0:
                fail('scrolls sideways by %dpx' % over, '%s: %s' % (at, '; '.join(who)))
            elif who:
                note('text beyond the edge: ' + who[0], at)
            for i in pg.evaluate(EMPTY):
                fail('monitor with no room for its picture: ' + i, at)
            clash(pg.evaluate(COVERS, None), at)
            for i in pg.evaluate(DEAD) if (w, h) in PRESS else ():
                fail('cannot be pressed in its middle: ' + i, at)
            for i in range(20):
                own = pg.evaluate(OWN, i)
                if own is None:
                    break
                clash(own, at)
        for l in log:
            fail(l, where)
        pg.context.close()


# colours and opacity may still fade, places and sizes may not change
MOVING = """()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.target&&a.effect.target.closest('#rest,.st-box,#sw')
    &&a.effect.getKeyframes().some(k=>['transform','translate','scale','rotate','left','top','width','height','clipPath','offsetDistance','strokeDashoffset','backgroundPosition'].some(p=>p in k))).map(a=>{
    var e=a.effect.target; return (a.animationName||'script')+' on .'+(typeof e.className==='string'&&e.className||e.tagName).split(' ')[0]; })"""
HIDDEN = """()=>[...document.querySelectorAll('#bd h2,#bd h3,#bd p,#ft h2,#ft a')].filter(function(e){
    if(!e.offsetWidth||e.closest('.win')||e.closest('[aria-hidden=true]')||!e.textContent.trim()) return false;
    for(var p=e,o=1;p&&p.id!=='rest';p=p.parentElement) o*=+getComputedStyle(p).opacity;
    return o<.2; }).map(e=>(e.className||e.tagName)+' "'+e.textContent.trim().slice(0,30)+'"')"""


def check_calm(b, port, x):
    """The same body for somebody who has asked for no motion."""
    log = []
    pg = opened(b, 360, 682, 1, log, reduced_motion='reduce')
    pg.goto('http://127.0.0.1:%d/site/dev.html#%s1' % (port, x))
    pg.wait_for_timeout(500)
    moving, hidden = collections.Counter(), collections.Counter()
    y, end, stops = 0, 1, 0
    while y < end:
        y += 682 * 1.4
        end = pg.evaluate('(y)=>{scrollTo(0,y);return document.documentElement.scrollHeight-innerHeight}', y)
        pg.wait_for_timeout(160)
        moving.update(set(pg.evaluate(MOVING)))
        hidden.update(set(pg.evaluate(HIDDEN)))
        stops += 1
    where = 'body %s, reduced motion' % x
    for m, n in moving.items():
        if n > 1:                                        # once can be a last short step
            fail('still moving: ' + m, where)
    for h, n in hidden.items():
        if n == stops:                                   # never seen at any stop
            fail('stays hidden: ' + h, where)
    for l in log:
        fail(l, where)
    pg.context.close()


def check_stories(b, port):
    """The seven stories and the switcher are the same in every body: once is enough."""
    for W, H in ((360, 682), (1440, 900)):
        size, log = 'phone' if is_phone(W, H) else 'laptop', []
        pg = opened(b, W, H, 1, log)
        pg.goto('http://127.0.0.1:%d/site/dev.html' % port)
        pg.wait_for_timeout(400)
        have = pg.evaluate('()=>WORK.map(w=>w.id)')
        for i in PROJECTS:
            if i not in have:
                fail('project missing in data.js: ' + i, 'stories')
        for i in have:
            where = 'story of %s, %s' % (i, size)
            pg.evaluate('(i)=>Story.open(i)', i)
            pg.wait_for_timeout(160)
            words(pg.query_selector('.st-box').evaluate(TEXT), where)
            links(pg, '.st-box', where)
            if pg.evaluate("()=>{var e=document.querySelector('.st-pg');return e.scrollWidth-e.clientWidth}") > 0:
                fail('the story scrolls sideways', where)
            if size == 'phone':
                for t in pg.evaluate(SMALL.replace('#bd a,#bd button,#ft a,#ft button,#sw button,', '')):
                    note('touch target under 44px: ' + t, where)
        words(pg.query_selector('#sw').evaluate(TEXT), 'switcher, ' + size)
        for w, h in [z for z in SIZES if is_phone(*z) == is_phone(W, H)]:
            pg.set_viewport_size({'width': w, 'height': h})
            pg.wait_for_timeout(250)
            clash(pg.evaluate(COVERS, PROJECTS), 'story at %dx%d' % (w, h))
        for l in log:
            fail(l, 'stories, ' + size)
        pg.context.close()


def check_names():
    """The header has style rules of its own for the whole page. A class name of ours that it also uses would be dressed by both."""
    head = re.sub(r'/\*.*?\*/', '', '\n'.join(re.findall(r'<style[^>]*>(.*?)</style>', open(os.path.join(HERE, 'header', 'index.html'), encoding='utf-8').read(), re.S)), flags=re.S)
    theirs = set()
    for m in re.finditer(r'([^{}]+)\{', head):
        for s in m.group(1).split(','):
            *above, last = re.split(r'[\s>~+]+', s.strip())
            if not set(re.findall(r'[.#]([\w-]+)', ' '.join(above))) <= {'tall', 'nogl', 'ready', 'moving', 'playing', 'k-paper', 'k-garden', 'rest', 'in', 'done', 'open'}:
                continue                                                    # it needs a parent that only the header has
            if re.fullmatch(r'\.[\w-]+(::?[\w-]+(\([^)]*\))?)*', last) and '#' not in s:
                theirs.add(re.match(r'\.([\w-]+)', last).group(1))
    for f in sorted(glob.glob(os.path.join(HERE, 'src', '*.js'))):
        t = open(f, encoding='utf-8').read()
        ours = set(re.findall(r"classList\.\w+\(['\"]([\w-]+)", t))
        for m in re.finditer(r'''class=\\?["']([^"'<>]*)''', t):
            ours.update(re.findall(r'[A-Za-z_][\w-]*', m.group(1)))
        for c in sorted(ours & theirs - {'win', 'cv', 'rest', 'foot', 'st', 'gl'}):      # these are settled in base.css, or never meet
            fail('class name that the header uses too: .' + c, os.path.basename(f))


def check_sources():
    """Comments and hidden words count too: the source is public."""
    check_names()
    for f in sorted(glob.glob(os.path.join(HERE, 'src', '*'))):
        for n, line in enumerate(open(f, encoding='utf-8'), 1):
            m = NEVER.search(line) or PHONE.search(line)
            if m:
                fail('must never be written: "%s"' % m.group(0), 'src/%s, line %d' % (os.path.basename(f), n))


if __name__ == '__main__':
    t0 = time.time()
    srv, port = serve()
    check_sources()
    with sync_playwright() as p:
        b = launch(p)
        check_stories(b, port)
        print('stories, %.0f s' % (time.time() - t0))
        for x in bodies:
            t = time.time()
            check_body(b, port, x)
            check_calm(b, port, x)
            print('body %s, %.0f s' % (x, time.time() - t), flush=True)
        b.close()
    srv.shutdown()

    def show(d):
        for what, where in d.items():
            print('  ' + what)
            print('      ' + '\n      '.join(where[:3]) + ('\n      and %d more' % (len(where) - 3) if len(where) > 3 else ''))
    if notes:
        print('\nNOTES (%d), worth a look:' % len(notes))
        show(notes)
    if found:
        print('\nFAILED (%d):' % len(found))
        show(found)
        sys.exit(1)
    print('\nAll good.')
