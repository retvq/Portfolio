// Scenes, part 2: DevHack, Smart India Hackathon, Multi-modal RAG. The engine is in covers.js.
//
// None of these three ever starts from, or winds back through, an empty window.
// The finished picture is there at second 0 and holds over the end of the loop (from about T-3 to second 1).
// In between, the light goes back to the beginning of the story and walks through it again.
(function(){
  var X=Covers.kit, OK=X.OK, rnd=X.rnd, sm=X.sm, out=X.out, D=Covers.D;
  var EZ='cubic-bezier(.22,.8,.24,1)', IO='cubic-bezier(.6,0,.3,1)', TAU=Math.PI*2;

  // ---- helpers

  // A: like kit.K, but the frames describe the whole loop, so the author decides how it closes.
  // f = [[second, style, easing on the way into it], ...] or a function(element, index) that returns that.
  function A(C,sel,f,st){
    if(!C.el.animate) return;
    [].forEach.call(C.el.querySelectorAll(sel),function(e,i){
      var g=typeof f==='function'?f(e,i):f, s=(st||0)*i, k=[Object.assign({offset:0},g[0][1])];
      g.forEach(function(x){
        k[k.length-1].easing=x[2]||EZ;
        k.push(Object.assign({offset:Math.min(1,Math.max(0,(x[0]+s)/C.T))},x[1]));
      });
      k.push(Object.assign({offset:1},g[g.length-1][1]));
      var a=e.animate(k,{duration:C.T*1000,iterations:Infinity});
      a.pause(); C.an.push(a);
    });
  }
  // rest: a thing that is there, goes to its waiting state at second a, and comes back at second b
  function rest(C,sel,wait,there,a,b,d,st){
    A(C,sel,[[a,there],[a+.45,wait,IO],[b,wait],[b+(d||.6),there]],st);
  }
  var FADE={opacity:0}, FULL={opacity:1};

  // measures and draws a canvas scene again when the window changes size, and once more when the letters have arrived
  function watch(C){
    function again(force){
      var w=C.scr.clientWidth, h=C.scr.clientHeight, d=Math.min(2,window.devicePixelRatio||1);
      if(!C.g||!w||!h||(!force&&C.w===w&&C.h===h)) return;
      C.w=w; C.h=h; C.cv.width=w*d; C.cv.height=h*d; C.g.setTransform(d,0,0,d,0,0);
      C.clear=false; C.d.size(C,w,h); C.d.tick(C,C.g,C.t||0,w,h);
    }
    if(window.ResizeObserver) new ResizeObserver(function(){ again(); }).observe(C.scr);
    if(document.fonts&&document.fonts.status!=='loaded') document.fonts.ready.then(function(){ if(C.win.isConnected) again(true); });
  }
  // a small picture kept aside, drawn once
  function stamp(w,h,f){
    var d=Math.min(2,window.devicePixelRatio||1), c=document.createElement('canvas');
    c.width=Math.max(1,Math.ceil(w*d)); c.height=Math.max(1,Math.ceil(h*d));
    var g=c.getContext('2d'); g.setTransform(d,0,0,d,0,0); f(g); return c;
  }
  function round(g,x,y,w,h,r){
    g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h);
  }
  // where a thing sits inside the scene, before any movement
  function at(C,e){
    var x=0, y=0, w=e.offsetWidth, h=e.offsetHeight;
    while(e&&e!==C.el){ x+=e.offsetLeft; y+=e.offsetTop; e=e.offsetParent; }
    return {x:x,y:y,w:w,h:h};
  }

  // ---- DevHack: every dot is a company that was asked. One yes leads to the next, the last one brings the rest.

  var STEPS=[
    ['2,000+ registrations','Edition 1','for edition 1, in 2024'],
    ['Major League Hacking','Major League Hacking','official partner of 2.0'],
    ['A title sponsor','Title sponsor','came with their name'],
    ['And then the rest','The rest','60+ in all']
  ];
  var NUMS=[
    ['500+','companies asked','<s>companies </s>asked'],
    ['60+','signed','signed'],
    ['3,500+','registrations in 2025','sign-ups<s> in 2025</s>'],
    ['200+','people on site','<s>people </s>on site']
  ];

  D.devhack={
    T:13, ttl:'DevHack, one yes at a time',
    html:function(){
      return '<canvas></canvas><div class="h-xc"><b>DevHack</b><span>36 hours, built from zero</span></div>'+
        STEPS.map(function(s,i){
          var t='<span class="long">'+s[0]+'</span><span class="brief">'+s[1]+'</span><small>'+s[2]+'</small>';
          return '<div class="h-xp st'+(i+1)+'"><div>'+t+'</div><div class="lit">'+t+'</div></div>';
        }).join('')+
        '<div class="h-xn">'+NUMS.map(function(n){
          return '<div><b><i></i>'+n[0]+'</b><span class="long">'+n[1]+'</span><span class="brief">'+n[2]+'</span></div>';
        }).join('')+'</div>';
    },
    run:function(C){
      [[2.0,3.3],[1.8,4.7],[1.6,6.2],[1.3,7.8]].forEach(function(p,i){
        rest(C,'.st'+(i+1)+' .lit',FADE,FULL,p[0],p[1],.35);
        A(C,'.st'+(i+1),[[p[1]-.1,{transform:'translate(-50%,-50%)'}],[p[1]+.15,{transform:'translate(-50%,-50%) scale(1.09)'}],[p[1]+.7,{transform:'translate(-50%,-50%)'}]]);
      });
      // the marker pen sits under the number being talked about
      A(C,'.h-xn div:nth-child(1) i',[[2.1,{transform:'scaleX(0)'}],[2.7,{transform:'none'}],[6.7,{transform:'none'}],[7.1,{transform:'scaleX(0)'}]]);
      A(C,'.h-xn div:nth-child(2) i',[[1.1,{transform:'none'}],[1.6,{transform:'scaleX(0)'},IO],[7,{transform:'scaleX(0)'}],[7.7,{transform:'none'}]]);
      watch(C);
    },
    size:function(C,w,h){
      var name=C.el.querySelector('.h-xc'), nums=C.el.querySelector('.h-xn'), foot=nums.offsetHeight?nums.offsetTop:h, r=rnd(11);
      var cx=name.offsetLeft, cy=name.offsetTop, nw=name.offsetWidth/2, nh=name.offsetHeight/2;
      var s=Math.sqrt(w*foot/500), c=s*.5642, far=Math.hypot(w,h), dots=[], i, a, q, x, y, k;
      C.pl=[].map.call(C.el.querySelectorAll('.h-xp'),function(e){ return {x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth/2,h:e.offsetHeight/2}; });
      // the field: seeds of a sunflower, with the name in the middle
      for(i=0;i<4000;i++){
        q=c*Math.sqrt(i+.5); if(q>far) break;
        a=i*2.399963; x=cx+q*Math.cos(a); y=cy+q*Math.sin(a);
        if(x<-3||x>w+3||y<-3||y>foot+6) continue;
        k=Math.hypot((x-cx)/(nw+s*.7),(y-cy)/(nh+s*.7)); if(k<1) continue;
        dots.push({x:x,y:y,q:q,a:Math.min(1,(k-1)*2.2+.25)*Math.min(1,Math.max(.15,(foot+6-y)/26))});
      }
      C.dots=dots; C.rad=Math.max(1.25,Math.min(2.7,s*.12)); C.far=Math.hypot(Math.max(cx,w-cx),cy); C.c0=[cx,cy];
      // sixty of them say yes: spread evenly, away from the words
      var free=dots.filter(function(p){
        if(p.x<9||p.x>w-9||p.y<9||p.y>foot-10||p.a<.6) return false;
        return C.pl.every(function(b){ return Math.abs(p.x-b.x)>b.w+7||Math.abs(p.y-b.y)>b.h+7; });
      }).map(function(p){ return [r(),p]; }).sort(function(a,b){ return a[0]-b[0]; }), yes=[], gap=s*2.3;
      while(yes.length<60&&gap>s*.5){
        free.forEach(function(f){ if(yes.length<60&&yes.every(function(o){ return Math.hypot(o.x-f[1].x,o.y-f[1].y)>gap; })) yes.push(f[1]); });
        gap*=.86;
      }
      // a line from a to b that bends around the name
      function bend(a,b,more){
        var dx=b.x-a.x, dy=b.y-a.y, l=Math.hypot(dx,dy)||1, nx=-dy/l, ny=dx/l, d=(cx-a.x)*nx+(cy-a.y)*ny;
        var side=d>0?-1:1, clear=Math.abs(nx)*nw+Math.abs(ny)*nh, u=((cx-a.x)*dx+(cy-a.y)*dy)/l/l;
        var push=l*(more||.10)+(u>.05&&u<1?Math.max(0,clear*1.15-Math.abs(d))*1.35:0);
        return [a.x,a.y,(a.x+b.x)/2+nx*side*push,(a.y+b.y)/2+ny*side*push,b.x,b.y];
      }
      var o=C.pl[2]; C.yes=yes.sort(function(a,b){ return Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y); });
      C.fan=C.yes.map(function(p){ return bend(o,p); });
      C.way=[bend(C.pl[0],C.pl[1],.12),bend(C.pl[1],o,.16),bend(o,C.pl[3],.14)];
      C.bed=stamp(w,h,function(g){ g.fillStyle='#8DB3D8'; dots.forEach(function(p){ g.globalAlpha=.62*p.a; g.beginPath(); g.arc(p.x,p.y,C.rad,0,TAU); g.fill(); }); });
    },
    // the first part of a curve, and the point where it stops
    part:function(g,c,a){
      var x1=c[0]+(c[2]-c[0])*a, y1=c[1]+(c[3]-c[1])*a, x2=c[2]+(c[4]-c[2])*a, y2=c[3]+(c[5]-c[3])*a, x=x1+(x2-x1)*a, y=y1+(y2-y1)*a;
      if(g){ g.beginPath(); g.moveTo(c[0],c[1]); g.quadraticCurveTo(x1,y1,x,y); g.stroke(); }
      return [x,y];
    },
    tick:function(C,g,t,w,h){
      var part=D.devhack.part, n=C.yes.length, R=C.rad, back=t<2.4, i, a, p, q, k, f;
      C.t=t; g.clearRect(0,0,w,h); g.drawImage(C.bed,0,0,w,h);
      // asking: two rings run out from the name
      if(t>2.1&&t<5) for(k=0;k<2;k++){
        f=(t-2.2-k*.7)/1.7; if(f<=0||f>=1) continue;
        f=f*C.far; g.fillStyle='#1F7FC0';
        C.dots.forEach(function(p){
          a=1-Math.abs(p.q-f)/(C.far*.13); if(a<=0) return;
          g.globalAlpha=a*p.a*(k?.65:.95); g.beginPath(); g.arc(p.x,p.y,R*(1+a*.7),0,TAU); g.fill();
        });
      }
      g.globalAlpha=1; g.lineCap='round';
      // the way from one yes to the next
      C.way.forEach(function(c,i){
        a=back?1-sm((t-[1.6,1.4,.9][i])/.5):sm((t-[3.8,5.3,6.8][i])/[.85,.85,1.1][i]);
        if(i<2){ g.setLineDash([1,6]); g.lineWidth=1.6; g.strokeStyle='rgba(11,46,99,.34)'; part(g,c,1); g.setLineDash([]); }
        if(a<=0) return;
        g.lineWidth=i<2?2.2:1.7; g.strokeStyle=i<2?'#0B2E63':'#1F7FC0'; p=part(g,c,a);
        if(!back&&a<1){
          g.fillStyle='rgba(233,206,76,.32)'; g.beginPath(); g.arc(p[0],p[1],R*5,0,TAU); g.fill();
          g.fillStyle='#E9CE4C'; g.beginPath(); g.arc(p[0],p[1],R*2.4,0,TAU); g.fill();
        }
      });
      // and the last one brings the rest
      for(i=0;i<n;i++){
        a=back?1-sm((t-.8-(1-i/n)*.55)/.5):out((t-6.6-i/n*1.5)/.9); if(a<=0) continue;
        g.lineWidth=1; g.strokeStyle='rgba(31,127,192,'+(.42*a)+')'; q=part(g,C.fan[i],a); p=C.yes[i];
        k=sm((a-.86)/.14); if(k<=0) continue;
        g.fillStyle=i%3?'#1F7FC0':'#0B2E63'; g.beginPath(); g.arc(p.x,p.y,R*(1+1.05*k),0,TAU); g.fill();
        // small lights keep travelling while the picture holds
        if(i%6===2&&a===1){ f=(i*.37+t*4/C.T)%1; q=part(null,C.fan[i],f); g.globalAlpha=Math.sin(Math.PI*f); g.fillStyle='#E9CE4C'; g.beginPath(); g.arc(q[0],q[1],R*1.15,0,TAU); g.fill(); g.globalAlpha=1; }
      }
    }
  };

  // ---- Smart India Hackathon: follow one sheet of paper from the pile to the winning entry at work.

  // a word in somebody's handwriting
  function scrawl(r,x,y,w){
    var o='M'+x+' '+y, end=x+w, t;
    while(x<end){ t=r()<.22?9:4.2+r()*1.4; o+='C'+[x+1.2,y,x+2,y-t,x+2.8,y-t].map(function(n){ return n.toFixed(1); }).join(' ')+'S'+[x+2.2,y+.4,x+4.2,y].map(function(n){ return n.toFixed(1); }).join(' '); x+=4.2; }
    return o;
  }
  function register(rows){
    var r=rnd(5), o='', y, i;
    for(i=0;i<rows;i++){ y=70+i*25; o+='<path class="ln" d="M10 '+(y+7)+'H180"/><path d="'+scrawl(r,13,y,18)+scrawl(r,46,y,34+r()*30)+scrawl(r,126,y,26+r()*22)+'"/>'; }
    return '<svg viewBox="0 0 190 250"><text x="12" y="31">Paper register</text><path class="hd" d="M10 43H180"/><path class="ln" d="M39 43V245M119 43V245"/>'+o+'</svg>';
  }
  // a proposal: title, a few lines of text, and one of three small drawings
  function proposal(k){
    var o='', i, y=66;
    function line(w){ o+='<path class="tx" d="M12 '+y+'H'+(12+w)+'"/>'; y+=15; }
    [160,150,164,104].forEach(line); y+=4;
    if(k===0) [36,62,48,88,70].forEach(function(h,i){ o+='<rect class="'+(i===3?'f2':'f1')+'" x="'+(14+i*34)+'" y="'+(226-h)+'" width="24" height="'+h+'" rx="3"/>'; });
    else if(k===1){ o+='<path class="hd" d="M44 160H146M95 160V206"/>'; [[14,143],[68,143],[122,143],[68,195]].forEach(function(b,i){ o+='<rect class="'+(i===1?'f2':'f1')+'" x="'+b[0]+'" y="'+b[1]+'" width="54" height="34" rx="6"/>'; }); }
    else { o+='<rect class="f1" x="12" y="138" width="78" height="90" rx="5"/>'; y=146; [68,60,66,52,64,40].forEach(function(w){ o+='<path class="tx" d="M102 '+y+'H'+(102+w)+'"/>'; y+=15; }); }
    return '<svg viewBox="0 0 190 250"><text x="12" y="31">Proposal</text><path class="hd" d="M12 43H178"/>'+o+'</svg>';
  }
  function times(n,s){ return new Array(n+1).join(s); }

  D.sih={
    T:14, ttl:'Smart India Hackathon 2024',
    html:function(){
      return '<i class="s-xg"></i><canvas></canvas><div class="s-xn">'+
        [['500+','proposals nationwide','proposals'],['5','finalists for our problem','finalists'],['1','winner','winner']].map(function(n){
          return '<div><b><i></i>'+n[0]+'</b><span class="long">'+n[1]+'</span><span class="brief">'+n[2]+'</span></div>';
        }).join('')+'</div>'+
        '<div class="s-xr"><div class="s-xk"><div class="s-xh">'+[2,0,1,2].map(function(k){ return '<div class="s-xf">'+proposal(k)+'</div>'; }).join('')+
          '<div class="s-xp"><div class="s-xt"><div class="rg">'+register(7)+'<div class="s-xm">'+times(7,'<i></i>')+'</div></div><div class="pr">'+proposal(0)+'</div></div>'+
          '<div class="s-xl"><i></i></div><b>Winner</b></div></div><div class="s-xo">One scan reads the page</div></div>'+
          '<div class="s-xc"><div class="c1"><div class="s-xq"><b>22</b><span>disease categories</span></div><div class="s-xi">'+times(22,'<i><b></b></i>')+'</div></div>'+
          '<div class="c2"><div class="s-xq"><b>10</b><span class="long">new policies, each with a budget</span><span class="brief">policies with budgets</span></div><div class="s-xi">'+times(10,'<i><b><s></s><s></s><em></em></b></i>')+'</div></div></div></div>';
    },
    run:function(C){
      var slot='translate(var(--x0),var(--y0)) scale(var(--s0))', row='translate(var(--x1),var(--y1)) scale(var(--s1)) rotate(var(--r1))', no='none';
      // the winning sheet: back to its place in the pile, among the five, then up close
      A(C,'.s-xp',[[1.2,{transform:no}],[2.2,{transform:slot},IO],[3.9,{transform:slot}],[4.9,{transform:row}],[6.5,{transform:row}],[7.4,{transform:no},IO]]);
      A(C,'.s-xp',[[2.15,FULL],[2.3,FADE],[3.8,FADE],[3.9,FULL]]);
      A(C,'.s-xf',[[0,{transform:slot,opacity:0}],[3.8,{transform:slot,opacity:0}],[3.9,{transform:slot,opacity:1}],[4.9,{transform:row,opacity:1}],[6.35,{transform:row,opacity:1}],[6.95,{transform:'translate(var(--x1),calc(var(--y1) + 30px)) scale(var(--s1))',opacity:0},IO]]);
      A(C,'.s-xp>b',[[1.1,{opacity:1,transform:no}],[1.4,{opacity:0,transform:no}],[5.9,{opacity:0,transform:'scale(calc(var(--t1)*.6))'}],[6.3,{opacity:1,transform:'scale(var(--t1))'}],[6.5,{opacity:1,transform:'scale(var(--t1))'}],[7.4,{opacity:1,transform:no},IO]]);
      // the sheet turns over as it comes closer: one face narrows to a line, the other opens from it.
      // Flat on purpose. With a real 3D turn, WebKit left the sheet out of the picture.
      var IN='cubic-bezier(.5,0,.9,.5)', OUT='cubic-bezier(.1,.5,.5,1)', thin={transform:'scaleX(.07)',opacity:1}, full={transform:'scaleX(1)',opacity:1}, off={transform:'scaleX(.07)',opacity:0};
      A(C,'.s-xt .rg',[[1.3,full],[1.6,thin,IN],[6.86,thin],[7.3,full,OUT]]);
      A(C,'.s-xt .pr',[[1.58,off],[1.6,thin],[1.95,full,OUT],[6.55,full],[6.86,thin,IN],[6.88,off]]);
      // the scan
      A(C,'.s-xl i',[[0,{transform:'translateY(-101%)',opacity:1}],[7.6,{transform:'translateY(-101%)',opacity:1}],[9.3,{transform:'translateY(-2%)',opacity:1},'linear'],[9.6,{transform:'translateY(-2%)',opacity:0}],[9.7,{transform:'translateY(-101%)',opacity:0}],[9.8,{transform:'translateY(-101%)',opacity:1}]]);
      A(C,'.s-xm i',function(e,i){ return [[1.1,{transform:no}],[1.5,{transform:'scaleX(0)'},IO],[7.95+i*.16,{transform:'scaleX(0)'}],[8.35+i*.16,{transform:no}]]; });
      rest(C,'.s-xo',FADE,FULL,1,7.7,.5);
      // what came out of it
      ['.s-xc .c1','.s-xc .c2'].forEach(function(q,j){ rest(C,q,{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:no},1.15+j*.1,6.5+j*.12,.55); });
      A(C,'.s-xc .c1 i b',function(e,i){ return [[1.1,{transform:no,opacity:1}],[1.5,{transform:'scale(.2)',opacity:0}],[8+i*.06,{transform:'scale(.2)',opacity:0}],[8.4+i*.06,{transform:no,opacity:1}]]; });
      A(C,'.s-xc .c2 i b',function(e,i){ return [[1.1,{transform:no,opacity:1}],[1.5,{transform:'translateY(8px)',opacity:0}],[9.8+i*.1,{transform:'translateY(8px)',opacity:0}],[10.2+i*.1,{transform:no,opacity:1}]]; });
      // the marker pen moves down the three numbers
      A(C,'.s-xn div:nth-child(1) i',[[1.9,{transform:'scaleX(0)'}],[2.4,{transform:no}],[3.8,{transform:no}],[4.1,{transform:'scaleX(0)'},IO]]);
      A(C,'.s-xn div:nth-child(2) i',[[4.1,{transform:'scaleX(0)'}],[4.6,{transform:no}],[5.8,{transform:no}],[6.1,{transform:'scaleX(0)'},IO]]);
      A(C,'.s-xn div:nth-child(3) i',[[1.5,{transform:no}],[1.8,{transform:'scaleX(0)'},IO],[6,{transform:'scaleX(0)'}],[6.6,{transform:no}]]);
      watch(C);
    },
    size:function(C,w,h){
      var G=at(C,C.el.querySelector('.s-xg')), P=at(C,C.el.querySelector('.s-xp')), r=rnd(23), m=Math.max(6,G.w*.025), i, j;
      var W=G.w-m*2, H=G.h-m*2, cols=Math.round(Math.sqrt(500*W/H/.80)), rows=Math.ceil(500/cols), dx=W/cols, dy=H/rows;
      var sw=Math.min(dx*.76,dy*.80*.76), sh=sw/.76, n=cols*rows, o=[];
      for(i=0;i<n;i++) o.push({x:G.x+m+(i%cols+.5)*dx,y:G.y+m+(Math.floor(i/cols)+.5)*dy,u:(i%cols)/cols,v:Math.floor(i/cols)/rows,r:r(),s:(r()-.5)*2});
      C.sh=o; C.sw=sw; C.shh=sh; C.G=G;
      // the five, and where they stand once they are picked
      C.five=[[.2,.24],[.34,.72],[.52,.42],[.68,.8],[.84,.3]].map(function(f){ return Math.floor(rows*f[1])*cols+Math.floor(cols*f[0]); });
      var fw=Math.min(G.w*.29,G.h*.60*.76), pages=C.el.querySelectorAll('.s-xf'), pg=C.el.querySelector('.s-xp');
      C.five.forEach(function(k,j){
        o[k].five=1; var e=j===2?pg:pages[j>2?j-1:j], a=(j-2)/2, x=G.x+G.w*.5+a*Math.min(G.w*.31,fw*1.35), y=G.y+G.h*(.47+a*a*.045), set={
          '--x0':(o[k].x-P.x-P.w/2)+'px','--y0':(o[k].y-P.y-P.h/2)+'px','--s0':sw/P.w,
          '--x1':(x-P.x-P.w/2)+'px','--y1':(y-P.y-P.h/2)+'px','--s1':fw/P.w,'--t1':.92*P.w/fw,'--r1':(a*9)+'deg'};
        for(var q in set) e.style.setProperty(q,set[q]);
      });
      function sheet(bg,ln){ return stamp(sw+4,sh+4,function(g){
        g.shadowColor='rgba(11,46,99,.22)'; g.shadowBlur=2; g.shadowOffsetY=1; g.fillStyle=bg; round(g,2,1,sw,sh,Math.min(2,sw*.12)); g.fill(); g.shadowColor='transparent';
        g.fillStyle=ln; for(j=0;j<3;j++) g.fillRect(2+sw*.18,1+sh*(.24+j*.2),sw*(j===2?.36:.64),Math.max(.8,sh*.06));
      }); }
      C.s1=sheet('#FFFFFF','#A9C6E2'); C.s2=sheet('#1F7FC0','#D9EAF8');
    },
    tick:function(C,g,t,w,h){
      C.t=t; var on=t>.9&&t<5.1; if(!on&&C.clear) return;
      C.clear=!on; g.clearRect(0,0,w,h); if(!on) return;
      var W=C.sw+4, H=C.shh+4, G=C.G, d=Math.min(2,window.devicePixelRatio||1), i, p, a, f, z, y;
      g.save(); g.beginPath(); g.rect(G.x,G.y,G.w,G.h); g.clip();
      for(i=0;i<C.sh.length;i++){
        p=C.sh[i]; a=out((t-.95-p.u*.4-p.r*.3)/.5); if(a<=0) continue;
        y=p.y-(1-a)*14; z=0; f=0;
        if(p.five){ if(t>3.86) continue; }
        else { f=(t-3.55-p.u*.55-p.r*.4)/.75; if(f>=1) continue; if(f>0){ y+=f*f*G.h*.30; z=f*p.s*1.3; a*=1-f; } }
        g.globalAlpha=a;
        if(z){ g.save(); g.translate(p.x,y); g.rotate(z); g.drawImage(C.s1,-W/2,-H/2,W,H); g.restore(); }
        else g.drawImage(C.s1,p.x-W/2,y-H/2,W,H);
        // a light passes over the pile, then the five stand out
        f=p.five?sm((t-3)/.4):Math.max(0,1-Math.abs(t-2.35-(p.u+p.v)*.42)/.16)*.35;
        if(f>.02){ g.globalAlpha=a*f; g.drawImage(C.s2,p.x-W/2,y-H/2,W,H); }
      }
      g.restore(); g.globalAlpha=1;
    }
  };

  // ---- Multi-modal RAG: a page, a question, and an answer you can check.

  function mark(n,c){ return '<b class="mk '+(c||'')+'">'+n+'</b>'; }
  function tab(n){ return '<em><span>'+n+'</span></em>'; }

  D.rag={
    T:15, ttl:'Ask the document', smp:1,
    html:function(){
      // the page: a paragraph, a table and a figure, each with a tab that sticks out where nothing is written
      var page='<div class="r-xp"><div class="r-xh"><span class="long">Leads, first three quarters</span><span class="brief">Leads by quarter</span></div>'+
        '<div class="r-xt"><i></i><span class="long">Weekend site visits started in July. Most of the new leads had walked through a flat first.</span><span class="brief">Site visits began in July.</span>'+tab(1)+'</div>'+
        '<div class="r-xd">'+[['','Q1','Q2','Q3'],['Leads','41','52','78'],['Closed','9','12','21']].map(function(r,i){
          return '<div>'+(i===1?'<i></i>'+tab(2):'')+r.map(function(c){ return '<span>'+c+'</span>'; }).join('')+'</div>';
        }).join('')+'</div>'+
        '<div class="r-xf"><div>'+[['Q1',41],['Q2',52],['Q3',78]].map(function(b,i){
          return '<div><div style="--n:'+(b[1]/78).toFixed(3)+'">'+(i===2?'<i></i>':'')+'<span>'+b[1]+'</span></div><span>'+b[0]+'</span></div>';
        }).join('')+'</div>'+tab(3)+'</div>'+
        '<div class="r-xe"><span class="long">Figure 1. Leads per quarter.</span><span class="brief">Leads per quarter</span></div>'+
        '<div class="r-xl"><span class="long">Closed deals rose as well, from 9 in the first quarter to 21 in the third.</span><span class="brief">Closed deals rose too, from 9 to 21.</span></div></div>';
      // the answer, once by the model and once by the rules. Wide windows get a sentence, narrow ones a short list.
      var parts=[['Site visits began in','July',',','Site visits in July'],['the table counts','78','','78 in the table'],['and the chart shows the','jump','.','The tallest bar']].map(function(l,i){
        return '<span class="pt">'+mark(i+1,'ma')+'<span class="long">'+l[0]+' <span class="nb">'+l[1]+mark(i+1)+l[2]+'</span></span><span class="brief">'+l[3]+'</span></span>';
      }).join(' ');
      var rules='Straight from the <span class="nb">table'+mark(2)+'</span><span class="long">. The model was out of quota, so rules answered.</span><span class="brief ow">Model out of quota, so rules answered.</span>';
      return '<div class="r-x"><div class="r-xg">'+page+'</div><div class="r-xa">'+
        '<div class="r-xq"><span class="long">Which quarter brought the most leads, and why?</span><span class="brief">Which quarter was best, and why?</span></div>'+
        '<div class="r-xb"><div class="r-xw"><i></i><span>Model<b></b></span><span>Rules</span></div><div class="r-xs">'+
          '<div class="v1"><div class="hd">Q3, with 78 leads</div><div class="tx">'+parts+'</div></div>'+
          '<div class="v0"><div class="hd">Looking it up</div>'+['The text','The table','The figure'].map(function(l){ return '<div class="li">'+OK+'<span>'+l+'</span></div>'; }).join('')+'</div>'+
          '<div class="v2"><div class="hd">Q3, with 78 leads</div><div class="tx">'+rules+'</div></div>'+
        '</div></div><div class="r-xn">No quota left? Rules answer, not an error page.</div></div></div>';
    },
    run:function(C){
      var flat={transform:'scaleX(0)'}, wide={transform:'none'}, gone={opacity:0,transform:'translateX(-8px)'}, there={opacity:1,transform:'none'};
      // the page: the marker pen goes over the text, the table row and the bar
      var OFF=1.3, OUT=9.6, BACK=12.6;      // everything goes back; the model runs out of quota; the model returns
      [['.r-xt>i','.r-xt>em',2.9],['.r-xd i','.r-xd em',3.7],['.r-xf i','.r-xf>em',4.5]].forEach(function(p,j){
        var a=j===2?{transform:'scaleY(0)'}:flat, b=wide, f=[[OFF,b],[OFF+.45,a,IO],[p[2],a],[p[2]+.55,b]], g=[[OFF,there],[OFF+.4,gone,IO],[p[2]+.3,gone],[p[2]+.7,there]];
        if(j!==1){ f.push([OUT,b],[OUT+.45,a,IO],[BACK,a],[BACK+.55,b]); g.push([OUT,there],[OUT+.4,gone,IO],[BACK+.2,gone],[BACK+.6,there]); }
        A(C,p[0],f); A(C,p[1],g);
      });
      // the answer: looking, found, then the same answer without the model
      A(C,'.v1 .hd',[[1.2,FULL],[1.4,FADE],[5.3,FADE],[5.6,FULL]]);
      A(C,'.v1 .pt',function(e,i){ return [[1.2,FULL],[1.4,FADE],[5.5+i*.5,FADE],[5.9+i*.5,FULL],[OUT,FULL],[OUT+.3,FADE],[BACK+.2,FADE],[BACK+.55,FULL]]; });
      A(C,'.v0',[[1.35,FADE],[1.65,FULL],[5.1,FULL],[5.35,FADE]]);
      A(C,'.v0 .li',function(e,i){ var s=2.9+i*.8; return [[1.6,{opacity:.55}],[s+.3,{opacity:.55}],[s+.6,FULL]]; });
      A(C,'.v0 svg',function(e,i){ var s=2.9+i*.8; return [[1.6,{transform:'scale(0)'}],[s+.3,{transform:'scale(0)'}],[s+.7,wide]]; });
      A(C,'.v2',[[OUT+.2,FADE],[OUT+.55,FULL],[BACK,FULL],[BACK+.3,FADE]]);
      A(C,'.r-xw b',[[OUT-.9,flat],[OUT-.4,wide],[BACK-.1,wide],[BACK+.2,flat]]);
      A(C,'.r-xw>i',[[OUT-.2,wide],[OUT+.3,{transform:'translateX(100%)'},IO],[BACK,{transform:'translateX(100%)'}],[BACK+.45,wide,IO]]);
      // each mark in the answer nudges its tab on the page
      A(C,'.r-xp em span',function(e,i){ var s=5.7+i*.5; return [[s,wide],[s+.15,{transform:'scale(1.45)'}],[s+.6,wide]]; });
    }
  };
})();
