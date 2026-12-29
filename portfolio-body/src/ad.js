// Version ad: one man in a strip at the bottom of the screen. Your scrolling sets his pace, every part has its own way of resting.
//   AD.part(10,{name:'who',id:'work',html:function(){},rest:async function(g,k){ if(!await g.play('fold')) return; },init:,size:})
//   k in rest: k.x his place, k.n how often he rested here, k.el, k.one(sel), k.up(sel) he looks up at that thing
window.AD=(function(){
  var parts={};
  function part(n,p){ parts[p.name]=p; p.floor=function(){ return 1e7; }; Hood.part('ad',n,p); }      // the floor is out of reach, so hood.js never makes a second man
  function win(id,sky,n,set){ return '<div class="ad-win">'+Site.sky(sky,n||1)+'<div class="ad-mon" data-cover="'+id+(set||'-calm')+'"></div></div>'; }
  function open(id,t){ return '<button class="ad-open" data-story="'+id+'">'+(t||'Read the story')+'</button>'; }
  function init(root){
    var st=root.querySelector('.ad-strip'), g=null, dead=false, raf=0, tm=0, last=0, y0=scrollY, v=0, peak=0, still=0, idle=0, mode='out', x=0, dir=1, cur=null, seen={}, run=0, top=0;      // top: the fastest you were on this stretch
    function h(){ return innerWidth<760?132:168; }
    function fy(){ return st.clientHeight-20; }
    function els(){ return [].slice.call(root.querySelectorAll('[data-part]')); }
    function inside(){ var e=els(); if(!e.length) return false; return e[0].getBoundingClientRect().top<innerHeight*.62&&e[e.length-1].getBoundingClientRect().bottom>innerHeight*.86; }
    function here(){ var b=null, m=1e9; els().forEach(function(e){ var r=e.getBoundingClientRect(), c=(innerHeight-190)*.5, d=r.top>c?r.top-c:r.bottom<c?c-r.bottom:0; if(d<m){ m=d; b=e; } }); return b; }
    function home(){ return innerWidth*(dir>0?.68:.32); }
    function clear(){ g.reach(null); g.upper(null); g.look(null); }
    async function settle(){      // he stops, then rests the way this part asks for
      var r=++run, e=here(), p=parts[e.dataset.part], n=seen[p.name]=(seen[p.name]||0)+1; mode='rest'; cur=p.name; idle=0; top=0;
      var k={el:e,n:n-1,down:function(q){ low=q; mode='sleep'; },x:g.x,W:function(){ return innerWidth; },one:function(s){ return e.querySelector(s); },up:function(s){ var a=(e.querySelector(s)||e).getBoundingClientRect(), b=st.getBoundingClientRect(); g.look(a.left+a.width/2-b.left,a.top+a.height/2-b.top); }};
      g.undrive(); if(p.rest) await p.rest(g,k); else await g.face('you'); return r===run;
    }
    async function late(){      // you were faster than he is: he runs in, bends over, holds up one hand
      var r=++run; mode='late'; clear(); g.undrive(); x=home();
      if(Math.abs(g.x-x)>innerWidth*.12&&!await g.walk(x,{style:'sprint',speed:.75})) return;
      if(!await g.face(dir>0?35:-35,260)) return;
      top=0; g.look(null); g.play('rail',{fade:.38}); if(!await g.wait(1700)) return;
      g.look('you'); g.play('idle',{fade:.5}); if(!await g.wait(300)) return;
      g.upper('wave',{from:.6,rate:.02,fade:.36}); if(!await g.wait(1350)) return;
      g.upper(null); if(!await g.wait(500)) return; if(r===run) settle();
    }
    var low=1;      // how far up he is: 1 standing, 0 flat on his back
    async function sleep(){      // half a minute without you: he lets himself down onto the ground, which is getting up, backwards and slowly
      var r=++run, me=g; mode='sleep'; low=1; clear(); if(!await g.face(35,400)) return;
      g.play('getup',{from:1.45,fade:.35}); if(!await g.wait(500)||r!==run) return;
      var t0=performance.now(); (function down(){ if(dead||me!==g||r!==run) return; var q=Math.min(1,(performance.now()-t0)/2300); low=1-q*q*(3-2*q); g.scrub('getup',Math.max(.01,low*.96)); if(q<1) requestAnimationFrame(down); })();
    }
    async function wake(){      // up at once, straight as a post, as if he had been reading all along
      var r=++run; mode='wake'; idle=0; if(!await g.play('getup',{from:Math.max(.01,low*.96)*1.533,rate:1.5,fade:.08})||r!==run) return;
      if(still<.3){ mode='go'; peak=0; return; }
      g.play('idle',{fade:.25}); if(!await g.face('you',250)) return; if(!await g.wait(500)) return; if(r===run) settle();
    }
    function come(){ if(g) g.kill(); dir=1; mode='in'; ++run; st.classList.add('on'); g=new Guy(st,{h:h(),x:Guy.quiet?home():-h()*.7,y:fy(),dir:'right',z:2}); if(Guy.quiet){ settle(); return; } var me=g, r=run; g.walk(home(),{speed:1.5}).then(function(ok){ if(ok&&me===g&&r===run){ if(still<.3){ mode='go'; peak=0; } else settle(); } }); }
    function go(){ mode='leave'; ++run; st.classList.remove('on'); clear(); g.undrive(); var me=g, r=run; if(Guy.quiet){ g.kill(); g=null; mode='out'; return; } g.walk(g.x<innerWidth/2?-h():innerWidth+h(),{style:'jog',speed:.6,through:1}).then(function(){ if(me===g&&r===run){ g.kill(); g=null; mode='out'; } }); }
    function tick(t){
      raf=0; if(dead) return; var dt=Math.min(.05,Math.max(.001,(t-last)/1000)); last=t; var y=scrollY, raw=(y-y0)/dt; y0=y; v+=(raw-v)*(1-Math.exp(-dt/.28)); var a=Math.abs(v), ins=inside(); top=ins?Math.max(top,a):0;
      if(Math.abs(raw)>1) still=0; else still+=dt; idle+=dt;
      if(!ins){ if(g&&mode!=='leave'&&mode!=='out') go(); }
      else if(!g||mode==='leave') come();
      else if(!Guy.quiet){
        if(mode==='sleep'){ if(a>20) wake(); }
        else if(mode==='wake'){ }
        else if(mode==='go'&&still>.2&&(top>3500||peak>1500&&Math.abs(g.x-home())>innerWidth*.2)){ v=0; late(); }
        else if(mode==='go'?a>(still>.12?60:14):a>40&&still<.1){
          if(mode!=='go'&&(mode!=='in'||(a>650&&g.x>20))){ ++run; clear(); mode='go'; peak=0; x=g.x; }
          if(mode==='go'){ peak=Math.max(peak-(a<650?dt*500:0),a); dir=v>0?1:-1;
            var s=a<650?55+a*.12:a<1900?250+(a-650)*.13:620, off=h()*(peak>4500?-.8:.5), to=peak>1800?(dir>0?off:innerWidth-off):home(), step=(to-g.x)*(1-Math.exp(-dt/(peak>1800?.35:1.1)));
            g.x+=step; g.drive(dir*s,{hold:true}); }
        } else if(mode==='go'){ g.drive(0,{hold:true}); if(still>.22) settle(); }
        else if(mode==='rest'&&idle>AD.nap) sleep();
      } else if(ins&&g&&still>.2&&here().dataset.part!==cur) settle();
      if(a>4||still<.6||mode==='go') raf=requestAnimationFrame(tick);
    }
    function kick(){ if(!raf&&!dead){ last=performance.now()-16; raf=requestAnimationFrame(tick); } }
    function touch(){ idle=0; if(mode==='sleep') wake(); }
    addEventListener('scroll',kick,{passive:true}); addEventListener('pointerdown',touch,{passive:true}); addEventListener('keydown',touch);
    tm=setInterval(function(){ if(!raf){ last=performance.now()-50; idle+=.45; tick(performance.now()); } },500); kick();
    return {size:function(){ if(g){ g.kill(); g=null; } mode='out'; ++run; kick(); },
      kill:function(){ dead=true; ++run; clearInterval(tm); cancelAnimationFrame(raf); removeEventListener('scroll',kick); removeEventListener('pointerdown',touch); removeEventListener('keydown',touch); if(g) g.kill(); }};
  }
  Hood.body('ad',{n:'Walks beside you',d:'He goes at your speed, and stops when you stop.',h:132,H:168,after:'<div class="ad-strip" aria-hidden="true"></div>',init:init});
  return {part:part,win:win,open:open,nap:30};      // nap: seconds without a touch until he lies down
})();
