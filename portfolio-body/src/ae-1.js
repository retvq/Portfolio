// ae, parts 10 to 14: hello, who he is, what he works on
AE.part(10,{name:'hello',from:'right',auto:1,q:'So, who answers here?',
  a:'I do. Tap the '+AE.tap('underlined words')+' and I will show you.',say:'Like that.',
  act:async function(g,k){ if(!await g.play('yes')) return false; return true; }});
AE.part(12,{name:'who',q:'And who are you?',
  a:'Ritvik Vasundh, AI developer in Bengaluru. I like to start where the problem is '+AE.tap('messy')+'.',say:'Found the problem.',
  act:async function(g,k){
    g.look(null); g.play('no'); if(!await g.wait(600)) return false;
    if(!await g.play('fix',{rate:1.3})) return false;
    return true; }});
AE.part(14,{name:'now',id:'work',q:'What are you working on?',
  a:'Loan documents, on-site at L&amp;T Finance for Utilitarian Labs. My part '+AE.tap('compares each field')+' and says how sure it is.',say:'Left and right agree.',
  act:async function(g,k){
    g.look(g.x-g.h*1.1,g.y-g.h*.35); if(!await g.wait(700)) return false;
    g.look(g.x+g.h*1.1,g.y-g.h*.35); if(!await g.wait(700)) return false;
    g.look('you'); if(!await g.play('yes',{rate:1.2})) return false;
    return true; }});
