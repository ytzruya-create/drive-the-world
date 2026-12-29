const SM=matchMedia('(pointer:coarse)').matches;
const VS=`#version 300 es
precision highp float;
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec2 u;layout(location=4)in vec4 a;layout(location=5)in vec4 ip;layout(location=6)in vec4 it;
uniform mat4 VP,M,LP;uniform vec3 R,U;out vec3 P,N,C;out vec2 T;out vec4 L;flat out vec4 A;
void main(){vec3 q=(M*vec4(p,1.)).xyz,m=mat3(M)*n;float s=sin(ip.w),k=cos(ip.w);
if(a.w==10.)q=ip.xyz+(R*p.x+U*p.y)*it.w;else{q=vec3(q.x*k-q.y*s,q.x*s+q.y*k,q.z)*it.w+ip.xyz;m=vec3(m.x*k-m.y*s,m.x*s+m.y*k,m.z);}
P=q;N=m;C=a.w==5.||a.w==11.?c*it.rgb:c;T=u;A=a;L=LP*vec4(q+m*.06,1.);gl_Position=VP*vec4(q,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 P,N,C;in vec2 T;in vec4 L;flat in vec4 A;out vec4 o;
uniform vec3 E,S,CP,CF;uniform float ni,br,far,tm;uniform sampler2DShadow sh;uniform int sky;uniform vec3 R,U,F;uniform vec2 rs,tf;uniform sampler2D sat;uniform vec4 SR;uniform float so;uniform sampler2D ph,pa,pb;uniform mat3 RA,RB;uniform vec3 CA,CB;uniform float tb,pf;
vec3 pn(sampler2D t,mat3 R,vec3 q){q=R*q;return textureLod(t,vec2(atan(q.x,q.z)/6.2831853+.5,atan(q.y,length(q.xz))/3.1415927+.5),0.).rgb;}uniform mat3 PR;uniform vec3 PC;uniform vec4 PF;uniform int pk;
vec4 sa(vec2 p,float l){vec2 q=vec2(p.x-SR.x,SR.y-p.y)*SR.zw;vec2 e=min(q,1.-q);return vec4(pow(textureLod(sat,q,l).rgb,vec3(2.2)),so*smoothstep(0.,.03,min(e.x,e.y)));}
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 sk(vec3 d){float z=max(d.z,0.);vec3 day=mix(vec3(.62,.76,.9),vec3(.10,.30,.68),pow(z,.55));float s=max(dot(d,S),0.);day+=vec3(1.,.85,.6)*(pow(s,350.)*6.+pow(s,8.)*.12);
if(d.z>.02){vec2 q=d.xy/(d.z+.12)*1.1+tm*.004;float c=smoothstep(.5,.78,fb(q));day=mix(day,vec3(1.,.98,.95)*(.8+.25*fb(q*2.+3.)),c*.85*smoothstep(.02,.2,d.z));}
vec3 nt=mix(vec3(.10,.075,.14),vec3(.008,.014,.045),pow(z,.45));if(d.z>.05){vec2 q=d.xy/(d.z+.3)*90.;float r=h1(floor(q));nt+=step(.985,r)*smoothstep(.4,.0,length(fract(q)-.5))*.7;}nt+=vec3(.8,.85,1.)*smoothstep(.9994,.9997,dot(d,normalize(vec3(-.4,.7,.42))));return mix(day,nt,ni);}
float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
vec3 tone(vec3 x){x*=mix(.80,1.5,ni);return pow(clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
void main(){
if(sky==2){vec2 q=gl_FragCoord.xy/rs*2.-1.;vec3 d=normalize(F+R*q.x*tf.x+U*q.y*tf.y);float t=16./max(length(d.xy),.02);if(d.z<0.)t=min(t,-E.z/d.z);vec3 X=E+d*t,c=mix(pn(pa,RA,X-CA),pn(pb,RB,X-CB),tb);o=vec4(c*mix(vec3(1.),vec3(.2,.24,.42),ni),pf);return;}
if(sky==1){vec2 q=gl_FragCoord.xy/rs*2.-1.;o=vec4(tone(sk(normalize(F+R*q.x*tf.x+U*q.y*tf.y))),1.);return;}
int m=int(A.w+.5);
if(m==18){vec3 q=PR*(P-PC);vec2 w;float al=1.;
 if(pk==1)w=vec2(atan(q.x,q.z)/6.2831853+.5,atan(q.y,length(q.xz))/3.1415927+.5);
 else{if(q.z<.1)discard;vec2 a=q.xy/q.z;float r2=dot(a,a);a*=1.+r2*(PF.z+r2*PF.w);w=a*PF.xy+.5;vec2 e=min(w,1.-w);al=smoothstep(0.,.05,min(e.x,e.y));if(al<=0.)discard;}
 vec3 c=textureLod(ph,w,0.).rgb*mix(1.,.24,ni);float D=length(E-P);vec3 f=tone(sk(normalize(vec3((P-E).xy,D*.04))));o=vec4(mix(c,f,1.-exp(-pow(D/far,2.4)*3.2)),al);return;}
if(m==19){vec2 q=T*vec2(1.,1.);o=vec4(0.,0.,0.,.62*smoothstep(1.,.45,length(q*q)));return;}
if(m==9){float d=length(T);o=vec4(vec3(1.,.66,.3)*pow(max(0.,1.-d),2.)*.55,1.);return;}
if(m==10){float d=length(T);o=vec4(C*(pow(max(0.,1.-d),3.)),1.);return;}
vec3 n=normalize(N),v=normalize(E-P),b=pow(C,vec3(2.2)),em=vec3(0.);float gs=0.,D=length(E-P),fd=1.-smoothstep(25.,90.,D),ao=1.;
if(m==1||m==6){vec2 q=T*vec2(3.3,3.1);float st=A.z;
 if(m==6){vec4 z=sa(P.xy,2.);b=mix(b,z.rgb*.95,z.a*.85);float r=fract(T.y*3.2),w=abs(fract(T.x*4.)-.5);b*=.72+.45*mix(.5,r,fd)-.35*fd*smoothstep(.36,.5,w);b*=.8+.4*h1(floor(T*vec2(4.,3.2)));}
 else{vec2 bs=st<.5?vec2(.75,.34):vec2(.26,.085);
 if(st<1.5){vec2 k=q/bs;k.x+=.5*mod(floor(k.y),2.);vec2 f=abs(fract(k)-.5);float j=max(smoothstep(.5-.022/bs.x,.5,f.x),smoothstep(.5-.018/bs.y,.5,f.y));b*=mix(1.,.80+.36*h1(floor(k)+A.x),st<.5?1.:fd);b*=1.-j*.42*fd;}
 else b*=.93+.1*fb(q*1.5+A.x);
 b*=.86+.24*fb(q*vec2(.5,.16)+A.x*7.);
 float nf=A.y;
 if(nf>.5){vec2 ce=floor(T),f=fract(T);float r=h1(ce+A.x*13.7),r2=h1(vec2(mod(ce.x,3.)==1.?1.:0.,A.x*31.)),gr=step(ce.y,.5);bool gz=st>2.5;
  vec2 hs=gz?vec2(1.5,1.32):r2<.3?vec2(.95,.72):r2<.7?vec2(.55,.78):vec2(.75,.7);vec2 ctr=vec2(1.65,1.62);bool door=false;
  if(gr>.5&&r<.16&&!gz){hs=vec2(.6,1.12);ctr.y=1.12;door=true;}
  vec2 w=f*vec2(3.3,3.1)-ctr;vec3 t=normalize(cross(vec3(0,0,1),n));float vn=max(dot(v,n),.12);vec2 vt=vec2(dot(v,t),v.z);float e=bx(w,hs);
  if(ce.y<nf&&e<0.){vec2 wi=w-vt/vn*.22;float ei=bx(wi,hs);
   if(ei>0.){b*=.55;ao=.7;}
   else{vec3 fr=st<.5?vec3(.85,.84,.8):h1(vec2(A.x,3.))<.5?vec3(.9):vec3(.16,.17,.19);
    float fm=door?.09:.065;bool bar=ei>-fm||(!door&&abs(wi.x)<.035)||(gz&&abs(wi.y+.5)<.03);
    if(door&&!bar){b=mix(vec3(.16,.07,.03),vec3(.05,.12,.16),step(.5,h1(ce+A.x)));b*=.8+.4*step(.5,fract(wi.x*4.));}
    else if(bar)b=fr*.8;
    else{float sw=!gz&&r>.55?(r-.55)*2.2*hs.y*2.:0.;
     if(hs.y-wi.y<sw){b=vec3(.62,.61,.57)*(.72+.35*fract(wi.y*14.));}
     else{vec3 rf=reflect(-v,n);vec3 rc=rf.z>.04?sk(rf):vec3(.16,.17,.17)*(1.-ni*.9);float fz=.14+.86*pow(1.-max(dot(n,v),0.),4.);vec3 inn=mix(vec3(.03,.035,.045),vec3(.42,.38,.32),step(.62,h1(ce*1.7+A.x))*smoothstep(.1,.35,abs(wi.x)/hs.x)*.8);
      float on=step(.52,h1(ce*3.1+A.x*5.))*ni;em=mix(vec3(1.,.62,.26),vec3(.75,.85,1.),step(.85,r2))*on*(.75+.5*smoothstep(-hs.y,hs.y,wi.y));b=inn*.6;em+=rc*fz*.9;gs=.0;}}}}
  else if(ce.y<nf&&!gz&&!door&&bx(w+vec2(0.,hs.y+.07),vec2(hs.x+.12,.07))<0.){b=vec3(.72,.70,.65);}
  else if(ce.y<nf&&!gz&&bx(w+vec2(0.,hs.y+.24),vec2(hs.x+.12,.12))<0.)b*=.68;}
 float hz=q.y;ao*=mix(.62,1.,smoothstep(0.,1.6,hz));}}
else if(m==17){vec4 z=sa(P.xy,0.);b=mix(b,z.rgb*.72,z.a);b*=.94+.12*mix(.5,ns(P.xy*14.),fd);}
else if(m==2){float f=ns(P.xy*28.)*.5+ns(P.xy*61.)*.5;b*=.82+.36*mix(.5,f,fd)+.22*(fb(P.xy*.35)-.5);b*=1.-.10*smoothstep(.485,.5,ns(P.xy*.6+3.))*smoothstep(.515,.5,ns(P.xy*.6+3.))*fd;gs=.12;}
else if(m==3){float f=fb(P.xy*.11);b=mix(vec3(.20,.19,.10),vec3(.105,.175,.05),smoothstep(.36,.6,f));b*=.65+.7*mix(.5,ns(P.xy*9.),fd)*(.6+.8*ns(P.xy*2.3));vec4 z=sa(P.xy,1.);b=mix(b,z.rgb*.62*(.72+.56*mix(.5,ns(P.xy*7.)*.6+ns(P.xy*19.)*.4,fd)),z.a*.88);}
else if(m==4){vec2 k=P.xy/.45,f=abs(fract(k)-.5);b*=(.86+.22*mix(.5,h1(floor(k)),fd))*(1.-.35*fd*smoothstep(.455,.5,max(f.x,f.y)))*(.9+.2*fb(P.xy*.6));}
else if(m==7){b=mix(vec3(.05,.13,.025),vec3(.13,.23,.05),fb(P.xy*.3));b*=.6+.8*ns(P.xy*11.);}
else if(m==8){n=normalize(vec3((ns(P.xy*1.3+tm*.6)-.5)*.16,(ns(P.xy*1.1-tm*.5)-.5)*.16,1.));b=vec3(.01,.05,.07);float fz=.05+.95*pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(-v,n);r.z=abs(r.z);em=sk(r)*fz;}
else if(m==11){float f=ns(P.xy*7.+P.z*5.)*.6+ns(P.xz*13.+P.y*9.)*.4;b*=(.45+1.05*f)*vec3(.62,.60,.62);n=normalize(n+(vec3(ns(P.xy*9.),ns(P.yz*9.),ns(P.zx*9.))-.5)*1.1);ao=.65+.35*T.y;}
float nl=max(dot(n,S),0.),s=1.;
if(nl>0.||m==11){vec3 q=L.xyz/L.w*.5+.5;if(all(greaterThan(q,vec3(.002)))&&all(lessThan(q,vec3(.998)))){s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)*${SM?'.00095':'.0005'},q.z-.0012));s/=9.;vec2 e=abs(q.xy-.5)*2.;s=mix(s,1.,smoothstep(.85,1.,max(e.x,e.y)));}}
if(m==11)nl=nl*.75+.25*max(dot(-n,S),0.)+.08;
vec3 sun=mix(vec3(2.55,2.2,1.75),vec3(.05,.07,.13),ni),am=mix(mix(vec3(.42,.38,.33),vec3(.50,.60,.76),n.z*.5+.5),vec3(.045,.05,.085),ni);
vec3 li=sun*nl*s+am*ao;
if(ni>0.){vec3 d=P-CP-CF*2.2;float x=dot(d,CF),l=length(d);if(x>0.)li+=vec3(1.,.93,.78)*2.6*smoothstep(.80,.97,x/l)/(1.+l*l*.0035)*max(dot(n,-d/l)+.35,0.)*ni;}
vec3 col=b*li+em,hv=normalize(v+S);
if(gs>0.)col+=sun*s*pow(max(dot(n,hv),0.),40.)*gs*.5;
if(m==5||m==12||m==13){vec3 r=reflect(-v,n);vec3 e=r.z>-.02?sk(normalize(vec3(r.xy,max(r.z,.0)))):mix(vec3(.10,.10,.10),vec3(.01),ni);e=mix(e,vec3(.12,.12,.11)*(1.-ni*.8),smoothstep(.12,-.06,r.z));float fz=pow(1.-max(dot(n,v),0.),5.);
 if(m==5)col=col*.92+e*(.07+.75*fz)+sun*s*(pow(max(dot(n,hv),0.),220.)*2.2+pow(max(dot(n,hv),0.),24.)*.10);
 else if(m==12)col=vec3(.012,.016,.02)+e*(.16+.84*fz)+sun*s*pow(max(dot(n,hv),0.),300.)*2.;else col=b*e*1.1+b*li*.25;}
if(m==14)col=b*(li*.6+.25)+b*(ni*1.6+br*4.);
if(m==15)col=b*(li*.5+.35)+vec3(1.,.95,.8)*ni*3.;
if(m==16)col=b*li*.5+vec3(1.,.75,.42)*ni*4.;
vec3 fg=mix(sk(normalize(vec3((P-E).xy,D*.04))),vec3(.05,.045,.085),ni*.5);col=mix(col,fg,1.-exp(-pow(D/far,2.4)*3.2));
o=vec4(tone(col),1.);}`;
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],I4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function lookm(e,f,up){const z=nrm(f.map(x=>-x)),x=nrm(crs(up,z)),y=crs(z,x);return{m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt3(x,e),-dt3(y,e),-dt3(z,e),1]),x,y}}
class Buf{constructor(n=4096){this.a=new Float32Array(n*15);this.n=0}v(x,y,z,n,c,u,w,s,f,t,m){if((this.n+1)*15>this.a.length){const b=new Float32Array(this.a.length*2);b.set(this.a);this.a=b}this.a.set([x,y,z,n[0],n[1],n[2],c[0],c[1],c[2],u,w,s,f,t,m],this.n++*15)}
 q(a,b,c,d,n,k,uv,x){const p=[a,b,c,a,c,d],i=[0,1,2,0,2,3];for(let j=0;j<6;j++)this.v(...p[j],n,k,uv[i[j]][0],uv[i[j]][1],...x)}
 // oriented box: centre, dir, half length/width, z0..z1
 b(x,y,ux,uy,hl,hw,z0,z1,k,m,x3=[0,0,2]){const P=(s,t,z)=>[x+ux*s*hl-uy*t*hw,y+uy*s*hl+ux*t*hw,z],h=z1-z0,X=[...x3,m],W=(a,b,n,l)=>this.q([...a.slice(0,2),z0],[...b.slice(0,2),z0],[...b.slice(0,2),z1],[...a.slice(0,2),z1],n,k,[[0,0],[l/3.3,0],[l/3.3,h/3.1],[0,h/3.1]],X);
  W(P(1,-1),P(1,1),[ux,uy,0],2*hw);W(P(-1,1),P(-1,-1),[-ux,-uy,0],2*hw);W(P(1,1),P(-1,1),[-uy,ux,0],2*hl);W(P(-1,-1),P(1,-1),[uy,-ux,0],2*hl);
  this.q(P(-1,-1,z1),P(1,-1,z1),P(1,1,z1),P(-1,1,z1),[0,0,1],k,[[0,1],[1,1],[1,1],[0,1]],X);if(z0>.3)this.q(P(-1,1,z0),P(1,1,z0),P(1,-1,z0),P(-1,-1,z0),[0,0,-1],k,[[0,0],[1,0],[1,0],[0,0]],X)}}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function grid(B,f,nu,nv,mat,flip){const P=[],Q=[];for(let i=0;i<=nu;i++){P.push([]);for(let j=0;j<=nv;j++)P[i].push(f(i/nu,j/nv))}
 for(let i=0;i<=nu;i++){Q.push([]);for(let j=0;j<=nv;j++){const a=P[Math.min(nu,i+1)][j],b=P[Math.max(0,i-1)][j],c=P[i][Math.min(nv,j+1)],d=P[i][Math.max(0,j-1)];let n=nrm(crs(a.map((x,k)=>x-b[k]),c.map((x,k)=>x-d[k])));if(flip)n=n.map(x=>-x);Q[i].push(n)}}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const [k,m]=mat((i+.5)/nu,(j+.5)/nv,P[i][j]);for(const [a,b] of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])B.v(...P[i+a][j+b],Q[i+a][j+b],k,0,.8,0,0,0,m)}}
