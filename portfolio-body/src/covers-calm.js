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
  var ids=0;                                                               // gradients need a name of their own in every window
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
          '<div class="q-ride"><svg class="q-cur" viewBox="0 0 24 24"><path d="M5 3l14 8.200-6.300 1.600-3.200 5.900z"/></svg></div><small>9 am</small><small>6 pm</small></div>';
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
    var Y=18, LOW=41, GAP=[37.5,46.5], FORK=26.5, BACK=57, NOTE=64;
    function voice(x){ var a=x>20?0:x>6?(20-x)/14:1; return Y+a*a*(3-2*a)*7.6*Math.sin(x*.78+.3)*(.66+.34*Math.sin(x*.37+1.2)); }
    // the way round: down, along, up again. u from 0 to 1
    function round(u){
      var s=u<.5?0:1, v=u<.5?u*2:u*2-1, w=1-v, mid=(FORK+BACK)/2, a=s?[mid,LOW]:[FORK,Y], d=s?[BACK,Y]:[mid,LOW], k=8.6;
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
        var id='q-t'+(++ids);
        return '<div class="q-st q-crm">'+svg('q-tow','0 0 100 100',
            '<defs><linearGradient id="'+id+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BBD3EA"/><stop offset="1" stop-color="#DCE9F5"/></linearGradient><linearGradient id="'+id+'e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#83ABD2"/><stop offset="1" stop-color="#B3CDE5"/></linearGradient></defs>'+
            '<rect x="15" y="7" width="9" height="5" rx="1" fill="#9DBFDE"/><rect x="16.500" y="11" width="1" height="4" fill="#9DBFDE"/><rect x="21.500" y="11" width="1" height="4" fill="#9DBFDE"/>'+
            '<polygon points="42,14.500 50.500,18.500 50.500,101 42,101" fill="url(#'+id+'e)"/><rect x="8" y="14.500" width="34.200" height="87" fill="url(#'+id+'f)"/><rect x="7" y="13" width="35.600" height="2.200" rx=".6" fill="#B4CFE7"/>'+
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
          // yeses do not spread in a circle: further to one side, less to another. They get smaller, paler and rarer on the way out
          t=Math.atan2(y-CY,x-CX-1.500);
          d=Math.hypot((x-CX-1.500)/1.150,y-CY)*(1-.12*Math.sin(2*t+.6)-.08*Math.sin(3*t+2))+a*.9;
          k=Math.max(0,Math.floor(d-1.250));
          if(k<RINGS&&c>[0,0,.08,.3,.56][k]) ring[k]+=dot(3.150-k*.3,' fill="'+['#2F88C7','#3F92CC','#6BAADA','#8FC0E4','#A9CEEA'][k]+'"');
        }
        var box='0 0 '+COLS*P+' '+ROWS*P, f=function(cls,h){ return svg(cls,box,h).replace('<svg','<svg preserveAspectRatio="xMidYMid slice"'); };
        return '<div class="q-field">'+f('q-all',base+'<circle cx="'+(CX*P+5)+'" cy="'+(CY*P+5)+'" r="4.400" class="q-one"/><text x="'+(CX*P+13)+'" y="'+(CY*P+9.400)+'">yes</text>')+ring.map(function(h){ return f('q-ring',h); }).join('')+'</div>';
      },
      run:function(C){
        act(C,'.q-ring',{opacity:0},function(e,i){ return on(1.1+i*1.25,1.5,11.1-i*.3,1.2); });
      }});
  })();

  // ------------------------------------------------------------------ Smart India Hackathon
  // Hospitals counted by hand. Every row of strokes on the sheet becomes a point as high as its count, and the points a curve.
  (function(){
    var COUNT=[4,9,14,11,6], W=54, H=68, X=8, FIRST=1.3, STEP=.95, DONE=FIRST+STEP*COUNT.length+.5;
    function row(i){ return 22+i*9.500; }
    function px(i){ return X+1+i*9; }
    function py(i){ return 59-COUNT[i]*2.500; }
    // strokes by hand, the fifth one across the other four
    function tally(n,s){
      var r=rnd(s), o='', i, x=X, h;
      for(i=1;i<=n;i++){
        h=function(k){ return ((r()-.5)*k).toFixed(2); };
        if(i%5) o+='<path d="M'+(x+.6+ +h(.7)).toFixed(2)+' '+(-2.9+ +h(.7))+'q'+h(.9)+' 2.900 '+(-.5+ +h(.6)).toFixed(2)+' '+(5.7+ +h(.8)).toFixed(2)+'"/>', x+=2.150;
        else o+='<path d="M'+(x-9.800).toFixed(2)+' '+(1.6+ +h(.6)).toFixed(2)+'q4.600-1.200 10.200-'+(3.4+ +h(.5)).toFixed(2)+'"/>', x+=2.900;
      }
      return o;
    }
    // a soft curve through all points
    function curve(){
      var d='M'+px(0)+' '+py(0), i, m;
      function at(i){ i=Math.max(0,Math.min(COUNT.length-1,i)); return [px(i),py(i)]; }
      for(i=0;i<COUNT.length-1;i++){
        m=[0,1].map(function(k){ var a=at(i+k-1), b=at(i+k+1), p=at(i+k), top=i+k===2; return [(b[0]-a[0])/6*(k?-1:1)+p[0],(top?0:(b[1]-a[1])/6*(k?-1:1))+p[1]]; });
        d+='C'+m.concat([at(i+1)]).map(function(p){ return p[0].toFixed(2)+' '+p[1].toFixed(2); }).join(' ');
      }
      return d;
    }
    function lie(x,y){ return 'translate('+(x/W*100).toFixed(2)+'%,'+(y/H*100).toFixed(2)+'%)'; }
    scene('sih',{T:13.5,ttl:'Smart India Hackathon',smp:1,at:.8,fin:9.5,
      html:function(){
        var box='0 0 '+W+' '+H, d=curve();
        return '<div class="q-st q-reg"><div class="q-leaf"><b></b>'+
          COUNT.map(function(n,i){ return '<div class="q-row" style="top:'+(row(i)/H*100).toFixed(2)+'%">'+svg('q-hand','0 0 '+W+' 1',tally(n,31+i*17))+'</div>'; }).join('')+
          '<div class="q-area">'+svg('',box,'<path d="'+d+'V59H'+px(0)+'Z"/>')+'</div>'+
          '<div class="q-draw"><div>'+svg('q-curve',box,'<path d="'+d+'"/>')+'</div></div>'+
          COUNT.map(function(n,i){ return '<div class="q-bead"><i></i>'+(i===2?'<u></u>':'')+'</div>'; }).join('')+'</div></div>';
      },
      run:function(C){
        function s(i){ return FIRST+STEP*(COUNT.length-1-i); }                // from the last row up, so that a point hardly crosses what is still written
        var back=11.1;
        act(C,'.q-row',{opacity:1,transform:'scale(1)'},function(e,i){ return [[s(i),.75,{opacity:0,transform:'scale(.12,.3)'},'cubic-bezier(.5,0,.6,1)'],[back+.6,0,{transform:'scale(1)'}],[back+.8,1.1,{opacity:1},'ease-in-out']]; });
        act(C,'.q-bead',function(e,i){ return {opacity:0,transform:lie(X+1.200,row(i))}; },function(e,i){
          return [[s(i)+.3,.4,{opacity:1},'linear'],[s(i)+.5,1.15,{transform:lie(px(i),py(i))},SOFT],[back,.8,{opacity:0},'ease-in-out'],[back+.9,0,{transform:lie(X+1.200,row(i))}]];
        });
        act(C,'.q-draw',{transform:'translateX(-100%)',opacity:1},[[DONE,1.7,slide(0),SOFT],[back,.8,{opacity:0},'ease-in-out'],[back+.9,0,slide(-100)],[back+1,0,{opacity:1}]]);
        act(C,'.q-draw>div',slide(100),[[DONE,1.7,slide(0),SOFT],[back+.9,0,slide(100)]]);
        act(C,'.q-area',{opacity:0},on(DONE+1.1,1.1,back,.8));
        act(C,'.q-bead u',{opacity:0},[[DONE+1.3,.8,{opacity:1},'ease-in-out'],[back+.9,0,{opacity:0}]]);
      }});
  })();

  // ------------------------------------------------------------------ Multi-modal RAG
  // A number in a table and a bar in a chart turn out to be the same thing.
  (function(){
    var BARS=[36,66,50,28], HIT=[3,1];                                     // which cell, which bar
    scene('rag',{T:10.5,ttl:'Multi-modal RAG',smp:1,at:2.4,fin:6,
      html:function(){
        return '<div class="q-st q-rag"><div class="q-tab">'+many(6,function(i){ return i===HIT[0]?'<div class="q-hit"><u></u><b>42</b></div>':'<div><i style="width:'+[46,34,38,0,32,44][i]+'%"></i></div>'; })+'</div>'+
          '<div class="q-bars">'+each(BARS,function(h,i){ return '<i style="height:'+h+'%">'+(i===HIT[1]?'<u></u>':'')+'</i>'; })+'</div>'+
          '<div class="q-show"><div>'+svg('q-join','0 0 40 30','<path d="M0 25C11 25 7 6.500 18.500 6.500C26.500 6.500 29.750 10.500 29.750 16.600"/>')+'</div></div></div>';
      },
      run:function(C){
        act(C,'.q-hit u',{opacity:0},on(.7,1,8.6,1.2));
        act(C,'.q-show',{transform:'translateX(-101%)',opacity:0},[[1.65,0,{opacity:1}],[1.7,2,slide(0),SOFT],[8.6,1.2,{opacity:0},'ease-in-out'],[10.4,0,slide(-101)]]);
        act(C,'.q-show>div',slide(101),[[1.7,2,slide(0),SOFT],[10.4,0,slide(101)]]);
        act(C,'.q-bars u',{opacity:0},on(3.3,1.1,8.6,1.2));
      }});
  })();

  // ==================================================================================================================
  // Set B: Covers.D['<project>-calm-b']. The same seven projects as quite different pictures, so that the bodies which use
  // them do not open with the window the visitor has just seen. Same rules, same stage.
  function second(id,o){ D[id+'-calm-b']=o; }
  function range(n,f){ var o=[], i; for(i=0;i<=n;i++) o.push(f(i/n)); return o; }
  function pts(p){ return p.map(function(q){ return q[0].toFixed(2)+' '+q[1].toFixed(2); }).join('L'); }
  function ease(t){ return X.sm(t); }

  // ------------------------------------------------------------------ UtilPulse, B
  // The day as a hill. The line climbs while someone works and lies flat while they have their tea.
  (function(){
    var A=6, B=92, S=.6, SPEED=9.5, END=S+(B-A)/SPEED, LEFT=60, WIDE=160;      // the frame of the ink begins 60 units before the stage
    function raw(x){ return x<A?52:x<37?52-20*(x-A)/31:x<62?32:x<B?32-23*(x-62)/30:9; }
    function hill(x){ var o=0, i; for(i=-6;i<=6;i++) o+=raw(x+i*.75); return o/13; }      // the corners are worn round
    function side(x,back){ return {transform:'translateX('+(back?-1:1)*(x+LEFT-WIDE)/WIDE*100+'%)'}; }
    function view(w,h){ return '-'+LEFT+' -10 '+w+' '+h; }
    second('utilpulse',{T:13,ttl:'UtilPulse',smp:1,at:3.2,fin:10.6,
      html:function(){
        var id='q-h'+(++ids), top=range(150,function(u){ var x=-60+u*(B+60); return [x,hill(x)]; }), all=range(200,function(u){ var x=-60+u*220; return [x,hill(x)]; });
        return '<div class="q-st q-hill">'+svg('q-land',view(220,130),'<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="6" x2="0" y2="66"><stop offset="0" stop-color="#CFE2F4"/><stop offset="1" stop-color="#F3F8FD"/></linearGradient></defs><path style="fill:url(#'+id+')" d="M'+pts(all)+'V125H-60Z"/>')+
          '<div class="q-ink"><div><div>'+svg('q-land',view(WIDE,130),'<defs><linearGradient id="'+id+'b" gradientUnits="userSpaceOnUse" x1="0" y1="6" x2="0" y2="62"><stop offset="0" stop-color="#5FA3D8"/><stop offset="1" stop-color="#DCEBF8"/></linearGradient></defs><path style="fill:url(#'+id+'b)" d="M'+pts(top)+'V125H-60Z"/><path class="q-pen" d="M'+pts(top)+'"/>')+'</div></div></div>'+
          '<div class="q-dot"><i></i></div>'+svg('q-tea','0 0 100 60','<path class="q-steam" d="M47.200 18.400c-1.700-2 1.700-3.400 0-5.600M51.600 18.400c-1.700-2 1.700-3.400 0-5.600"/><path class="q-ear" d="M55.300 23.300h1.500a2.700 2.700 0 0 1 0 5.400h-2.200"/><path d="M43 21.500H55.600V25.700a5.600 5.600 0 0 1-5.600 5.600H48.600A5.600 5.600 0 0 1 43 25.700Z"/>')+
          '<b>7<span>h</span></b></div>';
      },
      run:function(C){
        var T=C.T, steps=range(43,function(u){ return A+u*(B-A); });
        act(C,'.q-ink',{opacity:1},[[11.2,.8,{opacity:0},'ease-in-out'],[T-.06,.05,{opacity:1},'linear']]);
        act(C,'.q-ink>div',side(A),[[S,END-S,side(B),'linear'],[12.1,0,side(A)]]);
        act(C,'.q-ink>div>div',side(A,1),[[S,END-S,side(B,1),'linear'],[12.1,0,side(A,1)]]);
        function here(x){ return {transform:'translate('+x.toFixed(2)+'%,'+(hill(x)/60*100).toFixed(2)+'%)'}; }
        act(C,'.q-dot',Object.assign({opacity:1},here(A)),steps.slice(1).map(function(x,i){ return [S+(steps[i]-A)/SPEED,(x-steps[i])/SPEED,here(x),'linear']; })
          .concat([[11.2,.8,{opacity:0},'ease-in-out'],[12.1,0,here(A)],[12.15,.7,{opacity:1},'ease-in-out']]));
        act(C,'b',{opacity:0},on(END-.3,1,11.2,.8));
      }});
  })();

  // ------------------------------------------------------------------ MeetingIQ, B
  // The minutes of one meeting come apart, and each person walks off with their own part.
  (function(){
    var P=[['Asha',84,56,-25,-16,-3],['Kabir',66,88,25,-2,2],['Meera',88,48,-12,17,-1.5]];      // name, its two lines, how far it goes (percent of a slip) and its turn
    second('meetingiq',{T:11,ttl:'MeetingIQ',smp:1,at:1.2,fin:7,
      html:function(){
        return '<div class="q-st q-cut"><div class="q-page"></div>'+each(P,function(p){
          return '<div class="q-slip"><s></s><b>'+p[0]+'</b><i style="width:'+p[1]*.42+'%"></i><i style="width:'+p[2]*.42+'%"></i></div>';
        })+'</div>';
      },
      run:function(C){
        act(C,'.q-page',{opacity:1},[[1.8,.7,{opacity:0},'ease-in-out'],[10,.7,{opacity:1},'ease-in-out']]);
        act(C,'.q-slip',{transform:'translate(0%,0%) rotate(0deg)'},function(e,i){ return [[1.8+i*.22,2.6,{transform:'translate('+P[i][3]+'%,'+P[i][4]+'%) rotate('+P[i][5]+'deg)'},SOFT],[8.6,1.9,{transform:'translate(0%,0%) rotate(0deg)'},SOFT]]; });
        act(C,'.q-slip s',{opacity:0},function(e,i){ return on(1.8+i*.22,1,9.7,.8); });
      }});
  })();

  // ------------------------------------------------------------------ Real estate CRM, B
  // The plan of one flat. The light goes on room by room, and then it is sold.
  (function(){
    // rooms: x, y, width, height. The light falls in from the side of the window.
    var ROOM=[[15,34,49,29,'x1="0" y1="0" x2="1" y2=".3"'],[15,6,35,28,'x1=".3" y1="0" x2=".6" y2="1"'],[50,6,35,28,'x1=".6" y1="0" x2=".3" y2="1"'],[64,34,21,29,'x1="1" y1="0" x2="0" y2=".5"']];
    second('crm',{T:12.5,ttl:'Real estate CRM',smp:1,at:2.6,fin:8.4,
      html:function(){
        var id='q-r'+(++ids);
        return '<div class="q-st q-plan">'+ROOM.map(function(r,i){
            return svg('q-room','0 0 100 69','<defs><linearGradient id="'+id+i+'" '+r[4]+'><stop offset="0" stop-color="#F5EC9A"/><stop offset="1" stop-color="#FDFAE4"/></linearGradient></defs><rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="url(#'+id+i+')"/>');
          }).join('')+
          svg('q-wall','0 0 100 69','<path class="q-swing" d="M37.500 34V24.500a9.500 9.500 0 0 1 9.500 9.500M62.500 34V24.500a9.500 9.500 0 0 0-9.500 9.500M52 63V53a10 10 0 0 1 10 10"/>'+
            '<path class="q-in2" d="M50 6V34M15 34H37.500M47 34H53M62.500 34H85M64 34V40M64 49V63"/><path d="M52 63H15V6H85V63H62"/>'+
            '<path class="q-pane" d="M15 42V55M23 6H36M66 6H79M85 44V54"/>')+'<b>sold</b></div>';
      },
      run:function(C){
        act(C,'.q-room',{opacity:0},function(e,i){ return on(.6+i*1.35,1.7,10.7,1.3); });
        act(C,'b',{opacity:0},on(6.4,1.2,10.5,1));
      }});
  })();

  // ------------------------------------------------------------------ UtilDraw, B
  // One pen line, never lifted. It starts as a tangle and turns out to be three tidy boxes.
  (function(){
    var N=320, T=12.5, fine, TOP=[36,3,28,17], L=[5,41,28,17], R=[67,41,28,17], MID=30.5, to=[], len=[0], from=[], i;
    // the tidy line, as corners with a radius: round the left box, up and round the top one, down and round the right one.
    // It turns the same way as the loops of the tangle, so the line opens out and does not fold up on the way
    (function(){
      var c=[], q=[], k, a, b, d, u, e, f, r=3.4;
      function box(b){ var x=b[0], y=b[1], X=x+b[2], Y=y+b[3]; return [[x,y],[X,y],[X,Y],[x,Y]]; }
      var l=box(L), t=box(TOP), g=box(R), lx=L[0]+L[2]/2, tx=50, rx=R[0]+R[2]/2;
      c=[[lx,L[1]],l[1],l[2],l[3],l[0],[lx,L[1]],[lx,MID],[tx,MID],[tx,TOP[1]+TOP[3]],t[3],t[0],t[1],t[2],[tx,TOP[1]+TOP[3]],[tx,MID],[rx,MID],[rx,R[1]],g[1],g[2],g[3],g[0],[rx,R[1]]];
      c.forEach(function(p,k){
        a=c[k-1]; b=c[k+1]; if(!a||!b){ q.push(p); return; }
        e=Math.hypot(a[0]-p[0],a[1]-p[1]); f=Math.hypot(b[0]-p[0],b[1]-p[1]);
        // where the line meets a box it stays sharp, everywhere else the corner is round
        if(k===5||k===8||k===13||k===16){ q.push(p); return; }
        var A=[p[0]+(a[0]-p[0])*r/e,p[1]+(a[1]-p[1])*r/e], Z=[p[0]+(b[0]-p[0])*r/f,p[1]+(b[1]-p[1])*r/f];
        for(u=0;u<=1.001;u+=.125) q.push([(1-u)*(1-u)*A[0]+2*u*(1-u)*p[0]+u*u*Z[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*p[1]+u*u*Z[1]]);
      });
      fine=q;
      for(k=1;k<q.length;k++) len.push(len[k-1]+Math.hypot(q[k][0]-q[k-1][0],q[k][1]-q[k-1][1]));
      for(i=0,k=1;i<=N;i++){ d=len[len.length-1]*i/N; while(k<q.length-1&&len[k]<d) k++; u=(d-len[k-1])/((len[k]-len[k-1])||1); to.push([q[k-1][0]+(q[k][0]-q[k-1][0])*u,q[k-1][1]+(q[k][1]-q[k-1][1])*u]); }
    })();
    // the tangle: a pen that goes round and round from left to right, no two loops alike
    function tangle(u,t){
      var a=u*Math.PI*2*6.250-1.900, r=14.500+3.400*Math.sin(u*7.300+.4)+1.600*Math.sin(u*17+t*.5);
      return [22+56*u+r*Math.cos(a+.22*Math.sin(t*.52)),31.500+4.500*Math.sin(u*8.300+1.1)+r*.98*Math.sin(a+.3*Math.sin(u*9))];
    }
    second('utildraw',{T:T,ttl:'UtilDraw',at:.4,fin:8,
      html:function(){ return '<canvas></canvas>'; },
      run:function(){},
      size:function(C,w,h){ C.s=Math.min(w*.0088,h*.0142); C.x=w/2-50*C.s; C.y=h/2-30.5*C.s; C.was=null; },
      tick:function(C,g,t,w,h){
        var s=C.s, i, u, p, k, a, b, on=X.sm((t-6.1)/1.2)*(1-X.sm((t-9.6)/.8)), still=t>7.400&&t<9.5;
        if(still&&C.was==='tidy') return;
        C.was=still?'tidy':'';
        g.clearRect(0,0,w,h);
        if(on>0) [[TOP,'#F6EFA8'],[L,'#DCEBF8'],[R,'#DCEBF8']].forEach(function(q){
          var b=q[0]; g.globalAlpha=on; g.fillStyle=q[1]; g.beginPath();
          if(g.roundRect) g.roundRect(C.x+b[0]*s,C.y+b[1]*s,b[2]*s,b[3]*s,2.6*s); else g.rect(C.x+b[0]*s,C.y+b[1]*s,b[2]*s,b[3]*s);
          g.fill(); g.globalAlpha=1;
        });
        g.beginPath();
        if(still) fine.forEach(function(p,i){ g[i?'lineTo':'moveTo'](C.x+p[0]*s,C.y+p[1]*s); });
        else for(i=0;i<=N;i++){
          u=i/N; p=t<9.6?X.sm((t-1.7-u*2)/2.6):1-X.sm((t-9.9-u*.6)/1.9);
          a=p<1?tangle(u,t<9.6?t:t-T):to[i]; b=to[i];
          g[i?'lineTo':'moveTo'](C.x+(a[0]+(b[0]-a[0])*p)*s,C.y+(a[1]+(b[1]-a[1])*p)*s);
        }
        g.lineWidth=Math.max(1.6,s*.95); g.lineJoin=g.lineCap='round'; g.strokeStyle='#0B2E63'; g.stroke();
      }});
  })();

  // ------------------------------------------------------------------ DevHack, B
  // Late in the evening one door is open. Small lights drift in, and it gets brighter inside.
  (function(){
    var FROM=[[-52,30],[14,34],[-24,36],[28,24],[-70,22],[-6,38],[30,38],[-42,40],[4,30],[-60,38],[22,32],[-16,28]], RIDE=5, T=13.5;
    second('devhack',{T:T,ttl:'DevHack',at:4.2,fin:9.4,
      html:function(){
        return '<div class="q-dusk"></div><div class="q-st q-door"><div class="q-halo"></div><div class="q-halo q-more"></div><div class="q-ground"></div><div class="q-spill"></div><div class="q-spill q-more"></div><div class="q-gate"></div>'+
          each(FROM,function(){ return '<i class="q-in1"></i>'; })+'<b>36<br>hours</b></div>';
      },
      run:function(C){
        act(C,'.q-more',{opacity:0},[[1.5,8,{opacity:1},'ease-in-out'],[11.4,2,{opacity:0},'ease-in-out']]);
        act(C,'.q-in1',function(e,i){ return {transform:'translate('+FROM[i][0]*40+'%,'+FROM[i][1]*40+'%) scale(1)',opacity:0}; },function(e,i){
          var s=.1+i*.62, f=FROM[i];
          return [[s,.9,{opacity:1},'ease-in-out'],[s+.1,RIDE,{transform:'translate('+(f[0]>0?90:-90)+'%,-10%) scale(.45)'},'cubic-bezier(.4,.1,.55,1)'],[s+RIDE-.3,.5,{opacity:0},'linear']];
        });
      }});
  })();

  // ------------------------------------------------------------------ Smart India Hackathon, B
  // More than five hundred proposals in one pile. One of them comes out on top.
  (function(){
    var F=[38,75.5], U=[33,-13.500], V=[-29,-12.500], H=1.25, N=11, UP=33;                 // the front corner of a sheet, its two sides, and how thick one bundle is
    function sheet(x,y,cls){
      function c(a,b){ return (F[0]+a*U[0]+b*V[0]+x).toFixed(2)+' '+(F[1]+a*U[1]+b*V[1]+y).toFixed(2); }
      return '<path class="'+cls+'" d="M'+c(0,0)+'L'+c(1,0)+'L'+c(1,1)+'L'+c(0,1)+'Z"/>';
    }
    function side(x,y,a,cls){ var d=a?U:V, p=[F[0]+x,F[1]+y]; return '<path class="'+cls+'" d="M'+p[0].toFixed(2)+' '+p[1].toFixed(2)+'l'+d[0]+' '+d[1]+'v'+(-H)+'l'+(-d[0])+' '+(-d[1])+'Z"/>'; }
    // writing on the sheet that rises: lines along its long side
    function lines(){
      return [[.12,.5],[.32,.88],[.48,.8],[.64,.86],[.8,.6]].map(function(l,i){
        function c(a,b){ return (F[0]+a*U[0]+b*V[0]).toFixed(2)+' '+(F[1]+a*U[1]+b*V[1]).toFixed(2); }
        return '<path class="'+(i?'q-l':'q-l q-l1')+'" d="M'+c(1-l[0],.88)+'L'+c(1-l[0],1-l[1])+'"/>';
      }).join('');
    }
    second('sih',{T:11.5,ttl:'Smart India Hackathon',at:1.6,fin:7,
      html:function(){
        var r=rnd(41), o='', i, x, y;
        for(i=0;i<N;i++){ x=(r()-.5)*1.900; y=-i*H+(r()-.5)*.3; o+=side(x,y,0,'q-e1')+side(x,y,1,'q-e2')+sheet(x,y-H,'q-top'); }
        return '<div class="q-st q-pile">'+svg('q-heap','0 0 100 80',o)+'<div class="q-shade">'+svg('','0 0 100 80','<g transform="translate(0 '+(-N*H)+')">'+sheet(0,0,'q-dark')+'</g>')+'</div>'+
          '<div class="q-win">'+svg('q-one1','0 0 100 80','<g transform="translate(0 '+(-N*H-.2)+')">'+side(0,0,0,'q-w1')+side(0,0,1,'q-w2')+'<g transform="translate(0 '+(-H)+')">'+sheet(0,0,'q-w3')+lines()+'</g></g>')+'</div><b>500+</b></div>';
      },
      run:function(C){
        act(C,'.q-win',{transform:'translateY(0%)'},[[1,3.4,{transform:'translateY(-'+UP/80*100+'%)'},SOFT],[9.2,2,{transform:'translateY(0%)'},SOFT]]);
        act(C,'.q-shade',{opacity:.9},[[1,3.4,{opacity:.22},SOFT],[9.2,2,{opacity:.9},SOFT]]);
      }});
  })();

  // ------------------------------------------------------------------ Multi-modal RAG, B
  // A ring goes over a page, finds the line that has the answer, and that line stays lit.
  (function(){
    var W=[[9,17,7,24],[14,9,22],[12,28,14],[17,7,20,11],[10,21]], LINE=11.6, HIT=2, X0=9, LONG=X0+12+3.2+28+3.2+14, FIRST=[79,43], THERE=[X0+31,HIT*LINE+4.4];
    // one page of writing: every word a short bar. k leaves out the line that counts: inside the ring it can be read
    function row(i){ var x=X0; return each(W[i],function(l){ var o='<path d="M'+(x+1.1)+' '+(i*LINE+4.4)+'h'+(l-2.2)+'"/>'; x+=l+3.2; return o; }); }
    function page(k){ return many(W.length,function(i){ return k&&i===HIT?'':row(i); }); }
    function lens(p){ return {transform:'translate('+p[0]+'%,'+(p[1]/62*100).toFixed(2)+'%)'}; }
    function under(p){ return {transform:'translate('+(-p[0])+'%,'+(-p[1]/62*100).toFixed(2)+'%)'}; }
    second('rag',{T:12,ttl:'Multi-modal RAG',at:1.4,fin:6,
      html:function(){
        return '<div class="q-st q-read">'+svg('q-words','0 0 100 62',page())+'<div class="q-hot"><u style="left:'+(X0-3.500)+'%;top:'+((THERE[1]-4.500)/62*100).toFixed(2)+'%;width:'+(LONG-X0+7)+'%"></u>'+svg('q-words','0 0 100 62',row(HIT))+'</div>'+
          '<div class="q-lens"><div class="q-glass"><div class="q-big">'+svg('q-words','0 0 100 62','<rect x="'+(X0-3.500)+'" y="'+(THERE[1]-4.500)+'" width="'+(LONG-X0+7)+'" height="9" rx="1.800"/>'+page(1))+'<b style="left:'+THERE[0]+'%;top:'+(THERE[1]/62*100).toFixed(2)+'%">the answer</b></div></div></div></div>';
      },
      run:function(C){
        var go=function(f){ return [[.8,3.2,f(THERE),SOFT],[7.6,2.6,f(FIRST),SOFT]]; };
        act(C,'.q-lens',lens(FIRST),go(lens));
        act(C,'.q-big',under(FIRST),go(under));
        act(C,'.q-hot',{opacity:0},on(3,1,10.8,1.1));
      }});
  })();
})();
