// Footer 1, "Petals into light".
// A few petals come in on a breeze, lose their edges, and become the light. Out of that light some of them settle as a word.
// Everything is drawn here: no picture is loaded. With no WebGL, or with reduced motion, the finished picture is shown at once.
window.Foot1=(function(){

  // ---------------------------------------------------------------- the switch
  // The word the petals settle into. Leave it empty ('') for the ending without letters:
  // the light opens fully and a loose trail of petals stays in it. (To compare on a phone without editing: ?word=off in the address.)
  var WORD='Ritvik';
  // ----------------------------------------------------------------------------
  if(/[?&]word=off\b/.test(location.search)) WORD='';

  var quiet=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FACE='"Instrument Serif"';
  // how much is drawn: 2 all of it, 1 less, 0 weak phone. It only ever goes down, and is remembered while the page is open.
  var tier=(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)?0:2, pinned=false;

  function clamp(x,a,b){ return x<a?a:x>b?b:x; }
  function smooth(a,b,x){ x=clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); }
  function mix(a,b,k){ return a+(b-a)*k; }
  function random(seed){ return function(){ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }; }

  // the same random numbers for the shaders and for the still picture
  var NOISE=null; function noise(){ if(!NOISE){ var r=1234567, i; NOISE=new Uint8Array(256*256*4); for(i=0;i<NOISE.length;i++){ r=(r*16807)%2147483647; NOISE[i]=(r>>8)&255; } } return NOISE; }

  // ================================================================ shaders
  // p: how far the story is, 0 to 1.  T: the breeze's own clock, in seconds.  R: size in css pixels.  D: pixel ratio.  U: a length that suits the screen.  C: how far down the light sits (it is always behind the word).
  var HEAD='#version 300 es\nprecision highp float;precision highp int;\n'+
    'uniform vec2 R,M;uniform float D,U,p,T,C;uniform vec4 X;uniform sampler2D NZ,SM,MK;\n';

  var LIB=[
    'const vec3 PG=vec3(.918,.945,.973);',
    'float ss(float a,float b,float x){float k=clamp((x-a)/(b-a),0.,1.);return k*k*(3.-2.*k);}',
    'float vn(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(NZ,(i+f+.5)/256.,0.).r;}',
    'float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+17.3;a*=.5;}return s/.875;}',
    // the breeze: one long curve across the screen. The petals fly along it and the strokes of light lie along it
    'float bend(float x){return .135*sin(6.2832*(.80*x-.30));}',
    'vec2 along(float x){return normalize(vec2(R.x,R.y*.135*6.2832*.80*cos(6.2832*(.80*x-.30))));}',
    // blue, lilac, rose; and how much light is in it
    'vec3 pal(float k,float l){vec3 b=vec3(.235,.520,.790),v=vec3(.560,.590,.860),r=vec3(.865,.520,.640);vec3 c=k<.5?mix(b,v,ss(.05,.5,k)):mix(v,r,ss(.5,.95,k));return mix(c,vec3(1.,.985,.985),l);}'
  ].join('\n')+'\n';

  var FULL=HEAD+'out vec2 v;void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);v=vec2(a.x*2.,1.-a.y*2.);gl_Position=vec4(a*4.-1.,0.,1.);}';

  // 1. the light, painted small (it is all soft) and enlarged afterwards
  var GLOW=HEAD+LIB+[
    'in vec2 v;out vec4 o;',
    'float pool(vec2 q,vec2 c,vec2 r){vec2 e=(q-c)/r;return exp(-dot(e,e));}',
    'void main(){vec2 n=v;float w=T*.035,y=n.y-bend(n.x);',
      // big slow shapes, then brush strokes that run along the breeze
      'float big=fb(vec2(n.x*1.25-w,y*2.3+w*.3)),str=fb(vec2(n.x*1.5-w*1.7+big*1.4,y*13.)),fine=vn(vec2(n.x*5.-w*3.,y*46.+big*9.));',
      'float s=y+(big-.5)*.40+(str-.5)*.085;vec2 q=vec2(n.x+(str-.5)*.10,s);',
      // each colour opens where, and when, the petals of that colour melt
      'float s0=C-.52;q.y-=s0;float g=max(ss(.12,.60,p-.16*n.x+(big-.5)*.25),.58*X.x*ss(C-.22,.95,n.y)),late=max(ss(.36,.84,p-.10*n.x),.50*X.x);',
      'vec3 c=mix(PG,vec3(.955,.972,.990),g*.8);',
      'c=mix(c,vec3(.700,.840,.960),g*.62*pool(q,vec2(1.02,.44),vec2(.36,.20)));',
      'c=mix(c,vec3(.962,.735,.810),g*.88*pool(q,vec2(.02,.70),vec2(.46,.17)));',
      'c=mix(c,vec3(.735,.735,.925),late*.70*pool(q,vec2(.40,.94),vec2(.46,.15)));',
      'c=mix(c,vec3(.410,.665,.905),late*.90*pool(q,vec2(1.02,.84),vec2(.48,.22)));',
      'c=mix(c,vec3(.965,.800,.850),late*.55*pool(q,vec2(.80,.63),vec2(.26,.055)));',
      'c=mix(c,vec3(.560,.760,.940),late*.55*pool(q,vec2(.16,.98),vec2(.30,.10)));',
      'c+=(str-.5)*.050*g+(fine-.5)*.020*g;',
      // the light itself: it swells while the petals melt into it, then calms down behind the word
      'float L=max(ss(.20,.60,p)*(1.-.30*ss(.64,.95,p)),.34*X.x);vec2 m=(M/R-vec2(.5,C))*.10*step(0.,M.x);',
      'float l=pool(q,vec2(.50,.52)+m,vec2(.30+.26*L,.085+.125*L))+.45*pool(n,vec2(.46,C-.02)+m,vec2(.55,.34));',
      'c=mix(c,vec3(1.,.998,.992),clamp(L*l*1.05,0.,1.));',
      'o=vec4(c,1.);}'
  ].join('\n');

  // 2. petals that have lost their edges: soft strokes of their colour, laid into the light
  var MELT_V=HEAD+LIB+[
    'layout(location=0) in vec4 a;layout(location=1) in vec4 h;layout(location=2) in vec2 k;layout(location=3) in vec2 e;out vec2 v;out vec4 c;',
    '//PATH',
    'void main(){vec2 q;float m,u,s;path(q,u,m,s);float g=clamp((p-a.y-.42*s)/.34,0.,1.);float A=ss(0.,.38,g)*(1.-ss(.45,1.,g))*step(a.w,1.);',
      'float r=min(U*.17,U*(.05+.13*a.z)*(1.+1.5*g));vec2 d=along(q.x/R.x);vec2 l=e*r;q+=d*l.x*1.9+vec2(-d.y,d.x)*l.y*.80;v=e*2.2;c=vec4(pal(k.x,.42+.4*k.y),A*.55);',
      'gl_Position=A<=0.?vec4(3.,3.,0.,1.):vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}'
  ].join('\n');
  var MELT_F=HEAD+'in vec2 v;in vec4 c;out vec4 o;void main(){float a=c.a*max(0.,exp(-dot(v,v))-.0079);o=vec4(c.rgb*a,a);}';

  // 3. the light on the screen, with a grain so that it never shows bands. X.x: where the footer starts, X.y: how strong
  var SHOW=HEAD+LIB+[
    'in vec2 v;out vec4 o;void main(){vec3 c=texture(SM,vec2(v.x,1.-v.y)).rgb;float y=v.y*R.y;',
      'float a=ss(X.x-1.,X.x+R.y*.30,y)*X.y;float n=textureLod(NZ,gl_FragCoord.xy/256.,0.).g-.5;',
      'o=vec4(clamp(c+n*.014,0.,1.)*a,a);}'
  ].join('\n');

  // 4. the word as wet colour: a wash that gathers out of the light, darker where it pools at the edges.  X: left, top, width, height
  var WASH_V=HEAD+'out vec2 v,q;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1);q=X.xy+v*X.zw;gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}';
  var WASH_F=HEAD+LIB+[
    'in vec2 v,q;out vec4 o;void main(){vec2 z=(q-X.xy)/X.w;o=vec4(0.);if(texture(MK,v).b<.006)return;',
      'float n=fb(z*4.+7.),f=fb(z*17.+3.);vec2 w=vec2(n-.5,f-.5)*.018;vec3 m=texture(MK,v+w).rgb;',
      // it comes in from the left, as a blur first and as letters after that
      'float r=ss(0.,1.,(p-.55-.20*v.x-(n-.5)*.10)/.22),e=mix(m.b*1.15,mix(m.g,m.r,.55),r*r);',
      // brush strokes that lie the way the wind went; here an edge is crisp, there it is still light
      'float st=fb(vec2(z.x*2.6+z.y*1.1,z.y*9.-z.x*3.2)+n*1.5),k=mix(.10,.46,ss(.42,.72,n));',
      'float body=ss(.50-k,.50+k*.8,e+(f-.5)*.16*(1.-e)),rim=body*(1.-ss(.50,1.,m.g));',
      'float dens=r*body*clamp(.50+.62*(st-.42)+.16*rim-.20*ss(.42,.72,n),.16,.88);',
      'float sweep=v.x*1.04+(n-.5)*1.15-.04+(st-.5)*.30;vec3 c=pal(sweep,clamp(.08+.50*ss(.46,.72,st)+.16*(1.-v.y)-.10*rim,0.,.7));',
      // the wind draws a little of the colour out to the right
      'float tr=0.;for(int i=1;i<6;i++)tr+=texture(MK,v+w*2.-vec2(1.,-.10+.22*v.x)*vec2(X.w/X.z,1.)*float(i)*.026).g*(1.-float(i)*.13);',
      'float hair=fb(vec2(z.x*1.6,(z.y+z.x*.12-.2*v.x*z.x)*13.));tr=clamp(tr*.36,0.,1.)*(1.-body)*ss(.36,.78,hair)*ss(.3,1.,r);dens=max(dens,tr*.34);c=mix(c,pal(sweep+.06,.35),tr*(1.-body));',
      // light that leaks out from behind the letters
      'float halo=m.b*ss(.46,.78,p)*.62;',
      'float a=dens+halo*(1.-dens);o=vec4(c*dens+vec3(1.)*halo*(1.-dens),a);}'
  ].join('\n');

  // where a passing petal is.  a: lane, start, depth, kind (above 1 it only passes by)   u: 0 to 1 on its way   m: how far it has melted   s: how long it takes
  var PATH=[
    'void path(out vec2 q,out float u,out float m,out float s){s=mix(.46,.27,a.z);u=(p-a.y)/s;float c=clamp(u,0.,1.);',
      'float x=a.w>1.?mix(-.34,1.34,u):mix(-.16,.16+.76*a.w,1.-pow(1.-c,1.7));m=a.w>1.?0.:ss(.40,1.,c);',
      'float y=C+(R.y>R.x?.10:.03)+a.x*mix(1.,.62,c)+bend(x)+.030*sin(c*7.+h.x*6.28)*(1.-.5*c)+.007*sin(T*(.5+h.y*.5)+h.z*6.28);x+=.006*sin(T*(.4+h.z*.5)+h.y*6.28);',
      'q=vec2(x,y)*R;}'
  ].join('\n');

  // 5. petals. Each is a small sheet that turns in the wind; one shape, softened as much as its distance and its melting ask
  var OUT='out vec2 v;out vec3 cd,ct;out float sf,al,sd,lt;out vec2 fm;\n';
  var TURN='vec2 turn(vec2 l,float th,float ph,float ch,float sz){l*=vec2(mix(.30,1.,abs(cos(ph))),mix(.62,1.,abs(cos(ch))))*sz;float c=cos(th),s=sin(th);return vec2(c*l.x-s*l.y,s*l.x+c*l.y);}\n';
  var PASS_V=HEAD+LIB+OUT+TURN+[
    'layout(location=0) in vec4 a;layout(location=1) in vec4 h;layout(location=2) in vec2 k;layout(location=3) in vec2 e;',
    PATH,
    'void main(){vec2 q;float u,m,s;path(q,u,m,s);float z=a.z,near=ss(.80,1.,z);',
      'float sz=U*(.012+.024*z*z+.085*near)*(1.+1.5*m);',
      'sf=clamp(mix(.20,.05,ss(0.,.45,z))+.62*near+m*1.05,.04,1.);float E=1.+sf;v=e*E;',
      'float spin=u*(h.w-.5)*9.+sin(T*(.5+h.x*.5)+h.y*6.28)*.22;',
      'vec2 l=turn(vec2(e.x,-e.y)*E,h.x*6.28+spin,mix(h.y*6.28+u*8.+T*.25,.5*sin(u*5.+h.y*6.),max(m,near)),mix(h.z*3.+u*4.,0.,max(m,near)),sz);',
      // while it melts, the breeze pulls it out into a stroke
      'vec2 d=along(q.x/R.x);l+=d*dot(l,d)*1.3*m;q+=l;',
      'al=ss(-.02,.10,u)*(a.w>1.?1.:1.-ss(.52,1.,m))*mix(.66,.92,ss(0.,.4,z))*(1.-.42*near);if(a.w<=1.&&u>=1.)al=0.;if(u<=-.02||u>1.02)al=0.;al*=mix(.18,1.,ss(X.x-U*.02,X.x+U*.09,q.y));',
      'cd=pal(k.x,k.y+.30*m+.20*(1.-z));ct=pal(k.x,min(1.,k.y+.52+.3*m));sd=h.w*31.;fm=vec2(.70+.24*h.z,(h.x-.5)*.42);lt=.90+.12*cos(h.y*6.28+u*8.);',
      'gl_Position=al<=0.?vec4(3.,3.,0.,1.):vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}'
  ].join('\n');
  // the ones that stay. a: place in the word, when it comes, size.   X.xy: where the word is now
  var STAY_V=HEAD+LIB+OUT+TURN+[
    'layout(location=0) in vec4 a;layout(location=1) in vec4 h;layout(location=2) in vec2 k;layout(location=3) in vec2 e;',
    'void main(){float u=clamp((p-a.z)/.20,0.,1.),b=1.-u,w=pow(b,1.7);vec2 q=X.xy+a.xy;',
      // out of the light, a little upwind of its place
      'vec2 d=normalize(vec2(1.,.42));q-=(d*(.16+.22*h.x)+vec2(-d.y,d.x)*(h.y-.5)*.24)*U*w;',
      // settled: it stirs when a breath of wind passes, and makes way for the pointer
      'float gust=vn(vec2(a.x/U*2.4-T*.42,a.y/U*2.1+T*.07))-.5;q+=vec2(gust,-.6*gust)*a.w*.55*u+vec2(sin(T*(.5+h.x)+h.y*20.),cos(T*(.45+h.z)+h.w*20.))*a.w*.05;',
      'vec2 f=q-M;float dm=length(f),t=u*ss(U*.15,0.,dm);q+=f/max(dm,1.)*t*U*.055;',
      'sf=clamp(h.w*.75+.06+b*1.1+t*.35,.05,1.);float E=1.+sf;v=e*E;',
      'float th=-1.10+(h.x-.5)*1.9+(h.y-.5)*.8+w*(h.z-.5)*7.+gust*1.3*u+t*.9;',
      'q+=turn(vec2(e.x,-e.y)*E,th,(h.y-.5)*2.2+w*4.,(h.z-.5)*1.6,a.w*(1.+1.3*b));',
      'al=ss(0.,.55,u)*(.70+.28*h.z)*(1.-.45*h.w);cd=pal(k.x,k.y);ct=pal(k.x,min(1.,k.y+.46));sd=h.x*31.;fm=vec2(.70+.24*h.z,(h.x-.5)*.42);lt=.88+.13*h.x+gust*.12*u+t*.06;',
      'gl_Position=al<=0.?vec4(3.,3.,0.,1.):vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}'
  ].join('\n');
  var PETAL_F=HEAD+[
    'in vec2 v,fm;in vec3 cd,ct;in float sf,al,sd,lt;out vec4 o;void main(){',
      // a blossom petal: narrow at the foot, broad and slightly notched at the tip. Melting rounds it off
      'float r=smoothstep(.28,.92,sf),k=clamp((v.y+1.)/1.6,0.,1.);float wd=mix(mix(.34,fm.x,k*(2.-k)),.84,r),x=v.x-(1.-r)*fm.y*(v.y*v.y-.35);',
      'vec2 q=vec2(x/wd,v.y+(1.-r)*(.06+.16*fract(sd))*exp(-x*x*22.)*step(0.,v.y));vec4 n=texture(NZ,(v*2.6+sd*7.)/256.);',
      'float d=length(q)+(n.r-.5)*.09*(1.-r),fw=fwidth(d);float s=max(sf,fw);float a=1.-smoothstep(1.-s,1.+s*.92,d);if(a<.004)discard;',
      // colour runs from the foot to the light tip; faint veins; a wet rim; one side in the shade
      'float g=smoothstep(-.95,.75,v.y+(n.g-.5)*.22);vec3 c=mix(cd,ct,g);float an=atan(v.x,v.y+1.5),ve=.5+.5*cos(an*44.+n.b*1.5);',
      'float keep=1.-r;c=mix(c,cd,keep*(.15*ve*(1.-g*.6)+.30*smoothstep(.72,1.,d)));',
      // light is white, shade is blue
      'float sh=clamp((1.-lt)*3.+keep*(.20*q.x+.12*(n.a-.5)),0.,1.);c=mix(c,c*vec3(.74,.84,.97),sh);',
      'a*=al*(1.-.16*keep*(1.-smoothstep(.15,.95,d)));o=vec4(min(c,1.)*a,a);}'
  ].join('\n');

  // ================================================================ the word: its shape, its blur, and the places for petals
  // box: where the letters go, in css pixels, relative to the footer's screen: round x, or from left on if there is one. Returns null for the ending without letters.
  function blur(A,w,h,r){                                                       // three quick box blurs, close to a real one
    var B=new Float32Array(A.length), n, x, y, s, i;
    r=Math.max(1,Math.round(r));
    for(n=0;n<3;n++){
      for(y=0;y<h;y++){ i=y*w; s=0; for(x=-r;x<=r;x++) s+=A[i+clamp(x,0,w-1)]; for(x=0;x<w;x++){ B[i+x]=s/(2*r+1); s+=A[i+Math.min(w-1,x+r+1)]-A[i+Math.max(0,x-r)]; } }
      for(x=0;x<w;x++){ s=0; for(y=-r;y<=r;y++) s+=B[x+clamp(y,0,h-1)*w]; for(y=0;y<h;y++){ A[x+y*w]=s/(2*r+1); s+=B[x+Math.min(h-1,y+r+1)*w]-B[x+Math.max(0,y-r)*w]; } }
    }
    return A;
  }
  // takes the dots of the i out of the letters and says where they were: two whole petals land there at the very end
  function lift(S,w,h,f){
    var seen=new Uint8Array(w*h), dots=[], i, q, n, x, y, a, b, c, d, st;
    for(i=0;i<S.length;i++) if(S[i]>40&&!seen[i]){
      st=[i]; seen[i]=1; a=w; b=0; c=h; d=0;
      for(n=0;n<st.length;n++){ q=st[n]; x=q%w; y=(q-x)/w; if(x<a) a=x; if(x>b) b=x; if(y<c) c=y; if(y>d) d=y;
        if(x>0&&!seen[q-1]&&S[q-1]>40){ seen[q-1]=1; st.push(q-1); } if(x<w-1&&!seen[q+1]&&S[q+1]>40){ seen[q+1]=1; st.push(q+1); }
        if(y>0&&!seen[q-w]&&S[q-w]>40){ seen[q-w]=1; st.push(q-w); } if(y<h-1&&!seen[q+w]&&S[q+w]>40){ seen[q+w]=1; st.push(q+w); } }
      if(d-c<f*.24&&b-a<f*.24&&d-c>f*.05&&d<h*.55){ for(n=0;n<st.length;n++) S[st[n]]=0; for(n=0;n<S.length;n++) if(S[n]<=40&&n%w>=a-2&&n%w<=b+2&&(n/w|0)>=c-2&&(n/w|0)<=d+2) S[n]=0; dots.push({x:(a+b)/2,y:(c+d)/2,r:Math.max(b-a,d-c)/2}); }
    }
    return dots;
  }
  function lettering(box){
    if(!WORD||!box) return null;
    var f=box.f, pad=f*.30, c=document.createElement('canvas'), x=c.getContext('2d',{willReadFrequently:true}), i;
    x.font='400 '+f+'px '+FACE; var tw=x.measureText(WORD).width, cw=tw+pad*2, ch=f*.80+pad*2, k=Math.min(1.5,900/cw), w=Math.round(cw*k), h=Math.round(ch*k);
    c.width=w; c.height=h; x.scale(k,k); x.font='400 '+f+'px '+FACE; x.textBaseline='alphabetic'; x.lineJoin='round'; x.fillStyle=x.strokeStyle='#fff';
    x.lineWidth=f*(box.w<700?.020:.012);
    x.fillText(WORD,pad,pad+f*.755); x.strokeText(WORD,pad,pad+f*.755);
    var I=x.getImageData(0,0,w,h).data, S=new Float32Array(w*h), N, F; for(i=0;i<S.length;i++) S[i]=I[i*4+3];
    var dots=lift(S,w,h,f*k).map(function(o){ return {x:o.x/k,y:o.y/k,r:o.r/k}; });
    N=blur(S.slice(),w,h,f*k*.018); F=blur(S.slice(),w,h,f*k*.085);
    return {l:(box.left!=null?box.left:box.x-tw/2)-pad,t:box.y-ch/2,w:cw,h:ch,k:k,iw:w,ih:h,S:S,N:N,F:F,f:f,dots:dots};
  }
  // petals [x, y, when, size, r, r, r, how far melted, colour, light]: dark ones first, so that the light ones lie on top
  function places(W,box){
    var r=random(4711), P=[], g, x, y, k, i, a, b, th, u, v, q;
    if(W){
      // whole petals here and there on the strokes, smaller where a stroke is thin; between them some that are half light already
      g=W.f*.050;
      for(y=0;y<W.h;y+=g) for(x=0;x<W.w;x+=g) for(k=0;k<4;k++){
        u=x+r()*g; v=y+r()*g; i=(clamp(v*W.k|0,0,W.ih-1))*W.iw+clamp(u*W.k|0,0,W.iw-1); if(W.S[i]<128&&!(W.N[i]>60&&r()<.10)) continue;
        th=W.N[i]/255; q=u/W.w; a=r(); b=.5+.5*Math.sin(u/W.f*7.3+v/W.f*4.1+.6)*Math.sin(v/W.f*8.9-u/W.f*3.7+2.); if(r()>.22+1.05*b) break;      // they gather in some places and leave others to the light
        P.push([u+(r()<.12?W.f*.09*r():0),v,.52+.22*q+.05*r(),W.f*(.016+.018*th*th)*(.72+.95*b*Math.pow(r(),.8)),r(),r(),r(),a<.50?.10*r():.65+.35*r(),clamp(q*1.06-.03+(r()-.5)*.26,0,1),a<.50?(r()<.55?.55+.30*r():.06+.24*r()):.30+.40*r()]); break;
      }
      W.dots.forEach(function(o,n){ P.push([o.x,o.y,.74+.06*n,o.r*1.42,.62,.5,.5,0,n?.97:.03,.99,1]); });
    } else {
      // no letters: a loose trail of petals, thin at both ends, resting on the curve of the breeze.
      // On an upright screen it keeps to the free space between the email above and the links below
      var free=box.w<box.h*.9?Math.max(60,box.y-box.words):1e9, wave=Math.min(.135*box.h,free*.52), loose=Math.min(.17*box.h,free*.44);
      for(i=0;i<74;i++){ u=r(); a=(r()+r()+r())/1.5-1; q=Math.pow(r(),2.2); k=r();
        P.push([box.w*(-.04+1.08*u),box.y+wave*Math.sin(6.2832*(.8*u-.30))+a*loose*(1.1-.7*Math.abs(u-.5)),.50+.30*u+.08*r(),box.u*(.010+.030*q),r(),r(),r(),r(),k<.62?clamp(u*.95+(r()-.5)*.3,0,1):k<.81?.96:.04,k>.5&&k<.75?.62+.25*r():.10+.40*r()]); }
    }
    return P.sort(function(a,b){ return a[9]-b[9]; }).map(function(q){ if(q[10]) q[9]=.16; return q; });
  }
  // petals that pass: [lane, start, depth, kind, r, r, r, r, colour, light], far ones first
  function passing(share){
    var r=random(90210), P=[], i, n=150, z, s, near;
    for(i=0;i<n*share;i++){
      near=i%17===5; z=near?.86+.14*r():Math.pow(r(),1.15)*.78;
      s=i<13?-.10+.022*i+.02*r():.12+.40*(r()+r())/2;                                                             // first a breath of wind, then the rest
      P.push([(r()+r()-1)*(near?.34:.25),s,z,near?2:r(),r(),r(),r(),r(),r(),r()<.40?.62+.3*r():.12+.26*r()]);
    }
    return P.sort(function(a,b){ return a[2]-b[2]; });
  }
  // where the light takes a petal decides its colour: rose on the left, blue on the right, white in between
  function colour(P){ P.forEach(function(q){ if(q[3]<=1){ var w=q[3]+(q[4]-.5)*.5; q[8]=w<.46?1-q[8]*.16:q[8]*.22; if(Math.abs(q[3]-.5)<.16) q[9]=Math.max(q[9],.62); } else q[8]=q[8]<.55?.98:.08; }); return P; }

  // ================================================================ the stage: one WebGL2 context
  function Stage(cv){
    var gl=null, s=this, W=0, H=0, d=1, U=1, C=.52, PR={}, jobs=[], ready=false, small=null, sw=0, sh=0, word=null, box=null, nStay=0, nPass=0, had=-1, tex={}, buf={};
    try{ gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'}); }catch(e){}
    if(!gl){ s.no=true; return; }
    var par=gl.getExtension('KHR_parallel_shader_compile');
    s.M=[-9999,-9999];

    function shader(t,x){ var o=gl.createShader(t); gl.shaderSource(o,x); gl.compileShader(o); return o; }
    function program(n,v,f){ var o=gl.createProgram(), a=shader(gl.VERTEX_SHADER,v), b=shader(gl.FRAGMENT_SHADER,f); gl.attachShader(o,a); gl.attachShader(o,b); gl.linkProgram(o); jobs.push([n,o,a,b]); }
    // asked for in one go, collected when the driver has finished, so that scrolling does not stop for it
    function collect(){
      if(ready) return true;
      if(par) for(var i=0;i<jobs.length;i++) if(!gl.getProgramParameter(jobs[i][1],par.COMPLETION_STATUS_KHR)) return false;
      jobs.forEach(function(j){
        var o=j[1], u={}; if(!gl.getProgramParameter(o,gl.LINK_STATUS)){ s.no=true; if(!gl.isContextLost()) (window.__glerr=window.__glerr||[]).push(j[0]+': '+gl.getProgramInfoLog(o)+gl.getShaderInfoLog(j[2])+gl.getShaderInfoLog(j[3])); }
        ['R','M','D','U','C','p','T','X','NZ','SM','MK'].forEach(function(k){ u[k]=gl.getUniformLocation(o,k); }); PR[j[0]]={o:o,u:u};
      });
      return ready=!s.no;
    }
    function texture(unit,filter,wrap){ var t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap); return t; }

    // everything the graphics card holds; done again if it has lost it
    s.build=function(){
      PR={}; jobs=[]; ready=false; s.no=false; W=H=0;
      program('glow',FULL,GLOW); program('melt',MELT_V.replace('//PATH',PATH),MELT_F); program('show',FULL,SHOW); program('wash',WASH_V,WASH_F); program('pass',PASS_V,PETAL_F); program('stay',STAY_V,PETAL_F);
      tex.nz=texture(0,gl.LINEAR,gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,noise());
      tex.sm=texture(1,gl.LINEAR,gl.CLAMP_TO_EDGE); small=gl.createFramebuffer();
      tex.mk=texture(2,gl.LINEAR,gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
      buf.quad=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf.quad); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      buf.pass=set(); buf.stay=set(); had=-1; if(box) s.word(box);
    };
    // one petal per instance, ten numbers each
    function set(){
      var o={v:gl.createVertexArray(),b:gl.createBuffer()}; gl.bindVertexArray(o.v); gl.bindBuffer(gl.ARRAY_BUFFER,o.b);
      [[0,4,0],[1,4,16],[2,2,32]].forEach(function(l){ gl.enableVertexAttribArray(l[0]); gl.vertexAttribPointer(l[0],l[1],gl.FLOAT,false,40,l[2]); gl.vertexAttribDivisor(l[0],1); });
      gl.bindBuffer(gl.ARRAY_BUFFER,buf.quad); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3,2,gl.FLOAT,false,0,0); gl.bindVertexArray(null); return o;
    }
    function fill(o,P){ var A=new Float32Array(P.length*10); P.forEach(function(q,i){ for(var j=0;j<10;j++) A[i*10+j]=q[j]; }); gl.bindBuffer(gl.ARRAY_BUFFER,o.b); gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW); return P.length; }

    s.size=function(){
      var w=cv.clientWidth, h=cv.clientHeight, e=Math.min(window.devicePixelRatio||1,(w<700?[1,1.5,2]:[.8,1.1,1.5])[tier]);
      if(had!==tier){ had=tier; nPass=fill(buf.pass,colour(passing([.45,.75,1][tier]))); }
      if(!w||(w===W&&h===H&&e===d)) return;
      W=w; H=h; d=e; U=Math.min(W,H)*.8+Math.max(W,H)*.2; cv.width=Math.round(W*d); cv.height=Math.round(H*d);
      var q=W<700?3:5; sw=Math.ceil(W/q); sh=Math.ceil(H/q); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,tex.sm); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,sw,sh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.bindFramebuffer(gl.FRAMEBUFFER,small); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.sm,0); gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    };
    s.word=function(b){
      box=b; C=clamp(b.y/H,.42,.66); word=lettering(b); nStay=fill(buf.stay,places(word,b)); if(!word) return;
      var A=new Uint8Array(word.iw*word.ih*4), i; for(i=0;i<word.S.length;i++){ A[i*4]=word.S[i]; A[i*4+1]=word.N[i]; A[i*4+2]=word.F[i]; }
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,tex.mk); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,word.iw,word.ih,0,gl.RGBA,gl.UNSIGNED_BYTE,A);
    };
    function use(n,p,t,x){ var q=PR[n], u=q.u; gl.useProgram(q.o); gl.uniform2f(u.R,W,H); gl.uniform2f(u.M,s.M[0],s.M[1]); gl.uniform1f(u.D,d); gl.uniform1f(u.U,U); gl.uniform1f(u.C,C); gl.uniform1f(u.p,p); gl.uniform1f(u.T,t); gl.uniform4f(u.X,x[0]||0,x[1]||0,x[2]||0,x[3]||0); gl.uniform1i(u.NZ,0); gl.uniform1i(u.SM,1); gl.uniform1i(u.MK,2); }

    // p: the story, t: the breeze's clock, edge: where the footer begins on the screen, top: where its (sticky) screen is
    s.draw=function(p,t,edge,top,glow,first){
      if(!W||gl.isContextLost()||!collect()) return false;
      gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER,small); gl.viewport(0,0,sw,sh); use('glow',p,t,[first]); gl.drawArrays(gl.TRIANGLES,0,3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      if(p>.05&&p<1){ use('melt',p,t,[]); gl.bindVertexArray(buf.pass.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nPass); }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,cv.width,cv.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(null);
      if(glow>0){ use('show',p,t,[edge,glow]); gl.drawArrays(gl.TRIANGLES,0,3); }
      if(word&&p>.44){ use('wash',p,t,[word.l,word.t+top,word.w,word.h]); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); }
      if(nStay&&p>.48){ use('stay',p,t,word?[word.l,word.t+top,1]:[0,top,1]); gl.bindVertexArray(buf.stay.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nStay); }
      if(p>-.10&&p<1.02){ use('pass',p,t,[box?box.words+top:0]); gl.bindVertexArray(buf.pass.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nPass); }
      gl.bindVertexArray(null); return true;
    };
    s.count=function(){ return [nPass,nStay,W,H,d]; };
    s.gl=gl;
    s.kill=function(){ var x=gl.getExtension('WEBGL_lose_context'); if(x&&!gl.isContextLost()) x.loseContext(); cv.width=cv.height=1; };
    s.build();
  }

  // ================================================================ the finished picture without WebGL: same light, same places, same colours, painted once
  // the light: GLOW above, at its end, worked out on a small grid (keep the two in step)
  function light(w,h,C){
    var N=noise(), c=document.createElement('canvas'), x=c.getContext('2d'), I, X, Y, i;
    function vn(a,b){ var i=Math.floor(a), j=Math.floor(b), f=a-i, g=b-j; f=f*f*f*(f*(f*6-15)+10); g=g*g*g*(g*(g*6-15)+10); function n(p,q){ return N[((q&255)*256+(p&255))*4]/255; } return mix(mix(n(i,j),n(i+1,j),f),mix(n(i,j+1),n(i+1,j+1),f),g); }
    function fb(a,b){ var s=0, k=.5, n, t; for(n=0;n<3;n++){ s+=k*vn(a,b); t=1.6*a-1.2*b+17.3; b=1.2*a+1.6*b+17.3; a=t; k*=.5; } return s/.875; }
    function pool(a,b,ca,cb,ra,rb){ a=(a-ca)/ra; b=(b-cb)/rb; return Math.exp(-a*a-b*b); }
    c.width=w; c.height=h; I=x.createImageData(w,h);
    for(Y=0;Y<h;Y++) for(X=0;X<w;X++){
      var u=(X+.5)/w, v=(Y+.5)/h, y=v-.135*Math.sin(6.2832*(.8*u-.3)), big=fb(u*1.25,y*2.3), str=fb(u*1.5+big*1.4,y*13), a=u+(str-.5)*.10, b=y+(big-.5)*.40+(str-.5)*.085-(C-.52), o=[.947,.966,.987];
      [[.700,.840,.960,.62,1.02,.44,.36,.20],[.962,.735,.810,.88,.02,.70,.46,.17],[.735,.735,.925,.70,.40,.94,.46,.15],[.410,.665,.905,.90,1.02,.84,.48,.22],[.965,.800,.850,.55,.80,.63,.26,.055],[.560,.760,.940,.55,.16,.98,.30,.10]].forEach(function(q){ var k=q[3]*pool(a,b,q[4],q[5],q[6],q[7]); for(i=0;i<3;i++) o[i]=mix(o[i],q[i],k); });
      var l=Math.min(1,.735*(pool(a,b,.5,.52,.482,.1725)+.45*pool(u,v,.46,C-.02,.55,.34)));
      for(i=0;i<3;i++) I.data[(Y*w+X)*4+i]=255*mix(o[i]+(str-.5)*.05,[1,.998,.992][i],l); I.data[(Y*w+X)*4+3]=255;
    }
    x.putImageData(I,0,0); return c;
  }
  function still(cv,box){
    var x=cv.getContext('2d'), d=Math.min(window.devicePixelRatio||1,2), W=lettering(box), P=places(W,box), i;
    if(!x) return; cv.width=Math.round(box.w*d); cv.height=Math.round(box.h*d); x.setTransform(d,0,0,d,0,0); x.imageSmoothingQuality='high';
    x.drawImage(light(box.w<700?90:176,Math.round((box.w<700?90:176)*Math.min(2.4,box.h/box.w)),clamp(box.y/box.h,.42,.66)),0,0,box.w,box.h);
    var top=x.createLinearGradient(0,0,0,box.h*.34); top.addColorStop(0,'#EAF1F8'); top.addColorStop(.35,'rgba(234,241,248,.72)'); top.addColorStop(1,'rgba(234,241,248,0)'); x.fillStyle=top; x.fillRect(0,0,box.w,box.h*.34);   // no edge where the page above ends
    function pal(k,l){ var b=[60,133,201],v=[143,150,219],r=[221,133,163]; return [0,1,2].map(function(i){ var a=k<.5?mix(b[i],v[i],smooth(.05,.5,k)):mix(v[i],r[i],smooth(.5,.95,k)); return Math.round(mix(a,i?251:255,clamp(l,0,1))); }).join(','); }
    if(W){
      // the letters: first the light behind them, then one long run of colour with paler strokes across it
      var m=document.createElement('canvas'), y=m.getContext('2d'), I, g, n=random(31); m.width=W.iw; m.height=W.ih; I=y.createImageData(W.iw,W.ih);
      for(i=0;i<W.S.length;i++){ I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=255; I.data[i*4+3]=W.F[i]*.62; } y.putImageData(I,0,0); x.drawImage(m,W.l,W.t,W.w,W.h);
      for(i=0;i<W.S.length;i++) I.data[i*4+3]=mix(W.N[i],W.S[i],.45)*.74; y.putImageData(I,0,0); y.globalCompositeOperation='source-atop';
      g=y.createLinearGradient(0,0,W.iw,W.ih*.2); for(i=0;i<=8;i++) g.addColorStop(i/8,'rgb('+pal(i/8*1.02,.12+.12*(i%2))+')'); y.fillStyle=g; y.fillRect(0,0,W.iw,W.ih);
      for(i=0;i<46;i++){ var a=n()*W.iw, b=n()*W.ih, s=W.f*W.k*(.10+.16*n()); y.save(); y.translate(a,b); y.rotate(.30); y.scale(1,.34); g=y.createRadialGradient(0,0,0,0,0,s); g.addColorStop(0,'rgba(255,253,253,'+(.22+.34*n())+')'); g.addColorStop(1,'rgba(255,253,253,0)'); y.fillStyle=g; y.fillRect(-s,-s,2*s,2*s); y.restore(); }
      x.drawImage(m,W.l,W.t,W.w,W.h);
    }
    P.forEach(function(q){
      var z=q[3], w=(.70+.24*q[6])*mix(.42,1,Math.abs(Math.cos((q[5]-.5)*2.2))), h=mix(.70,1,Math.abs(Math.cos((q[6]-.5)*1.6))), g; if(q[7]>.5) return;      // the half melted ones are left out: they need a blur
      x.save(); x.translate((W?W.l:0)+q[0],(W?W.t:0)+q[1]); x.rotate(-1.10+(q[4]-.5)*1.9+(q[5]-.5)*.8); x.scale(w*z,h*z); x.globalAlpha=.70+.28*q[6];
      g=x.createLinearGradient(-.3,1,.2,-.9); g.addColorStop(0,'rgb('+pal(q[8],q[9])+')'); g.addColorStop(1,'rgb('+pal(q[8],Math.min(1,q[9]+.46))+')'); x.fillStyle=g;
      x.beginPath(); x.moveTo(0,1); x.bezierCurveTo(.48,.94,.98,.30,.98,-.20); x.bezierCurveTo(.98,-.70,.60,-1,.20,-.985); x.bezierCurveTo(.09,-.98,.05,-.93,0,-.92);
      x.bezierCurveTo(-.05,-.93,-.09,-.98,-.20,-.985); x.bezierCurveTo(-.60,-1,-.98,-.70,-.98,-.20); x.bezierCurveTo(-.98,.30,-.48,.94,0,1); x.fill();
      g=x.createLinearGradient(-.2,0,1,.1); g.addColorStop(0,'rgba(96,136,196,0)'); g.addColorStop(1,'rgba(96,136,196,.20)'); x.fillStyle=g; x.fill(); x.restore();
    });
  }

  // ================================================================ the page around it
  var ARROW='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function out(href,cls,label,inner){ return '<a class="'+cls+'" href="'+href+'" target="_blank" rel="noopener"'+(label?' aria-label="'+label+'"':'')+'>'+inner+'</a>'; }
  // says which resume is which in words a stranger knows
  function role(n){ return /fde/i.test(n)?'Forward deployed':/ai/i.test(n)?'AI engineer':n.replace(/\s*version$/i,''); }
  function html(){
    return '<footer class="foot f1'+(WORD?'':' fa-plain')+'" id="contact"><div class="fa-v"><canvas class="fa-c" aria-hidden="true"></canvas>'+
      '<h2 class="fa-t">Got something that has to <em class="sc">work on Monday?</em></h2>'+
      '<p class="fa-s">One honest paragraph about the problem is enough to start. I’m open to forward deployed and applied AI roles, and to freelance work.</p>'+
      '<a class="fa-m" href="mailto:'+ME.mail+'" aria-label="Email '+ME.mail+'"><span>'+ME.mail+'</span>'+ARROW+'</a>'+
      '<div class="fa-w" aria-hidden="true"></div>'+
      '<nav class="fa-b" aria-label="Profiles and resumes">'+out(ME.li,'fa-a','','LinkedIn')+out(ME.gh,'fa-a','','GitHub')+
        ME.cv.map(function(c){ return out(c[1],'fa-a fa-r','Resume, '+role(c[0])+' (PDF)','<b>Resume</b> <i>'+role(c[0])+'</i>'); }).join('')+'</nav>'+
      '<p class="fa-n">Ritvik Vasundh, Bengaluru</p>'+
      '</div></footer>';
  }

  function mount(host){
    host.innerHTML=html();
    var el=host.querySelector('.f1'), v=el.querySelector('.fa-v'), cv=v.querySelector('.fa-c'), wd=v.querySelector('.fa-w'), F={}, st=null, asked=false, flat=null, held=false, dead=false;
    var cur=null, wind=0, speed=1, last=0, awake=0, moved=true, seen='', slow=[], odd=0;
    el.classList.toggle('fa-sw',!!document.getElementById('sw'));                       // room for the preview switcher, only while there is one

    // --- where things are
    function layout(){
      el.style.setProperty('--h',v.offsetHeight+'px');
      var a=wd.getBoundingClientRect(), b=v.getBoundingClientRect(), g=getComputedStyle(wd), W=v.clientWidth, up=parseFloat(g.paddingTop), down=parseFloat(g.paddingBottom);
      // as large as the style sheet would like it, and never larger than the room between the air above and below (a line is .80 high, the word a little over 2 wide)
      var f=Math.min(parseFloat(g.fontSize),(a.height-up-down)/.80,a.width/2.04);
      function foot(q){ return v.querySelector(q).getBoundingClientRect().bottom-b.top; }
      return {words:innerWidth>innerHeight*.9?Math.max(foot('.fa-t'),foot('.fa-s')):foot('.fa-m'),w:W,h:Math.max(cv.clientHeight,b.height),u:Math.min(W,b.height)*.8+Math.max(W,b.height)*.2,f:f,x:a.left-b.left+a.width/2,left:g.textAlign==='left'?a.left-b.left:null,y:a.top-b.top+up+(a.height-up-down)/2};
    }
    // --- the finished picture, for when there is nothing to move it. held: only for now, so the page keeps its length
    function flatten(hold){
      if(!flat){ flat=document.createElement('canvas'); flat.className='fa-p'; flat.setAttribute('aria-hidden','true'); v.insertBefore(flat,cv.nextSibling); }
      held=!!hold; el.classList.add(held?'fa-held':'fa-still'); paint();
    }
    function paint(){ if(!flat||dead) return; var b=layout(); if(!held) b.h=v.offsetHeight; still(flat,b); }
    function begin(){
      if(asked) return; asked=true;
      if(quiet){ flatten(); fonts(paint); return; }
      st=new Stage(cv); if(st.no){ st=null; flatten(); fonts(paint); return; }
      cv.addEventListener('webglcontextlost',lost); cv.addEventListener('webglcontextrestored',back);
      F.size(); fonts(function(){ if(st){ st.word(layout()); wake(); } });
    }
    function lost(e){ e.preventDefault(); if(!dead){ flatten(true); wake(); } }                       // the phone took the graphics away: show the finished picture
    function back(){ if(dead||!st) return; st.build(); held=false; el.classList.remove('fa-held'); if(flat){ flat.remove(); flat=null; } F.size(true); wake(); }
    function fonts(f){ if(document.fonts&&document.fonts.load) document.fonts.load('400 100px '+FACE).then(function(){ if(!dead) f(); }); }

    var had='';
    F.size=function(all){
      if(!asked){ layout(); return; }
      var b=layout(), k=[b.w,b.h,b.f,b.x,b.y].map(Math.round).join();
      if(st){ st.size(); if(all||k!==had) st.word(b); } if(flat&&(all||k!==had)) paint(); had=k; seen='';
    };

    // --- the breeze: it wakes when somebody scrolls or points, and dies down again after a while, so that nothing is drawn for nothing
    function wake(){ awake=performance.now(); if(window.Site&&Site.kick) Site.kick(); }
    function point(e){ if(!st||e.pointerType==='touch'&&e.type==='pointermove') return; var q=e.touches?e.touches[0]:e, r=el.getBoundingClientRect(); if(r.top>innerHeight*.4) return; st.M=[q.clientX,q.clientY]; seen=''; wake(); }
    function leave(){ if(st&&st.M[0]>-999){ st.M=[-9999,-9999]; seen=''; wake(); } }
    if(!quiet){ window.addEventListener('pointermove',point,{passive:true}); window.addEventListener('touchmove',point,{passive:true}); window.addEventListener('touchend',leave,{passive:true}); document.documentElement.addEventListener('mouseleave',leave); }

    // --- called on every frame while something on the page moves. True: go on
    F.frame=function(now,man){
      if(dead) return false;
      var r=el.getBoundingClientRect(), vh=innerHeight, hand=man!=null; if(r.top<vh*2.8&&r.bottom>-vh) begin();
      var e=(vh-r.top)/vh;                                                              // screens of footer that have come in; 1: the body has just left
      el.classList.toggle('fa-on',e>.14); if(!st){ el.classList.toggle('fa-lit',e>.30); return false; }
      if(e<=0||r.bottom<0){ if(cv.style.visibility!=='hidden') cv.style.visibility='hidden'; if(held) flat.style.opacity=0; cur=null; seen=''; last=0; return false; }
      cv.style.visibility=held?'hidden':'visible';

      var pin=Math.max(.2,(r.height-v.offsetHeight)/vh), q=clamp((e-.80)/(.20+pin*.90),0,1), dt=last?Math.min(.1,(now-last)/1000):.016; last=now;
      if(e<.80) q=(e-.80)*.6;                                                           // below zero: only the first light, no petal yet
      if(cur==null||hand) cur=q; else cur+=(q-cur)*(1-Math.exp(-dt/.26));
      if(Math.abs(q-cur)<.0004) cur=q; moved=cur!==q||seen==='';
      var calm=clamp(1-((now-awake)/1000-7)/5,0,1); speed+=((e>.2?calm:0)-speed)*(1-Math.exp(-dt/.8)); if(speed<.004) speed=0; if(hand) wind=man; else wind+=dt*speed;
      el.classList.toggle('fa-lit',cur>.42);

      if(held){ flat.style.opacity=smooth(.05,.60,cur).toFixed(3); return cur!==q; }

      var top=v.getBoundingClientRect().top, key=[cur.toFixed(4),wind.toFixed(3),r.top>0?r.top|0:0,top|0].join();
      if(key!==seen){
        // when only the breeze moves, every second frame is enough
        odd^=1; if(hand||moved||odd||Math.abs(q-cur)>.0004){ if(st.draw(cur,wind,Math.max(0,r.top),top,smooth(.05,.45,e),smooth(.10,.80,e))) seen=key; else if(st.no){ st=null; flatten(); return false; } }
        if(measure(dt)) st.draw(cur,wind,Math.max(0,r.top),top,smooth(.05,.45,e),smooth(.10,.80,e));      // coarser pixels empty the canvas: draw again before anyone sees it
      }
      return cur!==q||speed>0||seen==='';
    };
    // --- slow device: fewer petals, coarser pixels
    function measure(dt){ if(pinned||!tier||document.hidden) return; slow.push(dt); if(slow.length<28) return; slow.sort(function(a,b){ return a-b; }); var less=slow[16]>.027; if(less){ tier--; st.size(); seen=''; } slow=[]; return less; }
    window.addEventListener('scroll',onscroll_,{passive:true}); function onscroll_(){ awake=performance.now(); }

    F.kill=function(){
      dead=true; window.removeEventListener('pointermove',point); window.removeEventListener('touchmove',point); window.removeEventListener('touchend',leave); window.removeEventListener('scroll',onscroll_); document.documentElement.removeEventListener('mouseleave',leave);
      cv.removeEventListener('webglcontextlost',lost); cv.removeEventListener('webglcontextrestored',back); if(st) st.kill(); st=null; host.innerHTML='';
    };
    F.glide=function(){ var r=el.getBoundingClientRect(); return scrollY+r.top+r.height-innerHeight; };
    F.st=function(){ return st; }; F.el=el; layout();
    return F;
  }

  return {mount:mount,list:{1:{n:'Petals into light'}},word:WORD,
    // for checking: Foot1.quality(2) keeps the best quality whatever the speed, Foot1.quality() says what is in use
    quality:function(n){ if(n!=null){ tier=n; pinned=true; } return tier; }};
})();