function carMesh(){const B=new Buf(),W=[1,1,1],bl=rgb('#0c0d10'),ch=rgb('#d5d8dc'),sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 // x forward, y left, z up. body
 const X=t=>-2.2+4.42*t,top=x=>.93-.17*sm(.7,2.15,x)-.03*sm(-1.4,-2.2,x),wid=x=>.915-.10*sm(1.3,2.2,Math.abs(x))-.02*sm(.2,1.2,x);
 grid(B,(t,s)=>{const x=X(t),e=Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/2.24,16)),.35),zt=top(x),zb=.24+.05*sm(1.5,2.2,Math.abs(x)),a=s*Math.PI*2,c=Math.cos(a),d=Math.sin(a),sg=v=>Math.sign(v)*Math.pow(Math.abs(v),.38);const zc=(zt+zb)/2,hh=(zt-zb)/2;return[x,sg(c)*wid(x)*(.55+.45*e)*(1-.045*Math.max(0,d)),zc+sg(d)*hh*(.72+.28*e)]},56,40,(t,s,p)=>p[2]<.335?[bl,0]:[W,5],true);
 for(const s of[-1,1]){const f=s>0;const cap=[];} // ends
 for(const s of[-1,1]){const x=s*2.2,z0=.33,z1=top(x)-.06;B.b(x-s*.03,0,1,0,.035,.62,z0,z1,W,5)}
 // cabin
 const cx=t=>-1.62+2.72*t,hz=x=>.90+.53*sm(-1.62,-.72,x)*(1-sm(.12,1.10,x)),hb=x=>.80-.05*sm(.3,1.1,x);
 grid(B,(t,s)=>{const x=cx(t),h=hz(x),a=Math.PI*s,c=Math.cos(a),d=Math.sin(a),k=(h-.86),y=Math.sign(c)*Math.pow(Math.abs(c),.33)*(hb(x)-.20*Math.pow(d,.8)*Math.min(1,k/.5));return[x,y,.86+Math.pow(d,.5)*k]},52,40,(t,s,p)=>{const x=p[0],sd=Math.abs(s-.5)>.34,rf=x>-.78&&x<.16;if(sd){if(x<-1.25||x>.78)return[W,5];if(Math.abs(x+.38)<.05||Math.abs(x+1.2)<.06)return[bl,0];return[bl,12]}if(rf)return[W,5];if(Math.abs(s-.5)>.30)return[W,5];return[bl,12]},true);
 // wheel arches
 for(const x of[-1.33,1.36])for(const s of[-1,1]){const y=s*(wid(x)-.014),n=26;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,g=(q,r)=>[x+Math.cos(q)*r,y,Math.max(.2,.35+Math.sin(q)*r)],N=[0,s,0];const t=[g(a,.43),g(b,.43),[x,y,.35]];if(s<0)t.reverse();for(const p of t)B.v(...p,N,bl,0,0,0,0,0,0);
   if(Math.sin(a)>-.3){const p=[g(a,.43),g(b,.43),g(b,.475),g(a,.475)].map(q=>[q[0],q[1]+s*.012,q[2]]);B.q(...p,N,W,[[0,0],[0,0],[0,0],[0,0]],[0,0,0,5])}}}
 const bx=(x,y,z,l,w,h,k,m)=>B.b(x,y,1,0,l/2,w/2,z-h/2,z+h/2,k,m);
 for(const s of[-1,1]){bx(-2.225,s*.47,.76,.05,.34,.10,rgb('#b3120c'),14);bx(2.13,s*.62,.665,.16,.36,.11,rgb('#f4f6fa'),15);bx(.66,s*.99,.965,.13,.20,.12,W,5);bx(.60,s*.99,.965,.02,.17,.09,ch,13);bx(-.55,s*.915,.76,.17,.03,.026,ch,13);bx(-2.225,s*.46,.32,.10,.14,.075,ch,13);bx(0,s*.895,.27,2.0,.05,.09,bl,0);bx(2.2,s*.62,.42,.06,.24,.09,bl,0)}
 bx(-2.235,0,.76,.03,.62,.03,rgb('#7a0d08'),14);bx(-2.24,0,.575,.03,.54,.125,rgb('#f2d13c'),0);for(let i=0;i<7;i++)if(i!==2&&i!==5)bx(-2.258,-.18+i*.06,.575,.01,.03,.065,bl,0);bx(-2.20,0,.37,.10,1.26,.12,bl,0);bx(2.215,0,.52,.05,.9,.15,bl,0);bx(2.23,0,.40,.04,1.1,.05,ch,13);bx(-1.93,0,.985,.24,1.36,.028,W,5);for(const s of[-1,1])bx(-1.93,s*.5,.95,.12,.04,.07,bl,0);bx(-.62,0,1.45,.16,.03,.07,bl,0);
 return B}
