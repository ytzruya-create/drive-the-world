window.SHADERS=SM=>{const VS=`#version 300 es
precision highp float;
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec2 u;layout(location=4)in vec4 a;layout(location=5)in vec4 ip;layout(location=6)in vec4 it;
uniform mat4 VP,M,LP;uniform vec3 R,U;out vec3 P,N,C;out vec2 T;out vec4 L;flat out vec4 A;
void main(){vec3 q=(M*vec4(p,1.)).xyz,m=mat3(M)*n;float s=sin(ip.w),k=cos(ip.w);
if(a.w==10.)q=ip.xyz+(R*p.x+U*p.y)*it.w;else{q=vec3(q.x*k-q.y*s,q.x*s+q.y*k,q.z)*it.w+ip.xyz;m=vec3(m.x*k-m.y*s,m.x*s+m.y*k,m.z);}
P=q;N=m;C=a.w==5.||a.w==11.?c*it.rgb:c;T=u;A=a;L=LP*vec4(q+m*.06,1.);gl_Position=VP*vec4(q,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 P,N,C;in vec2 T;in vec4 L;flat in vec4 A;out vec4 o;
uniform vec3 E,S,CP,CF;uniform float ni,br,far,tm;uniform sampler2DShadow sh;uniform int sky;uniform vec3 R,U,F;uniform vec2 rs,tf;uniform sampler2D sat;uniform vec4 SR;uniform float so;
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
if(sky==1){vec2 q=gl_FragCoord.xy/rs*2.-1.;o=vec4(tone(sk(normalize(F+R*q.x*tf.x+U*q.y*tf.y))),1.);return;}
int m=int(A.w+.5);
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
return[VS,FS]};
