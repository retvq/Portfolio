  // ---------- the change from header to page: the finished header is drawn into a texture, then one shader turns it into the page
  var FX=(function(){
    var HEAD='#version 300 es\nprecision highp float;precision highp int;\n';
    var UNI='uniform vec2 R;uniform float D,p,t,K;uniform vec2 LG;uniform vec4 X,Y,Z;uniform sampler2D S,L1,L2,L3,L4,L5,L6,L7,NZ;\n';
    var LIB='const vec3 PG=vec3(.918,.945,.973);\n'+
      'float ss(float a,float b,float x){float k=clamp((x-a)/(b-a),0.,1.);return k*k*(3.-2.*k);}\n'+
      'float sx(float x){x=clamp(x,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}\n'+
      'float vn(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(NZ,(i+f+.5)/256.,0.).r;}\n'+
      'float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+17.3;a*=.5;}return s/.96875;}\n'+
      'float fb3(vec2 q){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+17.3;a*=.5;}return s/.875;}\n'+
      'float rr(vec2 q,vec2 h,float r){vec2 d=abs(q)-h+r;return min(max(d.x,d.y),0.)+length(max(d,0.))-r;}\n'+
      'vec2 uvq(vec2 q){return clamp(vec2(q.x/R.x,1.-q.y/R.y),.0006,.9994);}\n'+
      'vec3 bic(sampler2D s,vec2 uv){vec2 z=vec2(textureSize(s,0)),q=uv*z-.5,f=fract(q);q-=f;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=q-.5+w1/g0+.0,h1=q+1.5+w3/g1;h0=(h0+.0)/z;h1=(h1+.0)/z;'+
        'return g0.y*(g0.x*textureLod(s,vec2(h0.x,h0.y),0.).rgb+g1.x*textureLod(s,vec2(h1.x,h0.y),0.).rgb)+g1.y*(g0.x*textureLod(s,vec2(h0.x,h1.y),0.).rgb+g1.x*textureLod(s,vec2(h1.x,h1.y),0.).rgb);}\n';
    var SMP='vec3 lv(int i,vec2 u){if(i<=0)return texture(S,u).rgb;if(i==1)return textureLod(L1,u,0.).rgb;if(i==2)return bic(L2,u);if(i==3)return bic(L3,u);if(i==4)return bic(L4,u);if(i==5)return bic(L5,u);if(i==6)return bic(L6,u);return bic(L7,u);}\n'+
      'vec3 sc(vec2 q){return texture(S,uvq(q)).rgb;}\n'+
      'vec3 bl(vec2 q,float r){float l=min(log2(1.+max(r,0.)*D/.75),7.);int i=int(l);vec2 u=uvq(q);return mix(lv(i,u),lv(i+1,u),l-float(i));}\n'+
      'float dth(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;}\n'+
      'vec2 qq(){return vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;}\n'+
      'out vec4 o;\nvoid put(vec3 c,float a){o=vec4(clamp(c+dth()/255.,0.,1.)*a,a);}\n';
    var VS=HEAD+'void main(){vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1);gl_Position=vec4(a*4.-1.,0.,1.);}';
    var F={};

    // up through the clouds
    F.clouds='void main(){vec2 q=qq();float e=ss(.05,.6,p);vec3 col=bl(q,e*e*9.);col=mix(col,vec3(.62,.78,.92),.35*e);vec3 C=vec3(0.);float A=0.;'+
      'for(int j=4;j>=0;j--){float f=float(j),u=(p-(.03+.125*f))/.46;if(u<=0.||u>=1.)continue;float k=.42/(1.06-u);'+
        'vec2 g=(q-R*vec2(.5+.16*sin(f*2.4+1.),.56-.10*cos(f*1.9)))/(R.y*k);vec2 n=g*vec2(1.7,2.5)+vec2(f*7.13+t*.012,f*3.7);'+
        'float c=mix(.60,.36,ss(0.,.8,u)),h=fb(n),h2=fb3(n+vec2(.20,-.30));float a=ss(c,c+.24,h)*ss(0.,.26,u)*ss(1.,.68,u);'+
        'float l=clamp(.62+(h-h2)*1.7,0.,1.);vec3 cc=mix(vec3(.70,.80,.905),vec3(1.),l);C=cc*a+C*(1.-a);A=a+A*(1.-a);}'+
      'float w=1.-ss(.50,.80,p),f=1.-ss(.78,1.,p);C*=f;A*=f;float al=A+(1.-A)*w;o=vec4(C+col*w*(1.-A)+dth()/255.*al,al);}';

    // living mist climbing out of the grass
    F.mist='void main(){vec2 q=qq(),n=q/R.y;float fr=mix(1.42,-1.05,p);vec3 C=vec3(0.);float A=0.,G=0.;'+
      'for(int j=0;j<3;j++){float f=float(j);vec2 m=n*vec2(1.5,2.7)*(1.+.45*f)+vec2(t*(.022+.012*f)+f*4.1,f*2.3-p*.5*f);float w=fb3(m*.8+3.);float h=fb(m+vec2(w*.9,w*.35));'+
        'float y=n.y-fr-.17*f+(h-.5)*1.05,a=ss(0.,.62,y)*(.62+.38*ss(.4,1.,y));vec3 c=mix(vec3(.79,.865,.935),vec3(.985,.99,1.),clamp(h*1.35-.12,0.,1.));C=c*a+C*(1.-a);A=a+A*(1.-a);G=max(G,ss(.45,1.12,y));}'+
      'float w=1.-G;vec3 col=bl(q,A*A*13.);C*=w;A*=w;float al=A+(1.-A)*w;o=vec4(C+col*w*(1.-A)+dth()/255.*al,al);}';

    // painted over with a wide brush
    F.brush='void main(){vec2 q=qq();float tl=-.10;vec2 v=vec2(q.x+q.y*tl,q.y-(q.x-R.x*.5)*tl);float N=X.x,hw=R.y*1.12/N*.5;vec3 col=sc(q);float cov=0.,rid=0.;'+
      'for(int j=0;j<9;j++){if(float(j)>=N)break;float f=float(j),yc=R.y*1.05-(f+.5)*hw*2.,pj=clamp((p*1.16-f*(.62/N))/.42,0.,1.);if(pj<=0.)continue;pj=pj*pj*(3.-2.*pj);float yl=(v.y-yc)/(hw*1.42);float s=mod(f,2.)<.5?(v.x+R.x*.12)/(R.x*1.24):1.-(v.x+R.x*.12)/(R.x*1.24);'+
        'float br=vn(vec2(s*2.2+f*3.,yl*19.+f*11.))*.6+vn(vec2(s*5.+f,yl*47.))*.4;float hd=pj*1.42-.02;float a=ss(hd,hd-.05-.34*br,s);float ed=abs(yl)+(vn(vec2(s*7.,f*5.+sign(yl)*3.))-.5)*.16+(br-.5)*.22;a*=1.-ss(.80,1.0,ed);'+
        'float dry=ss(.25+.5*br,1.05,s/max(hd,.01));a*=1.-dry*.55*(1.-ss(.75,1.,pj));cov=max(cov,a);if(a>.4)rid=mix(rid,(br-.5),a);}'+
      'vec3 pc=PG+rid*.10*ss(1.,.72,p);cov=max(cov,ss(.90,1.,p));vec3 r=mix(col,pc,cov);float al=1.-cov*ss(.0,1.,cov)*ss(.35,.0,abs(rid)*ss(1.,.72,p)*2.2+.0);al=max(1.-cov,ss(1.,.72,p)*abs(rid)*1.0*cov);put(r,clamp(al,0.,1.));}';

    // petals: what is still painted
    var REL='float rel(vec2 q){vec2 n=q/R;return .60*(n.x*.55+(1.-n.y)*.45)+(fb3(q/min(R.x,R.y)*2.6)-.5)*.34;}\n';
    F.petal=REL+'void main(){vec2 q=qq();float v=p*1.0-rel(q);put(bl(q,1.2*ss(-.10,0.,v)),1.-ss(-.004,.020,v));}';
    var PV=HEAD+UNI+LIB+REL+'out vec3 vc;out float va,vr,vq;void main(){vec2 gd=X.xy;float cs=X.z;int id=gl_VertexID;vec2 c=vec2(float(id%int(gd.x)),float(id/int(gd.x)));vec4 h=textureLod(NZ,(c+.5)/256.,0.);vec2 q=(c+.5+(h.xy-.5)*.7)*cs;'+
      'float v=p*1.0-rel(q),u=clamp((v+.012)/(.30+.16*h.z),0.,1.);vc=textureLod(L2,uvq(q),0.).rgb;vc=mix(vc,vec3(1.),.10+.30*u);float U=min(R.x,R.y);'+
      'float w=pow(u,1.55);vec2 f=vec2(fb3(q/U*1.8+vec2(u*1.3,3.)),fb3(q/U*1.8+vec2(7.,u*1.3)))-.5;vec2 pos=q+vec2(w*U*(.75+.7*h.w),-w*U*(.30+.55*h.x))+f*U*1.05*w;'+
      'float dep=1.+w*(h.y-.25)*2.1;gl_PointSize=v<-.012||u>=1.?0.:cs*D*2.5*dep*(1.-.45*u);va=ss(0.,.05,u)*ss(1.,.55,u);vr=h.z*6.28+u*7.*(h.w-.3);vq=.32+.68*abs(cos(h.x*6.28+u*9.));'+
      'gl_Position=u>=1.||u<=0.?vec4(3.,3.,0.,1.):vec4(pos.x/R.x*2.-1.,1.-pos.y/R.y*2.,0.,1.);}';
    var PF=HEAD+'in vec3 vc;in float va,vr,vq;out vec4 o;void main(){vec2 v=gl_PointCoord*2.-1.;float c=cos(vr),s=sin(vr);v=vec2(c*v.x+s*v.y,-s*v.x+c*v.y);v.x/=vq;v.x*=1.35+.55*v.y;float d=length(v),fw=fwidth(d);float a=(1.-smoothstep(.96-fw*1.5,.96,d))*va;vec3 k=vc*(.93+.12*(v.y*.5+.5));o=vec4(k*a,a);}';

    var ok=false, prog={}, vao, nz, sT=null, sF=null, lvT=[], lvF=[], sw=0, sh_=0, dn=null, API={on:false};
    var UN=['R','D','p','t','K','LG','X','Y','Z','S','L1','L2','L3','L4','L5','L6','L7','NZ'];
    function cs(ty,src){ var s=gl.createShader(ty); gl.shaderSource(s,src); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)&&!gl.isContextLost()) console.error('fx',gl.getShaderInfoLog(s),src.slice(-300)); return s; }
    function mk(vs,fs){ var q=gl.createProgram(); gl.attachShader(q,cs(gl.VERTEX_SHADER,vs)); gl.attachShader(q,cs(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(q); var u={}; UN.concat(['T','O']).forEach(function(n){ u[n]=gl.getUniformLocation(q,n); });
      gl.useProgram(q); ['S','L1','L2','L3','L4','L5','L6','L7','NZ'].forEach(function(n,i){ if(u[n]) gl.uniform1i(u[n],i+1); }); if(u.T) gl.uniform1i(u.T,1); return {q:q,u:u}; }
    function get(n){ if(prog[n]) return prog[n]; var f=HEAD+UNI+LIB+SMP;
      if(n==='petalP') prog[n]=mk(PV,PF); else prog[n]=mk(VS,f+F[n]); return prog[n]; }
    API.init=function(two){ if(!two) return; ok=true; vao=gl.createVertexArray();
      dn=mk(VS,HEAD+'uniform sampler2D T;uniform vec2 O;out vec4 o;void main(){vec2 u=gl_FragCoord.xy*O;vec2 s=1.7/vec2(textureSize(T,0));vec3 c=4.*texture(T,u).rgb;c+=2.*(texture(T,u+vec2(s.x,0.)).rgb+texture(T,u-vec2(s.x,0.)).rgb+texture(T,u+vec2(0.,s.y)).rgb+texture(T,u-vec2(0.,s.y)).rgb);c+=texture(T,u+s).rgb+texture(T,u-s).rgb+texture(T,u+vec2(s.x,-s.y)).rgb+texture(T,u+vec2(-s.x,s.y)).rgb;o=vec4(c/16.,1.);}');
      var a=new Uint8Array(256*256*4), sd=7; for(var i=0;i<a.length;i++){ sd=(sd*48271)%2147483647; a[i]=(sd>>8)&255; }
      nz=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,nz); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,a); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.useProgram(API.home); };
    function target(tx,fb,w,h){ gl.bindTexture(gl.TEXTURE_2D,tx); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null); [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){ gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE); }); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tx,0); }
    // the place the header is drawn into while a change is running
    API.begin=function(){ if(!ok) return null; var w=canvas.width, h=canvas.height;
      if(!sT||sw!==w||sh_!==h){ if(!sT){ sT=gl.createTexture(); sF=gl.createFramebuffer(); for(var i=0;i<7;i++){ lvT.push(gl.createTexture()); lvF.push(gl.createFramebuffer()); } } sw=w; sh_=h; target(sT,sF,w,h); for(var i=0;i<7;i++) target(lvT[i],lvF[i],Math.max(4,w>>(i+1)),Math.max(4,h>>(i+1))); }
      return sF; };
    API.end=function(name,q,t,X,Y,Z,lg){
      var i, w=sw, h=sh_; gl.bindVertexArray(vao); gl.disable(gl.BLEND); gl.useProgram(dn.q);
      gl.activeTexture(gl.TEXTURE1);
      for(i=0;i<7;i++){ var lw=Math.max(4,w>>(i+1)), lh=Math.max(4,h>>(i+1)); gl.bindFramebuffer(gl.FRAMEBUFFER,lvF[i]); gl.viewport(0,0,lw,lh); gl.bindTexture(gl.TEXTURE_2D,i?lvT[i-1]:sT); gl.uniform2f(dn.u.O,1/lw,1/lh); gl.drawArrays(gl.TRIANGLES,0,3); }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D,sT); for(i=0;i<7;i++){ gl.activeTexture(gl.TEXTURE2+i); gl.bindTexture(gl.TEXTURE_2D,lvT[i]); } gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_2D,nz);
      function use(n,x){ var g=get(n), u=g.u; gl.useProgram(g.q); gl.uniform2f(u.R,hw,hh); gl.uniform1f(u.D,w/hw); gl.uniform1f(u.p,q); gl.uniform1f(u.t,t%4000); gl.uniform1f(u.K,K); gl.uniform2f(u.LG,lg[0],lg[1]); x=x||X; gl.uniform4f(u.X,x[0]||0,x[1]||0,x[2]||0,x[3]||0); if(Y) gl.uniform4f(u.Y,Y[0]||0,Y[1]||0,Y[2]||0,Y[3]||0); if(Z) gl.uniform4f(u.Z,Z[0]||0,Z[1]||0,Z[2]||0,Z[3]||0); }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      { use(name); gl.drawArrays(gl.TRIANGLES,0,3);
        if(name==='petal'){ var c=hw<700?6.5:9, gx=Math.ceil(hw/c), gy=Math.ceil(hh/c); use('petalP',[gx,gy,c]); gl.drawArrays(gl.POINTS,0,gx*gy); } }
      gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(null); gl.useProgram(API.home); gl.clearColor(0,105/255,169/255,1); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); };
    API.ready=function(){ return ok; }; API.warm=function(n){ if(ok){ get(n); if(n==='petal') get('petalP'); gl.useProgram(API.home); } };
    return API;
  })();