function wheelMesh(){const B=new Buf(1024),n=28,ty=rgb('#17181b'),ri=rgb('#c9cdd3'),dk=rgb('#25272c');for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,g=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r];
  const pr=[[.235,.125],[.30,.125],[.335,.085],[.335,-.085],[.30,-.125],[.235,-.125]];for(let j=0;j<5;j++){const [r,y]=pr[j],[s,z]=pr[j+1],e=nrm([-(z-y),0,s-r]);const N=q=>nrm([Math.cos(q)*(y-z),(s-r),Math.sin(q)*(y-z)]);const v=[g(a,r,y),g(b,r,y),g(b,s,z),g(a,s,z)],nn=[N(a),N(b),N(b),N(a)];for(const k of[0,1,2,0,2,3])B.v(...v[k],nn[k],ty,0,0,0,0,0,0)}
  for(const s of[-1,1]){const sp=(i%5.6)<2.7,y=s*(sp?.10:.05);const t=[g(a,.235,y),g(b,.235,y),[0,s*.105,0]];for(const p of t)B.v(...p,[0,s,0],sp?ri:dk,0,0,0,0,0,sp?13:0);const l=[g(a,.24,s*.125),g(b,.24,s*.125),g(b,.215,s*.10),g(a,.215,s*.10)];B.q(...l,[0,s,0],ri,[[0,0],[0,0],[0,0],[0,0]],[0,0,0,13])}}return B}
