// Footer 2 lives here.
// Two endings, both only light, colour and type.  1: petals blow in, melt into a soft glow, and what is left of them spells his name.  2: the page goes soft and blue from the edges in, and the words come into focus in the middle.
window.Foot2=(function(){
  var quiet=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var HEAD='#version 300 es\nprecision highp float;precision highp int;\n', UNI='uniform vec2 R,M;uniform float D,p,t,U;uniform vec4 X;uniform sampler2D NZ;\n',
    LIB='const vec3 PG=vec3(.918,.945,.973);\nfloat ss(float a,float b,float x){float k=clamp((x-a)/(b-a),0.,1.);return k*k*(3.-2.*k);}\n'+
      'float vn(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(NZ,(i+f+.5)/256.,0.).r;}\nfloat fb3(vec2 q){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+17.3;a*=.5;}return s/.875;}\n',
    FR='vec2 qq(){return vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;}\nfloat dth(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;}\n',
    REL='float rel(vec2 q){vec2 n=q/R;return .06+.62*(n.x*.55+(1.-n.y)*.45)+(fb3(q/min(R.x,R.y)*2.6)-.5)*.30;}\n',
    // the glow: a few wide, slow pools of light, brightest low down
    GL='float bb(vec2 n,vec2 c,vec2 r){vec2 e=(n-c)/r;return exp(-dot(e,e));}\nvec3 glow(vec2 q){vec2 n=q/R;float w=t*.09;n+=(vec2(fb3(n*1.3+vec2(w*.5,2.)),fb3(n*1.3+vec2(7.,w*.4)))-.5)*.22;vec3 c=mix(vec3(.945,.965,.985),vec3(.855,.918,.972),ss(.25,1.,n.y));'+
      'c=mix(c,vec3(.62,.80,.945),.72*bb(n,vec2(1.02+.05*sin(w),.12),vec2(.42,.36)));c=mix(c,vec3(.985,.925,.76),.62*bb(n,vec2(.02,.56+.05*sin(w*1.3)),vec2(.30,.30)));c=mix(c,vec3(.955,.745,.83),.86*bb(n,vec2(.22+.07*sin(w*.8),.98),vec2(.44,.34)));'+
      'c=mix(c,vec3(.36,.655,.905),.88*bb(n,vec2(.86+.06*cos(w*.7),1.02),vec2(.40,.46)));c=mix(c,vec3(.80,.75,.93),.55*bb(n,vec2(.55,1.10),vec2(.30,.30)));c=mix(c,vec3(1.),.80*bb(n,vec2(.52+.08*sin(w*1.1),.70+.03*cos(w)),vec2(.30,.20)));return c;}\n',
    VS=HEAD+'void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);gl_Position=vec4(a*4.-1.,0.,1.);}',
    F1=HEAD+UNI+LIB+FR+REL+GL+'out vec4 o;void main(){vec2 q=qq();float a=ss(-.10,.42,p-rel(q));o=vec4(clamp(glow(q)+dth()/255.,0.,1.)*a,a);}',
    FL='vec3 fl(float k){return k<.24?vec3(.945,.68,.765):k<.42?vec3(1.):k<.62?vec3(.76,.68,.90):k<.84?vec3(.50,.71,.91):vec3(.975,.885,.60);}\n',
    // passing petals: they come from the upper left and are gone into the glow by the time they would land
    PV=HEAD+UNI+LIB+REL+FL+'out vec3 vc;out float va,vr,vq;void main(){vec2 gd=X.xy;float cs=X.z;int id=gl_VertexID;vec2 c=vec2(float(id%int(gd.x)),float(id/int(gd.x)));vec4 h=textureLod(NZ,(c+.5)/256.,0.);vec2 q=(c+.5+(h.xy-.5)*.9)*cs;'+
      'float u=clamp((rel(q)-p+.012)/(.36+.20*h.z),0.,1.);vc=fl(fract(h.w*7.3));float w=pow(u,1.5);vec2 f=vec2(fb3(q/U*1.8+vec2(u*1.3,3.)),fb3(q/U*1.8+vec2(7.,u*1.3)))-.5;vec2 pos=q+vec2(-w*U*(.80+.75*h.w),-w*U*(.22+.62*h.x))+f*U*1.05*w;'+
      'float dep=1.+w*(h.y-.25)*2.2;gl_PointSize=u<=0.||u>=1.?0.:cs*D*X.w*dep*(1.-.38*u);va=ss(0.,.20,u)*ss(1.,.62,u)*(.55+.45*step(h.y,.62));vr=h.z*6.28+u*8.*(h.w-.3)+t*.5*(h.x-.5)*u;vq=.32+.68*abs(cos(h.x*6.28+u*9.+t*.6*u));'+
      'gl_Position=u>=1.||u<=0.?vec4(3.,3.,0.,1.):vec4(pos.x/R.x*2.-1.,1.-pos.y/R.y*2.,0.,1.);}',
    // the petals that stay: each has its place in a letter. They breathe a little and make way for the pointer
    WV=HEAD+UNI+LIB+FL+'layout(location=0) in vec4 a;layout(location=1) in vec4 h;out vec3 vc;out float va,vr,vq;void main(){vec2 q=a.xy;float at=.30+.42*a.z+.10*h.x,u=clamp((at-p)/(.46+.16*h.z)+.0,0.,1.);float w=pow(u,1.45);vec2 f=vec2(fb3(q/U*1.8+vec2(u*1.3,3.)),fb3(q/U*1.8+vec2(7.,u*1.3)))-.5;'+
      'vec2 pos=q+vec2(-w*U*(.95+.75*h.w),-w*U*(.34+.62*h.y))+f*U*1.05*w;float br=(1.-u);pos+=br*vec2(sin(t*(.7+h.x)+h.y*20.),cos(t*(.6+h.z)+h.w*20.))*a.w*.10;float gu=vn(vec2(q.x/U*2.2-t*.55,q.y/U*2.+t*.1));pos+=br*vec2(gu-.42,.42-gu)*a.w*.9;'+
      'vec2 m=pos-M;float dm=length(m),k=br*ss(U*.17,0.,dm);pos+=m/max(dm,1.)*k*U*.10+vec2(m.y,-m.x)/max(dm,1.)*k*U*.03;vc=fl(h.w);vc=mix(vc,vc*vec3(.80,.86,.95),.55*h.y);gl_PointSize=u>=1.?0.:a.w*D*(.92+.45*h.x)*(1.+w*1.3);va=ss(1.,.62,u);vr=h.z*6.28+u*8.*(h.w-.3)+k*2.5+br*(gu-.5)*1.4;vq=.46+.54*abs(cos(h.x*6.28+u*9.));'+
      'gl_Position=u>=1.?vec4(3.,3.,0.,1.):vec4(pos.x/R.x*2.-1.,1.-pos.y/R.y*2.,0.,1.);}',
    PF=HEAD+'in vec3 vc;in float va,vr,vq;out vec4 o;void main(){vec2 v=gl_PointCoord*2.-1.;float c=cos(vr),s=sin(vr);v=vec2(c*v.x+s*v.y,-s*v.x+c*v.y);v.x/=vq;v.x*=1.35+.55*v.y;float d=length(v),fw=fwidth(d);float a=(1.-smoothstep(.96-fw*1.5,.96,d))*va;vec3 k=vc*(.86+.20*(v.y*.5+.5));o=vec4(k*a,a);}',
    // light in the middle, sky blue around it, deep blue in the corners; it breathes
    F2=HEAD+UNI+LIB+FR+'uniform float al;out vec4 o;void main(){vec2 q=qq(),n=q/R-.5;n.y+=.02;float w=t*.05;float d=length(n*vec2(1.72,1.90))+(fb3(q/min(R.x,R.y)*1.1+vec2(w,-w*.6))-.5)*.30;float r=mix(.10,.62,p)+.012*sin(t*.5);vec3 c=mix(vec3(.985,.992,1.),vec3(.80,.892,.965),ss(r*.35,r,d));c=mix(c,vec3(.43,.68,.885),ss(r*.92,r+.42,d));c=mix(c,vec3(.115,.36,.64),ss(r+.34,r+.86,d));c=mix(c,vec3(.95,.80,.87),.34*exp(-pow(length((n-vec2(-.36,.30))*vec2(1.6,1.9)),2.)*9.));o=vec4(clamp(c+dth()*1.6/255.,0.,1.)*al,al);}';
  function rnd(s){ return function(){ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
  function Stage(cv,mode){
    var gl=null, P={}, nz, W=0, H=0, d=1, s=this, vb=null, hb=null, nW=0, va0=null; try{ gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'}); }catch(e){}
    if(!gl) return null;
    function sh(t,x){ var o=gl.createShader(t); gl.shaderSource(o,x); gl.compileShader(o); return o; }
    function prog(n,v,f){ var o=gl.createProgram(); gl.attachShader(o,sh(gl.VERTEX_SHADER,v)); gl.attachShader(o,sh(gl.FRAGMENT_SHADER,f)); gl.linkProgram(o); if(!gl.getProgramParameter(o,gl.LINK_STATUS)){ (window.__glerr=window.__glerr||[]).push(n+': '+gl.getProgramInfoLog(o)+gl.getShaderInfoLog(gl.getAttachedShaders(o)[0])+gl.getShaderInfoLog(gl.getAttachedShaders(o)[1])); } var u={}; ['R','M','D','U','p','t','X','NZ','al'].forEach(function(k){ u[k]=gl.getUniformLocation(o,k); }); P[n]={o:o,u:u}; }
    if(mode===1){ prog('pic',VS,F1); prog('pet',PV,PF); prog('word',WV,PF); } else prog('pic',VS,F2);
    var r=1234567, a=new Uint8Array(256*256*4), i; for(i=0;i<a.length;i++){ r=(r*16807)%2147483647; a[i]=(r>>8)&255; }
    nz=gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,nz); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,a); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    s.M=[-999,-999]; s.al=1;
    s.size=function(w,h){ d=Math.min(window.devicePixelRatio||1,w<700?2:1.5); W=w; H=h; cv.width=Math.round(w*d); cv.height=Math.round(h*d); if(mode===1) word(); };
    // places for the petals: points spread evenly inside the letters of his name
    function word(){ var el=s.at&&s.at(), c=document.createElement('canvas'), x=c.getContext('2d',{willReadFrequently:true}), R=rnd(77); if(!el) return; c.width=Math.ceil(el.w); c.height=Math.ceil(el.h*1.5); x.font='400 '+el.f+'px "Instrument Serif"'; x.textBaseline='alphabetic'; x.lineJoin='round'; x.lineWidth=el.f*.012; x.fillText(el.s,el.x,el.b); x.strokeText(el.s,el.x,el.b); var I=x.getImageData(0,0,c.width,c.height).data, g=el.g, A=[], B=[], ox, oy, k, px, py; for(oy=0;oy<c.height;oy+=g) for(ox=0;ox<c.width;ox+=g) for(k=0;k<4;k++){ px=ox+R()*g; py=oy+R()*g; if(I[((py|0)*c.width+(px|0))*4+3]>110){ A.push(el.l+px,el.t+py,px/c.width,el.z*(.8+.5*R())); B.push(R(),R(),R(),R()); break; } } nW=A.length/4; if(!vb){ vb=gl.createBuffer(); hb=gl.createBuffer(); va0=gl.createVertexArray(); } gl.bindVertexArray(va0); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0); gl.bindBuffer(gl.ARRAY_BUFFER,hb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(B),gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0); gl.bindVertexArray(null); }
    s.word=word; s.n=function(){ return nW; };
    function use(n,p,t,X){ var q=P[n]; gl.useProgram(q.o); gl.uniform2f(q.u.R,W,H); gl.uniform2f(q.u.M,s.M[0],s.M[1]); gl.uniform1f(q.u.D,d); gl.uniform1f(q.u.U,Math.min(W,H)*.8+Math.max(W,H)*.2); gl.uniform1f(q.u.p,p); gl.uniform1f(q.u.t,t); gl.uniform1i(q.u.NZ,0); if(q.u.al) gl.uniform1f(q.u.al,s.al); gl.uniform4f(q.u.X,X[0]||0,X[1]||0,X[2]||0,X[3]||0); }
    s.draw=function(p,t,X){ if(!W) return false; gl.viewport(0,0,cv.width,cv.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); use('pic',p,t,X||[]); gl.drawArrays(gl.TRIANGLES,0,3);
      if(mode===1){ if(p<1.02&&p>-.60){ var c=W<700?8.4:12.5, gx=Math.ceil(W/c), gy=Math.ceil(H/c); use('pet',p,t,[gx,gy,c,W<700?1.9:1.8]); gl.drawArrays(gl.POINTS,0,gx*gy); } if(nW&&p>-.2){ use('word',p,t,[]); gl.bindVertexArray(va0); gl.drawArrays(gl.POINTS,0,nW); gl.bindVertexArray(null); } }
      return true; };
    s.kill=function(){ var x=gl.getExtension('WEBGL_lose_context'); if(x) x.loseContext(); };
  }
  var ARW='<svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function links(){ return '<a href="'+ME.li+'" target="_blank" rel="noopener">LinkedIn</a><a href="'+ME.gh+'" target="_blank" rel="noopener">GitHub</a>'+ME.cv.map(function(c){ return '<a href="'+c[1]+'" target="_blank" rel="noopener">Resume, '+c[0]+'</a>'; }).join(''); }
  function top(h){ return '<div class="f-t"><p class="f-k">Open to full-time and freelance work</p><h2>'+h+'</h2><p class="f-p">Tell me what it should do, and where it breaks today.</p><div class="f-b"><a class="b1" href="mailto:'+ME.mail+'">'+ME.mail+ARW+'</a></div></div>'; }
  var L={
    1:{n:'Petals into light',html:function(){ return '<footer class="foot f1" id="contact"><div class="f-v"><canvas></canvas>'+top('Got something that has to <em class="sc">work on Monday?</em>')+'<div class="f-w" aria-hidden="true">Ritvik</div><div class="f-l"><span>Ritvik Vasundh, Bengaluru</span><nav>'+links()+'</nav></div></div></footer>'; }},
    2:{n:'Slow vignette blur',html:function(){ return '<footer class="foot f2" id="contact"><div class="f-v"><canvas></canvas>'+top('From the first call to the <em class="sc">Monday after.</em>')+'<div class="f-l"><span>Ritvik Vasundh, Bengaluru</span><nav>'+links()+'</nav></div></div></footer><div class="f-fog" aria-hidden="true"><i></i><i></i><i></i></div>'; }}
  };
  function mount(host,k){
    host.innerHTML=L[k].html(); var el=host.querySelector('.foot'), v=el.querySelector('.f-v'), cv=v.querySelector('canvas'), wd=v.querySelector('.f-w'), st=null, asked=false, fog=host.querySelector('.f-fog'), T0=performance.now(), cur=null, F={el:el,c:0,o:0}, fx=0;
    function begin(){ if(asked) return; asked=true; st=new Stage(cv,k); if(!st||!st.draw){ st=null; v.classList.add('nogl'); return; }
      if(k===1){ st.at=function(){ var a=wd.getBoundingClientRect(), b=v.getBoundingClientRect(), cs=getComputedStyle(wd), f=parseFloat(cs.fontSize), x=document.createElement('canvas').getContext('2d'); x.font='400 '+f+'px "Instrument Serif"'; var w=x.measureText('Ritvik').width, ph=innerWidth<760; return {s:'Ritvik',f:f,w:a.width,h:f,x:(a.width-w)/2,b:f*.86,l:a.left-b.left,t:a.top-b.top,g:ph?3.7:6.2,z:ph?6.6:11.5}; }; if(document.fonts&&document.fonts.load) document.fonts.load('400 100px "Instrument Serif"').then(function(){ if(st) st.size(v.clientWidth,v.clientHeight); }); }
      st.size(v.clientWidth,v.clientHeight); }
    F.size=function(){ if(st) st.size(v.clientWidth,v.clientHeight); };
    function mv(e){ if(st){ var q=e.touches?e.touches[0]:e; st.M=[q.clientX,q.clientY]; } } function lv(){ if(st) st.M=[-999,-999]; } if(k===1&&!quiet){ window.addEventListener('pointermove',mv,{passive:true}); window.addEventListener('touchmove',mv,{passive:true}); window.addEventListener('touchend',lv,{passive:true}); document.addEventListener('pointerleave',lv); }
    function S(a,b,x){ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); }
    // called on every frame while the footer is near
    F.frame=function(now,still){ var r=el.getBoundingClientRect(), vh=innerHeight, span=Math.max(1,r.height-vh), p=-r.top/span, t=(still==null?(now-T0)/1000:still), near=r.top<vh*2.6&&r.bottom>-vh*.2; if(near) begin(); if(!near){ if(fog) fog.style.visibility='hidden'; cv.style.visibility='hidden'; return false; }
      if(k===1){ var q=(p+vh*.62/span)/(1+vh*.62/span); q=-.46+1.62*Math.max(0,Math.min(1,q/.90)); if(cur==null||still!=null||quiet) cur=q; else cur+=(q-cur)*.14; cv.style.visibility=r.top<vh?'visible':'hidden'; if(st&&r.top<vh) st.draw(quiet?(q>.3?1.2:-1):cur,t); el.classList.toggle('on',cur>.62); }
      else { var y=-r.top/vh, c=S(-1.40,-.42,y), o=S(-.62,.34,y); if(fx===0||still!=null||quiet){ F.c=c; F.o=o; fx=1; } else { F.c+=(c-F.c)*.085; F.o+=(o-F.o)*.085; }
        var a=S(.50,1,F.c); cv.style.visibility=a>.003?'visible':'hidden'; if(st&&a>.003){ st.al=a; st.draw(F.o,t); } fog.style.visibility=F.c>.004&&F.c<.999?'visible':'hidden'; fog.style.setProperty('--c',F.c.toFixed(4)); fog.style.setProperty('--a','1'); el.classList.toggle('on',F.o>.30); v.style.setProperty('--f',(1-S(.18,.95,F.o)).toFixed(3)); }
      return true; };
    F.kill=function(){ window.removeEventListener('pointermove',mv); window.removeEventListener('touchmove',mv); window.removeEventListener('touchend',lv); document.removeEventListener('pointerleave',lv); if(st) st.kill(); host.innerHTML=''; };
    F.glide=function(){ var r=el.getBoundingClientRect(); return scrollY+r.top+r.height-innerHeight; };
    F.st=function(){ return st; }; return F;
  }
  return {mount:mount,list:L};
})();
