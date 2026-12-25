// The quiet set of moving pictures, for the calmer bodies (f and on): Covers.D['<project>-calm'], used as data-cover="<project>-calm".
// One thing in the window, one slow thing that moves, and the rest of the window left empty. The engine is in covers.js.
//
// Every picture stands on a stage (.q-st) that is 100 units wide. One unit is --s, set per picture in covers-calm.css
// from the width and the height of the window, so a picture keeps its proportions in any window.
// All movements are in percent of the thing that moves. Nothing has to be measured again when a window changes size.
(function(){
  var X=Covers.kit, act=X.act, rnd=X.rnd, D=Covers.D, IO=X.IO;
  var SOFT='cubic-bezier(.45,0,.2,1)';
  function scene(id,o){ D[id+'-calm']=o; }
  function each(a,f){ return a.map(f).join(''); }
  function many(n,f){ var o='', i; for(i=0;i<n;i++) o+=f(i); return o; }
  function svg(cls,box,inside){ return '<svg class="q-s '+cls+'" viewBox="'+box+'">'+inside+'</svg>'; }
  function slide(x){ return {transform:'translateX('+x+'%)'}; }
  // fades: moves for act() that show something at one second and put it away at another
  function on(t,d,t2,d2){ return [[t,d,{opacity:1},'ease-in-out'],[t2,d2,{opacity:0},'ease-in-out']]; }

  // ------------------------------------------------------------------ UtilPulse
  // One working day from nine to six. The bar fills while the mouse moves. When the person stops, the mouse stands still,
  // and only a thin thread goes on. Then they are back.
  (function(){
    // the bar is never shorter than the drop it begins with (FIRST), SPEED is percent of the day in a second
    var S=.5, FIRST=9, SPEED=9, AWAY=[46,63], END=S+(100-FIRST)/SPEED;
    function sec(p){ return S+(p-FIRST)/SPEED; }
    scene('utilpulse',{T:12.8,ttl:'UtilPulse',at:2.4,fin:8.6,
      html:function(){
        return '<div class="q-st q-day"><div class="q-word"><b>working</b><b>away</b></div>'+
          '<div class="q-track"><div class="q-fill"><div class="q-past"><i style="left:0;width:'+AWAY[0]+'%"></i><u style="left:'+AWAY[0]+'%;width:'+(AWAY[1]-AWAY[0]+4)+'%"></u><i style="left:'+AWAY[1]+'%;right:0"></i></div></div></div>'+
          '<div class="q-ride"><svg class="q-cur" viewBox="0 0 24 24"><path d="M5 3l14 8.200-6.300 1.600-3.200 5.900z"/></svg></div><small>9</small><small>6</small></div>';
      },
      run:function(C){
        var T=C.T, go=END-S;
        act(C,'.q-fill',{transform:'translateX('+(FIRST-100)+'%)',opacity:1},[[S,go,slide(0),'linear'],[END+.6,.8,{opacity:0},'ease-in-out'],[END+1.45,0,slide(FIRST-100)],[END+1.5,.6,{opacity:1},'ease-in-out']]);
        act(C,'.q-past',slide(100-FIRST),[[S,go,slide(0),'linear'],[END+1.45,0,slide(100-FIRST)]]);
        act(C,'.q-past i:last-child',{opacity:0},[[sec(AWAY[1]+4),.45,{opacity:1},'ease-in-out'],[END+1.45,0,{opacity:0}]]);      // it too comes as a drop
        // the mouse: with the day, still, catching up, with the day again, home
        act(C,'.q-ride',slide(FIRST),[[S,(AWAY[0]-FIRST)/SPEED,slide(AWAY[0]),'linear'],[sec(AWAY[1])-.6,1,slide(AWAY[1]+.4*SPEED),SOFT],[sec(AWAY[1])+.4,(100-AWAY[1])/SPEED-.4,slide(100),'linear'],[END+.5,1.6,slide(FIRST),IO]]);
        var wave=[]; [[S,sec(AWAY[0])-.3],[sec(AWAY[1])+.4,END]].forEach(function(p){
          var n=Math.round((p[1]-p[0])/.8), i;
          for(i=0;i<n;i++) wave.push([p[0]+i*(p[1]-p[0])/n,(p[1]-p[0])/n,{transform:'translateY('+(i===n-1?0:i%2?-14:16)+'%)'},'ease-in-out']);
        });
        act(C,'.q-cur',{transform:'translateY(0%)'},wave);
        var a=sec(AWAY[0]), b=sec(AWAY[1]);
        act(C,'.q-word b:first-child',{opacity:1},[[a+.1,.4,{opacity:0},'ease-in-out'],[b+.2,.5,{opacity:1},'ease-in-out']]);
        act(C,'.q-word b:last-child',{opacity:0},on(a+.4,.5,b-.1,.4));
      }});
  })();

  // ------------------------------------------------------------------ MeetingIQ
  // A voice comes in from the left and becomes a line. The line is broken, so the light turns round, takes the other way,
  // and still ends in a note.
  (function(){
    var Y=17, LOW=39, GAP=[37,47], FORK=24, BACK=58, NOTE=67;
    function voice(x){ var a=x>15?0:x>3?(15-x)/12:1; return Y+a*a*(3-2*a)*6.5*Math.sin(x*.66+.6)*(.66+.34*Math.sin(x*.29+1)); }
    // the way round: down, along, up again. u from 0 to 1
    function round(u){
      var s=u<.5?0:1, v=u<.5?u*2:u*2-1, w=1-v, mid=(FORK+BACK)/2, a=s?[mid,LOW]:[FORK,Y], d=s?[BACK,Y]:[mid,LOW], k=9.5;
      return [w*w*w*a[0]+3*w*w*v*(a[0]+k)+3*w*v*v*(d[0]-k)+v*v*v*d[0],w*w*w*a[1]+3*w*w*v*a[1]+3*w*v*v*d[1]+v*v*v*d[1]];
    }
    function line(p){ return 'M'+p.map(function(q){ return q[0].toFixed(2)+' '+q[1].toFixed(2); }).join('L'); }
    function range(n,f){ var o=[], i; for(i=0;i<=n;i++) o.push(f(i/n)); return o; }
    // where the light is: [second, x, y]. It comes in along the voice at one steady pace.
    var IN=-17, way=[], far=[0];
    var come=range(130,function(u){ var x=IN+u*(GAP[0]-2.2-IN); return [x,voice(x)]; });
    come.forEach(function(p,i){ if(i) far.push(far[i-1]+Math.hypot(p[0]-come[i-1][0],p[1]-come[i-1][1])); });
    come.forEach(function(p,i){ way.push([.1+4.4*far[i]/far[130],p[0],p[1]]); });
    way.push([5.1,GAP[0]-2.2,Y]);
    range(8,function(u){ var e=u*u*(3-2*u); way.push([5.1+.9*u,GAP[0]-2.2+(FORK-GAP[0]+2.2)*e,Y]); });
    range(40,function(u){ var p=round(u); way.push([6.05+3.0*u,p[0],p[1]]); });
    way.push([9.6,NOTE,Y]);
    // The line behind the light stays lit. Two pieces: the way to the gap, and the way round it. Each lies in a frame (.q-run)
    // whose right edge goes with the light, while the drawing inside it (.q-in) is pushed back by as much and so stands still.
    var LEFT=80;                                                           // the frame begins 80 units before the stage
    function lit(d){ return '<div class="q-run"><div class="q-in"><div>'+svg('q-way','0 0 100 50','<path d="'+d+'"/>')+'</div></div></div>'; }
    function edge(x,back){ return {transform:'translateX('+(back?-1:1)*(x-100)/(100+LEFT)*100+'%)'}; }
    scene('meetingiq',{T:13,ttl:'MeetingIQ',at:2.6,fin:11.2,
      html:function(){
        return '<div class="q-st q-meet">'+svg('q-way','0 0 100 50',
            '<path d="'+line(range(150,function(u){ var x=-75+u*(GAP[0]+75); return [x,voice(x)]; }))+'"/><path d="M'+GAP[1]+' '+Y+'H'+(NOTE+2)+'"/><path d="'+line(range(48,round))+'"/>')+
          lit(line(come)+'H'+GAP[0])+lit(line(range(48,round))+'H'+(NOTE+2))+'<div class="q-go"><i></i></div>'+
          '<div class="q-note"><i></i><i></i><i></i><div class="q-lit"><b>for you</b><i></i><i></i><u>'+svg('q-tick','0 0 24 24','<path d="M7 12.500l3.500 3.500L17 9"/>')+'</u></div></div></div>';
      },
      run:function(C){
        var T=C.T, runs=C.el.querySelectorAll('.q-run'), go={transform:'translate('+IN+'%,'+voice(IN)*2+'%)',opacity:0};
        // each stop of the light as a move that lasts from the stop before it
        function along(first,last,f){ return way.slice(first,last).map(function(p,i){ var q=way[first+i-1]||[0]; return [q[0],p[0]-q[0],f(p),'linear']; }); }
        var turn=way.findIndex(function(p){ return p[0]>=6.04; });
        act(C,'.q-go',go,along(0,way.length,function(p){ return {transform:'translate('+p[1].toFixed(2)+'%,'+(p[2]*2).toFixed(2)+'%)',opacity:1}; })      // the stage is 100 by 50, so y counts double
          .concat([[way[way.length-1][0],.3,{opacity:0},'linear'],[T-.05,0,go]]));
        [[IN,0,turn],[FORK,turn,way.length]].forEach(function(r,i){
          act(C,[runs[i]],edge(r[0]),along(r[1],r[2],function(p){ return edge(p[1]); }).concat([[T-.05,0,edge(r[0])]]));
          act(C,[runs[i].firstChild],edge(r[0],1),along(r[1],r[2],function(p){ return edge(p[1],1); }).concat([[T-.05,0,edge(r[0],1)]]));
          act(C,[runs[i].firstChild.firstChild],{opacity:0},[[i?6.05:.02,.05,{opacity:1},'linear'],[11.8,.9,{opacity:0},'ease-in-out']]);
        });
        act(C,'.q-lit',{opacity:0},on(9.5,1,11.8,.8));
        act(C,'.q-note>i:first-child',{opacity:1},[[9.2,.4,{opacity:0},'linear'],[12.55,.4,{opacity:1},'linear']]);
        act(C,'.q-note',{transform:'translateY(0%) rotate(3deg)'},[[9.5,1.2,{transform:'translateY(-3%) rotate(0deg)'},SOFT],[11.8,1.1,{transform:'translateY(0%) rotate(3deg)'},'ease-in-out']]);
      }});
  })();

  // ------------------------------------------------------------------ Real estate CRM
  // A tower. A window lights up and says which flat it is, then another one.
  (function(){
    var COLS=3, ROWS=6, X0=12.5, Y0=20, DX=9.2, DY=13.4, W=6.2, H=8.2;
    var PICK=[[1,2],[4,1]];                                                // [row from the top, column]
    function px(c){ return X0+c*DX; }
    function py(r){ return Y0+r*DY; }
    scene('crm',{T:12,ttl:'Real estate CRM',smp:1,at:1.2,fin:3,
      html:function(){
        return '<div class="q-st q-crm">'+svg('q-tow','0 0 100 100',
            '<defs><linearGradient id="q-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9DDF0"/><stop offset="1" stop-color="#E3EEF8"/></linearGradient><linearGradient id="q-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DBFDE"/><stop offset="1" stop-color="#C6DAEC"/></linearGradient></defs>'+
            '<rect x="15" y="7" width="9" height="5" rx="1" fill="#9DBFDE"/><rect x="16.500" y="11" width="1" height="4" fill="#9DBFDE"/><rect x="21.500" y="11" width="1" height="4" fill="#9DBFDE"/>'+
            '<polygon points="42,14.500 50.500,18.500 50.500,101 42,101" fill="url(#q-e)"/><rect x="8" y="14.500" width="34.200" height="87" fill="url(#q-f)"/><rect x="7" y="13" width="35.600" height="2.200" rx=".6" fill="#B4CFE7"/>'+
            many(ROWS,function(r){ return many(COLS,function(c){ return '<rect x="'+px(c)+'" y="'+py(r)+'" width="'+W+'" height="'+H+'" rx=".9" fill="#F6FAFE"/>'; })+'<rect x="10.500" y="'+(py(r)+H+.9)+'" width="29.200" height=".9" rx=".45" fill="#B4CFE7"/>'; }))+
          each(PICK,function(p,i){
            var x=px(p[1]), y=py(p[0]);                                    // the line of its floor runs out of the house and carries the name
            return '<div class="q-pick" style="top:'+(y+H/2)+'%"><s style="left:'+(x+W/2)+'%"></s><i style="left:'+x+'%"></i><u></u><b>flat '+(ROWS-p[0])+'0'+(p[1]+1)+'</b></div>';
          })+'</div>';
      },
      run:function(C){
        var p=C.el.querySelectorAll('.q-pick');
        act(C,[p[0]],{opacity:1},[[5.1,.9,{opacity:0},'ease-in-out'],[11,.98,{opacity:1},'ease-in-out']]);
        act(C,[p[1]],{opacity:0},on(5.6,1,10.6,.9));
      }});
  })();

  // ------------------------------------------------------------------ UtilDraw
  // Three words of a sentence step apart and turn out to be a flowchart.
  (function(){
    // each word: where it stands in the chart (centre, percent of the stage) and where in the sentence
    var W=[['boil',12,26,','],['taste',50,49.6,','],['pour',88,75.6,'']], BIG=1.5;
    scene('utildraw',{T:11.5,ttl:'UtilDraw',at:.6,fin:7,
      html:function(){
        return '<div class="q-st q-chart">'+
          '<div class="q-box" style="left:0"></div><div class="q-box q-dia"></div><div class="q-box" style="left:76%"></div>'+
          svg('q-arr','0 0 100 48','<path d="M26.200 22.500H31.600M29.400 20.300l2.200 2.200-2.200 2.200"/>')+svg('q-arr','0 0 100 48','<path d="M67.800 22.500H73.200M71 20.300l2.200 2.200-2.200 2.200"/>')+svg('q-loop','0 0 100 48','<path d="M50 41V43a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V34"/><path d="M10 36.200L12 34l2 2.200"/>')+
          each(W,function(w){ return '<div class="q-w" style="left:'+(w[1]-50)+'%"><b>'+w[0]+'<i>'+w[3]+'</i></b></div>'; })+'</div>';
      },
      run:function(C){
        act(C,'.q-w',function(e,i){ return {transform:'translateX('+(W[i][2]-W[i][1])+'%) scale('+BIG+')'}; },function(e,i){
          return [[2,1.8,{transform:'translateX(0%) scale(1)'},SOFT],[9.7,1.6,{transform:'translateX('+(W[i][2]-W[i][1])+'%) scale('+BIG+')'},SOFT]];
        });
        act(C,'.q-w i',{opacity:1},[[2,.5,{opacity:0},'linear'],[10.8,.5,{opacity:1},'linear']]);
        act(C,'.q-box',function(e,i){ return {opacity:0,transform:(i===1?'rotate(45deg) ':'')+'scale(.8)'}; },function(e,i){
          var r=i===1?'rotate(45deg) ':'';
          return [[2.9,1.2,{opacity:1,transform:r+'scale(1)'},SOFT],[9.5,.7,{opacity:0,transform:r+'scale(.9)'},'ease-in-out']];
        });
        act(C,'.q-arr',{opacity:0,transform:'translateX(-1.500%)'},function(e,i){ return [[4.2+i*.7,.7,{opacity:1,transform:'translateX(0%)'}],[9.2,.5,{opacity:0},'linear']]; });
        act(C,'.q-loop',{opacity:0},on(5.8,.8,9.2,.5));
      }});
  })();

  // ------------------------------------------------------------------ DevHack
  // A field of dots, all the companies that were asked. One says yes, and then the ones around it do.
  (function(){
    var COLS=25, ROWS=17, P=10, CX=10, CY=8, RINGS=5;                       // a square window sees the middle 17 columns
    // the word stands on three dots and its tail hangs over a fourth
    function word(x,y){ return y===CY&&x>=CX&&x<CX+4||y===CY+1&&x===CX+1; }
    scene('devhack',{T:12.5,ttl:'DevHack',at:2.6,fin:9,
      html:function(){
        var base='', ring=[], r=rnd(23), x, y, d, e, a, k, c, i, t;
        function dot(size,more){ return '<circle cx="'+(x*P+5)+'" cy="'+(y*P+5)+'" r="'+size.toFixed(2)+'"'+(more||'')+'/>'; }
        for(i=0;i<RINGS;i++) ring.push('');
        for(y=0;y<ROWS;y++) for(x=0;x<COLS;x++){
          a=r(); c=r(); if(word(x,y)) continue;
          e=Math.hypot((x-11.500)/9.500,(y-CY)/7.500);                          // the field thins out towards the edge of the window
          if(e<1.080) base+=dot(1.750*Math.sqrt(1.120-e*e*.92));
          t=Math.atan2(y-CY,x-CX-1.200);                                       // yeses do not spread in a circle: further to one side, less to another
          d=Math.hypot((x-CX-1.200)/1.150,y-CY)*(1-.2*Math.sin(2*t+.6)-.16*Math.sin(3*t+2))+a*.8;
          k=Math.max(0,Math.floor(d*1.050-1.150));
          if(k<RINGS&&c>[0,0,.2,.52,.8][k]) ring[k]+=dot(3.050-k*.27,' fill="'+['#0B2E63','#1F7FC0','#6BAADA'][Math.min(2,Math.floor(c*1.300+k*.45))]+'"');
        }
        var box='0 0 '+COLS*P+' '+ROWS*P, f=function(cls,h){ return svg(cls,box,h).replace('<svg','<svg preserveAspectRatio="xMidYMid slice"'); };
        return '<div class="q-field">'+f('q-all',base+'<circle cx="'+(CX*P+5)+'" cy="'+(CY*P+5)+'" r="4.400" class="q-one"/><text x="'+(CX*P+13)+'" y="'+(CY*P+9.400)+'">yes</text>')+ring.map(function(h){ return f('q-ring',h); }).join('')+'</div>';
      },
      run:function(C){
        act(C,'.q-ring',{opacity:0},function(e,i){ return on(1.1+i*1.25,1.5,11.1-i*.3,1.2); });
      }});
  })();

  // ------------------------------------------------------------------ Smart India Hackathon
  // Registers filled in by hand, from many places, settle into one clear sheet with one clear curve.
  (function(){
    var AT=[[-72,-26,-11],[13,-38,6],[70,-14,12],[-42,38,8],[40,37,-8]], SMALL=.46;      // where each one lies: percent of a sheet, and its turn
    // a page of a register: ruled lines, and on them words in a hurry
    function scrawl(s){
      var r=rnd(s), o='', i, x, y, d, n, end;
      for(i=0;i<5;i++){
        y=16+i*11; x=7; d=''; end=26+r()*15;
        while(x<end){
          d+='M'+x.toFixed(1)+' '+y;
          for(n=2+Math.floor(r()*3);n>0;n--) d+='q'+(.5+r()*.6).toFixed(1)+' '+(-2-r()*(r()>.7?4.500:2)).toFixed(1)+' '+(1.1+r()*.5).toFixed(1)+' '+(-.4*r()).toFixed(1)+'q'+(.3*r()).toFixed(1)+' '+(1.2+r()).toFixed(1)+' '+(.8+r()*.6).toFixed(1)+' '+(.2*r()).toFixed(1);
          x+=8+r()*4;
        }
        o+='<path class="q-rule" d="M6 '+(y+2)+'H44"/><path d="'+d+'"/>';
      }
      return o;
    }
    function lie(p){ return 'translate('+p[0]+'%,'+p[1]+'%) rotate('+p[2]+'deg) scale('+SMALL+')'; }
    scene('sih',{T:12.5,ttl:'Smart India Hackathon',at:.8,fin:8.5,
      html:function(){
        return '<div class="q-st q-reg">'+AT.map(function(p,i){
          return '<div class="q-sheet">'+svg('q-hand','0 0 50 68',scrawl(31+i*17))+(i===AT.length-1?'<div class="q-clear"><b></b>'+svg('q-curve','0 0 50 68','<path class="q-under" d="M7 54C19 54 22 28 31 28C37 28 38 38 43 41.500V58H7Z"/><path d="M7 54C19 54 22 28 31 28C37 28 38 38 43 41.500"/><circle cx="31" cy="28" r="2.700"/>')+'</div>':'')+'</div>';
        }).join('')+'</div>';
      },
      run:function(C){
        act(C,'.q-sheet',function(e,i){ return {transform:lie(AT[i])}; },function(e,i){
          return [[1.2+i*.75,1.9,{transform:'translate(0%,0%) rotate(0deg) scale(1)'},SOFT],[10.2,2.1,{transform:lie(AT[i])},SOFT]];
        });
        // a sheet that is covered by the next one goes out of sight, or five shadows would lie on each other
        act(C,'.q-sheet:not(:last-child)',{opacity:1},function(e,i){ return [[3.9+i*.75,.2,{opacity:0},'linear'],[10.2,.8,{opacity:1},'ease-in-out']]; });
        act(C,'.q-clear',{opacity:0},on(5.7,1.1,9.5,.9));
      }});
  })();

  // ------------------------------------------------------------------ Multi-modal RAG
  // A number in a table and a bar in a chart turn out to be the same thing.
  (function(){
    var BARS=[26,38,62,48,32];
    scene('rag',{T:10.5,ttl:'Multi-modal RAG',smp:1,at:2.4,fin:6,
      html:function(){
        return '<div class="q-st q-rag"><div class="q-tab">'+many(12,function(i){ return i===5?'<div class="q-hit"><u></u><b>42</b></div>':'<div><i style="width:'+[46,34,40,52,30,0,38,46,32,44,36,42][i]+'%"></i></div>'; })+'</div>'+
          '<div class="q-bars">'+each(BARS,function(h,i){ return '<i style="height:'+h+'%">'+(i===2?'<u></u>':'')+'</i>'; })+'</div>'+
          '<div class="q-show"><div>'+svg('q-join','0 0 40 30','<path d="M0 18.750C12 18.750 11 6 22 6C31 6 35 9.500 35 18.400"/>')+'</div></div></div>';
      },
      run:function(C){
        act(C,'.q-hit u',{opacity:0},on(.7,1,8.6,1.2));
        act(C,'.q-show',{transform:'translateX(-101%)',opacity:0},[[1.65,0,{opacity:1}],[1.7,2,slide(0),SOFT],[8.6,1.2,{opacity:0},'ease-in-out'],[10.4,0,slide(-101)]]);
        act(C,'.q-show>div',slide(101),[[1.7,2,slide(0),SOFT],[10.4,0,slide(101)]]);
        act(C,'.q-bars u',{opacity:0},on(3.3,1.1,8.6,1.2));
      }});
  })();
})();
