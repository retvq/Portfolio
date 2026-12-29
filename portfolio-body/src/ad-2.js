// The seven projects: one shape for all, and one way of resting for each.
(function(){
  function part(n,id,sky,name,text,rest,set){
    AD.part(n,{name:id,rest:rest,html:function(){
      return '<div class="ad-pj">'+AD.win(id,sky,1,set||'-calm')+'<div class="ad-pt"><h3 class="ad-h">'+name+'</h3><p class="ad-big">'+text+'</p>'+AD.open(id).replace('<button','<button aria-label="Read the story: '+name+'"')+'</div></div>'; }});
  }
  part(20,'utilpulse','day','UtilPulse','It shows how a workday goes. About 100 people use it every day. Two of us built it.',
    async function(g){ if(!await g.face('you',350)) return; g.play('idle'); });
  part(21,'meetingiq','white','MeetingIQ','After an hour-long call, everyone gets their own summary and tasks in about two minutes. I built it alone.',
    async function(g,k){ if(!await g.face(35,350)) return; g.play('idle'); k.up('.ad-win'); if(!await g.wait(1400)) return;
      if(k.n===0&&!await g.play('yes',{back:true})) return; g.play('idle'); });
  part(22,'crm','gold','Real estate CRM','Could Frappe do what Salesforce did? I rebuilt one screen to find out. The client chose Frappe.',
    async function(g,k){ if(!await g.face(150,450)) return; g.play('idle'); k.up('.ad-win'); });
  part(23,'utildraw','dawn','UtilDraw','Describe a flowchart and pick one of three. My first project at Utilitarian Labs, built alone.',
    async function(g){ if(!await g.face(30,350)) return; if(!await g.play('interact',{back:true})) return; g.look('you'); });
  part(24,'devhack','dusk','DevHack','Our college had no real hackathon, so three of us started one. In 2025 it had 3,500+ registrations.',
    async function(g){ if(!await g.face('you',350)) return; g.play('idle');
      g.reach({l:[g.x+g.h*.16,g.y-g.h*1.12],r:[g.x-g.h*.16,g.y-g.h*1.12]},700); if(!await g.wait(1600)) return;
      g.reach(null); if(!await g.wait(500)) return; g.play('idle'); });
  part(25,'sih','night','Smart India Hackathon','I joined as a last-minute substitute and led the AI work. We won the 2024 Grand Finale.',
    async function(g,k){ if(!await g.face('you',350)) return; g.play('idle'); if(k.n) return; if(!await g.wait(500)) return;
      if(!await g.hop(g.x,g.y,{high:34})) return; if(!await g.face('you',250)) return; g.play('idle'); });
  part(26,'rag','white','Multi-modal RAG','Ask about text, tables and figures. Every answer shows where it came from. It is on GitHub.',
    async function(g){ if(!await g.face(60,350)) return; g.play('crouch',{fade:.45}); },'-calm-b');
})();
