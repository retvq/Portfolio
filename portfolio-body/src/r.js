// Body r, "Read with me".
// One paragraph, and the little man who walks along its lines. The words are pale until he has stepped on them.
// The scroll is one number, how far he has come. From it follow the line, the place on it and what he does there:
//   PATH  a list of pieces, one after the other: walk (along the words, or on top of a window), climb, drop, sit
//   u     a place on that path in px. want = where the scroll asks him to be, u = where he is. He catches up in a few steps
//   cam   how far the text has moved up when the page is at s, so that he stays near the middle of the screen
// The text stands in a sticky stage and moves at about half the speed of the finger, or he would have to race.
(function(){

  // [project|words] is a name that opens its story, (project) a window, =sag= =sit= =toe= a word with something of its own
  var TEXT='You scroll, I_walk. Two of_us built [utilpulse|UtilPulse]. It counts the (utilpulse) hours of about a_hundred people. '+
    'The first version counted wrong, and they told_us. [meetingiq|MeetingIQ] was just_me. It_remembers who promised what. '+
    'If it was a_flowchart, [utildraw|UtilDraw] draws three. If nobody read the PDF, [rag|Multi-modal RAG] did. '+
    'One client was paying =sag=heavy fees for Salesforce. I_put a_[crm|real estate CRM] next to_it. (crm) They went with mine. '+
    'I_=sit=sit with people first. The code can wait. Three of_us started [devhack|DevHack], a_36-hour hackathon. '+
    'I_have won two national ones, Smart_Agro and the [sih|Smart India Hackathon]. (sih) I_joined the second as a_last-minute substitute. Late =toe=nights. '+
    'Now I_work at L&amp;T_Finance, on-site, for Utilitarian_Labs. I_like to finish things';

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function word(t,j){ return '<span class="rr-i'+(j?' rr-'+j:'')+'"'+(j?' data-j="'+j+'"':'')+'>'+t.replace(/_/g,'&nbsp;')+'</span>'; }
  function picture(id){
    return '<span class="rr-win" data-story="'+id+'" aria-hidden="true">'+Site.sky(project(id).sky,0)+'<span class="rr-m" data-cover="'+id+'-calm"></span></span>';
  }
  function text(){
    return TEXT.replace(/\[(\w+)\|([^\]]+)\]([.,]?)|\((\w+)\)|(?:=(\w+)=)?([^\s\[\(=]+)/g,function(m,id,words,after,win,j,w){
      if(id) return '<span class="rr-k"><button class="rr-n" data-story="'+id+'" aria-haspopup="dialog">'+words.split(' ').map(function(t){ return word(t); }).join(' ')+'</button>'+(after?word(after):'')+'</span>';
      return win?picture(win):word(w,j);
    })+'<span class="rr-i rr-dot">.</span>';
  }

  BODIES.r={
    n:'Read with me',
    d:'One paragraph. He walks along its lines, and the words turn to ink.',

    html:function(){
      return '<section class="rr" id="work" data-off="0"><i class="rr-at" id="approach" data-off="0"></i>'+
        '<div class="rr-st"><div class="rr-mv"><div class="rr-p">'+text()+'</div><i class="rr-g"></i></div></div></section>';
    },

    init:function(R){
      var quiet=Covers.quiet, box=R.querySelector('.rr'), stage=R.querySelector('.rr-st'), mv=R.querySelector('.rr-mv'), ground=R.querySelector('.rr-g'), dot=R.querySelector('.rr-dot'), spot=R.querySelector('.rr-at');
      var words=[].slice.call(R.querySelectorAll('.rr-i:not(.rr-dot),.rr-win')).map(function(e){ return {e:e,win:e.classList.contains('rr-win'),j:e.getAttribute('data-j'),n:e.closest('.rr-n'),ink:null}; });
      var lines=[], path=[], total=1, long=1, tail=0, paid=false, sL=-1, sT=0, cam=[], STEP=16, size=56, W=0, H=0, L=0, E=0, first=0, base=0, rise=0;
      var u=0, seg=0, phase=0, gone=0, pace=0, running=false, state='out', last=0, timer=0, since=0, here=null, ended=false, ends=[], dead=false, sagged=null, two=null;
      var man=Man.mount(mv,{x:-200,y:0,size:size,dir:1,pose:'stand'});
      function all(s){ return [].slice.call(R.querySelectorAll(s)); }
      function clamp(v,a,b){ return v<a?a:v>b?b:v; }

      // ---------- the lines, from the real layout
      function measure(){
        W=stage.clientWidth; H=stage.clientHeight;
        size=W<700?56:W<1000?64:72; man.resize(size);
        var m=mv.getBoundingClientRect(), z=parseFloat(getComputedStyle(R.querySelector('.rr-p')).fontSize), g=document.createElement('canvas').getContext('2d');
        g.font='400 '+z+"px 'Instrument Serif','Serif Fit',Georgia,serif"; rise=g.measureText('x').actualBoundingBoxAscent||z*.44;       // he walks on the small letters, the tall ones stand behind his shins
        var probe=document.createElement('span'); probe.innerHTML='x<i style="display:inline-block;width:0;height:0"></i>'; probe.style.lineHeight='1';
        R.querySelector('.rr-p').appendChild(probe); base=probe.lastChild.getBoundingClientRect().bottom-probe.getBoundingClientRect().top; probe.remove();
        lines=[]; var l=null;
        words.forEach(function(w){
          w.e.style.transform=''; var r=w.e.getBoundingClientRect(); w.x0=r.left-m.left; w.x1=r.right-m.left;
          if(!l||w.x0<l.x1-6){ l={n:lines.length,x0:w.x0,words:[],y:null}; lines.push(l); }
          l.x1=w.x1; l.words.push(w); w.l=l;
          if(w.win){ w.top=r.top-m.top; l.y=r.bottom-m.top; } else if(l.y==null&&!w.j) l.y=r.top-m.top+base;
        });
        lines.forEach(function(l){ l.f=l.y-rise; });
        // where he leaves the page and comes in: the edge of a phone, or a little way beside a narrow column
        var c=R.querySelector('.rr-p').getBoundingClientRect(), side=size*.5;
        L=W<1000?-side:c.left-m.left-size*1.5; E=W<1000?W+side:c.right-m.left+size*1.5;
        track();
      }
      // the path along them
      function track(){
        path=[]; total=0; seg=0;
        function add(k,len,o){ o.k=k; o.u=total; o.len=len; path.push(o); total+=len; }
        lines.forEach(function(l,i){
          var x=L, end=i===lines.length-1?l.x1-size*.34:E;
          function walk(to,y,top){ if(to>x) add('walk',to-x,{l:l,x0:x,x1:to,y:y,top:top}); x=to; }
          l.words.forEach(function(w){
            if(w.win){
              walk(w.x0-size*.2,l.f); w.u0=total; add('climb',l.f-w.top,{l:l,x:w.x0,y0:l.f,y1:w.top,w:w});
              x=w.x0+size*.06; walk(w.x1-2,w.top,w); add('drop',size*.9,{l:l,x0:w.x1-2,x1:w.x1+size*.2,y0:w.top,y1:l.f}); x=w.x1+size*.2; w.u1=total;
            } else if(w.j==='sit'){ walk(w.x0+(w.x1-w.x0)*.66,l.f); add('sit',size*3,{l:l,x:x,y:l.f}); }
          });
          walk(end,l.f); l.u0=l.u0==null?0:l.u0; l.u1=total;
        });
        lines.forEach(function(l,i){ l.u0=i?lines[i-1].u1:0; });
        var z=lines[lines.length-1], zx=z.x1-size*.34; tail=Math.max(size*.9,Math.min(size*1.35,W-size*.5-zx));
        path.push({k:'walk',l:z,x0:zx,x1:zx+tail,y:z.f,end:true,u:total,len:tail});
        words.forEach(function(w){ if(!w.win){ w.u0=at(w.l,w.x0); w.u1=Math.min(total,at(w.l,w.x1)); } });
        first=at(lines[0],lines[0].x0+size*.12);
        // the page: longer than the text, so that a finger's way is a walk and not a race
        long=Math.round(Math.min((lines[lines.length-1].f-lines[0].f)*2.3,H*6.4));
        if(quiet){ still(); return; }
        box.style.height=long+Math.round(H*.55)+H+'px';     // half a screen more at the end, where the text holds still for the last full stop
        spot.style.top=Math.round(scrollFor(words.filter(function(w){ return w.j==='sit'; })[0].u0+size))+'px';
        // the camera: his own height on the path, softened over a line or so. At first the text stands still and he walks down to the middle by himself
        var n=Math.ceil(long/STEP)+1, y=[], k, r=Math.round(long/lines.length*.95/STEP), sum=0, t=[];
        for(k=0;k<n;k++) y.push(place(want(k*STEP)).y);
        for(k=0;k<n;k++){ sum=0; for(var j=-r;j<=r;j++) sum+=y[clamp(k+j,0,n-1)]; t.push(sum/(2*r+1)-H*.5); }
        for(k=1;k<n;k++) t[k]=Math.max(t[k],t[k-1]);
        cam=t.map(function(v){ return Math.max(v,lines[0].f-H*.3); });
        dotUp(!ended);
      }
      function at(l,x){                                       // a place in a line as a place on the path
        for(var i=0,b=null;i<path.length;i++){ var p=path[i]; if(p.l!==l) continue; if(p.k==='walk'&&!p.top&&!p.end){ if(x<=p.x1) return p.u+Math.max(0,x-p.x0); b=p; } }
        return b?b.u+b.len:0;
      }
      function want(s){ return first+(total-first)*clamp(s/long,0,1); }
      function scrollFor(v){ return clamp((v-first)/(total-first),0,1)*long; }
      // when the page rests he does not stay beside it or in the air: back onto the last word, or in onto the first of the next line
      function seen(v){ var q=place(v); return q.p.k==='climb'||q.p.k==='sit'||q.p.k==='walk'&&q.x>L+size*.95&&q.x<E-size*.95; }
      function settle(v){ if(seen(v)) return v; for(var k=6;k<size*9;k+=6){ if(v-k>first&&seen(v-k)) return v-k; if(v+k<total&&seen(v+k)) return v+k; } return v; }
      function find(v){ seg=Math.min(seg,path.length-1); while(seg>0&&v<path[seg].u) seg--; while(seg<path.length-1&&v>=path[seg].u+path[seg].len) seg++; return path[seg]; }
      function place(v){
        var p=find(v), k=clamp((v-p.u)/p.len,0,1);
        if(p.k==='walk') return {p:p,k:k,x:p.x0+(p.x1-p.x0)*k,y:p.y};
        if(p.k==='climb') return {p:p,k:k,x:p.x,y:p.y0+(p.y1-p.y0)*k};
        if(p.k==='drop') return {p:p,k:k,x:p.x0+(p.x1-p.x0)*k,y:p.y0+(p.y1-p.y0)*k*k};
        return {p:p,k:k,x:p.x,y:p.y};
      }

      // ---------- the words under his feet
      function ink(q){
        words.forEach(function(w){
          var v=u>=w.u1?1:u<=w.u0?0:w.win?1:.5;
          if(w.win){ if(w.ink!==v){ w.ink=v; w.e.classList.toggle('on',!!v); var c=w.e.querySelector('.win'); if(c) Covers.hold(c,!v); } return; }
          if(v===.5){ w.e.classList.remove('on'); w.e.style.setProperty('--e',(q.x-w.x0).toFixed(1)+'px'); w.ink=v; }
          else if(w.ink!==v){ w.ink=v; w.e.style.removeProperty('--e'); w.e.classList.toggle('on',!!v); }
          if(w.n) w.n.classList.toggle('on',v>0);
        });
      }
      function under(q){ if(!q.p.l||q.p.k!=='walk') return null; if(q.p.top) return q.p.top; return q.p.l.words.filter(function(w){ return !w.win&&q.x>=w.x0-3&&q.x<=w.x1+3; })[0]||null; }
      // one word gives way a little
      function sag(w,q){
        if(!w||w.j!=='sag'){ if(sagged){ sagged.style.transition='transform .55s cubic-bezier(.3,2.1,.5,1)'; sagged.style.transform=''; sagged=null; } return 0; }
        var k=clamp((q.x-w.x0)/(w.x1-w.x0),0,1), d=size*.15*Math.pow(Math.sin(Math.PI*k),.6), a=(k-.5)*7;
        sagged=w.e; w.e.style.transition='none'; w.e.style.transform='translate3d(0,'+d.toFixed(1)+'px,0) rotate('+a.toFixed(2)+'deg)';
        return d+Math.sin(a*Math.PI/180)*(k-.5)*(w.x1-w.x0);
      }
      // beside the words there is nothing to stand on, so a thin line comes and goes with him
      function floor(q){
        var l=q.p.l, on=q.p.k==='walk'&&!q.p.top, left=on&&q.x<l.x0+size*.1, last=l===lines[lines.length-1], right=on&&(last?q.p.end&&q.x>l.x1-size*.3:q.x>l.x1-size*.45), key=left?'l'+l.n:right?'r'+l.n:'';
        if(key===floor.key) return; floor.key=key; ground.classList.toggle('on',!!key); if(!key) return;
        var x0=left?Math.max(0,L-size*.2):last?dot.offsetLeft+dot.offsetWidth+3:l.x1+1, x1=left?l.x0-2:last?Math.min(W-6,q.p.x1+size*.62):Math.min(W,E+size*.2);
        ground.className='rr-g on'+(W<1000?'':left?' rr-gl':' rr-gr'); ground.style.width=Math.max(0,x1-x0)+'px'; ground.style.transform='translate3d('+x0+'px,'+(l.f-.5)+'px,0)';
      }

      // ---------- how he goes
      function toes(p){ var c=Math.cos(p*2*Math.PI), s=Math.sin(p*2*Math.PI); return {lean:13,head:2,arm:[58+c*7,82],arm2:[66-c*7,78],leg:[19*c+9,16+Math.max(0,-s)*46,-34],leg2:[-19*c+9,16+Math.max(0,s)*46,-34]}; }
      function go(q,d,dt){
        var p=q.p, w=under(q), y=q.y, v=Math.abs(d)/dt;
        pace+=(v-pace)*Math.min(1,dt*10); running=pace>size*(running?3:4);
        if(p.k==='walk'){
          y+=sag(w,q); man.place(q.x,y); man.look(null);
          var toe=w&&w.j==='toe'; gone+=d;
          if(!toe&&!running) man.stride(gone);                 // at a walk his feet never slip
          else { if(d) man.face(d>0?1:-1); phase+=Math.min(Math.abs(d)/size/(toe?.6:clamp(1.4+(v/size-4)*.2,1.4,2.6)),dt*4.5); if(toe) man.scrub(toes(phase)); else man.scrub('run',phase%1); }
        } else {
          sag(null);
          if(p.k==='climb'){ man.face(1); man.place(p.x,q.y+size*(-.62+.5*q.k)); man.scrub('climbing',(q.y*2.2/size)%1); }
          else if(p.k==='drop'){ man.place(q.x,q.y); man.scrub({lean:8,head:4,arm:[112-40*q.k,16],arm2:[126-40*q.k,14],leg:[18,22,-20],leg2:[-6,30,-20]}); }
          else { man.face(1); man.place(q.x,q.y); if(q.k<.3) man.scrub('sitdown',q.k/.3); else if(q.k>.75) man.scrub('standup',(q.k-.75)/.25); else if(man.at.pose!=='swing') man.play('swing'); }
        }
        if(W>=1000) man.el.style.opacity=clamp(Math.min(q.x-L,E-q.x)/(size*.6),0,1).toFixed(2);
      }
      function rest(q){                                       // the page stands still: he does too, looks at the word, and after a while sits down on it
        state='stand'; pace=0; running=false; clearTimeout(timer);
        if(q.p.k!=='walk') return;
        var w=under(q); man.pose('stand',260);
        if(w) man.look(q.x+man.at.dir*size*.34,q.y+(w.win?size*.5:size*.1)); else man.look(null);
        if(u>=total-1){ if(u<total+tail-1){ finish(); return; } man.look(dot.offsetLeft,lines[lines.length-1].y); ends.push(setTimeout(function(){ if(!dead&&paid&&state==='stand'){ state='sit'; man.look(null); man.play('sitdown'); } },420)); return; }
        if(q.x>L+size*.4&&q.x<E-size*.4) timer=setTimeout(function(){ if(dead||state!=='stand') return; state='sit'; man.look(null); man.play('sitdown'); },w&&w.win?600:2400);
      }

      // ---------- the last full stop is his. It lies on the last word until he kicks it off
      function dotUp(on){
        var r=dot.getBoundingClientRect(), m=mv.getBoundingClientRect(), l=lines[lines.length-1]; ends.forEach(clearTimeout); ends=[];
        if(dot.getAnimations) dot.getAnimations().forEach(function(a){ a.cancel(); });
        dot.style.setProperty('--dx',(l.x1-size*.1-(l.x1+rise*.1)-rise*.3).toFixed(1)+'px'); dot.style.setProperty('--dy',(-rise-1).toFixed(1)+'px');
        dot.classList.toggle('up',on); dot.classList.toggle('on',!on);
      }
      function finish(){
        if(ended) return; ended=true; paid=false; dot.classList.add('on'); man.look(lines[lines.length-1].x1,lines[lines.length-1].y);
        ends.push(setTimeout(function(){
          if(dead||!ended) return; man.play('kick');
          ends.push(setTimeout(function(){
            var x=parseFloat(dot.style.getPropertyValue('--dx')), y=parseFloat(dot.style.getPropertyValue('--dy'));
            dot.classList.remove('up');
            if(dot.animate) dot.animate([{transform:'translate('+x+'px,'+y+'px)',easing:'cubic-bezier(.2,.6,.5,1)'},{transform:'translate('+x*.45+'px,'+(y-size*.36)+'px)',offset:.34,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:'none',offset:.66,easing:'cubic-bezier(.2,.6,.5,1)'},{transform:'translate(0,'+(-size*.11)+'px)',offset:.83,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:'none'}],{duration:760});
          },300));
          ends.push(setTimeout(function(){ if(!dead&&ended&&state==='stand'){ paid=true; man.look(null); Site.kick(); } },1500));   // done: he steps over it and sits down beside it
        },420));
      }

      // no motion wanted: a plain paragraph in ink, and he sits on it
      function still(){
        words.forEach(function(w){ w.e.classList.add('on'); if(w.n) w.n.classList.add('on'); });
        var l=lines[0]; man.place(l.x0+(l.x1-l.x0)*.72,l.f); man.pose('sit',0); dot.classList.add('on'); if(two) two.kill();
        var z=lines[lines.length-1]; two=Man.mount(mv,{x:dot.offsetLeft+dot.offsetWidth+size*.55,y:z.f,size:size,dir:-1,pose:'stand'}); two.place(dot.offsetLeft+dot.offsetWidth+size*.55,z.y,0);
        spot.style.top=(words.filter(function(w){ return w.j==='sit'; })[0].l.y-H*.4)+'px';
      }

      function frame(n){
        if(quiet||!lines.length) return false;
        var dt=last&&n-last<90?Math.max(.004,(n-last)/1000):.016, top=box.getBoundingClientRect().top, s=clamp(-top,0,long); last=n;
        var c=s/STEP, i=Math.min(cam.length-1,c|0), y=cam[i]+((cam[i+1]==null?cam[i]:cam[i+1])-cam[i])*(c-i);
        if(y!==frame.y){ frame.y=y; mv.style.transform='translate3d(0,'+(-y).toFixed(2)+'px,0)'; }
        if(state==='out'){ if(top+lines[0].f-y>innerHeight*.9) return false; state='go'; }      // he comes in when the first line does
        if(s!==sL){ sL=s; sT=n; }
        if(paid&&s<long-2) paid=false;
        var t=paid?total+tail:want(s), idle=n-sT>140; if(idle&&!paid) t=settle(t);
        var d=t-u, a=place(u), b=place(t), step=0;
        if(state==='sit'&&Math.abs(d)>8){ state='rise'; since=n; man.look(null); man.play('standup',{ms:260}); }
        if(state==='rise'){ if(n-since<250) return true; state='go'; }
        if(Math.abs(d)<(state==='go'?.5:4)){ if(state==='go'){ u=t; var q0=place(u); go(q0,0,dt); ink(q0); floor(q0); rest(q0); } return !idle&&!seen(t); }
        if(state==='stand'){ clearTimeout(timer); state='go'; }
        var m=d*(1-Math.exp(-dt/.13)), lim=(u<first||u>total-1&&paid?1.5:10.5)*size*dt; m=clamp(m,-lim,lim); if(Math.abs(m)<.25) m=d>0?Math.min(d,.25):Math.max(d,-.25);
        u+=m;
        // more than a line behind: like a text cursor he leaves on the right and comes in again on the line where the page is now
        var la=a.p.l, lb=b.p.l, up=a.y-y, lost=up<size+70||up>H+size;
        if(lb.n>la.n&&(u>=la.u1||lost)&&u<lb.u0) u=lb.u0; else if(lb.n<la.n&&(u<=la.u0||lost)&&u>lb.u1) u=lb.u1-1;
        u=clamp(u,0,total+tail); if(ended&&u<total-size*.5){ ended=false; dotUp(true); }
        var q=place(u); go(q,m,dt); ink(q); floor(q);
        return true;
      }

      // with the keyboard a name brings its line to where he reads
      function focus(e){ var b=e.target.closest('.rr-n'); if(quiet||!b||!b.matches(':focus-visible')) return; var w=words.filter(function(w){ return w.n===b; })[0]; Site.glide(box.getBoundingClientRect().top+scrollY+scrollFor(w.u1),600); }
      R.addEventListener('focusin',focus);
      if(quiet) box.classList.add('rr-q');
      measure(); all('.win').forEach(function(c){ Covers.hold(c,true); });
      function again(){ if(dead) return; measure(); words.forEach(function(w){ w.ink=null; }); floor.key=null; frame.y=null; if(!quiet){ u=Math.min(u,total); seg=0; if(state!=='out'){ var q=place(u); ink(q); if(q.p.k==='walk') man.place(q.x,q.y); } } Site.kick(); }
      if(document.fonts&&document.fonts.load) document.fonts.load("400 36px 'Instrument Serif'").then(again,again);
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(again);
      setTimeout(function(){ if(!dead&&!quiet) words.forEach(function(w){ if(w.win&&!w.ink){ var c=w.e.querySelector('.win'); if(c) Covers.hold(c,true); } }); },60);

      return {frame:frame,size:again,
        mark:function(){ var r=box.getBoundingClientRect(); return !quiet&&r.top<innerHeight*.5&&r.bottom>innerHeight*.5?{k:clamp(-r.top/long,-.2,1.2)}:null; },
        back:function(o){ window.scrollTo(0,box.getBoundingClientRect().top+scrollY+o.k*long); },
        kill:function(){ dead=true; clearTimeout(timer); ends.forEach(clearTimeout); R.removeEventListener('focusin',focus); man.kill(); if(two) two.kill(); }};
    }
  };
})();
