# Uses the shell like a visitor: the menu, the version switcher, the story sheet.
#   python3 tools/ui.py [bodies, abcde] [phone|laptop|both] [folder for pictures]
# Every line is a promise; the ones that are broken are listed at the end and the exit code is 1.
import sys, os
from shot import *

bodies = sys.argv[1] if len(sys.argv) > 1 else 'abcde'
only = sys.argv[2] if len(sys.argv) > 2 else 'both'
pics = sys.argv[3] if len(sys.argv) > 3 else None
bad = []


def check(name, ok, more=''):
    if not ok:
        bad.append(name + (': ' + str(more) if more != '' else ''))
        print('  FAIL', name, more)


srv, port = serve()
with sync_playwright() as p:
    b = launch(p)
    for W, H in ((360, 682), (1440, 900)):
        ph = is_phone(W, H)
        if only not in ('both', 'phone' if ph else 'laptop'):
            continue
        c = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2 if ph else 1, is_mobile=ph, has_touch=ph)
        pg = c.new_page()
        pg.on('pageerror', lambda e: check('no script errors', False, str(e)[:200]))
        pg.on('console', lambda m: check('no console errors', False, m.text[:200] + ' ' + str(m.location.get('url'))) if m.type == 'error' and 'favicon' not in str(m.location.get('url')) else None)
        ev = pg.evaluate
        size = 'phone' if ph else 'laptop'
        snap = lambda n: pg.screenshot(path=os.path.join(pics, f'{size}-{n}.jpg'), type='jpeg', quality=88) if pics else None
        rest = lambda: (pg.wait_for_function("()=>{var y=scrollY,s=window.__s||{y:-1,n:0};s.n=y===s.y?s.n+1:0;s.y=y;window.__s=s;return s.n>24}", timeout=15000), ev("()=>{delete window.__s}"))
        press = (lambda s: pg.tap(s)) if ph else (lambda s: pg.click(s))

        pg.goto(f'http://127.0.0.1:{port}/site/dev.html#{bodies[-1]}2')
        pg.wait_for_timeout(900)
        check(f'{size} link #{bodies[-1]}2', ev("()=>Site.state.b+Site.state.f") == bodies[-1] + '2')
        ev("(h)=>{location.hash=h}", bodies[0] + '1')
        pg.wait_for_timeout(500)
        check(f'{size} changing the link by hand', ev("()=>Site.state.b+Site.state.f+location.hash") == bodies[0] + '1#' + bodies[0] + '1', ev("()=>Site.state.b+Site.state.f+location.hash"))

        # ---- a body starts where "See the work" goes, whether it was chosen in the list, with the arrows or by a link.
        # The header is not here, so a piece of empty page stands in for it: without it everything would stop at 0
        ev("()=>{var d=document.createElement('div');d.id='above';d.style.height='1600px';document.getElementById('rest').before(d);dispatchEvent(new Event('resize'))}")
        pg.wait_for_timeout(300)
        for x in bodies:
            other = 'b' if x == 'a' else 'a'
            at = {}
            for way, js in (('list', "(x)=>document.querySelector('.sw-m [data-b='+x+']').click()"), ('link', "(x)=>{location.hash=x+'1'}"), ('See the work', "(x)=>{Site.body(x);scrollTo(0,0);Site.go('work')}")):
                ev("(o)=>{Site.body(o,true);scrollTo(0,innerHeight*4)}", other)
                pg.wait_for_timeout(120)
                ev(js, x)
                pg.wait_for_timeout(200)
                rest()
                at[way] = ev('()=>scrollY')
            check(f'{size} {x} starts where See the work goes', max(at.values()) - min(at.values()) < 2 and min(at.values()) > 100, at)
        ev("()=>{document.getElementById('above').remove();dispatchEvent(new Event('resize'))}")

        # ---- the menu, in every body with both footers
        for x in bodies:
            for f in (1, 2):
                ev("([x,f])=>{Site.body(x,true);Site.foot(f)}", [x, f])
                pg.wait_for_timeout(250)
                for word, sel in (('Work', '#work'), ('Approach', '#approach'), ('Contact', '#contact'), ('Connect', '#contact')):
                    if ph and word != 'Connect':
                        ev("(i)=>Site.go(i)", sel[1:])               # there is no room for the words on a phone; "See the work" uses the same way
                    else:
                        pg.click(f'#top .links span:text-is("{word}")' if word != 'Connect' else '#top .cta')
                    rest()
                    r = ev("""(s)=>{var e=document.querySelector(s); if(!e) return null; var r=e.getBoundingClientRect(), end=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
                        return {d:scrollY<2?0:Math.round(r.top-(e.dataset.off==null?90:+e.dataset.off)), end:end, foot:document.querySelector('#ft').contains(e)}}""", sel)
                    ok = r and (r['end'] if r['foot'] else abs(r['d']) < 4 or r['end'])
                    check(f'{size} {x}{f} {word} goes to the right place', ok, r)
                    if ph and word == 'Contact':
                        break

        # ---- the switcher
        ev("(x)=>{Site.body(x,true);Site.foot(1)}", bodies[0])
        pg.wait_for_timeout(500)
        full = lambda: ev("()=>document.getElementById('sw').className")
        ev("()=>{scrollTo(0,0)}")
        pg.wait_for_timeout(200)
        for i in range(12):
            ev("()=>scrollBy(0,90)")
            pg.wait_for_timeout(110)
        check(f'{size} switcher folds while scrolling down', 'full' not in full() and 'on' in full().split(), full())
        snap('folded')
        for i in range(8):
            ev("()=>scrollBy(0,-70)")
            pg.wait_for_timeout(60)
        check(f'{size} switcher comes back while scrolling up', 'full' in full(), full())
        for i in range(12):
            ev("()=>scrollBy(0,90)")
            pg.wait_for_timeout(110)
        press('#swc')
        pg.wait_for_timeout(500)
        check(f'{size} switcher opens when touched', 'full' in full(), full())
        snap('unfolded')
        r = ev("()=>[...document.querySelectorAll('#sw button')].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility==='visible').map(e=>[e.id||e.textContent,Math.round(e.offsetWidth),Math.round(e.offsetHeight)]).filter(x=>x[1]<44||x[2]<44)")
        check(f'{size} switcher targets are 44px', not r, r)
        y = ev('()=>scrollY')
        press('.sw-k [data-f="2"]')
        pg.wait_for_timeout(400)
        check(f'{size} another footer keeps the place', ev('()=>Site.state.f') == 2 and abs(ev('()=>scrollY') - y) < 4, [y, ev('()=>scrollY')])
        press('#swn')                                               # "Footer 2 ... Tap to see it"
        rest()
        check(f'{size} the note leads to the footer', ev("()=>scrollY+innerHeight>=document.documentElement.scrollHeight-3"))
        pg.wait_for_timeout(900)
        k = ev("()=>{var r=document.getElementById('ft').getBoundingClientRect();return -r.top/(r.height-innerHeight)}")
        ev("()=>Site.foot(1)")
        pg.wait_for_timeout(300)
        k2 = ev("()=>{var r=document.getElementById('ft').getBoundingClientRect();return -r.top/(r.height-innerHeight)}")
        check(f'{size} changing the footer inside the footer keeps the place', abs(k - k2) < .03, [k, k2])
        for f in (1, 2):
            ev("(f)=>{Site.foot(f);scrollTo(0,1e6)}", f)
            if not ph:
                pg.mouse.move(W / 2, H / 3)                             # as long as the mouse is on the bar it stays where it is
            pg.wait_for_timeout(5200)
            over = ev("""()=>{var s=document.querySelector('#sw.full .sw-p')||document.querySelector('.sw-c'), a=s.getBoundingClientRect();
                return [...document.querySelectorAll('#ft a,#ft button')].filter(e=>{var r=e.getBoundingClientRect();return r.right>a.left&&r.left<a.right&&r.bottom>a.top&&r.top<a.bottom}).map(e=>e.textContent)}""")
            check(f'{size} switcher does not lie on the links of footer {f}', not over, over)
            snap(f'footer{f}')
        press('#swc')
        pg.wait_for_timeout(300)
        press('#swn')
        pg.wait_for_timeout(500)
        snap('list')
        check(f'{size} the list opens', 'open' in full(), full())
        r = ev("()=>{var r=document.querySelector('.sw-m').getBoundingClientRect();return [r.left,r.top,innerWidth-r.right,innerHeight-r.bottom].map(Math.round)}")
        check(f'{size} the whole list is on the screen', min(r) >= 0, r)
        pg.keyboard.press('Escape')
        check(f'{size} Escape closes the list', 'open' not in full(), full())
        press('#swn')
        pg.wait_for_timeout(300)
        press(f'.sw-m [data-b="{bodies[-1]}"]')
        pg.wait_for_timeout(600)
        check(f'{size} the list changes the body', ev("()=>Site.state.b") == bodies[-1], ev("()=>Site.state.b"))

        # ---- the story sheet
        ev("(x)=>Site.body(x,true)", bodies[0])
        pg.wait_for_timeout(500)
        # a button that can be pressed. In a list that opens they are all hidden at first, and a hidden button can't take the focus back: open its row then
        ev("""()=>{var l=[...document.querySelectorAll('#bd [data-story]')].filter(e=>e.offsetWidth), e=l.find(e=>getComputedStyle(e).visibility==='visible');
            if(!e){ e=l[0]; for(var p=e;p&&!e.__h;p=p.parentElement) if(p.id) e.__h=document.querySelector('[aria-controls="'+p.id+'"]'); if(e.__h) e.__h.click(); }
            window.__t0=e}""")
        pg.wait_for_timeout(1100)
        check(f'{size} there is a button for the story', ev("()=>getComputedStyle(window.__t0).visibility==='visible'"))
        ev("()=>window.__t0.scrollIntoView({block:'center'})")
        pg.wait_for_timeout(700)
        y = ev('()=>scrollY')
        ev("()=>{window.__t0.focus({preventScroll:true});window.__t0.click()}")
        pg.wait_for_timeout(1300)
        check(f'{size} the story opens', ev("()=>Story.isOpen()&&!!document.querySelector('.st-box.in .st-h .win')"))
        snap('story')
        for i in range(12):
            pg.keyboard.press('Tab')
            if not ev("()=>document.querySelector('.st-box').contains(document.activeElement)"):
                check(f'{size} Tab stays in the story', False)
                break
        ev("()=>{document.querySelector('.st-pg').scrollTop=1e6}")
        pg.wait_for_timeout(500)
        snap('story-end')
        pg.mouse.move(W / 2, H / 2)
        pg.mouse.wheel(0, 600)
        pg.wait_for_timeout(200)
        check(f'{size} the page stands still under the story', ev('()=>scrollY') == y, [y, ev('()=>scrollY')])
        t = ev("()=>document.getElementById('st-title').textContent")
        press('.st-nx')
        pg.wait_for_timeout(900)
        check(f'{size} the next story follows', ev("()=>document.getElementById('st-title').textContent") != t and ev("()=>document.querySelector('.st-pg').scrollTop") == 0)
        ev("()=>{document.querySelector('.st-pg').scrollTop=1e6}")
        pg.go_back()
        pg.wait_for_timeout(900)
        check(f'{size} the back button closes the story', not ev("()=>Story.isOpen()") and ev("()=>document.querySelector('.st-box').hidden"))
        check(f'{size} the page is where it was', ev('()=>scrollY') == y, [y, ev('()=>scrollY')])
        check(f'{size} the focus is back on the button', ev("()=>document.activeElement===window.__t0"))
        # opened again from a place a little away from where the button was, after the last story was read to its end
        ev("()=>scrollBy(0,-150)")
        pg.wait_for_timeout(900)
        y = ev('()=>scrollY')
        ev("()=>window.__t0.click()")
        pg.wait_for_timeout(700)
        check(f'{size} a story opens at its beginning', ev("()=>document.querySelector('.st-pg').scrollTop") == 0)
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(900)
        check(f'{size} Escape closes the story', not ev("()=>Story.isOpen()") and ev("()=>document.documentElement.style.overflow===''&&!(history.state&&history.state.story)"))
        check(f'{size} Escape leaves the page where it was', ev('()=>scrollY') == y, [y, ev('()=>scrollY')])
        check(f'{size} nothing of the story is left playing', ev("()=>Covers.live().filter(C=>!document.getElementById('bd').contains(C.win)).length") == 0)
        c.close()
        print(size, 'done')
    b.close()
srv.shutdown()
print('all promises kept' if not bad else '%d broken' % len(bad))
sys.exit(1 if bad else 0)
