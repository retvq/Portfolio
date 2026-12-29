// The guy in the hoodie from the header picture, as a real figure that lives on the page.
// One hidden WebGL canvas draws him, every Guy shows that drawing on a small canvas of its own.
// His movements are recorded clips (Universal Animation Library 1 and 2 by Quaternius, CC0). They are blended here, never cut.
// How to use him: HOODIE.md
window.Guy=(function(){
  var META=null, DAT=null, gl=null, cv=null, P=null, NB=28, all=[], raf=0, last=0, ok=null;
  var quiet=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var B={}, PAR=[], J=[], LEGS={}, UP={}, RAD=Math.PI/180, TALL=1.83, PITCH=9*RAD;
  var BOX={w:2.7,up:2.35,dn:.62};                                   // how much room is drawn around him, in metres
  function cl(v,a,b){ return v<a?a:v>b?b:v; }
  function ease(k){ k=cl(k,0,1); return k*k*(3-2*k); }

  // ---------- data
  function load(d){
    META=d; var s=atob(d.b64), n=s.length, u=new Uint8Array(n); for(var i=0;i<n;i++) u[i]=s.charCodeAt(i);
    var o=0; function take(T,c){ var a=new T(u.buffer,o,c); o+=c*T.BYTES_PER_ELEMENT; o=(o+3)&~3; return a; }
    DAT={p:take(Int16Array,d.nv*3),i:take(Uint16Array,d.ni),q:take(Int16Array,d.frames*NB*3),h:take(Int16Array,d.frames*3),n:take(Int8Array,d.nv*3),c:take(Uint8Array,d.nv*3),j:take(Uint8Array,d.nv*4),w:take(Uint8Array,d.nv*4),o:take(Uint8Array,d.nv)};
    d.bones.forEach(function(b,k){ B[b]=k; if(/thigh|calf|foot|ball/.test(b)) LEGS[k]=1; if(/spine_02|spine_03|neck|Head|clav|arm|hand|middle|thumb/.test(b)) UP[k]=1; }); PAR=d.par; J=d.joints; LEGS[0]=1;
  }
  // ---------- drawing
  var VS='precision highp float;attribute vec3 p,n,c;attribute vec4 j,w;attribute float o;uniform vec4 B[84];uniform vec4 S,Y;uniform float O,K;uniform vec4 e1,e2;varying vec3 N,C;varying float A;varying float H;'
    +'void main(){vec3 q=p;if(o<.02&&K>0.){if(distance(q,e1.xyz)<e1.w)q.y=mix(q.y,e1.y,K);if(distance(q,e2.xyz)<e2.w)q.y=mix(q.y,e2.y,K);}'
    +'vec4 P=vec4(q,1.);vec3 r=vec3(0.),m=vec3(0.);for(int i=0;i<4;i++){float f=i==0?w.x:i==1?w.y:i==2?w.z:w.w;int k=int((i==0?j.x:i==1?j.y:i==2?j.z:j.w)+.5)*3;r+=f*vec3(dot(B[k],P),dot(B[k+1],P),dot(B[k+2],P));m+=f*vec3(dot(B[k].xyz,n),dot(B[k+1].xyz,n),dot(B[k+2].xyz,n));}'
    +'r=vec3(Y.x*r.x+Y.y*r.z,r.y,-Y.y*r.x+Y.x*r.z);m=normalize(vec3(Y.x*m.x+Y.y*m.z,m.y,-Y.y*m.x+Y.x*m.z));'
    +'float d=Y.w*r.y+Y.z*r.z;vec2 s=vec2(r.x,Y.z*r.y-Y.w*r.z);vec3 v=vec3(m.x,Y.z*m.y-Y.w*m.z,Y.w*m.y+Y.z*m.z);if(O>0.){s+=v.xy*O*o;d-=.012+.02*step(o,.5);}'
    +'N=v;C=c;A=o;H=r.y;gl_Position=vec4(s*S.xy+S.zw,-d*.4,1.);}';
  var FS='precision highp float;varying vec3 N,C;varying float A;varying float H;uniform vec4 F;uniform float O;'
    +'void main(){if(F.a>0.){gl_FragColor=vec4(F.rgb*F.a,F.a);return;}if(O>0.){if(A<.02)discard;gl_FragColor=vec4(.055,.05,.075,1.);return;}'
    +'vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.5,.72,.52)));float s=smoothstep(-.02,.08,l),h=smoothstep(.70,.80,l);float r=smoothstep(.55,.80,1.-n.z)*smoothstep(-.35,.25,l);float t=A<.02?.35:1.;'
    +'float k=dot(C,vec3(.3,.59,.11));vec3 c=C*mix(vec3(1.),mix(vec3(.66,.64,.78),vec3(1.),s),t);c+=t*(h*vec3(.055,.055,.06)+r*mix(vec3(.17,.19,.24),vec3(.05),smoothstep(.1,.5,k)));gl_FragColor=vec4(c,1.);}';
  function sh(t,s){ var x=gl.createShader(t); gl.shaderSource(x,s); gl.compileShader(x); if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  function start(){
    if(ok!==null) return ok; ok=false;
    try{
      if(!META&&window.GUYDATA) load(window.GUYDATA); if(!META) return false;
      cv=document.createElement('canvas'); cv.width=cv.height=16; gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false}); if(!gl) return false;
      cv.addEventListener('webglcontextlost',function(e){ e.preventDefault(); if(ok) setTimeout(function(){ ok=null; wake(); },250); ok=false; });      // a phone may take the drawing away while the page sleeps: he is set up again
      var g=gl.createProgram(); gl.attachShader(g,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(g,sh(gl.FRAGMENT_SHADER,FS));
      ['p','n','c','j','w','o'].forEach(function(a,i){ gl.bindAttribLocation(g,i,a); }); gl.linkProgram(g); if(!gl.getProgramParameter(g,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(g)); gl.useProgram(g);
      P={}; ['S','Y','O','K','F','e1','e2'].forEach(function(u){ P[u]=gl.getUniformLocation(g,u); }); P.B=gl.getUniformLocation(g,'B[0]')||gl.getUniformLocation(g,'B');
      function at(i,a,n,t,z){ gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,n,t,z,0,0); }
      var f=new Float32Array(DAT.p.length); for(var i=0;i<f.length;i++) f[i]=DAT.p[i]/16000;
      at(0,f,3,gl.FLOAT,false); 
      var n4=new Int8Array(META.nv*4), c4=new Uint8Array(META.nv*4); for(i=0;i<META.nv;i++) for(var k=0;k<3;k++){ n4[i*4+k]=DAT.n[i*3+k]; c4[i*4+k]=DAT.c[i*3+k]; }
      at(1,n4,4,gl.BYTE,true); gl.vertexAttribPointer(1,3,gl.BYTE,true,4,0); at(2,c4,4,gl.UNSIGNED_BYTE,true); gl.vertexAttribPointer(2,3,gl.UNSIGNED_BYTE,true,4,0);
      at(3,DAT.j,4,gl.UNSIGNED_BYTE,false); at(4,DAT.w,4,gl.UNSIGNED_BYTE,true); at(5,DAT.o,1,gl.UNSIGNED_BYTE,true);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,DAT.i,gl.STATIC_DRAW);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0,0,0,0);
      var e=META.eyes||[[0,-9,0,0],[0,-9,0,0]]; gl.uniform4fv(P.e1,e[0]); gl.uniform4fv(P.e2,e[1]);
      ok=true;
    }catch(e){ if(window.console) console.warn('Guy: '+e.message); }
    return ok;
  }

  // ---------- one pose out of a clip: 28 turns and the place of the hips
  function pose(){ return {q:new Float32Array(NB*4),h:new Float32Array(3)}; }
  function sample(name,t,out){
    var c=META.clips[name], f=t*META.fps, n=c.n-1, a, b, k; if(c.l){ f=((f%n)+n)%n; } else f=cl(f,0,n);
    a=Math.floor(f); k=f-a; b=Math.min(a+1,n); var q=out.q, Q=DAT.q, A=(c.o+a)*NB*3, D=(c.o+b)*NB*3;
    for(var i=0;i<NB;i++){
      var x=Q[A+i*3]/32767, y=Q[A+i*3+1]/32767, z=Q[A+i*3+2]/32767, w=Math.sqrt(Math.max(0,1-x*x-y*y-z*z)), X=Q[D+i*3]/32767, Y=Q[D+i*3+1]/32767, Z=Q[D+i*3+2]/32767, W=Math.sqrt(Math.max(0,1-X*X-Y*Y-Z*Z));
      mixq(q,i*4,x,y,z,w,X,Y,Z,W,k);
    }
    var h=DAT.h, e=(c.o+a)*3, g=(c.o+b)*3; for(i=0;i<3;i++) out.h[i]=(h[e+i]*(1-k)+h[g+i]*k)/8000;
    return out;
  }
  function mixq(q,o,x,y,z,w,X,Y,Z,W,k){
    if(x*X+y*Y+z*Z+w*W<0){ X=-X;Y=-Y;Z=-Z;W=-W; }
    x+=(X-x)*k; y+=(Y-y)*k; z+=(Z-z)*k; w+=(W-w)*k; var l=1/Math.sqrt(x*x+y*y+z*z+w*w||1); q[o]=x*l; q[o+1]=y*l; q[o+2]=z*l; q[o+3]=w*l;
  }
  function blend(a,b,k,only){
    for(var i=0;i<NB;i++) if(!only||only[i]) mixq(a.q,i*4,a.q[i*4],a.q[i*4+1],a.q[i*4+2],a.q[i*4+3],b.q[i*4],b.q[i*4+1],b.q[i*4+2],b.q[i*4+3],k);
    if(!only||only[0]) for(i=0;i<3;i++) a.h[i]+=(b.h[i]-a.h[i])*k;
  }
  var T1=pose(), T2=pose();
  // small 3x3 matrices, row after row
  function q2m(q,o,m){ var x=q[o],y=q[o+1],z=q[o+2],w=q[o+3]; m[0]=1-2*(y*y+z*z);m[1]=2*(x*y-z*w);m[2]=2*(x*z+y*w);m[3]=2*(x*y+z*w);m[4]=1-2*(x*x+z*z);m[5]=2*(y*z-x*w);m[6]=2*(x*z-y*w);m[7]=2*(y*z+x*w);m[8]=1-2*(x*x+y*y); return m; }
  function mul(a,b){ var r=[]; for(var i=0;i<3;i++) for(var k=0;k<3;k++) r.push(a[i*3]*b[k]+a[i*3+1]*b[3+k]+a[i*3+2]*b[6+k]); return r; }
  function app(m,v){ return [m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]; }
  function add(a,b){ return [a[0]+b[0],a[1]+b[1],a[2]+b[2]]; } function sub(a,b){ return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]; } function sc(a,s){ return [a[0]*s,a[1]*s,a[2]*s]; }
  function dot(a,b){ return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; } function len(a){ return Math.sqrt(dot(a,a)); } function nor(a){ return sc(a,1/(len(a)||1)); } function crs(a,b){ return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; }
  function rot(ax,s,c){ var x=ax[0],y=ax[1],z=ax[2],t=1-c; return [t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]; }
  function turn(a,b){ a=nor(a); b=nor(b); var x=crs(a,b), s=len(x), c=dot(a,b); return s<1e-5?[1,0,0,0,1,0,0,0,1]:rot(sc(x,1/s),s,c); }

  // ---------- him
  var DIR={you:0,right:76,left:-76,back:180};
  function deg(d){ return typeof d==='number'?d:DIR[d]==null?0:DIR[d]; }
  function G(host,o){
    o=o||{}; this.host=host; this.h=o.h||132; this.x=o.x||0; this.y=o.y||0; this.yaw=deg(o.dir); this.L=[{c:o.pose||'idle',t:Math.random()*2,k:1,f:0,r:1}]; this.U=null; this.id=0; this.mv=null; this.tn=null; this.lk=null; this.la=0; this.lb=11; this.R=null; this.rw=0; this.flat=o.flat||null;
    this.alpha=o.alpha==null?1:o.alpha; this.ground=o.shadow!==false&&!this.flat; this.dark=1; this.lift=0; this.nb=1500+Math.random()*2500; this.bl=0; this.out=false; this.dirty=true; this.dead=false; this.base=o.pose||'idle'; this.rate=o.rate||1;
    this.el=document.createElement('div'); this.el.className='guy'; this.el.setAttribute('aria-hidden','true'); this.el.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;will-change:transform'; this.c=document.createElement('canvas'); this.c.style.cssText='position:absolute;display:block;max-width:none'; this.el.appendChild(this.c); host.appendChild(this.el); if(o.z!=null) this.el.style.zIndex=o.z;
    this.size(this.h); start(); all.push(this); wake();
  }
  G.prototype={
    size:function(h){
      this.h=h; var k=this.k=h/TALL, d=this.d=Math.min(3,Math.max(1.5,window.devicePixelRatio||1)); this.w=Math.ceil(BOX.w*k); this.hh=Math.ceil((BOX.up+BOX.dn)*k); this.gy=Math.round(BOX.up*k);
      this.c.width=Math.round(this.w*d); this.c.height=Math.round(this.hh*d); this.c.style.width=this.w+'px'; this.c.style.height=this.hh+'px'; this.c.style.left=-this.w/2+'px'; this.c.style.top=-this.gy+'px'; this.c.style.transformOrigin='50% '+this.gy+'px'; this.dirty=true; wake(); return this;
    },
    place:function(x,y,dir){ this.halt(); this.x=x; if(y!=null) this.y=y; if(dir!=null){ this.yaw=deg(dir); this.tn=null; } this.dirty=true; wake(); return this; },
    halt:function(){ this.id++; var m=this.mv; this.mv=null; if(m&&m.done) m.done(false); if(this.one){ var f=this.one; this.one=null; f(false); } return this.id; },
    // a clip. Loops stay until the next order, one shots end in their last pose (or go back to idle with {back:true})
    play:function(n,o){
      o=o||{}; var c=META.clips[n], me=this; if(!c) throw new Error('Guy: no movement called '+n); if(!o.keep) this.halt(); var loop=o.loop==null?c.l:o.loop;
      if(quiet){ this.L=[{c:n,t:loop?c.t*.3:(o.to==null?c.t:o.to),k:1,f:0,r:0}]; this.dirty=true; wake(); return Promise.resolve(true); }
      var a={c:n,t:o.from||0,k:0,f:1/Math.max(.001,o.fade==null?.28:o.fade),r:(o.rate||1),loop:loop,end:o.to==null?c.t:o.to}; this.L.push(a); wake();
      if(loop){ this.base=n; return this.wait((o.fade==null?.28:o.fade)*1000); }
      return new Promise(function(r){ me.one=function(v){ me.one=null; if(v&&o.back) me.play('idle',{fade:.35,keep:1}); r(v); }; a.done=function(){ if(me.one) me.one(true); }; });
    },
    // only from the waist up, over whatever the legs do. null ends it
    upper:function(n,o){ o=o||{}; if(!n){ if(this.U) this.U.g=0; return this; } this.U={c:n,t:o.from||0,w:this.U?this.U.w:0,g:1,r:o.rate||1,f:1/(o.fade||.3)}; wake(); return this; },
    face:function(d,ms){
      var a=deg(d), D, me=this; D=((a-this.yaw)%360+540)%360-180; if(a!==180&&Math.abs(this.yaw)<=100&&Math.abs(a)<=100) D=a-this.yaw;
      if(quiet||Math.abs(D)<2){ this.yaw+=D; this.dirty=true; wake(); return Promise.resolve(true); }
      var id=this.id; return new Promise(function(r){ if(me.tn&&me.tn.done) me.tn.done(false); me.tn={a:me.yaw,d:D,k:0,ms:ms||260+Math.abs(D)*2.7,done:function(v){ r(v!==false&&id===me.id); }}; wake(); });
    },
    // walks to x. style: walk stroll jog sprint sneak carry push. speed is a factor (1 is natural). Resolves true when he is there, false when another order came first
    walk:function(x,o){
      o=o||{}; var me=this, st=o.style||'walk', id=this.halt(), s=x>=this.x?1:-1, y=o.y==null?this.y:o.y;
      if(quiet){ this.x=x; this.y=y; this.dirty=true; wake(); return Promise.resolve(true); }
      if(Math.abs(x-this.x)<3) return Promise.resolve(true);
      // the visitor is already there (hood.js): he jogs the way in about a second instead of walking it
      if(this.hurry&&st==='walk'&&Math.abs(x-this.x)>this.h*.8){ var sp=Math.abs(x-this.x)/.95/(META.clips.jog.v*this.k); st='jog'; o={speed:sp<.42?.42:sp>.95?.95:sp,ground:o.ground,through:o.through}; } this.hurry=false;
      if(!o.moon) this.face(s>0?'right':'left');
      return new Promise(function(r){ me.mv={x:x,x0:me.x,y0:me.y,y:y,g:o.ground,st:st,s:s,v:Math.abs(me.v||0),top:META.clips[st].v*me.k*(o.speed||1),go:false,through:o.through,done:r}; wake(); });
    },
    // goes at a speed in px a second until told otherwise (drive(0) stops him). He picks walk, jog or sprint himself
    drive:function(v,o){ if(!this.dr){ this.halt(); this.sat=null; } this.dr={v:v||0,hold:!!(o&&o.hold)}; wake(); return this; },
    undrive:function(){ this.dr=null; return this; },
    stop:function(){ this.halt(); this.dr=null; if(!/^(idle)$/.test(this.base)||this.top().c!=='idle') this.play('idle',{fade:.32}); return this; },
    top:function(){ return this.L[this.L.length-1]; },
    // sits on a ledge at his feet: he turns to you, lowers himself, legs hang over the edge. stand() gets him up again
    sit:function(o){
      o=o||{}; var me=this, H=META.seat*this.k; this.halt(); if(this.sat) return Promise.resolve(true); this.sat=o.floor?0:H; var id=this.id;
      if(quiet){ this.y+=this.sat; this.L=[{c:'sit',t:.5,k:1,f:0,r:0}]; this.yaw=deg(o.dir==null?18:o.dir); this.dirty=true; wake(); return Promise.resolve(true); }
      this.face(o.dir==null?18:o.dir); this.slide(0,this.sat,820,250); return this.play('sitdown',{keep:1,rate:1.15,fade:.25}).then(function(v){ if(v&&id===me.id) me.play(o.talk?'sittalk':'sit',{fade:.3,keep:1}); return v; });
    },
    stand:function(){
      var me=this, s=this.sat; if(!s&&s!==0) return Promise.resolve(true); if(this.sat==null) return Promise.resolve(true); this.halt(); this.sat=null; var id=this.id;
      if(quiet){ this.y-=s; this.L=[{c:'idle',t:.5,k:1,f:0,r:0}]; this.dirty=true; wake(); return Promise.resolve(true); }
      this.slide(0,-s,700,120); return this.play('standup',{keep:1,fade:.2,rate:1.1}).then(function(v){ if(v&&id===me.id) me.play('idle',{fade:.3,keep:1}); return v; });
    },
    // moves his ground point by dx, dy without any movement of his own
    slide:function(dx,dy,ms,late){ var me=this; if(quiet){ this.x+=dx; this.y+=dy; this.dirty=true; wake(); return Promise.resolve(true); } return new Promise(function(r){ (me.sl=me.sl||[]).push({x:dx,y:dy,k:0,ms:ms,late:late||0,done:r}); wake(); }); },
    // a jump to another place, with the crouch before and the landing after
    hop:function(x,y,o){
      o=o||{}; var me=this, id=this.halt(), dx=x-this.x, dy=y-this.y, k=this.k; if(quiet){ this.x=x; this.y=y; this.dirty=true; wake(); return Promise.resolve(true); }
      var top=Math.max(o.high==null?.38*k:o.high,-dy+.22*k), g=9.8*k*(o.g||.9), up=Math.sqrt(2*top/g), dn=Math.sqrt(2*(top+dy)/g), T=(up+dn)*1000; if(Math.abs(dx)>12) this.face(dx>0?'right':'left');
      return this.play('jump',{keep:1,from:META.jump[0],to:META.jump[1],rate:o.rate||1.5,fade:.16}).then(function(v){
        if(!v||id!==me.id) return false; me.play('jump',{keep:1,from:META.jump[1],to:1.02,rate:(1.02-META.jump[1])*1000/T,fade:.05}); me.base='idle';
        return new Promise(function(r){ me.fl={k:0,ms:T,x0:me.x,y0:me.y,dx:dx,dy:dy,top:top,up:up,g:g,done:r}; wake(); });
      }).then(function(v){ if(!v||id!==me.id) return false; return me.play('land',{keep:1,from:META.land[0],to:META.land[1],fade:.07,rate:o.rate||1.35}); }).then(function(v){ if(v&&id===me.id) me.play('idle',{fade:.35,keep:1}); return !!v&&id===me.id; });
    },
    // up a ledge: from standing in front of it to standing on it, rise px higher
    climb:function(rise,o){
      o=o||{}; var me=this, id=this.halt(), c=META.clips.climb, s=this.yaw>=0?1:-1; if(quiet){ this.y-=rise; this.dirty=true; wake(); return Promise.resolve(true); }
      this.rm={c:'climb',fy:rise/(c.rm[c.rm.length-1][0]*this.k),fx:o.dx==null?.5:o.dx/(c.rm[c.rm.length-1][1]*this.k),s:s,y:0,x:0};
      return this.play('climb',{keep:1,rate:o.rate||.8,fade:.14}).then(function(v){ me.rm=null; if(v&&id===me.id) me.play('idle',{fade:.3,keep:1}); return v; });
    },
    // where he looks: 'you', a point of the host, or null for straight ahead
    look:function(x,y){ this.lk=x==null?null:x==='you'?'you':[x,y]; wake(); return this; },
    // hands go to points of the host: {l:[x,y],r:[x,y]} (l is HIS left hand). null lets go
    reach:function(o,ms){ this.Rt=o?1:0; if(o){ var a=this.R||{}; this.R={l:o.l||null,r:o.r||null,z:o.z}; } this.rs=1000/(ms||300); wake(); return this; },
    point:function(x,y,ms){ var right=(this.yaw>-20&&this.yaw<200)?(x<this.x):(x<this.x), a=Math.atan2(y-(this.y-.76*this.h),x-this.x), R=.34*this.h; var p=[this.x+Math.cos(a)*R,this.y-.76*this.h+Math.sin(a)*R]; this.look(x,y); return this.reach(right?{r:p}:{l:p},ms||360); },
    wave:function(ms){ var me=this; this.upper('wave',{fade:.26}); return this.wait(ms||1500).then(function(v){ me.upper(null); return v; }); },
    wait:function(ms){ var me=this, id=this.id; return new Promise(function(r){ setTimeout(function(){ r(!me.dead&&id===me.id); },quiet?0:ms); }); },
    // one exact moment of a movement, k from 0 to 1: for things that follow the finger
    scrub:function(n,k){ this.halt(); this.L=[{c:n,t:META.clips[n].t*cl(k,0,1),k:1,f:0,r:0}]; this.dirty=true; wake(); return this; },
    show:function(a,ms){ this.alpha=a==null?1:a; this.el.style.transition='opacity '+(ms==null?300:ms)+'ms'; this.el.style.opacity=this.alpha; return this; },
    // where a part of him is on the page of the host: Head hand_l hand_r pelvis foot_l foot_r ...
    at:function(b){ var X=this.X&&this.X[B[b]]; return X?this.scr(X):[this.x,this.y-this.h*.5]; },
    scr:function(p){ var a=this.yaw*RAD, x=Math.cos(a)*p[0]+Math.sin(a)*p[2], z=-Math.sin(a)*p[0]+Math.cos(a)*p[2]; return [this.x+x*this.k,this.y-(Math.cos(PITCH)*p[1]-Math.sin(PITCH)*z)*this.k]; },
    kill:function(){ this.halt(); this.dead=true; var i=all.indexOf(this); if(i>=0) all.splice(i,1); if(this.el.parentNode) this.el.parentNode.removeChild(this.el); },

    step:function(dt){
      var me=this, mv=this.mv, k=this.k, i, a, ms=dt*1000, live=false; this.t=(this.t||0)+dt;
      if(this.tn){ var t=this.tn; t.k=Math.min(1,t.k+ms/t.ms); this.yaw=t.a+t.d*ease(t.k); live=true; if(t.k>=1){ this.tn=null; this.yaw=((this.yaw+180)%360+360)%360-180; if(Math.abs(this.yaw+180)<.01) this.yaw=180; t.done(true); } }
      // ---- walking
      if(this.dr&&!mv){
        var v=this.v||0, w=this.dr.v, ac=5.5*k; v+=cl(w-v,-ac*1.4*dt,ac*dt); this.v=v; var av=Math.abs(v)/k, st=av>4.6?'sprint':av>1.75?'jog':av>.05?'walk':null;
        if(this.gs==='sprint'&&av>4.1) st='sprint'; if(this.gs==='jog'&&av>1.5&&av<=4.6) st='jog';
        if(st&&st!==this.gs){ this.gs=st; this.L.push({c:st,t:this.phase(st),k:0,f:1/.24,r:1,loop:1,gait:1}); } if(!st&&this.gs){ this.gs=null; this.play('idle',{fade:.3,keep:1}); }
        if(Math.abs(w)>4&&av>.05){ var q=w>0?76:-76; if(!this.tn&&Math.abs(this.yaw-q)>3) this.face(q,260); }
        if(!this.dr.hold) this.x+=v*dt; live=live||av>.01; this.L.forEach(function(l){ if(l.gait) l.r=cl(av/META.clips[l.c].v,.35,2.2); });
      }
      if(mv){
        live=true; var left=Math.abs(mv.x-this.x), acc=mv.top*3.2, fac=mv.moon||!this.tn||Math.abs(this.yaw-(mv.s>0?76:-76))<70;
        if(!mv.go&&fac){ mv.go=true; if(!(this.gs===mv.st)) this.L.push({c:mv.st,t:this.phase(mv.st),k:0,f:1/.24,r:1,loop:1,gait:1}); this.gs=mv.st; }
        if(mv.go){
          mv.v=Math.min(mv.top,mv.v+acc*dt,mv.through?1e9:Math.sqrt(2*acc*.8*left)+4); var s=Math.min(left,mv.v*dt); this.x+=s*mv.s; left-=s; this.v=mv.v*mv.s;
          var all1=Math.abs(mv.x-mv.x0)||1, q1=1-left/all1; this.y=mv.g?mv.g(this.x):mv.y0+(mv.y-mv.y0)*q1;
          this.L.forEach(function(l){ if(l.gait) l.r=cl(mv.v/(META.clips[l.c].v*k),.45,2.2); });
          if(left<=.4){ this.mv=null; if(!mv.through){ this.v=0; this.gs=null; this.play('idle',{fade:.26,keep:1}); } mv.done(true); }
        }
      } else if(!this.dr){ this.v=0; this.gs=null; }
      // ---- flights, pushes, the climb
      if(this.fl){ var f=this.fl; f.k=Math.min(1,f.k+ms/f.ms); var tt=f.k*f.ms/1000; this.x=f.x0+f.dx*f.k; this.y=f.y0-(Math.sqrt(2*f.top*f.g)*tt-f.g*tt*tt/2); this.lift=1; live=true; if(f.k>.26&&!f.a&&f.ms>380){ f.a=1; this.L.push({c:'air',t:.3,k:0,f:1000/(f.ms*.34),r:1,loop:1}); } if(f.k>=1){ this.fl=null; this.x=f.x0+f.dx; this.y=f.y0+f.dy; this.lift=0; f.done(true); } }
      if(this.sl&&this.sl.length){ live=true; this.sl=this.sl.filter(function(s){ if(s.late>0){ s.late-=ms; return true; } var p=ease(s.k); s.k=Math.min(1,s.k+ms/s.ms); var n=ease(s.k)-p; me.x+=s.x*n; me.y+=s.y*n; if(s.k>=1) s.done(true); return s.k<1; }); }
      // ---- the layers of movement
      for(i=0;i<this.L.length;i++){ a=this.L[i]; var c=META.clips[a.c]; a.t+=dt*a.r*this.rate; if(a.k<1) a.k=Math.min(1,a.k+dt*a.f); if(a.r) live=true;
        if(!a.loop&&a.end!=null&&a.t>=a.end){ a.t=a.end; a.r=0; if(a.done){ var d=a.done; a.done=null; d(); } } }
      if(this.rm){ var L=this.top(), m=META.clips[this.rm.c].rm; if(L.c===this.rm.c){ var e=cl(L.t*META.fps,0,m.length-1), i0=Math.floor(e), i1=Math.min(i0+1,m.length-1), z=e-i0, ry=(m[i0][0]*(1-z)+m[i1][0]*z)*this.rm.fy*k, rx=(m[i0][1]*(1-z)+m[i1][1]*z)*this.rm.fx*k*this.rm.s; this.y-=ry-this.rm.y; this.x+=rx-this.rm.x; this.rm.y=ry; this.rm.x=rx; } }
      for(i=this.L.length-1;i>0;i--) if(this.L[i].k>=1){ this.L.splice(0,i); break; }
      if(this.U){ var u=this.U; u.t+=dt*u.r; u.w=cl(u.w+(u.g?1:-1)*dt*u.f,0,1); live=true; if(!u.g&&!u.w) this.U=null; }
      // ---- the eyes and the head
      var ta=0, tb=/^(sprint|roll|swim|getup|slide|fix|pickup|plant)/.test(this.top().c)?0:11; if(this.lk){ if(this.lk==='you'){ ta=-this.yaw; tb=4; } else { var hx=this.x, hy=this.y-(this.sat?this.h*.62-0:this.h*.88), ddx=this.lk[0]-hx, ddy=this.lk[1]-hy, dep=.55*this.h; ta=Math.atan2(ddx,dep)/RAD-this.yaw; tb=Math.atan2(-ddy,Math.sqrt(ddx*ddx+dep*dep))/RAD; } ta=((ta+180)%360+360)%360-180; if(Math.abs(ta)>125){ ta=0; } ta=cl(ta,-72,72); tb=cl(tb,-38,36); }
      var sp=1-Math.exp(-dt*7.5); this.la+=(ta-this.la)*sp; this.lb+=(tb-this.lb)*sp;
      this.rw=cl(this.rw+(this.Rt?1:-1)*dt*(this.rs||3),0,1);
      this.nb-=ms; if(this.nb<0){ this.bl=1; if(this.nb<-120){ this.nb=1800+Math.random()*3600; this.bl=0; } }
      return live;
    },
    phase:function(st){ for(var i=this.L.length-1;i>=0;i--) if(this.L[i].gait){ var l=this.L[i]; return ((l.t/META.clips[l.c].t)%1)*META.clips[st].t; } return .12*META.clips[st].t; },
    solve:function(){
      var i, a, A=sample(this.L[0].c,this.L[0].t,T1); for(i=1;i<this.L.length;i++) blend(A,sample(this.L[i].c,this.L[i].t,T2),ease(this.L[i].k));
      if(this.tn&&!this.v&&/^(idle|talk|fold|no|phone|yes|lantern)$/.test(this.top().c)){ var w=Math.sin(Math.PI*this.tn.k)*Math.min(1,Math.abs(this.tn.d)/70)*.95; blend(A,sample('walk',this.t*1.25,T2),w,LEGS); }
      if(this.U&&this.U.w) blend(A,sample(this.U.c,this.U.t,T2),ease(this.U.w),UP);
      var D=this.D=[], X=this.X=[], m;
      for(i=0;i<NB;i++){
        m=q2m(A.q,i*4,[]); var p=PAR[i]; if(p<0){ D[i]=m; X[i]=[A.h[0],A.h[1],A.h[2]]; } else { D[i]=mul(D[p],m); X[i]=add(X[p],app(D[p],sub(J[i],J[p]))); }
        var f=i===B.Head?.55:i===B.neck_01?.3:i===B.spine_03?.15:0; if(f&&(Math.abs(this.la)>.2||Math.abs(this.lb)>.2)){ var ya=this.la*f*RAD, pi=-this.lb*f*RAD; D[i]=mul(rot([0,1,0],Math.sin(ya),Math.cos(ya)),mul(rot([1,0,0],Math.sin(pi),Math.cos(pi)),D[i])); }
      }
      if(this.R&&this.rw>0){ if(this.R.l) this.arm('l',this.R.l,ease(this.rw)); if(this.R.r) this.arm('r',this.R.r,ease(this.rw)); }
    },
    arm:function(s,pt,w){
      var D=this.D, X=this.X, u=B['upperarm_'+s], l=B['lowerarm_'+s], h=B['hand_'+s], a=this.yaw*RAD, zz=this.R.z==null?.16:this.R.z, x=(pt[0]-this.x)/this.k, y=((this.y-pt[1])/this.k+Math.sin(PITCH)*zz)/Math.cos(PITCH), T=[Math.cos(a)*x-Math.sin(a)*zz,y,Math.sin(a)*x+Math.cos(a)*zz];
      var S=X[u], E=X[l], W=X[h]; T=add(W,sc(sub(T,W),w)); var la=len(sub(E,S)), lb=len(sub(W,E)), v=sub(T,S), d=cl(len(v),.08,(la+lb)*.995), n=nor(v); T=add(S,sc(n,d));
      var pole=sub(E,S); pole=sub(pole,sc(n,dot(pole,n))); if(len(pole)<.03) pole=sub([s==='l'?.2:-.2,-1,-.4],sc(n,dot([s==='l'?.2:-.2,-1,-.4],n))); pole=nor(pole);
      var c=(la*la+d*d-lb*lb)/(2*d), e=Math.sqrt(Math.max(0,la*la-c*c)), E2=add(S,add(sc(n,c),sc(pole,e))), R1=turn(sub(E,S),sub(E2,S)), R2=turn(app(R1,sub(W,E)),sub(T,E2)), R=mul(R2,R1);
      D[u]=mul(R1,D[u]); X[l]=E2; D[l]=mul(R,D[l]); var kids=['hand_','middle_01_','middle_02_','thumb_02_'], o=X[h]; kids.forEach(function(q){ var i=B[q+s]; X[i]=add(T,app(R,sub(X[i],o))); D[i]=mul(R,D[i]); });
    },
    draw:function(){
      var w=this.c.width, h=this.c.height, x=this.c.getContext('2d'), k=this.k*this.d, i, b, u=G.buf||(G.buf=new Float32Array(NB*12)); this.solve(); if(!ok&&(ok===false||!start())) return;
      if(cv.width<w||cv.height<h){ cv.width=Math.max(cv.width,w); cv.height=Math.max(cv.height,h); }
      gl.viewport(0,0,w,h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0,0,w,h); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      for(i=0;i<NB;i++){ var D=this.D[i], t=sub(this.X[i],app(D,J[i])); b=i*12; u[b]=D[0];u[b+1]=D[1];u[b+2]=D[2];u[b+3]=t[0];u[b+4]=D[3];u[b+5]=D[4];u[b+6]=D[5];u[b+7]=t[1];u[b+8]=D[6];u[b+9]=D[7];u[b+10]=D[8];u[b+11]=t[2]; }
      gl.uniform4fv(P.B,u); var a=this.yaw*RAD; gl.uniform4f(P.Y,Math.cos(a),Math.sin(a),Math.cos(PITCH),Math.sin(PITCH)); gl.uniform4f(P.S,2*k/w,2*k/h,0,2*(BOX.dn*k)/h-1); gl.uniform1f(P.K,this.bl?.88:0);
      var F=this.flat; if(F){ gl.disable(gl.CULL_FACE); gl.uniform4f(P.F,F[0]/255,F[1]/255,F[2]/255,1); gl.uniform1f(P.O,.012); gl.drawElements(gl.TRIANGLES,META.ni,gl.UNSIGNED_SHORT,0); gl.enable(gl.CULL_FACE); }
      else { gl.uniform4f(P.F,0,0,0,0); gl.uniform1f(P.O,Math.max(.011,1.15/this.k)); gl.cullFace(gl.FRONT); gl.drawElements(gl.TRIANGLES,META.ni,gl.UNSIGNED_SHORT,0); gl.cullFace(gl.BACK); gl.uniform1f(P.O,0); gl.drawElements(gl.TRIANGLES,META.ni,gl.UNSIGNED_SHORT,0); }
      x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,w,h);
      if(this.ground&&!this.lift&&!this.sat){ var lx=(this.at('ball_l')[0]+this.at('ball_r')[0])/2-this.x, gw=(.30+Math.abs(this.at('ball_l')[0]-this.at('ball_r')[0])/this.k*.55)*k; x.save(); x.translate(w/2+lx*this.d,this.gy*this.d+.012*k); x.scale(1,.17); var gr=x.createRadialGradient(0,0,0,0,0,gw); gr.addColorStop(0,'rgba(16,40,80,'+.26*this.dark+')'); gr.addColorStop(.55,'rgba(16,40,80,'+.11*this.dark+')'); gr.addColorStop(1,'rgba(16,40,80,0)'); x.fillStyle=gr; x.beginPath(); x.arc(0,0,gw,0,7); x.fill(); x.restore(); }
      x.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);
    }
  };
  function seen(g){ var r=g.host.getBoundingClientRect(), y=r.top+g.y; return y>-60&&y-g.h*1.35<innerHeight+40&&g.alpha>0&&r.width>0; }
  function tick(n){
    raf=0; var dt=Math.min(.05,(n-(last||n))/1000); last=n; var any=false;
    for(var i=0;i<all.length;i++){ var g=all[i], v=g.step(dt), s=seen(g); any=any||v; if(s&&(v||g.dirty||g.lk||g.rw||g.bl)){ g.el.style.transform='translate3d('+g.x.toFixed(2)+'px,'+g.y.toFixed(2)+'px,0)'; if(G.film) g.solve(); else g.draw(); g.dirty=false; } else if(!s) g.dirty=true; }
    if(all.length&&!quiet) raf=requestAnimationFrame(tick); else last=0;
  }
  function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
  G.load=function(d){ load(d); }; G.quiet=quiet; G.clips=function(){ return Object.keys(META.clips); }; G.ready=start; G.all=all;
  return G;
})();