function blob(B,x,y,z,r,rz,k,sd){const f=(t,s)=>{const a=t*6.2832,b=(s-.5)*Math.PI,q=1+.16*Math.sin(a*3+sd)*Math.cos(b*4+sd*2)+.10*Math.sin(a*5+b*6+sd*3);return[x+Math.cos(a)*Math.cos(b)*r*q,y+Math.sin(a)*Math.cos(b)*r*q,z+Math.sin(b)*rz*q]};const st=B.n;grid(B,f,SM?8:11,SM?6:8,()=>[k,11]);for(let i=st;i<B.n;i++)B.a[i*15+10]=Math.max(0,Math.min(1,(B.a[i*15+2]-z)/rz*.5+.5))}
function trunk(B,x,y,x2,y2,z0,z1,r0,r1,k){for(let i=0;i<7;i++){const a=i/7*6.2832,b=(i+1)/7*6.2832,g=(q,r,X,Y,z)=>[X+Math.cos(q)*r,Y+Math.sin(q)*r,z];B.q(g(a,r0,x,y,z0),g(b,r0,x,y,z0),g(b,r1,x2,y2,z1),g(a,r1,x2,y2,z1),[Math.cos(a),Math.sin(a),.1],k,[[0,.5],[0,.5],[0,.5],[0,.5]],[0,0,0,0])}}
function treeMeshes(){const br=rgb('#5b4433'),g=rgb('#4f7a35');const A=new Buf();trunk(A,0,0,.1,.05,0,2.6,.17,.11,br);trunk(A,.1,.05,.8,.3,2.3,3.4,.09,.05,br);trunk(A,.1,.05,-.6,-.4,2.4,3.5,.09,.05,br);for(const [x,y,z,r,s] of[[0,0,4.4,1.5,1],[.95,.35,3.8,1.1,2],[-.85,-.5,3.9,1.15,3],[.1,-.95,3.7,1,4],[-.2,.95,4.1,1.05,5]])blob(A,x,y,z,r,r*.85,g,s);
 const C=new Buf();trunk(C,0,0,0,0,0,1,.13,.1,br);blob(C,0,0,3.6,.72,3.1,rgb('#38592f'),2);
 const P=new Buf();trunk(P,0,0,.25,.1,0,6.2,.2,.13,rgb('#7d6a52'));for(let i=0;i<14;i++){const a=i/14*6.2832+(i%2)*.2,l=2.5-(i%3)*.25,up=.55-(i%2)*.45;for(let j=0;j<5;j++){const p=t=>[.25+Math.cos(a)*l*t,.1+Math.sin(a)*l*t,6.2+up*Math.sin(t*2.2)*1.3-t*t*1.5],w=t=>.34*Math.sin(Math.min(1,t*1.15+.12)*Math.PI),t0=j/5,t1=(j+1)/5,a0=p(t0),a1=p(t1),s=[-Math.sin(a),Math.cos(a)];const q=(o,W,d)=>[o[0]+s[0]*W,o[1]+s[1]*W,o[2]-d];for(const e of[-1,1])P.q(a0,a1,q(a1,e*w(t1),w(t1)*.45),q(a0,e*w(t0),w(t0)*.45),[s[0]*e*.3,s[1]*e*.3,.95],rgb('#557d33'),[[0,.9],[0,.9],[0,.6],[0,.6]],[0,0,0,11])}}
 const L=new Buf();const m=rgb('#3a3f47');trunk(L,0,0,0,0,0,.7,.11,.09,m);trunk(L,0,0,0,0,.7,6.2,.065,.045,m);L.b(.65,0,1,0,.68,.035,6.15,6.23,m,0);L.b(1.35,0,1,0,.32,.12,6.12,6.24,m,0);L.b(1.35,0,1,0,.27,.09,6.08,6.13,rgb('#f3ead2'),16);return[A,C,P,L]}
