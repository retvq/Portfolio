# How full is the page at any moment?   python3 tools/calm.py [bodies, all] [phone|laptop|both]
#
# Scrolls through a body in quarter screens and looks at what is in sight at each stop, below the top bar:
#   words    words you could read, outside the monitors
#   things   separate things that ask to be looked at: blocks of text, buttons, monitors
#   filled   how much of the screen is covered by words, monitors, painted panels and other boxes, in per cent
#            (a sky that is the whole background is not counted, what lies on it is)
# Prints the usual stop (the middle one) and the fullest one, and how long the body is in screens.
# LIMITS are what a calm body keeps to. The five bodies of the first round were not made for them.
import sys, statistics
from shot import *

bodies = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] != 'all' else None
kinds = sys.argv[2] if len(sys.argv) > 2 else 'both'
LIMITS = {'words': (24, 42), 'things': (4, 7), 'filled': (45, 70)}

LOOK = r"""()=>{
  var W=innerWidth, H=innerHeight, T=W<760?60:78, G=12, cols=Math.ceil(W/G), rows=Math.ceil((H-T)/G), grid=new Uint8Array(cols*rows), words=0, blocks=new Set(), bd=document.getElementById('bd');
  function solid(e){ var o=1; while(e&&e!==document.body){ var s=getComputedStyle(e); if(s.visibility==='hidden'||s.display==='none') return 0; o*=+s.opacity; e=e.parentElement; } return o; }
  function clip(e,r){ var a={l:Math.max(0,r.left),t:Math.max(T,r.top),r:Math.min(W,r.right),b:Math.min(H,r.bottom)}; e=e.parentElement;
    while(e&&e!==bd){ var s=getComputedStyle(e); if(s.overflow!=='visible'){ var q=e.getBoundingClientRect(); a.l=Math.max(a.l,q.left); a.t=Math.max(a.t,q.top); a.r=Math.min(a.r,q.right); a.b=Math.min(a.b,q.bottom); } e=e.parentElement; } return a; }
  function put(a){ for(var y=Math.floor((a.t-T)/G);y<Math.ceil((a.b-T)/G)&&y<rows;y++) for(var x=Math.floor(a.l/G);x<Math.ceil(a.r/G)&&x<cols;x++) grid[y*cols+x]=1; }
  function top(e,x,y){ var t=document.elementsFromPoint(x,y).filter(function(o){ return !o.closest('#sw'); })[0]; return !t||t===e||e.contains(t)||t.contains(e); }
  var w=document.createTreeWalker(bd,NodeFilter.SHOW_TEXT), n;
  while(n=w.nextNode()){
    var t=n.nodeValue.trim(), e=n.parentElement; if(!t||e.closest('.win')) continue;
    var g=document.createRange(); g.selectNodeContents(n); var rs=[].slice.call(g.getClientRects()), all=0, vis=0, o=null;
    rs.forEach(function(r){ var k=r.width*r.height; all+=k; var a=clip(e,r); if(a.r-a.l<4||a.b-a.t<r.height*.5) return; if(o===null) o=solid(e); if(o<.25) return;
      if(getComputedStyle(e).pointerEvents!=='none'&&!top(e,(a.l+a.r)/2,(a.t+a.b)/2)) return; vis+=(a.r-a.l)*(a.b-a.t); put(a); });
    if(vis){ words+=Math.max(1,Math.round(t.split(/\s+/).length*Math.min(1,vis/all))); var b=e; while(b.parentElement&&b.parentElement!==bd&&/^inline/.test(getComputedStyle(b).display)&&!b.matches('a,button')) b=b.parentElement; blocks.add(b); }
  }
  bd.querySelectorAll('*').forEach(function(e){
    if(e.closest('.win')&&!e.classList.contains('win')) return; if(e.closest('.sky')&&!e.classList.contains('sky')) return;
    var s=getComputedStyle(e), svg=e.ownerSVGElement&&/^(path|circle|rect|line|ellipse|polygon|polyline)$/.test(e.tagName), box=e.matches('.win,.sky,img,canvas')||s.backgroundImage!=='none'||(s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='rgb(234, 241, 248)'&&!/, 0\.[01]\d*\)$/.test(s.backgroundColor));
    if(!box&&!svg) return; var r=e.getBoundingClientRect(); if(r.bottom<=T||r.top>=H||r.width<3||r.height<3) return; if(solid(e)<.25) return;
    var a=clip(e,r); if(a.r<=a.l||a.b<=a.t) return;
    if(!e.matches('.win')&&(a.r-a.l)*(a.b-a.t)>W*(H-T)*.9) return;
    if(svg){ if((a.r-a.l)*(a.b-a.t)<W*H*.04) put(a); return; }
    put(a); if(e.classList.contains('win')&&(a.b-a.t)>40) blocks.add(e);
  });
  bd.querySelectorAll('a,button,input').forEach(function(e){ if(e.closest('.win')) return; var r=e.getBoundingClientRect(); if(r.bottom<=T||r.top>=H||!r.width||solid(e)<.25) return; if(!e.textContent.trim()) blocks.add(e); });
  var f=0; for(var i=0;i<grid.length;i++) f+=grid[i];
  return {words:words,things:blocks.size,filled:Math.round(100*f/grid.length)}; }"""

srv, port = serve()
over = 0
with sync_playwright() as p:
    b = launch(p)
    for kind, W, H in (('phone', 390, 844), ('laptop', 1440, 900)):
        if kinds not in ('both', kind):
            continue
        ids = bodies or BODIES
        for x in ids:
            pg = opened(b, W, H, 1, [])
            pg.goto('http://127.0.0.1:%d/site/dev.html#%s2' % (port, x))
            pg.wait_for_timeout(1200)
            end = pg.evaluate("()=>document.getElementById('bd').getBoundingClientRect().bottom+scrollY-innerHeight")
            seen, y = [], 0
            while y <= end:
                pg.evaluate('(y)=>scrollTo(0,y)', y)
                pg.wait_for_timeout(420)
                seen.append((pg.evaluate(LOOK), round(y / H, 2)))
                y += H / 4
            line, bad = [], []
            for k, (mid, most) in LIMITS.items():
                v = [s[k] for s, _ in seen]
                m, t = statistics.median(v), max(v)
                line.append('%s %3d usual, %3d at most (screen %.2f)' % (k, m, t, seen[v.index(t)][1]))
                bad += [k] * (m > mid or t > most)
            empty = [at for s, at in seen if s['words'] < 1 and s['things'] < 1]
            gap = [a for a, z in zip(empty, empty[1:]) if z - a < .3]
            if gap:
                bad.append('nothing at all to see around screen ' + ', '.join(map(str, gap)))
            print('%-6s %s  %4.1f screens | %s | %s' % (kind, x, end / H + 1, ' | '.join(line), 'calm' if not bad else 'OVER: ' + ', '.join(bad)), flush=True)
            over += bool(bad)
            pg.context.close()
    b.close()
srv.shutdown()
sys.exit(1 if over else 0)
