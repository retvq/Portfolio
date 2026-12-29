// Wins, how I work, contact, the last picture before the footer.
(function(){
  AD.part(40,{name:'wins',html:function(){ return '<h2 class="ad-h">Two national wins.</h2>'+
    '<p class="ad-big"><span>Smart India Hackathon, 2024.</span> <span>Smart Agro Hackathon, 2023.</span></p>'+
    '<p class="ad-p ad-also">I have also spoken at Microsoft Season of AI, twice. I was the organising host of three international IEEE conferences, about 900 people in all.</p>'; },
    rest:async function(g,k){ if(!await g.face(25,300)) return; if(k.n===0&&!await g.play('yes',{back:true})) return; g.play('idle'); }});
  AD.part(41,{name:'how',id:'approach',html:function(){ return '<h2 class="ad-h">How I work.</h2><div class="ad-steps">'+
    '<p class="ad-big">I sit with the people who will use it before I build it.</p>'+
    '<p class="ad-big">I test the riskiest part first.</p>'+
    '<p class="ad-big">When something breaks, I find out why and add a backup.</p></div>'; },
    rest:async function(g,k){ if(!await g.face(30,400)) return; g.play('talk'); if(!await g.wait(2600)) return; g.play('idle',{fade:.5}); g.look('you'); }});
  AD.part(42,{name:'contact',id:'contact',html:function(){ return '<h2 class="ad-h">Want to build something?</h2>'+
    '<a class="ad-link" href="mailto:'+ME.mail+'">'+ME.mail+'</a>'+
    '<p class="ad-p">I\u2019m open to forward deployed and applied AI roles, and freelance work.</p>'; },
    rest:async function(g,k){ if(!await g.face('you',300)) return; if(k.n===0){ if(!await g.wave(1500)) return; } else k.up('.ad-link'); g.play('idle'); }});
  AD.part(43,{name:'end',html:function(){ return '<p class="ad-big">Thanks for walking along.</p>'; },
    rest:async function(g,k){ if(!await g.face(30,400)) return; k.up('.ad-big'); if(!await g.wait(700)) return; g.look('you'); if(!await g.wave(1300)) return; g.play('idle'); }});
})();
