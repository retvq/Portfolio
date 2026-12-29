// Body t, "Out for a walk".
// One thin line runs from the header's button to the footer, and the little man walks on it. The scroll walks him.
//
// How it is made: build() lays the way out once, from top to bottom, as a list of segments
//   flat    a floor. A drawing may rise out of it: the pen runs along the floor, round the drawing and back, without lifting
//   steps   he walks down them            slide   he sits down and slides
//   pole    he lets himself down          gap     he hops over it            bridge   it sags under him      ramp   up to his last seat
// Every segment knows how long it is (s), where he is on it (at) and what he does there (act).
// goal() turns the scroll into a place on the way, frame() lets him follow it, pen() draws the line a little ahead of him.
// Nobody stops in the middle of a slide: slides, poles and the hop are always finished (go).
(function(){
  var WORDS={
    open:{say:'Come along. It’s all on one&nbsp;line.'},
    utilpulse:{n:'UtilPulse',p:'A clock for the workday, built by two of us. Fake clicks don’t&nbsp;count.'},
    meetingiq:{n:'MeetingIQ',p:'An hour of talking. About two minutes later, everyone has their own&nbsp;notes.'},
    crm:{n:'Real estate CRM',p:'Pick a tower, then a floor. The client picked this over&nbsp;Salesforce.'},
    approach:{say:'I try the shaky part first. If it holds, the rest is a&nbsp;walk.'},
    utildraw:{n:'UtilDraw',p:'Mumble a process at it. Three tidy flowcharts come&nbsp;back.'},
    devhack:{n:'DevHack',p:'Three of us kept over 200 people up all night. A year later,&nbsp;again.'},
    sih:{n:'Smart India Hackathon',p:'Hospitals kept count on paper. We made it one scan, and&nbsp;won.'},
    wins:{say:'That was national win number two. The first was Smart Agro,&nbsp;2023.'},
    rag:{n:'Multi-modal RAG',p:'Ask a PDF something. It answers, and shows you where it read&nbsp;that.'},
    now:{say:'Most days the walk ends at L&amp;T&nbsp;Finance, where I build for Utilitarian&nbsp;Labs.'},
    stage:{say:'Twice it ended on stage, at Microsoft Season of&nbsp;AI. And I&nbsp;hosted three IEEE&nbsp;conferences.'},
    end:{say:'End of the line. I’ll wait&nbsp;here.'}
  };

  // ---------- the drawings, each in one stroke. x from 0 to w along the floor, y up is minus. The pen comes back along the floor,
  // so a drawing begins at its far end (w,0) and ends at 0,0. ins: what appears inside it
  function round(x,y,r){                                                    // a circle from its lowest point, with the hands of a clock on the way
    var c=r*.5523;
    return 'C'+[x+c,y,x+r,y-r+c,x+r,y-r].join(' ')+'C'+[x+r,y-r-c,x+c,y-2*r,x,y-2*r].join(' ')+'L'+x+' '+(y-r)+'L'+(x+r*.5)+' '+(y-r*.72)+'L'+x+' '+(y-r)+'L'+x+' '+(y-2*r)+
      'C'+[x-c,y-2*r,x-r,y-r-c,x-r,y-r].join(' ')+'C'+[x-r,y-r+c,x-c,y,x,y].join(' ');
  }
  var BOOKS=[[16,112],[24,102],[12,110],[22,98],[28,90]];
  function pile(){
    var d='', b=17, y=0;
    BOOKS.forEach(function(k){ var l=k[0], r=l+k[1]; d+='L'+r+' '+y+'V'+(y-b)+'H'+l+'V'+y+'H'+r+'H'+l+'V'+(y-b*.5)+'H'+(l+20)+'H'+l+'V'+(y-b); y-=b; });
    BOOKS.slice().reverse().forEach(function(k){ y+=b; d+='L'+k[0]+' '+(y-b)+'V'+y; });
    return d;
  }
  function box(x,y,w,h){ return 'V'+(y-h/2)+'H'+(x-w)+'V'+(y+h/2)+'H'+x+'V'+(y-h/2)+'H'+(x-w)+'V'+y; }      // from the middle of its right side to the middle of its left
  var DRAW={
    // a desk with a clock, and a window on it
    utilpulse:{w:178,h:120,d:'L168 0V-46H146'+round(146,-46,13)+'H84V-54H124V-118H26V-54H70V-46H10V0',ins:[{x:26,y:-118,w:98,h:64,sky:'day',at:.8}]},
    // a table with a sheet for everyone
    meetingiq:{w:182,h:90,d:'L160 0V-42H178L150 -88H32L4 -42H20L36 -74H65L58 -42H20H72L76 -74H106L110 -42H72H124L117 -74H146L162 -42H124H178H22V0'},
    // a tower with one lit window
    crm:{w:112,h:182,d:'L90 0V-180H20V-150H90H20V-120H90H20V-90H90H20V-60H90H20V-30H43V-180V-30H67V-180V-30H90H20V0',ins:[{x:43,y:-120,w:24,h:30,cls:'t-lit',at:.9}]},
    // a scribble that turns into three tidy boxes
    utildraw:{w:214,h:96,d:'L208 0C222 -28 216 -80 188 -90C158 -100 142 -70 160 -52C178 -36 212 -46 206 -70C200 -94 164 -86 166 -62C168 -42 198 -32 190 -54C184 -72 152 -94 148 -78C144 -60 192 -66 182 -84C172 -98 158 -62 142 -62'+box(142,-62,36,30)+'H92'+box(92,-62,36,30)+'H42'+box(42,-62,36,30)+'C-2 -62 0 -30 0 0'},
    // a tent, with the night in it
    devhack:{w:186,h:126,d:'L172 0L90 -118L95 -125L90 -118L85 -125L90 -118L14 0H58L90 -84L122 0H58H0',ins:[{x:58,y:-84,w:64,h:84,sky:'night',cls:'t-tent',at:.62}]},
    // paper registers, piled up
    sih:{w:146,h:86,d:pile()},
    // a page, and the one line that was asked for
    rag:{w:132,h:132,d:'L112 0V-130H42L22 -110H42V-130L22 -110V0V-20H96C104 -20 104 -36 96 -36H40C32 -36 32 -52 40 -52H96C104 -52 104 -68 96 -68H40C32 -68 32 -84 40 -84H96C104 -84 104 -100 96 -100H52H96C104 -100 104 -84 96 -84H40C32 -84 32 -68 40 -68H96C104 -68 104 -52 96 -52H40C32 -52 32 -36 40 -36H96C104 -36 104 -20 96 -20H22V0',ins:[{x:34,y:-76,w:68,h:16,cls:'t-lit',at:.95}]}
  };
  // puts a drawing somewhere: f turns its numbers into numbers of the page
  function place(d,f){
    var t=d.match(/[LHVC]|-?[\d.]+/g), o='', c='L', x=0, y=0, i=0, n, j, p;
    while(i<t.length){
      if(/[A-Z]/.test(t[i])) c=t[i++];
      if(c==='H'||c==='V'){ if(c==='H') x=+t[i++]; else y=+t[i++]; p=f(x,y); o+='L'+p[0].toFixed(1)+' '+p[1].toFixed(1); continue; }
      n=c==='C'?3:1; o+=c;
      for(j=0;j<n;j++){ x=+t[i++]; y=+t[i++]; p=f(x,y); o+=p[0].toFixed(1)+' '+p[1].toFixed(1)+' '; }
    }
    return o;
  }

  var NS='http://www.w3.org/2000/svg';
  function words(id){
    var w=WORDS[id], at=id==='utilpulse'?' id="work"':id==='approach'?' id="approach"':'';
    return '<section class="t-s" data-t="'+id+'"'+at+'>'+(w.say?'<p class="t-say">'+w.say+'</p>':
      '<h3>'+w.n+'</h3><p>'+w.p+'</p><button class="t-more" data-story="'+id+'" aria-label="How it went: '+w.n+'">How it went'+Site.ico.arr+'</button>')+'</section>';
  }

  BODIES.t={
    n:'Out for a walk',
    d:'One line runs down the whole page. He walks it with you.',

    html:function(){
      return '<div class="t-way"><svg class="t-ink" aria-hidden="true"></svg><div class="t-hold"></div>'+Object.keys(WORDS).map(words).join('')+'<div class="t-man"></div></div>';
    },

    init:function(R){
      var way=R.querySelector('.t-way'), svg=R.querySelector('.t-ink'), hold=R.querySelector('.t-hold'), host=R.querySelector('.t-man');
      var quiet=Covers.quiet, ledge=document.getElementById('seework'), first=document.getElementById('first');
      var segs, inks, holds, texts, C, Y, S, P, size, dead=false, second=null;
      var LEAD=74;                                                          // the line is this far ahead of him

      // where the header's button ends, from the top of the body. The header only puts it there when the page is scrolled, so frame() keeps an eye on it
      var under0=0, wide0=0;
      function under1(){ var b=ledge.getBoundingClientRect().bottom, m=b-R.getBoundingClientRect().top; return m<-innerHeight?b-first.getBoundingClientRect().bottom:m; }

      // ---------- laying out the way
      function build(){
        var W=wide0=way.clientWidth, H=innerHeight, wide=W>760, k=wide?1.5:Math.max(.8,Math.min(1.1,(W-60)/330)), L=wide?Math.max(70,(W-980)/2):30, E=W-L;
        var x, y, tread=wide?44:27*k, riser=wide?30:22, fc=wide?.5:.72;
        size=wide?98:Math.round(68*Math.min(1,k)); S=0; P=0; segs=[]; inks=[]; holds=[]; C=[[-999,0]]; Y=[]; texts={};
        svg.textContent=''; hold.textContent='';

        function line(d){ var e=document.createElementNS(NS,'path'), l; e.setAttribute('d',d); svg.appendChild(e); l=e.getTotalLength(); e.style.strokeDasharray=l+' '+(l+20); inks.push({e:e,a:P,l:l,on:-1}); P+=l; return e; }
        function seg(o){ o.a=S; S+=o.len; o.b=S; segs.push(o); C.push([S,P]); return o; }
        function M(){ return 'M'+x.toFixed(1)+' '+y.toFixed(1); }
        function text(id,left,top,width){
          var e=way.querySelector('[data-t="'+id+'"]'); e.style.left=left+'px'; e.style.top=top+'px'; e.style.width=width+'px';
          texts[id]={e:e,y:top,h:e.offsetHeight,on:e.classList.contains('on')}; return texts[id];
        }
        // a floor, with or without a drawing in it. The drawing begins at x
        function flat(to,id){
          var d=to>x?1:-1, x0=x, y0=y, o={t:'flat',d:d,at:function(u){ return [x0+d*u,y0]; }}, D=id&&DRAW[id];
          o.len=Math.abs(to-x);
          if(D){
            var w=D.w*k, p0=P, a=S, f=function(px,py){ return [x0+d*px*k,y0+py*k]; };
            line(M()+'L'+f(D.w,0).join(' ')+place(D.d+'H0H'+D.w,f));
            C.push([a+w*.62,P],[a+w,P]);
            o.look=[x0+d*w*.5,y0-D.h*k*.62,a-40,a+w*.9];
            (D.ins||[]).forEach(function(q){
              var e=document.createElement('div'), l=f(d>0?q.x:q.x+q.w,q.y); e.className='t-in '+(q.cls||'');
              e.style.cssText='left:'+l[0]+'px;top:'+l[1]+'px;width:'+q.w*k+'px;height:'+q.h*k+'px'; e.innerHTML=q.sky?Site.sky(q.sky,q.sky==='day'?1:0):''; hold.appendChild(e);
              holds.push({e:e,p:p0+(P-p0)*q.at,on:false});
            });
            var b=document.createElement('button'); b.className='t-tap'; b.tabIndex=-1; b.setAttribute('aria-hidden','true'); b.dataset.story=id;
            b.style.cssText='left:'+Math.min(x0,x0+d*w)+'px;top:'+(y0-D.h*k)+'px;width:'+w+'px;height:'+D.h*k+'px'; hold.appendChild(b);
            x=x0+d*w;
          }
          if(Math.abs(to-x)>.5) line(M()+'L'+to+' '+y); x=to; return seg(o);
        }
        function table(e,n){ var l=e.getTotalLength(), m=Math.ceil(l/4), t=[], i, p; for(i=0;i<=m;i++){ p=e.getPointAtLength(l*i/m); t.push([p.x,p.y]); } return function(u){ var q=Math.max(0,Math.min(m-.001,u/l*m)), j=Math.floor(q), a=t[j], b=t[j+1]; return [a[0]+(b[0]-a[0])*(q-j),a[1]+(b[1]-a[1])*(q-j),Math.atan2(b[1]-a[1],Math.abs(b[0]-a[0])+.0001)*180/Math.PI,b[0]-a[0]]; }; }
        // over the edge at the side, down, and out flat at xm
        function slide(D,xm){
          var d=x>W/2?1:-1, X=d>0?E:L, r=Math.min(30,Math.abs(X-x)+4), e;
          e=line(M()+'C'+[x+d*(Math.abs(X-x)*.8),y,X,y+r*.5,X,y+r*1.7].join(' ')+'C'+[X,y+D*.6,X-(X-xm)*.42,y+D,xm,y+D].join(' '));
          x=xm; y+=D; return seg({t:'slide',go:.56,d:-d,len:e.getTotalLength(),at:table(e)});
        }
        function pole(D){
          var d=x>W/2?1:-1, X=d>0?E:L, r=14, y0=y, e;
          e=line(M()+'Q'+[X,y,X,y+r].join(' ')+'V'+(y+D-r)+'Q'+[X,y+D,X-d*r,y+D].join(' '));
          x=X-d*r; y+=D; return seg({t:'pole',go:.56,d:d,X:X,y0:y0,y1:y,len:D,at:function(u){ return [X,y0+u]; }});
        }
        function steps(n,d){
          var x0=x, y0=y, p=M(), i;
          for(i=0;i<n;i++) p+='h'+d*tread+'v'+riser;
          line(p); x+=d*tread*n; y+=riser*n;
          // he is lower just after the edge, and he only ever rests in the middle of a step
          return seg({t:'steps',d:d,len:tread*n,rest:function(u){ return tread*(Math.max(0,Math.min(n-1,Math.floor(u/tread)))+.5); },
            at:function(u){ var j=Math.floor(u/tread+.5), f=Math.max(0,Math.min(1,(u/tread-j+.14)/.36)); return [x0+d*u,y0+riser*Math.max(0,Math.min(n,j-1+f*f*(3-2*f)))]; }});
        }
        function gap(d){
          var g=wide?74:52*k, x0=x, y0=y, h=riser*1.5;
          line(M()+'q'+d*5+' 0 '+d*5+' 6v'+h); line('M'+(x+d*(g-5))+' '+(y+6+h)+'v-'+h+'q0 -6 '+d*5+' -6');
          x+=d*g; return seg({t:'gap',go:.5,d:d,len:g,at:function(u){ var q=u/g; return [x0+d*u,y0-size*.42*4*q*(1-q)]; }});
        }
        function bridge(to){
          var d=to>x?1:-1, x0=x, y0=y, w=Math.abs(to-x), deep=wide?46:30, M0=M(), o, e;
          function low(u){ var q=4*(u/w)*(1-u/w); return deep*(.5+.5*q)*q; }      // how deep it hangs where he is
          function rope(u){                                                 // two pieces that meet under his feet, tighter the further he is from the ends
            var q=u<=0||u>=w?0:4*(u/w)*(1-u/w), px=x0+d*u, py=y0+low(u), sag=deep*(1-.85*q);
            function part(ax,ay,bx,by){ return 'Q'+((ax+bx)/2).toFixed(1)+' '+((ay+by)/2+Math.abs(bx-ax)/w*sag).toFixed(1)+' '+bx.toFixed(1)+' '+by.toFixed(1); }
            return M0+(q?part(x0,y0,px,py)+part(px,py,x0+d*w,y0):part(x0,y0,x0+d*w,y0));
          }
          e=line(rope(0)); C.push([S+LEAD-6,P]); x=to;                      // it is all there before he sets foot on it
          o=seg({t:'bridge',d:d,len:w,rope:rope,e:e,at:function(u){ return [x0+d*u,y0+low(Math.max(0,Math.min(w,u)))]; }}); o.ink=inks[inks.length-1]; return o;
        }
        function ramp(d){                                                   // the end of the line: it rises, and curls up under his seat
          var up=wide?92:62, w=wide?190:112, c=wide?18:12, e=line(M()+'C'+[x+d*w*.45,y,x+d*w*.5,y-up,x+d*w,y-up].join(' '));
          x+=d*w; y-=up; seg({t:'ramp',go:.12,d:d,len:e.getTotalLength(),at:table(e)}); seg({t:'flat',d:d,len:0,at:(function(a,b){ return function(){ return [a,b]; }; })(x,y)});
line(M()+'h'+d*size*.5+'c'+[d*c*1.6,0,d*c*2.4,-c,d*c*2.4,-c*1.9].join(' ')+'c'+[0,-c*1.4,-d*c*2,-c*1.4,-d*c*2,-c*.1].join(' ')+'c'+[0,c*.9,d*c*1.2,c*.9,d*c*1.2,0].join(' ')); C.push([S+LEAD,P]);
        }

        // where the scroll has to be for each place: every floor in the middle of the screen, a little lower when he comes, a little higher when he leaves
        var F0=.6*H, Y1=-1e9, yy=0;
        function floor(from,first){                                         // segs from index `from` belong to the floor at y
          var c=0, i, cost=[]; for(i=from;i<segs.length;i++){ cost[i]=segs[i].len*(segs[i].t==='steps'?1.1:fc); c+=cost[i]; }
          var a=Math.max(Y1+20,first==null?y-c*.5:first), q=a, s0=segs[from-1];
          if(s0&&s0.go&&first==null){ var bar=wide?78:60, D0=y-yy, leave=Math.max(bar+size+26,(bar+H)/2-D0/2+size*.3); s0.go=Math.max(.08,Math.min(.9,(yy+F0-leave-Y1)/(a-Y1))); }      // he leaves a floor before it is up under the bar, and lands above the lower edge
          yy=y; Y.push([a,segs[from].a]);
          for(i=from;i<segs.length;i++){ q+=cost[i]; Y.push([q,segs[i].b]); } Y1=q;
        }

        // ---------- the score
        var MY=wide?64:44, TW=wide?430:W-26-(W-E)-40, from, t, D, U=wide?560:470, under=wide?44:32;
        function left(){ return x<W/2?L+MY:26; }                            // the words stand under the floor, the line goes down on the other side
        function lie(id,side){ return text(id,wide?(side<0?L+MY:E-MY-TW):side<0?L+MY:26,y+under,TW); }
        function down(t2,id,extra){ return Math.max(U,under+t2.h+(wide?70:52)+(id?DRAW[id].h*k:size)+(extra||0)); }

        // under the button. Without the header (dev.html) it hangs in the air at the top of the page
        head=!!(ledge&&first&&first.offsetHeight); var top=under0=head?under1():70, bx=W/2, seat=wide?128:92;
        if(head) bx=ledge.getBoundingClientRect().left+ledge.offsetWidth/2;
        var base=head?0:top+230;
        x=bx; y=top; line(M()+'V'+(y+seat-14)+'q0 14 14 14'); x=bx+14; y=top+seat; C.push([0,P]);
        flat(wide?bx+150:Math.min(E-26,bx+100)); floor(0,head?y-6:base-H*.2);
        var o=text('open',26,base+(wide?40:30),wide?380:210); if(wide) o.e.style.left=L+MY+'px';

        function sliding(id){                                               // down a slide, onto a floor that runs to the other side
          var w=DRAW[id].w*k, d=x>W/2?-1:1, end=d<0?L:E; D=arguments[1]; slide(D,end-d*(w+(wide?64:16))); from=segs.length; flat(end-d*(wide?34:24),null); 
        }
        function unit(id,kind,D){
          var side=x>W/2?1:-1, w=DRAW[id].w*k, end=side>0?L:E, n=wide?6:4, d=-side;
          if(kind==='slide') slide(D,end-d*(w+(wide?90:20)));
          else { pole(D-n*riser); from=segs.length; flat(x+d*(wide?30:8)); steps(n,d); }
          if(kind==='slide') from=segs.length;
          if(wide||kind==='slide') flat(end-d*(w+(wide?64:14)));
          else if(Math.abs(end-x)>w+12) flat(end-d*(w+6));
          flat(end-d*(wide?34:16),id); floor(from);
          t=lie(id,d);
        }
        unit('utilpulse','slide',(head?0:base)+(wide?440:Math.max(290,Math.round(H*.34)))-y);
        unit('meetingiq','pole',down(t,'meetingiq'));
        unit('crm','slide',down(t,'crm'));
        // the bridge
        D=under+t.h+(wide?150:118); pole(D); from=segs.length; flat(L+(wide?90:34)); bridge(E-(wide?90:34)); flat(E-(wide?34:24)); floor(from); t=lie('approach',1);
        unit('utildraw','slide',down(t,'utildraw'));
        unit('devhack','pole',down(t,'devhack'));
        unit('sih','slide',down(t,'sih'));
        // the gap
        D=under+t.h+(wide?150:118); pole(D); from=segs.length; flat(wide?W*.36:W*.7); gap(1); flat(E-(wide?34:24)); floor(from); t=lie('wins',1);
        unit('rag','slide',down(t,'rag'));
        D=under+t.h+(wide?170:130); pole(D); from=segs.length; flat(L+(wide?120:40)); steps(wide?6:4,1); flat(E-(wide?34:24)); floor(from); t=lie('now',1);
        D=Math.max(wide?420:330,under+t.h+(wide?170:130)); slide(D,W*.62); from=segs.length; flat(L+(wide?34:24)); floor(from); t=lie('stage',-1);
        D=under+t.h+(wide?200:170); pole(D); from=segs.length; flat(W*.5-(wide?160:60)); ramp(1); floor(from); y+=wide?92:62;
        t=text('end',wide?W/2-TW/2:26,y+under+(wide?26:16),wide?TW:W-52); t.e.style.textAlign='center';
        way.style.height=t.y+t.h+H*(wide?.4:.46)+'px';
        C.push([S+9999,P]);
        // the menu's words: the first floor and the bridge come to stand where he is
        way.querySelector('#work').setAttribute('data-off',Math.round(F0+under-20)); way.querySelector('#approach').setAttribute('data-off',Math.round(F0*.8));
      }

      function lerp(T,v){ var a=0, b=T.length-1, m; if(v<=T[0][0]) return T[0][1]; if(v>=T[b][0]) return T[b][1]; while(b-a>1){ m=(a+b)>>1; if(T[m][0]<=v) a=m; else b=m; } return T[b][0]===T[a][0]?T[b][1]:T[a][1]+(T[b][1]-T[a][1])*(v-T[a][0])/(T[b][0]-T[a][0]); }
      function find(s){ for(var i=0;i<segs.length;i++) if(s<=segs[i].b-(segs[i].go?.6:0)) return segs[i]; return segs[segs.length-1]; }      // the end of a slide is already the floor

      // ---------- the pen
      function pen(s){
        var p=quiet?P+1:lerp(C,s+LEAD);
        inks.forEach(function(i){
          var on=p<=i.a?0:p>=i.a+i.l?1:2; if(on===i.on&&on!==2) return;
          if(on!==2||i.on!==2){ i.e.style.visibility=on?'':'hidden'; i.on=on; if(on===1) i.e.style.strokeDasharray='none'; else i.e.style.strokeDasharray=i.l+' '+(i.l+20); }
          i.e.style.strokeDashoffset=on===2?(i.a+i.l-p).toFixed(1):0;
        });
        holds.forEach(function(h){ var on=p>=h.p; if(on!==h.on){ h.on=on; h.e.classList.toggle('on',on); } });
      }

      // ---------- him
      var man=null, cur=0, v=0, aim=0, state='sit', free=0, last=0, timer=0, seg=null, face=1, roped=null;
      function rad(a){ return a*Math.PI/180; }
      // The point he is fixed to is always the place on the line where his feet or his seat are. Between two kinds of way it glides over
      var off=[0,0], at0=[0,0], at1=[0,0], kind='', t1=0, now=0;
      function put(k,x,y){
        at1=[x,y];
        if(k!==kind){ if(kind) off=[at0[0]-x,at0[1]-y]; t1=now; kind=k; if(Math.abs(off[0])+Math.abs(off[1])>size*2) off=[0,0]; if(k!=='hands') man.reach(null); }
        var q=Math.min(1,(now-t1)/150), e=1-(q<.5?4*q*q*q:1-Math.pow(2-2*q,3)/2); at0=[x+off[0]*e,y+off[1]*e]; man.place(at0[0],at0[1]);
      }
      // his own poses are blended in once, and after that they follow the line from frame to frame
      function wear(k,pose){ if(state!==k){ state=k; free=now+150; man.pose(pose,150); } else if(now>=free) man.pose(pose,0); }
      function sliding(q){ return {on:'seat',lean:-24+q*.3,head:6,arm:[118-q*.2,14],arm2:[-50,-14],leg:[97-q*.95,3],leg2:[91-q*.95,8]}; }
      function holding(a){ return {hip:[-9,-29-Math.abs(a)*3],lean:4+a*3,head:-16,arm:[136,34],arm2:[136,34],leg:[58+a*14,90+a*18,-10],leg2:[48-a*14,76-a*18,-10]}; }
      function act(){
        var u, p, f, z=size/100, q, a;
        seg=find(cur); u=cur-seg.a; p=seg.at(u); f=v>4?seg.d:v<-4?-seg.d:face;
        if(roped&&roped!==seg){ roped.e.setAttribute('d',roped.rope(0)); roped=null; }
        if(seg.t==='bridge'&&seg.ink.on===1){ roped=seg; seg.e.setAttribute('d',seg.rope(u)); }
        if(seg.t==='slide'&&v>=0){                                          // down: he sits, leans back, and his legs follow the line
          q=p[2]; face=seg.d; man.face(face); put('seat',p[0]+Math.sin(rad(q))*seg.d*6*z,p[1]-Math.min(1,Math.abs(q)/20)*1.4*z);
          wear('slide',sliding(state==='slide'?q:seg.at(u+size)[2])); return;
        }
        if(seg.t==='pole'||seg.t==='slide'&&p[2]>34){                       // down a pole with folded legs, and hand over hand up again. His hands are on the line
          face=seg.t==='pole'?seg.d:-seg.d; a=v<0?Math.sin(cur/(size*.5)*2*Math.PI):0; man.face(face); put('hands',p[0],p[1]);
          man.reach({near:seg.at(Math.max(2,u-(76+a*8)*z)),far:seg.at(Math.max(2,u-(66-a*8)*z))}); wear('pole',holding(a)); return;
        }
        put('feet',p[0],p[1]);
        if(state==='slide'){ var on=sliding(0); on.on='feet'; man.pose(on,0); man.pose('stand',280); state='turn'; if(!hurry) still=now+270; return; }      // from here on he is on his feet, and they are on the line
        if(seg.t==='gap'){ face=f; man.face(f); man.scrub('jump',(f===seg.d?u:seg.len-u)/seg.len*.62+.2); state='gap'; return; }
        if(state!=='sit'&&state!=='rise'){
          if(Math.abs(v)<14&&Math.abs(aim-cur)<3){ if(state!=='stand'){ state='stand'; man.pose('stand',300); rest(); } return; }
          face=f; clearTimeout(timer);
          if(Math.abs(v)>size*5){ man.face(f); man.scrub('run',p[0]*f/(118*z)); }
          else man.stride(p[0]);
          state='walk';
        }
      }
      function gaze(){ var l=seg&&seg.look; if(l&&cur>l[2]&&cur<l[3]) man.look(l[0],l[1]); else man.look(null); }
      // he stands for a while, then he sits down where he is. At the end he sits down at once
      function rest(){ clearTimeout(timer); timer=setTimeout(function(){ if(dead||state!=='stand'||(seg.t!=='flat'&&seg.t!=='steps')) return; state='sit'; man.look(null); man.play('sitdown',{ms:900}); },cur>=S-2?500:2600); }

      function goal(t){
        var g=lerp(Y,F-t), i, s; if(quiet) return g;
        for(i=0;i<segs.length;i++){
          s=segs[i]; if(g<=s.a||g>=s.b) continue; if(s.rest) return s.a+s.rest(g-s.a); if(!s.go) continue;
          if(cur<=s.a+1) return g>s.a+s.len*s.go?s.b:s.a;                       // he waits at the edge, and then he goes all the way
          if(cur>=s.b-1) return g<s.a+s.len*s.go*.55?s.a:s.b;
          if(cur>s.a&&cur<s.b) return aim>=s.b?s.b:aim<=s.a?s.a:v>=0?s.b:s.a;
          return cur<s.a?(g>s.a+s.len*s.go?s.b:s.a):(g<s.a+s.len*s.go*.55?s.a:s.b);
        }
        return g;
      }
      var F=0, looked=0, head=false, still=0, free1=null, sat=false, hurry=false;
      // At an edge he stops. He turns round completely, sits down on it, and only then lets go. He never turns on the way
      function edge(n){
        var up=aim<cur, i, s, m, best=null, f;
        if(free1&&(cur<free1.a-.6||cur>free1.b+.6||(free1.up?cur<=free1.a+.6:cur>=free1.b-.6))) free1=null;
        for(i=0;i<segs.length;i++){ s=segs[i]; if(s.t!=='slide'&&s.t!=='gap'||s===free1) continue; m=up?s.b:s.a; if(up?(cur>=m-.6&&aim<m-.6):(cur<=m+.6&&aim>m+.6)){ best=s; if(!up) break; } }
        if(best){
          m=up?best.b:best.a; if(Math.abs(cur-m)>3){ aim=m; return false; }
          cur=m; f=up?-best.d:best.d;
          if(f!==face){ turn(n,f); return true; }
          if(best.t==='slide'&&!up&&!sat&&!hurry){ var p=best.at(0); sat=true; v=0; put('seat',p[0],p[1]); man.pose('sit',300); state='ledge'; still=n+340; return true; }
          sat=false; best.up=up; free1=best; return false;
        }
        s=find(up?cur-.7:cur+.7); if(Math.abs(aim-cur)<6||s.t==='slide'||s.t==='gap'||s.t==='pole'||seg&&seg.go&&cur>seg.a+.6&&cur<seg.b-.6||state==='slide') return false;
        f=up?-s.d:s.d; if(f!==face){ turn(n,f); return true; }
        return false;
      }
      function turn(n,f){ var s=find(cur), p=s.at(cur-s.a); face=f; v=0; clearTimeout(timer); put('feet',p[0],p[1]); man.face(f); man.pose('stand',200); state='turn'; still=n+(hurry?120:250); }
      function show(t){ var k, q; for(k in texts){ q=texts[k]; if(!q.on&&t+q.y<innerHeight*.72){ q.on=true; q.e.classList.add('on'); } } }

      function frame(n){
        now=n; var t=R.getBoundingClientRect().top, dt=last?Math.min(.05,(n-last)/1000):.016, far, w;
        if(head&&t>innerHeight*.5){ var m=under1(), same=Math.abs(m-looked)<1; looked=m; if(same&&Math.abs(m-under0)>1){ start(); Site.wire(R); } }
        show(t); if(quiet||!man) return false;
        aim=goal(t); far=aim-cur; hurry=Math.abs(far)>innerHeight*.75; w=at0[1]+t;
        if(Math.abs(far)>innerHeight*(w>90&&w<innerHeight+20?1.7:.5)){ cur=Math.max(0,Math.min(S,aim-(far>0?1:-1)*150)); state='walk'; v=0; far=aim-cur; still=0; free1=null; sat=false; }
        if(state==='sit'){ if(Math.abs(far)<8){ last=0; return false; } state='rise'; free=n+330; clearTimeout(timer); man.play('standup',{ms:430}); }
        if(state==='rise'){ last=n; if(n<free) return true; state='walk'; }
        if(still){ if(n<still){ put(kind,at1[0],at1[1]); last=n; return true; } still=0; }
        if(edge(n)){ last=n; pen(cur); return true; } far=aim-cur;
        // he follows: quick when he is far behind, gently at the end. On a slide he never crawls
        w=far*5.4; if(seg&&seg.go&&Math.abs(far)>2){ var least=seg.t==='gap'?size*2.2:seg.t==='ramp'?size*1.2:v<0&&seg.t!=='gap'?size*3.2:size*4.6; if(Math.abs(w)<least) w=far>0?least:-least; }
        v+=(w-v)*Math.min(1,dt*(seg&&seg.go?9:11)); if(Math.abs(v*dt)>Math.abs(far)&&v*far>0) v=far/dt*.9;
        cur=Math.max(0,Math.min(S,cur+v*dt)); if(Math.abs(aim-cur)<.4&&Math.abs(v)<20){ cur=aim; v=0; }
        act(); gaze(); pen(cur); last=n;
        if(cur===aim&&v===0&&state==='stand'&&n-t1>160){ last=0; return false; }
        return true;
      }

      function start(){
        F=innerHeight*.6; build(); seg=null;
        if(!window.Man||!Man.mount){ quiet=true; pen(0); return; }
        var t=R.getBoundingClientRect().top;
        if(man) man.kill(); man=Man.mount(host,{size:size,x:0,y:0,dir:1,pose:'sit'}); clearTimeout(timer); kind=''; roped=null; face=1;
        aim=goal(t); cur=aim; seg=find(cur); v=0;
        if(cur<=1||quiet){ cur=Math.min(segs[0].b,size*.55); state='sit'; Y[0][1]=cur; var p=segs[0].at(cur); man.place(p[0],p[1]); man.pose('sit',0); }
        else { state='walk'; cur=Math.max(0,cur-120); }      // he is on his way when you come
        if(quiet){ var q=segs[segs.length-1].at(0); if(second) second.kill(); second=Man.mount(host,{size:size,x:q[0],y:q[1],dir:1,pose:'sit'}); }
        pen(cur); if(!quiet&&state==='walk') act(); show(t); 
      }
      start();
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead){ start(); Site.wire(R); Site.kick(); } });

      return {frame:frame,
        size:function(){ if(way.clientWidth===wide0) return; start(); Site.wire(R); Site.kick(); },
        mark:function(){ var t=R.getBoundingClientRect().top; return t<innerHeight*.5&&t>-R.offsetHeight+innerHeight*.5?{k:lerp(Y,F-t)/S}:null; },
        back:function(o){ var s=o.k*S, i; for(i=1;i<Y.length;i++) if(Y[i][1]>=s){ var a=Y[i-1], b=Y[i], y=a[0]+(b[0]-a[0])*(b[1]===a[1]?0:(s-a[1])/(b[1]-a[1])); window.scrollTo(0,scrollY+R.getBoundingClientRect().top+y-F); break; } },
        kill:function(){ dead=true; clearTimeout(timer); if(man) man.kill(); if(second) second.kill(); }};
    }
  };
})();
