#!/usr/bin/env python3
# Body d: opens every model in every state a visitor can reach, at many window sizes, and reports everything that is
# cut off by its monitor, lies on or under something else, or does not fit its own box.
#   models.py [--page index.html|dev.html] [--motion] [--engine chromium|webkit|firefox] [--show] [1366x650 360x682 ...]
# Without sizes: all laptop and phone sizes. Prints one line per hit and ends with the number of hits.
import functools, http.server, os, sys, threading, time
from playwright.sync_api import sync_playwright

SITE = os.environ.get('SITE') or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'site')
args = sys.argv[1:]
def opt(name, default):
    return args[args.index(name) + 1] if name in args else default
PAGE, ENGINE, MOTION = opt('--page', 'dev.html'), opt('--engine', 'chromium'), '--motion' in args
sizes = [tuple(map(int, a.split('x'))) for a in args if a[0].isdigit()]
if not sizes:
    sizes = [(w, h) for w in (1024, 1280, 1366, 1440, 1536, 1920) for h in (600, 650, 680, 700, 730, 768, 789, 900, 1000)]
    sizes += [(320, 568), (360, 682), (390, 844), (430, 932), (667, 375), (844, 390), (768, 1024)]

MEASURE = r'''
window.look=function(q){
  var sec=document.querySelector(q), st=sec.querySelector('.br-st'), S=st.getBoundingClientRect(), hits=[], I=[];
  function shown(e){ for(var x=e;x&&x!==sec;x=x.parentElement){ var c=getComputedStyle(x); if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05) return false; } return true; }
  function add(kind,name,e,r){ if(r.width>1&&r.height>1) I.push({k:kind,n:name,e:e,l:r.left,r:r.right,t:r.top,b:r.bottom}); }
  // every piece of text, by the ink of its lines and not by the box around them
  var w=document.createTreeWalker(sec.querySelector('.br-win'),NodeFilter.SHOW_TEXT), t;
  while(t=w.nextNode()){ if(!t.nodeValue.trim()||!shown(t.parentElement)) continue; var g=document.createRange(); g.selectNodeContents(t);
    var c=[].slice.call(g.getClientRects()), fs=parseFloat(getComputedStyle(t.parentElement).fontSize);
    c.forEach(function(r){ var m=(r.top+r.bottom)/2; add('text','"'+t.nodeValue.trim().slice(0,26)+'"',t.parentElement,{left:r.left,right:r.right,top:m-fs*.38,bottom:m+fs*.38,width:r.width,height:fs*.76}); }); }
  // and everything that can be touched or that carries a meaning
  [].forEach.call(sec.querySelectorAll('button,.br-wi-a,.br-wi-b,.br-do-r,.br-do-c i,.br-do-w,.br-ch-m,.br-ch-b,.br-bu-l u,.br-bu-e u,.br-fl-k,.br-fl-r,.br-fl-p li,.br-do-d tr'),function(e){
    if(!shown(e)||e.closest('.br-f')) return; add(e.tagName==='BUTTON'?'button':'box',(e.className&&e.className.baseVal==null?'.'+e.className.split(' ')[0]:e.tagName)+' "'+e.textContent.slice(0,18)+'"',e,e.getBoundingClientRect()); });
  [].forEach.call(sec.querySelectorAll('.br-wi-l .br-pl'),function(e){ var a=e.querySelector('.pa .bd').getBoundingClientRect(), b=e.querySelector('.pb .bd').getBoundingClientRect(); add('plug','plug '+(+e.closest('.br-wi-l').dataset.i+1),e,{left:a.left,right:b.right,top:Math.min(a.top,b.top),bottom:Math.max(a.bottom,b.bottom),width:b.right-a.left,height:b.height}); });
  var bar=sec.querySelector('.bar').getBoundingClientRect(), sayb=sec.querySelector('.br-say').getBoundingClientRect(), win=sec.querySelector('.br-win').getBoundingClientRect(), board=sec.querySelector('.br-ch-b');
  board=board&&!board.hidden&&board.getBoundingClientRect();
  function out(i,R,what,by){ by=by||1.5; var d=Math.max(R.left-i.l,i.r-R.right,R.top-i.t,i.b-R.bottom); if(d>by) hits.push(i.n+' '+what+' '+d.toFixed(0)+'px'); }
  I.forEach(function(i){
    if(i.e.closest('.br-say')) return out(i,sayb,'does not fit the message line');
    if(i.e.closest('.bar')) return out(i,bar,'does not fit the title bar');
    if(i.e.closest('.br-do-w')) return;
    out(i,S,i.b>S.bottom+1.5?'lies under the message line':i.t<S.top-1.5?'lies under the title bar':'is cut off by the monitor');
    if(board&&i.e.closest('.br-ch-n')) out(i,board,'is cut off by the chart');
    var own=i.k==='text'&&i.e.closest('button,.br-wi-a,.br-wi-b,.br-do-r'); if(own) out(i,own.getBoundingClientRect(),'sticks out of its box');
  });
  var CELL='.br-fl-r,.br-fl-p li,.br-do-d tr,.br-ch-b';
  for(var a=0;a<I.length;a++) for(var b=a+1;b<I.length;b++){ var x=I[a], y=I[b]; if(x.e===y.e||x.e.contains(y.e)||y.e.contains(x.e)) continue;
    if(x.e.matches('.br-do-w')||y.e.matches('.br-do-w')||x.e.closest('.br-do-w')||y.e.closest('.br-do-w')) continue;   // its own check below
    var dx=Math.min(x.r,y.r)-Math.max(x.l,y.l), dy=Math.min(x.b,y.b)-Math.max(x.t,y.t); if(dx>1.5&&dy>1.5) hits.push(x.n+' overlaps '+y.n+' by '+dx.toFixed(0)+'x'+dy.toFixed(0)); }
  var wall=sec.querySelector('.br-do-w'); if(wall){ var W=wall.getBoundingClientRect(), M=sec.querySelector('.br-m').getBoundingClientRect(); if(Math.min(W.right,win.right)-Math.max(W.left,win.left)>1&&Math.min(W.bottom,win.bottom)-Math.max(W.top,win.top)>1) hits.push('the switch covers the monitor'); out({n:'the switch',l:W.left,r:W.right,t:W.top,b:W.bottom},M,'is cut off by the sky'); }
  if(innerWidth>860&&innerWidth>innerHeight){ var free=innerHeight-78; if(win.height>free) hits.push('the monitor ('+win.height.toFixed(0)+'px) is taller than the free window ('+free+'px)'); }
  return hits;
};
// the two that cannot break: the words under the pictures
window.look2=function(id){
  var a=document.querySelector('.br-ha-'+id), A=a.getBoundingClientRect(), hits=[], I=[].map.call(a.querySelectorAll('.br-ha-c,h3,.br-ha-t,.br-ha-b button'),function(e){ var g=document.createRange(); g.selectNodeContents(e); return [e.className||e.tagName,e.matches('button,.br-ha-c')?e.getBoundingClientRect():g.getBoundingClientRect()]; });
  I.forEach(function(i,n){ if(i[1].left<A.left-1||i[1].right>A.right+1||i[1].bottom>A.bottom+1) hits.push(i[0]+' is cut off'); I.slice(n+1).forEach(function(j){ if(Math.min(i[1].right,j[1].right)-Math.max(i[1].left,j[1].left)>2&&Math.min(i[1].bottom,j[1].bottom)-Math.max(i[1].top,j[1].top)>(i[0]==='H3'||j[0]==='H3'?14:2)) hits.push(i[0]+' overlaps '+j[0]); }); });
  return hits;
};
window.tour=async function(ms){
  window.__test=true; var o=[], n=0;
  function $(q){ return document.querySelector(q); } function A(q){ return [].slice.call(document.querySelectorAll(q)); }
  function rest(k){ return new Promise(function(ok){ setTimeout(function(){ requestAnimationFrame(function(){ requestAnimationFrame(ok); }); },k||ms); }); }
  async function see(q,state,k){ await rest(k); n++; look(q).forEach(function(h){ o.push(q.slice(3)+' | '+state+' | '+h); }); }
  async function at(q){ $(q+' .br-win').scrollIntoView({block:'center',behavior:'instant'}); await rest(ms*3+60); }
  $('.br-re-z').click();
  await at('.q-wires'); await see('.q-wires','untouched'); var W=A('.q-wires .br-wi-l button'), i;
  for(i=0;i<4;i++){ W[i].click(); await see('.q-wires','plug '+(i+1)+' out alone',ms*3); W[i].click(); await rest(); }
  for(i=0;i<4;i++){ W[i].click(); await see('.q-wires',(i+1)+' plugs out',ms*3); }
  for(i=0;i<4;i++){ W[i].click(); await see('.q-wires',(i+1)+' plugs back',ms*3); }
  await at('.q-busy'); await see('.q-busy','untouched');
  for(i=0;i<4;i++){ A('.q-busy [data-k]')[i].click(); await see('.q-busy','key '+(i+1)); }
  var F=$('.q-busy .br-bu-f'); F.click(); await see('.q-busy','fake clicker on',560); F.click(); await see('.q-busy','fake clicker off');
  for(i=0;i<44;i++) A('.q-busy [data-k]')[i%4].click(); await see('.q-busy','48 keys'); for(i=0;i<100;i++) A('.q-busy [data-k]')[i%4].click(); await see('.q-busy','148 keys');
  A('.q-busy .br-bu-l b').forEach(function(b){ b.textContent='1,284'; }); A('.q-busy .br-bu-e span').forEach(function(s,i){ if(!i) s.textContent='Script clicked 1,284 times'; }); await see('.q-busy','after a very long visit');
  await at('.q-flat'); await see('.q-flat','untouched');
  for(var b of A('.q-flat .br-fl-r button')){ b.click(); await see('.q-flat',b.getAttribute('aria-label'),1); }
  await at('.q-rag'); await see('.q-rag','untouched');
  for(var s=0;s<2;s++){ for(i=0;i<3;i++){ A('.q-rag .br-do-q button')[i].click(); await see('.q-rag','question '+(i+1)+(s?', model off':', model on')); } $('.q-rag .br-do-s').click(); await see('.q-rag',s?'model back on':'model just switched off'); }
  await at('.q-draw'); await see('.q-draw','untouched');
  for(var p=0;p<3;p++) for(var v=0;v<3;v++){ var at_='request '+(p+1)+', chart '+(v+1); A('.br-ch-q button')[p].click(); await see('.q-draw','request '+(p+1),ms*2);
    $('.br-ch-v [data-v="'+v+'"]').click(); await see('.q-draw',at_,ms*3); $('.br-ch-add').click(); await see('.q-draw',at_+', 100 more',ms*4); $('.br-ch-add').click(); await see('.q-draw',at_+', 200 more',ms*4); 
    if(!p){ for(i=0;i<9;i++) $('.br-ch-add').click(); await see('.q-draw',at_+', the wall',ms*4); }
    $('.br-ch-bk').click(); await see('.q-draw',at_+', back',ms*3); }
  for(var id of ['devhack','sih']){ look2(id).forEach(function(h){ o.push(id+' | untouched | '+h); }); $('.br-ha-'+id+' .br-ha-x').click(); await rest(); look2(id).forEach(function(h){ o.push(id+' | tried | '+h); }); n+=2; }
  $('.br-re-z').click(); return [n,o];
};
'''

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), type('H', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None, '__init__': functools.partialmethod(http.server.SimpleHTTPRequestHandler.__init__, directory=SITE)}))
threading.Thread(target=srv.serve_forever, daemon=True).start()
total = states = 0
with sync_playwright() as p:
    kw = {'executable_path': '/opt/pw-browsers/chromium'} if ENGINE == 'chromium' and os.path.isfile('/opt/pw-browsers/chromium') else {}
    b = getattr(p, ENGINE).launch(**kw)
    pg = b.new_context(viewport=dict(width=sizes[0][0], height=sizes[0][1]), reduced_motion='no-preference' if MOTION else 'reduce').new_page()
    pg.on('pageerror', lambda e: print('PAGE ERROR', e, flush=True))
    pg.goto('http://127.0.0.1:%d/%s#d1' % (srv.server_port, PAGE)); pg.wait_for_selector('.q-draw .br-ch-v button', state='attached', timeout=40000)
    pg.evaluate('()=>document.fonts.ready'); pg.evaluate(MEASURE)
    if PAGE == 'index.html': pg.wait_for_function("()=>!document.querySelector('#curtain,.curtain')||getComputedStyle(document.querySelector('#curtain,.curtain')).visibility==='hidden'||getComputedStyle(document.querySelector('#curtain,.curtain')).display==='none'", timeout=30000)
    for w, h in sizes:
        pg.set_viewport_size(dict(width=w, height=h)); pg.wait_for_timeout(250 if not MOTION else 700)
        n, o = pg.evaluate('(ms)=>tour(ms)', 260 if MOTION else 12); states += n; total += len(o); seen = {}
        for l in o:
            m, s, what = l.split(' | ', 2); seen.setdefault((m, what), []).append(s)
        print('%dx%d: %d states, %d hits' % (w, h, n, len(o)), flush=True)
        for (m, what), s in seen.items(): print('    %-6s %s   [%s%s]' % (m, what, s[0], ', and %d more' % (len(s) - 1) if len(s) > 1 else ''))
    b.close()
print('%d hits in %d states at %d sizes' % (total, states, len(sizes)))
srv.shutdown(); sys.exit(1 if total else 0)
