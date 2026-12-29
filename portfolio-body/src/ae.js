// Body ae, "The one who answers": a printed interview. Question, he, answer with one underlined phrase. Tap it and he acts the answer.
window.AE=(function(){
  function tap(w){ return '<button type="button" class="ae-tap">'+w+'</button>'; }
  function qa(q,a){ return '<h2 class="ae-q">'+q+'</h2><div class="ae-mid"><p class="ae-say" aria-live="polite"></p></div><p class="ae-a">'+a+'</p>'; }
  function win(id,sky,set){ var w=WORK.filter(function(p){ return p.id===id; })[0]; return '<div class="ae-win">'+Site.sky(sky||w.sky,1)+'<div class="ae-mon" data-cover="'+id+'-'+(set||'calm')+'"></div></div><button type="button" class="ae-open" data-story="'+id+'">Read about '+w.n+'</button>'; }
  // o: name id q a after say act(g,k) x from auto rest settle(g,k) init(el,k)
  function part(n,o){
    var K=null;
    function say(t){ var e=K&&K.one('.ae-say'); if(!e) return; if(t) e.textContent=t; e.classList.toggle('on',!!t); }
    function look(g){ var b=K.one('.ae-tap'); if(b&&!Guy.quiet){ var r=K.box(b); g.look(r.l+r.w/2,r.t+r.h/2); } }
    async function run(){
      var k=K, g=k&&k.g; if(!g||k.busy||!k.ready) return;       // one answer at a time: a tap during an answer waits for nothing and breaks nothing
      if(Guy.quiet){ say(o.say); return; }
      k.busy=true; say(''); g.look('you');
      var ok=await o.act(g,k); if(k.g!==g) return; k.busy=false; if(ok===false) return;
      say(o.say); if(o.settle){ o.settle(g,k); return; }
      g.reach(null); g.upper(null); g.look('you'); g.play('idle',{fade:.4}); g.face(o.rest==null?'you':o.rest,350);
    }
    Hood.part('ae',n,{name:o.name,id:o.id,from:o.from||'there',dir:o.rest==null?'you':o.rest,
      x:o.x||function(k){ return AE.x(k); },
      html:function(){ return qa(o.q,o.a)+(o.after||''); },
      floor:function(k){ return k.box('.ae-mid').b-10; },
      play:async function(g,k){
        K=k; k.busy=false; k.ready=false; k.say=say; say('');
        if(Guy.quiet){ k.ready=true; return; }
        if(!k.there){ if(!await g.walk(k.startX,{speed:1.3})) return; if(!await g.face(o.rest==null?'you':o.rest,350)) return; }
        k.ready=true; look(g);
        k.later(1100,function(g){ if(!k.busy) g.look('you'); });
        if(o.auto&&!k.n) k.later(1700,run);
        else k.later(6500,function(g){ if(!k.busy){ look(g); k.later(1200,function(g){ if(!k.busy) g.look('you'); }); } });
      },
      init:function(el,k){ K=k; k.say=say; k.ask=run; var b=el.querySelector('.ae-tap'); if(b) b.addEventListener('click',run); return o.init?o.init(el,k)||{}:{}; },
      out:function(k){ k.busy=k.ready=false; say(''); }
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
