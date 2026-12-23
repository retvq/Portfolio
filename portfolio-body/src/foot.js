// The two endings. Each has its own file; this only picks one.
window.Foot=(function(){
  var F={1:Foot1,2:Foot2};
  return {list:{1:Foot1.list[1],2:Foot2.list[2]},mount:function(host,k){ return F[k].mount(host,k); }};
})();
