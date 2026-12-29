// Body ae, "The one who answers": a printed interview. Question, he, answer with one underlined phrase. Tap it and he acts the answer.
window.AE=(function(){
  function tap(w){ return '<button type="button" class="ae-tap">'+w+'</button>'; }
  function qa(q,a){ return '<h2 class="ae-q">'+q+'</h2><div class="ae-mid"><p class="ae-say" aria-live="polite"></p></div><p class="ae-a">'+a+'</p>'; }
  function win(id,sky,set){ var w=WORK.filter(function(p){ return p.id===id; })[0]; return '<div class="ae-win">'+Site.sky(sky||w.sky,1)+'<div class="ae-mon" data-cover="'+id+'-'+(set||'calm')+'"></div></div><button type="button" class="ae-open" data-story="'+id+'">Read about '+w.n+'</button>'; }
  // o: name id q a after say act(g,k) x from auto rest settle(g,k) init(el,k)
  function part(n,o){
    var K=null;
    function say(t){ var e=K&&K.one('.ae-say'); if(!e) return; if(t) e.textContent=t; e.classList.toggle('on',!!t); }
    function mark(c,on){ var b=K&&K.one('.ae-tap'); if(b) b.classList.toggle(c,!!on); }
    function rest(){ return o.rest==null?'you':o.rest; }
    // he turns a little to the side of the phrase, looks down at it, the phrase breathes once, he looks at you again
    async function look(g){
      if(Guy.quiet||!K.one('.ae-tap')) return true;
      g.look(g.x-g.h*1.1,g.y-g.h*.45); mark('see',0); void K.el.offsetWidth; mark('see',1);
      if(!await g.face(-25,300)||K.busy) return false; if(!await g.wait(350)||K.busy) return false;
      g.look('you'); return await g.face(rest(),300);
    }
    function wants(){ return K.want&&Date.now()-K.want<8000; }
    async function run(){
      var k=K, g=k&&k.g; if(!k||k.busy) return;       // one answer at a time: a tap during an answer waits for nothing and breaks nothing
      if(!Guy.quiet&&(!g||!k.ready||(k.el.__q&&k.el.__q.going))){       // he is still on his way: he keeps the tap in mind and answers when he stands
        if(wants()) return; var w=k.want=Date.now(); mark('asked',1);
        setTimeout(function(){ if(k.want===w&&!k.g){ k.want=0; mark('asked',0); say(o.say); setTimeout(function(){ if(!k.g) say(''); },4000); } },1800);
        return;
      }
      if(Guy.quiet){ say(o.say); return; }
      k.want=0; k.did=k.busy=true; mark('asked',1); say(''); g.look('you');
      if(Math.abs(g.yaw-(o.rest||0))>12&&!await g.face(rest(),220)){ if(k.g===g){ k.busy=false; mark('asked',0); } return; }
      var ok=await o.act(g,k); if(k.g!==g) return; k.busy=false; mark('asked',0); if(ok===false) return;
      say(o.say); if(o.settle){ o.settle(g,k); return; }
      g.reach(null); g.upper(null); g.look('you'); g.play('idle',{fade:.4}); g.face(rest(),350);
    }
    Hood.part('ae',n,{name:o.name,id:o.id,from:o.from||'there',dir:o.rest==null?'you':o.rest,
      x:o.x||function(k){ return AE.x(k); },
      html:function(){ return qa(o.q,o.a)+(o.after||''); },
      floor:function(k){ return k.box('.ae-mid').b-10; },
      play:async function(g,k){
        K=k; k.busy=false; k.ready=false; k.say=say; say('');
        g.el.style.transform='translate3d('+g.x+'px,'+g.y+'px,0)';      // on his place before he is drawn for the first time
        if(!k.box('.ae-mid').w){ AE.early=true; g.show(0,0); return; }
        if(Guy.quiet){ k.ready=true; return; }
        if(!k.there){ if(!await g.walk(k.startX,innerWidth<760?{speed:1.7}:{style:'jog',speed:.6})) return; }
        k.ready=true; if(wants()){ run(); return; }
        if(!await look(g)||k.busy) return;
        if(o.auto&&!k.did){ run(); return; }
        k.later(6500,function(g){ if(!k.busy) look(g); });
      },
      init:function(el,k){ K=k; k.say=say; k.ask=run; var b=el.querySelector('.ae-tap'); if(b) b.addEventListener('click',run); return o.init?o.init(el,k)||{}:{}; },
      out:function(k){ k.busy=k.ready=false; say(''); if(!wants()) mark('asked',0); }
    });
  }
  // stands as stone: no breath, no blink. Then a blink, and he is back
  async function freeze(g,ms){
    var t=0, ok=true; g.rate=0; g.bl=0; g.nb=1e9;
    while(ok&&t<ms){ ok=await g.wait(80); t+=80; }      // in small steps, so that he can walk again at once when you scroll on
    g.rate=1; g.nb=0; return ok;
  }
  return {tap:tap,qa:qa,win:win,part:part,freeze:freeze,x:function(k){ var m=k.box('.ae-mid'); return m.r-(innerWidth<760?58:90); }};
})();
Hood.body('ae',{n:'The one who answers',d:'You ask, he answers with his whole body.',h:132,H:172});
// while the header is still up the page can be without a size: he waits unseen, and starts again as soon as it has one
(function(){
  var b=BODIES.ae, init=b.init;
  b.init=function(root){
    var api=init(root), kill=api.kill, t=setInterval(function(){ if(AE.early&&root.clientWidth>0&&root.querySelector('.ae-mid').clientWidth>0){ AE.early=false; api.size(); } },80);
    api.kill=function(){ clearInterval(t); kill(); }; return api;
  };
})();
