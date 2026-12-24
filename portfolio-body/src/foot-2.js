// Footer 2, "Slow vignette blur".
//
// As the body ends, blur and blue close in from the edges. The last lines stay softly visible in the
// middle until the light has covered them. Only then do the closing words appear in it, out of focus, and
// sharpen all together, the way a lens does: at any moment every letter is equally soft, so there is
// never an edge between sharp and blurred that would read as a wipe.
//
// Up to the moment the body is covered everything follows the finger. From there on, if the page stands
// still, the rest happens by itself, so nobody is left in front of an empty light or half sharp words.
//
// How it is built
//   .f2        the footer. It starts one screen before the body ends, so its words stand still in the
//              middle while the last lines of the body are still leaving.
//   .f-fog     a fixed layer between body and words: up to three blur layers (only their opacity moves)
//              and one canvas. The canvas paints the light and the words while they are out of focus.
//   The words  are ordinary text. Their picture is copied into the canvas, blurred there, and the real
//              text takes over once it is sharp.
// Without WebGL, CSS gradients and a small CSS blur do the same job. With reduced motion there is one
// still, finished picture.
window.Foot2=(function(){
  var quiet=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Two places on the way through the footer (0 its beginning, 1 the end of the page)
  var ALONE=.34;         // the body's last lines can no longer be read: from here the rest may happen by itself
  var GONE=.47;          // the light has covered them: the words begin

  function clamp(x,a,b){ return x<a?a:x>b?b:x; }
  // 0 before a, 1 after b, soft at both ends
  function S(a,b,x){ x=clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); }

  // The colours of the light, from warm white in the middle to navy in the corners: colour, and between
  // which two distances from the middle it takes over from the one before.
  var RAMP=[[1,.990,.962],[.972,.982,.990,0,.42],[.850,.916,.972,.30,.70],[.580,.775,.930,.55,.96],[.255,.545,.810,.78,1.16],[.085,.360,.640,.98,1.36],[.040,.180,.400,1.16,1.62]];

  // from a on, d grows k times as fast. The bend is round: a corner there would show as a ring
  function bend(d,a,k){ var x=d-a; return a+k*x+(1-k)*.5*(x-Math.sqrt(x*x+.05)); }

  // ---------------------------------------------------------------- shaders
  var HEAD='#version 300 es\nprecision highp float;precision highp int;\n'+
    // R size of the layer, C middle of the light, H how far the light reaches (all in css pixels)
    'uniform vec2 R,C,H;uniform float D,t,p,c,m,w,b,B;uniform sampler2D NZ;\n'+
    'float ss(float a,float b,float x){float k=clamp((x-a)/(b-a),0.,1.);return k*k*(3.-2.*k);}\n'+
    'float vn(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(NZ,(i+f+.5)/256.,0.).r;}\n'+
    'float fb(vec2 q){return .57*vn(q)+.29*vn(q*2.03+17.3)+.14*vn(q*4.1+5.1);}\n';

  var VS='#version 300 es\nvoid main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);gl_Position=vec4(a*4.-1.,0.,1.);}';

  // First pass, on a very small picture: the light itself. p opens it, t lets it breathe.
  var LIGHT=HEAD+'uniform vec2 Z;out vec4 o;\n'+
    'vec3 ramp(float d){vec3 k;'+RAMP.map(function(r,i){ var v='vec3('+r.slice(0,3).map(function(x){ return x.toFixed(3); })+')'; return i?'k=mix(k,'+v+',ss('+r[3].toFixed(2)+','+r[4].toFixed(2)+',d));':'k='+v+';'; }).join('')+'return k;}\n'+
    'float bend(float d,float a,float k){float x=d-a;return a+k*x+(1.-k)*.5*(x-sqrt(x*x+.05));}\n'+
    // pools of light: place, size, how near they are, how soft their edge is, how bright
    'const int N=10;const vec3 P[N]=vec3[N](vec3(-.92,-.60,.30),vec3(.80,-.82,.22),vec3(1.0,.16,.34),vec3(-1.0,.36,.24),vec3(.66,1.02,.20),vec3(-.50,1.20,.17),vec3(.36,-1.0,.13),vec3(-.36,-1.04,.10),vec3(.94,.86,.11),vec3(-.80,.92,.10));\n'+
    'const vec3 Q[N]=vec3[N](vec3(.9,.90,.24),vec3(.5,.66,.22),vec3(1.2,.85,.22),vec3(.3,.70,.20),vec3(.8,.62,.17),vec3(1.4,.55,.15),vec3(.2,.50,.18),vec3(1.7,.46,.15),vec3(1.1,.46,.17),vec3(1.5,.50,.14));\n'+
    'void main(){\n'+
    ' vec2 q=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/Z*R;float u=min(R.x,R.y),k=t*.055;\n'+
    ' vec2 n=q-C,g=q/u;n/=vec2(H.x,n.y>0.?B:H.y);\n'+
    ' vec2 wp=vec2(fb(g*.9+vec2(k,-k*.6)),fb(g*.9+vec2(9.-k*.7,k*.8)))-.5;\n'+
    ' float r=mix(.74,1.,p)*(1.+.016*sin(t*.62)+.010*sin(t*.37+2.));\n'+
    ' wp*=1.-.65*ss(.0,.9,n.y);float d=length(n+wp*.44)/r;d=bend(d,.80,mix(.22,mix(.62,1.,p),ss(.45,1.,c)));d=bend(d,1.24,mix(1.,.36,ss(.2,1.2,n.y)));\n'+
    // below line b stand the white links: never light there
    ' float lk=ss(b-R.y*.15,b,q.y+R.y*.08*n.x*n.x);d+=lk*max(0.,1.16+max(-.1,(q.y-b)/R.y)*1.1-d);vec3 x=ramp(d);\n'+
    ' x*=1.-.20*ss(.6,1.2,d)*(fb(g*1.5+vec2(-k,3.))-.35);\n'+
    ' for(int i=0;i<N;i++){float f=float(i);vec2 s=P[i].xy*(1.+(1.-p)*.55*Q[i].x)+vec2(sin(k*(1.1+f*.17)+f*2.1),cos(k*(.9+f*.13)+f*1.3))*.055*Q[i].x;\n'+
    '  float e=length(q-C-s*H)/(P[i].z*u*(1.+.05*sin(t*.4+f)));float g0=(1.-.45*lk)*(1.-ss(1.-Q[i].y,1.+Q[i].y*.55,e));\n'+
    '  x=1.-(1.-x)*(1.-g0*Q[i].z*mix(vec3(.42,.74,1.),vec3(.72,.84,1.),.5+.5*sin(f*2.4)));}\n'+
    ' x=mix(x,vec3(1.,.972,.890),.42*exp(-dot(n-vec2(-.20,-.26),n-vec2(-.20,-.26))*5.)*p);\n'+
    ' o=vec4(clamp(x,0.,1.),1.);}';

  // Second pass, full size: the light spread smoothly, how much of it there is yet, and the soft words.
  var FINAL=HEAD+'uniform sampler2D LT,IK;uniform vec2 Z,K;uniform vec4 I;uniform float X,A;out vec4 o;\n'+
    // smooth enlarging (cubic), from any blur level
    'vec4 cub(sampler2D s,vec2 uv,vec2 z,float l){vec2 q=uv*z-.5,f=fract(q);q-=f;vec2 f2=f*f,f3=f2*f,a=(1.-f)*(1.-f)*(1.-f)/6.,d=f3/6.,b=(4.-6.*f2+3.*f3)/6.,e=1.-a-b-d;vec2 g0=a+b,g1=e+d,h0=(q-.5+b/g0)/z,h1=(q+1.5+d/g1)/z;\n'+
    ' return g0.y*(g0.x*textureLod(s,vec2(h0.x,h0.y),l)+g1.x*textureLod(s,vec2(h1.x,h0.y),l))+g1.y*(g0.x*textureLod(s,vec2(h0.x,h1.y),l)+g1.x*textureLod(s,vec2(h1.x,h1.y),l));}\n'+
    'float ig(vec2 v){return fract(52.9829189*fract(dot(v,vec2(.06711056,.00583715))));}\n'+
    'vec4 ink(vec2 uv,float l){if(l<.02)return textureLod(IK,uv,0.);float a=floor(l),b=l-a;vec4 x=cub(IK,uv,max(floor(K/exp2(a)),1.),a),y=cub(IK,uv,max(floor(K/exp2(a+1.)),1.),a+1.);x=mix(x,y,b);return l<1.?mix(textureLod(IK,uv,0.),x,ss(0.,1.,l)):x;}\n'+
    'void main(){\n'+
    ' vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D,n=(q-C)/H;float u=min(R.x,R.y);\n'+
    ' vec2 lu=q/R;lu.y=1.-lu.y;vec3 x=cub(LT,lu,Z,0.).rgb;\n'+
    // how far the edges have closed in: a very wide, uneven slope, never a line
    ' float e=length(n)*.70+(vn(q/u*1.3+t*.03)-.5)*.20;float lo=mix(1.22,-.16,c);\n'+
    ' float al=max(ss(lo,lo+1.02,e),m);\n'+
    // while it is thin it is a pale mist, not a dark ring
    ' x=mix(mix(x,vec3(.74,.86,.965),.40),x,ss(.10,.90,c));\n'+
    ' o=vec4(x*al,al);\n'+
    // the words. w: how far the eye has adjusted, the same for all of them
    ' vec2 v=(q-I.xy)/I.zw;if(w>0.&&A>0.&&v.x>0.&&v.y>0.&&v.x<1.&&v.y<1.){\n'+
    '  float z=1.-ss(0.,.92,w);vec4 y=ink(v,z*X)*ss(0.,.30,w)*A;o=o*(1.-y.a)+y;}\n'+
    ' vec2 g=gl_FragCoord.xy;o+=vec4(vec3(ig(g)+ig(g.yx+17.)),ig(g+41.)+ig(g.yx+73.))/255.*step(.002,al)-step(.002,al)/255.;}';

  // ---------------------------------------------------------------- the canvas
  function Light(cv){
    var o={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'};
    var gl=null, s=this, d=1, W=0, H=0, zw=0, zh=0, A, B, nz, lt, fbo, ik=null, box=null, asked=0, par, odd=0;
    try{ gl=cv.getContext('webgl2',o); }catch(e){}
    if(!gl) return null;

    function shader(type,src){ var x=gl.createShader(type); gl.shaderSource(x,src); gl.compileShader(x); return x; }
    function program(f){ var x=gl.createProgram(); gl.attachShader(x,shader(gl.VERTEX_SHADER,VS)); gl.attachShader(x,shader(gl.FRAGMENT_SHADER,f)); gl.linkProgram(x); return {o:x,u:null}; }
    function names(q){
      if(!gl.getProgramParameter(q.o,gl.LINK_STATUS)){ if(!gl.isContextLost()) (window.__glerr=window.__glerr||[]).push('foot2: '+gl.getProgramInfoLog(q.o)); return false; }
      q.u={}; for(var i=0,n=gl.getProgramParameter(q.o,gl.ACTIVE_UNIFORMS);i<n;i++){ var a=gl.getActiveUniform(q.o,i).name; q.u[a]=gl.getUniformLocation(q.o,a); }
      return true;
    }
    function tex(unit,mips){
      var x=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,x);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_NEAREST:gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      return x;
    }
    function edge(){ gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); }

    // everything the graphics card holds; made again after a lost context
    s.build=function(){
      par=gl.getExtension('KHR_parallel_shader_compile'); asked=0; ik=null; W=0;
      A=program(LIGHT); B=program(FINAL);
      var r=1234567, a=new Uint8Array(256*256), i; for(i=0;i<a.length;i++){ r=(r*16807)%2147483647; a[i]=(r>>8)&255; }
      nz=tex(0); gl.pixelStorei(gl.UNPACK_ALIGNMENT,1); gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,a);
      lt=tex(1); edge(); fbo=gl.createFramebuffer();
    };
    // the shaders compile in the background where the browser can do that
    s.ready=function(){
      if(A.u&&B.u) return true;
      if(par&&asked++<240&&!(gl.getProgramParameter(A.o,par.COMPLETION_STATUS_KHR)&&gl.getProgramParameter(B.o,par.COMPLETION_STATUS_KHR))) return false;
      if(names(A)&&names(B)) return true;
      s.bad=true; return false;
    };
    s.dpr=function(){ return d; };
    s.size=function(w,h,most){
      d=Math.min(window.devicePixelRatio||1,most); var cw=Math.round(w*d), ch=Math.round(h*d);
      if(cw!==cv.width||ch!==cv.height){ cv.width=cw; cv.height=ch; }
      W=w; H=h;
      // the light is so soft that a tiny picture of it is enough, in 10 bits so that it never bands
      var k=Math.sqrt(9000/(w*h)), nw=Math.max(40,Math.round(w*k)), nh=Math.max(40,Math.round(h*k));
      if(nw!==zw||nh!==zh||!s.lit){
        zw=nw; zh=nh; gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,lt); gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB10_A2,zw,zh,0,gl.RGBA,gl.UNSIGNED_INT_2_10_10_10_REV,null); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,lt,0);
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,zw,zh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,null); s.lit=true;
      }
    };
    // c: canvas with the words drawn on it, b: where it belongs {x,y,w,h, soft: how many blur levels}
    s.ink=function(c,b){
      if(!ik){ ik=tex(2,true); edge(); } gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,ik);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      box=b; box.kw=c.width; box.kh=c.height;
    };
    function set(q,v){
      var u=q.u; gl.useProgram(q.o); gl.uniform2f(u.R,W,H); gl.uniform2f(u.C,v.cx,v.cy); gl.uniform2f(u.H,v.hx,v.hy); gl.uniform2f(u.Z,zw,zh);
      gl.uniform1f(u.D,d); gl.uniform1f(u.t,v.t); gl.uniform1f(u.p,v.p); gl.uniform1f(u.c,v.c); gl.uniform1f(u.m,v.m); gl.uniform1f(u.w,v.w); gl.uniform1f(u.b,v.b); gl.uniform1f(u.B,Math.max(60,(v.b-v.cy)/1.24)); gl.uniform1i(u.NZ,0); gl.uniform1i(u.LT,1); gl.uniform1i(u.IK,2);
    }
    s.draw=function(v){
      if(!W||!s.ready()||gl.isContextLost()) return false;
      gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,null);
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo); gl.viewport(0,0,zw,zh); set(A,v); gl.drawArrays(gl.TRIANGLES,0,3);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,cv.width,cv.height); gl.bindTexture(gl.TEXTURE_2D,lt); set(B,v);
      if(box&&ik&&v.a>0){ gl.uniform2f(B.u.K,box.kw,box.kh); gl.uniform4f(B.u.I,box.x,box.y,box.w,box.h); gl.uniform1f(B.u.X,box.soft); gl.uniform1f(B.u.A,v.a); } else gl.uniform1f(B.u.A,0);
      gl.drawArrays(gl.TRIANGLES,0,3); return true;
    };
    s.has=function(){ return !!(ik&&box); };
    s.drop=function(){ var x=gl.getExtension('WEBGL_lose_context'); if(x) x.loseContext(); };
    s.build();
  }

  // Draws the real, laid-out text on a canvas, each letter exactly where the browser has put it.
  function inkOf(list,from,d,soft){
    var o=from.getBoundingClientRect(), L=[], x0=1e9, y0=1e9, x1=-1e9, y1=-1e9, r=document.createRange();
    list.forEach(function(el){
      var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT), n;
      while((n=tw.nextNode())){
        var cs=getComputedStyle(n.parentNode), script=/Hurricane/.test(cs.fontFamily.split(',')[0]), re=script?/\S+/g:/\S/g, m;   // joined-up writing is drawn word by word
        while((m=re.exec(n.data))){
          r.setStart(n,m.index); r.setEnd(n,m.index+m[0].length); var b=r.getClientRects()[0]; if(!b||!b.width) continue;
          L.push([m[0],b.left-o.left,b.top-o.top+from._at,cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily,cs.color]);
          x0=Math.min(x0,b.left-o.left); y0=Math.min(y0,b.top-o.top+from._at); x1=Math.max(x1,b.right-o.left); y1=Math.max(y1,b.bottom-o.top+from._at);
        }
      }
    });
    if(!L.length) return null;
    // room for the blur around it, and a size that halves cleanly for the blur levels
    var pad=soft*3.2, u=64, ox=Math.floor((x0-pad)*d), oy=Math.floor((y0-pad)*d), w=Math.ceil((x1+pad)*d-ox), h=Math.ceil((y1+pad)*d-oy); w=Math.ceil(w/u)*u; h=Math.ceil(h/u)*u;
    var c=document.createElement('canvas'), x=c.getContext('2d'); if(!x) return null; c.width=w; c.height=h; x.textBaseline='alphabetic';
    L.forEach(function(q){ var f=q[3]; if(x._f!==f){ x.font=f; x._f=f; var k=x.measureText('x'); x._a=k.fontBoundingBoxAscent; } if(!x._a) return; x.fillStyle=q[4]; x.setTransform(d,0,0,d,-ox,-oy); x.fillText(q[0],q[1],q[2]+Math.round(x._a)); });
    if(!x._a) return null;
    return {c:c,b:{x:ox/d,y:oy/d,w:w/d,h:h/d,soft:Math.max(1,Math.log2(soft*d/.62))}};
  }

  // ---------------------------------------------------------------- the words
  var ARW='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  // "FDE version" says little to a stranger
  function resume(n){ return 'Resume, '+n.replace(/\s+version$/i,'').replace(/^FDE$/,'forward deployed engineer'); }
  function link(u,n){ return '<a href="'+u+'" target="_blank" rel="noopener"><span>'+n+'</span></a>'; }
  function html(){
    return '<footer class="f2" id="contact"><div class="f2-v">'+
      '<div class="f2-t"><h2><span>From the first call</span> <span>to the <em class="sc">Monday after.</em></span></h2>'+
      '<p class="f2-p">Write to me while it’s still messy. Forward deployed and applied AI roles are welcome too, and so is freelance work.</p>'+
      '<div class="f2-b"><a class="f2-m" href="mailto:'+ME.mail+'">'+ME.mail+ARW+'</a></div></div>'+
      '<div class="f2-l"><p>Ritvik Vasundh, Bengaluru</p><nav aria-label="Profiles">'+link(ME.li,'LinkedIn')+link(ME.gh,'GitHub')+'</nav>'+
      '<nav aria-label="Resumes">'+ME.cv.slice().reverse().map(function(c){ return link(c[1],resume(c[0])); }).join('')+'</nav></div>'+
      '</div></footer><div class="f-fog" aria-hidden="true"><i></i><i></i><i></i><canvas class="f2-n"></canvas><canvas class="f2-n"></canvas><canvas class="f2-w"></canvas></div>';
  }
  var L={2:{n:'Slow vignette blur',html:html}};

  function mount(host){
    host.innerHTML=html(); host.style.pointerEvents='none';          // it lies over the last screen of the body
    var el=host.querySelector('.f2'), v=el.querySelector('.f2-v'), fog=host.querySelector('.f-fog'), cv=fog.querySelector('.f2-w'), layers=[].slice.call(fog.querySelectorAll('i')), veil=fog.querySelectorAll('.f2-n');
    var h2=v.querySelector('h2'), parts=[h2.children[0],h2.children[1],v.querySelector('.f2-p'),v.querySelector('.f2-b')], row=v.querySelector('.f2-l');
    var F={el:el}, gl=null, asked=false, dead=false, T0=performance.now(), cur=null, last=0, drawn=0, before='', vh=1, top=0, end=1, cx=0, cy=0, hx=1, hy=1, by=0, W=0, FH=1, inked=false, slow=0, seen=0;
    var was=null, stood=0, own=0, soft=8;          // see F.frame; soft: how far out of focus the words start, in css pixels
    function phone(){ return innerWidth<700||matchMedia('(pointer:coarse)').matches; }
    if(quiet){ el.classList.add('still','on'); el.insertBefore(fog,el.firstChild); fog.classList.add('still'); }

    // how much blur this device gets: 2 laptop, 1 phone, 0 mist only. It goes down when frames come late.
    var level=0, best=0, res=phone()?2:1.5, warm=false, fixed=false, can=!!(window.CSS&&CSS.supports&&(CSS.supports('backdrop-filter','blur(2px)')||CSS.supports('-webkit-backdrop-filter','blur(2px)')));
    function setLevel(n){ level=n; fog.setAttribute('data-blur',n); }
    if(!quiet&&can&&!(navigator.deviceMemory<=3)&&!(navigator.connection&&navigator.connection.saveData)) best=phone()?1:2;
    setLevel(best);

    function noGL(){ gl=null; inked=false; el.classList.remove('gl'); fog.classList.add('nogl'); if(!fixed) setLevel(0); measure(); }   // no graphics card, no blur over the whole screen
    // The same light without WebGL: two small pictures, stretched. The first one has a hole in the middle
    // and closes in, the second one is the finished light.
    function plain(){
      var w=W>FH?160:100, h=Math.round(w*FH/W), key=[W,FH,cx,cy,hx,hy,by].map(Math.round).join(); if(key===plain.key) return; plain.key=key;
      for(var k=0;k<2;k++){
        var q=veil[k], x=q.getContext('2d'); if(!x) return; q.width=w; q.height=h;
        // k 0: in the middle of the screen, the same above and below. k 1: around the words, dark where the links are
        var o=x.createImageData(w,h), a=o.data, i=0, my=k?cy:FH*.47, up=k?hy:FH*.5, down=k?Math.max(60,(by-cy)/1.2):FH*.53;
        for(var Y=0;Y<h;Y++) for(var X=0;X<w;X++){
          var py=(Y+.5)/h*FH, nx=((X+.5)/w*W-cx)/hx, ny=(py-my)/(py>my?down:up), d=Math.sqrt(nx*nx+ny*ny), g=RAMP[0].slice(0,3), n=Math.random()-.5;
          if(k){ d+=S(by-FH*.15,by,py+FH*.08*nx*nx)*Math.max(0,1.16+(py-by)/FH*1.1-d); if(ny>0) d=bend(d,1.24,1-.6*S(.2,1.2,ny)); } else d=bend(d,.95,.5);
          for(var j=1;j<RAMP.length;j++){ var f=S(RAMP[j][3],RAMP[j][4],d); g=g.map(function(v,z){ return v+(RAMP[j][z]-v)*f; }); }
          a[i++]=g[0]*255+n; a[i++]=g[1]*255+n; a[i++]=g[2]*255+n; a[i++]=k?255:255*S(.30,1.20,d)+n;
        }
        x.putImageData(o,0,0);
      }
    }
    function begin(){
      if(asked) return; asked=true; gl=new Light(cv); if(!gl||!gl.draw){ noGL(); return; }
      el.classList.add('gl'); measure();
      if(document.fonts&&document.fonts.load) Promise.all(['400 60px "Instrument Serif"','400 60px Hurricane','400 18px "Inter Tight"'].map(function(f){ return document.fonts.load(f); })).then(function(){ if(dead) return; measure(); if(quiet) F.frame(0); else setTimeout(ink,60); },function(){});
    }
    function lost(e){ e.preventDefault(); noGL(); if(window.Site) Site.kick(); }
    function back(){ if(dead) return; asked=false; fog.classList.remove('nogl'); if(!fixed) setLevel(best); begin(); if(window.Site) Site.kick(); }
    cv.addEventListener('webglcontextlost',lost); cv.addEventListener('webglcontextrestored',back);

    // sizes are read here only, never while scrolling
    function measure(){
      v.style.height=''; v.style.top='';
      vh=v.offsetHeight||innerHeight; W=el.clientWidth;
      // very large text or a very low window: let the screen grow, and stick by its lower edge
      var need=row.offsetHeight+v.querySelector('.f2-t').scrollHeight+(parseFloat(getComputedStyle(v).paddingTop)||0)+(parseFloat(getComputedStyle(v).paddingBottom)||0);
      if(!quiet&&need>vh+1){ v.style.height=need+'px'; v.style.top=(vh-need)+'px'; }
      var a=h2.getBoundingClientRect(), z=parts[3].getBoundingClientRect(), b=v.getBoundingClientRect(); FH=fog.offsetHeight||vh;
      cx=W/2; cy=(a.top+z.bottom)/2-b.top-vh*.045; v._at=quiet?0:Math.min(0,vh-v.offsetHeight); cy+=v._at; by=row.getBoundingClientRect().top-b.top+v._at;
      hx=Math.max(W*.5,a.width*.98); hy=Math.max(Math.min(vh*.46,cy*.96),(z.bottom-a.top)*.7);
      soft=parseFloat(getComputedStyle(h2).fontSize)*.17;
      if(gl) gl.size(W,FH,res); else if(asked) plain();
      inked=false;
    }
    // a phone's address bar coming and going also counts as a resize, but changes nothing here
    F.size=function(){ var s=[el.clientWidth,fog.offsetHeight,window.devicePixelRatio,res].join(); if(s===F._s) return; F._s=s; measure(); before=''; if(quiet) F.frame(0); };

    function ink(){
      if(inked||!gl||quiet||dead) return;
      var q=inkOf([h2,parts[2]],v,gl.dpr(),soft); inked=true; el.classList.toggle('gl',!!q); if(q) gl.ink(q.c,q.b);
    }

    // how much of the body the light hides in the middle of the screen. Without blur it has to be quicker
    function cover(x){ return level?S(.27,.53,x):S(.17,.44,x); }

    // the blur layers over the body. Their strength moves in quarters of a pixel; behind the finished light they rest
    function blurs(hide){
      var px=[S(.06,.36,cur)*5,S(.10,.42,cur)*(level>1?10:7),S(.15,.43,cur)*(level>1?13:9)];
      layers.forEach(function(e,i){
        var r=hide?0:Math.round(px[i]*4)/4; if(e._r===r) return; e._r=r;
        e.style.display=r?'block':'none'; e.style.webkitBackdropFilter=e.style.backdropFilter=r?'blur('+r+'px)':'none';
      });
    }
    // The real text. The canvas shows the soft words and the real ones take over at the very end. What the
    // canvas does not have (the button, and without WebGL everything) gets the same softness from CSS.
    function words(w){
      var z=1-S(0,.92,w), lens=soft*Math.pow(.31/soft,1-z), blur=z>.004&&w>0?'blur('+lens.toFixed(2)+'px)':'', sharp=S(.93,.99,w);
      parts.forEach(function(e,i){
        var drawn=gl&&gl.has()&&i<3;
        e.style.opacity=(drawn?sharp:i<3?S(0,.30,w):S(.34,.80,w)).toFixed(3); e.style.filter=drawn?'':blur;
      });
      var g=S(.70,.98,w); row.style.opacity=g.toFixed(3); row.style.transform=g<1?'translate3d(0,'+((1-g)*10).toFixed(1)+'px,0)':'';
    }

    // called on every frame while the page scrolls or the footer is near
    F.frame=function(now,still){
      if(quiet){ if(el.getBoundingClientRect().top<innerHeight*2.6) begin(); if(gl&&!gl.bad){ gl.draw({t:12,p:1,c:1,m:1,w:0,a:0,cx:cx,cy:cy,hx:hx,hy:hy,b:by}); if(!gl.ready()) setTimeout(function(){ if(!dead) F.frame(0); },60); else if(gl.bad) noGL(); } return false; }
      var r=el.getBoundingClientRect(), y=-r.top/vh, t=still==null?(now-T0)/1000:still;
      if(y<-1.6){
        // far away. A quick jump up can end here with the words still sharp: put them away too
        if(before!=='far'){ before='far'; fog.style.visibility='hidden'; el.classList.remove('on'); words(0); cur=was=null; own=0; }
        return false;
      }
      begin(); if(gl&&gl.bad) noGL();

      // u: 0 when the body's end reaches the bottom of the screen, 1 when the page is over. cur follows it
      // softly and never runs, so that even the End key lets the eye adjust.
      var fin=Math.min(1.12,(r.height-innerHeight)/vh-.03), u=y/fin, dt=clamp(now-last,0,100); last=now;

      // Once the body's last lines can no longer be read, nothing half finished may stay on the screen: if
      // the page stands still there, the rest of the way goes by itself (own: 0 to 1). Going back up takes
      // that away again, step by step.
      var step=u-(was==null?u:was); was=u; stood=Math.abs(step)<.0004?stood+dt:0;
      if(step<-.0004) own=Math.max(0,own+step*4);
      else if(u<ALONE) own=Math.max(0,own-dt/700);
      else if(stood>120) own=Math.min(1,own+dt/1500);
      var goal=still==null&&u<1?u+(1-u)*S(0,1,own):u;

      if(still!=null) cur=u; else if(cur==null) cur=Math.min(goal,-.25);
      else cur+=clamp((goal-cur)*(1-Math.exp(-dt/130)),-dt*.0022,dt*.0016);
      if(Math.abs(goal-cur)<.0004) cur=goal;
      // c closes in, m covers the middle, h moves the light, p opens it, w: how far the eye has adjusted to the words
      var c=S(-.20,.51,cur), h=S(.40,.86,cur), m=cover(cur), p=S(.34,1,cur);
      var w=clamp((cur-GONE)/(.97-GONE),0,1), on=w>.72;

      // h: at first the light stands in the middle of the screen, then it moves up to the words and leaves room for the links
      var show=cur>-.20, key=show?cur.toFixed(4):'off';
      if(key!==before||inked===false){
        before=key; fog.style.visibility=show?'visible':'hidden'; el.classList.toggle('on',on);
        words(w); if(show) blurs(m>.995);
        if(show&&!gl){ veil[0].style.opacity=c.toFixed(3); veil[0].style.transform='scale('+(1.6-.6*c).toFixed(4)+')'; veil[1].style.opacity=m.toFixed(3); }
      }
      // one hidden drawing beforehand, so that nothing has to be prepared when the light first shows
      if(!show&&gl&&!warm&&gl.has()) warm=gl.draw({t:t,p:0,c:0,m:0,w:.5,a:1,cx:cx,cy:cy,hx:hx,hy:hy,b:by});
      if(show&&gl){
        if(!inked) ink();
        // once everything stands still the light only breathes: half the frames are enough
        var rest=cur===goal&&w>=1;
        if(still!=null||!rest||now-drawn>30){
          drawn=now;
          gl.draw({t:t,p:p,c:c,m:m,w:w,a:w>=1?0:1,cx:cx,cy:vh*.47+(cy-vh*.47)*h,hx:hx,hy:hy,b:vh*1.02+(by-vh*1.02)*h});
        }
      }
      // frames that come late: take a blur layer away, and at last draw the light at half the size
      if(show&&!fixed&&still==null&&cur!==goal&&(level?m<.99:res>1)){
        if(dt>24&&dt<100) slow++; if(++seen>=24){ if(slow>9){ if(level) setLevel(best=level-1); else { res=1; F.size(); } } seen=slow=0; } }
      return show&&(!!gl||cur!==goal||u>ALONE&&own<1)||cur!==goal;
    };

    // keyboard: a link that gets the focus must be visible
    function focus(e){ if(!quiet&&!el.classList.contains('on')){ var q=F.glide(); if(window.Site) Site.glide(q,900); else window.scrollTo(0,q); } }
    el.addEventListener('focusin',focus);
    // and a link in the body's last lines, reached with the keyboard, must not lie under the light: step back to them
    function behind(e){
      if(quiet||host.contains(e.target)||!e.target.closest('.bd')||!e.target.matches(':focus-visible')) return;
      requestAnimationFrame(function(){          // after the browser's own scrolling
        if(dead||!window.Site) return; var y=-el.getBoundingClientRect().top/vh;
        if(y>.06&&y<1.6) Site.glide(function(){ return scrollY+el.getBoundingClientRect().top; },500);
      });
    }
    document.addEventListener('focusin',behind);
    F.glide=function(){ var r=el.getBoundingClientRect(); return scrollY+r.top+r.height-innerHeight; };
    F.st=function(){ return gl; };
    F.blur=function(n){ if(n!=null){ setLevel(n); fixed=true; } return level; };   // for tests: hold one level
    F.kill=function(){ dead=true; document.removeEventListener('focusin',behind); cv.removeEventListener('webglcontextlost',lost); cv.removeEventListener('webglcontextrestored',back); if(gl) gl.drop(); gl=null; host.innerHTML=''; host.style.pointerEvents=''; };
    measure(); return F;
  }
  return {mount:mount,list:L};
})();
