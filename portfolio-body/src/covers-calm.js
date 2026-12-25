// The quiet set of moving pictures, for the calmer bodies (f and on): Covers.D['<project>-calm'], used as data-cover="<project>-calm".
// One thing in the window, one thing that moves, and the rest of the window left empty. The engine is in covers.js.
(function(){
  // placeholder until each scene is drawn
  [['utilpulse','UtilPulse'],['meetingiq','MeetingIQ'],['crm','Real estate CRM'],['utildraw','UtilDraw'],['devhack','DevHack'],['sih','Smart India Hackathon'],['rag','Multi-modal RAG']].forEach(function(p){
    Covers.D[p[0]+'-calm']={T:10,ttl:p[1],html:function(){ return '<div class="q0">'+p[1]+'</div>'; },run:function(C){}};
  });
})();
