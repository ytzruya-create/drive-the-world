// ---------- 3D engine ----------
const cv=$('gl');let gl=null,EN=null;
const VS=`#version 300 es
precision highp float;
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec2 u;layout(location=4)in vec4 a;layout(location=5)in vec4 ip;layout(location=6)in vec4 it;
uniform mat4 VP,M,LP;uniform vec3 R,U;uniform highp float tm,ho;uniform highp sampler2D hm;out float Z0;out vec3 P,N,C;out vec2 T;out vec4 L;flat out vec4 A;
float hgt(vec2 p){vec2 g=clamp(p/12.+128.,0.,254.99);ivec2 i=ivec2(g);vec2 f=g-vec2(i);return mix(mix(texelFetch(hm,i,0).r,texelFetch(hm,i+ivec2(1,0),0).r,f.x),mix(texelFetch(hm,i+ivec2(0,1),0).r,texelFetch(hm,i+ivec2(1,1),0).r,f.x),f.y);}
void main(){vec3 p_=p;if(a.w==30.&&a.x!=0.){float k=sin(tm*6.4+it.r*47.+it.g*31.+it.w*20.)*a.x*.52,d=p.z-a.z;p_.x+=-sin(k)*d;p_.z=a.z+cos(k)*d;}vec3 q=(M*vec4(p_,1.)).xyz,m=mat3(M)*n;float s=sin(ip.w),k=cos(ip.w);
if(a.w==10.||a.w==29.){m=vec3(ip.w);q=ip.xyz+(R*p.x+U*p.y)*it.w;}else{q=vec3(q.x*k-q.y*s,q.x*s+q.y*k,q.z)*it.w+ip.xyz;m=vec3(m.x*k-m.y*s,m.x*s+m.y*k,m.z);}
Z0=q.z;if(ho>.5){vec2 b=a.w==10.||a.w==29.?ip.xy:q.xy;q.z+=hgt(b);if(a.w==2.||a.w==3.||a.w==4.){float e=3.;m=normalize(vec3(hgt(b-vec2(e,0))-hgt(b+vec2(e,0)),hgt(b-vec2(0,e))-hgt(b+vec2(0,e)),2.*e));}}P=q;N=m;C=a.w==5.||a.w==11.||a.w==10.||a.w==24.||a.w==26.||a.w==29.||a.w==30.&&a.y>.5?c*it.rgb:c;T=u;A=a;L=LP*vec4(q+m*.06,1.);gl_Position=VP*vec4(q,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 P,N,C;in float Z0;in vec2 T;in vec4 L;flat in vec4 A;out vec4 o;
uniform vec3 E,S,CP,CF;uniform float ni,br,far,tm;uniform sampler2DShadow sh;uniform int sky;uniform vec3 R,U,F;uniform vec2 rs,tf;uniform sampler2D sat;uniform vec4 SR;uniform float so;uniform sampler2D ph,pa,pb,rf,at;uniform float wt,rfo,gh,hk,wr;uniform sampler2D hd,hd2,mk;uniform vec3 SD;uniform float sf,hr,cs;uniform vec4 lp[8],lc[8];uniform int ln_;uniform highp sampler2DArray pl;uniform highp sampler2DArray dt;float skL=0.;vec3 hdr(vec3 d){float e=asin(clamp(d.z,0.,1.))/1.5707963;vec2 q=vec2(atan(-d.y,d.x)/6.2831853+.662+hr,1.-e);vec3 a=gh<.999?pow(textureLod(hd,q,skL).rgb,vec3(2.2)):vec3(0.),b=gh>.001?pow(textureLod(hd2,q,skL).rgb,vec3(2.2)):vec3(0.);return mix(a,b,gh)*1.35;}uniform mat3 RA,RB;uniform vec3 CA,CB;uniform float tb,pf;
vec3 pn(sampler2D t,mat3 R,vec3 q){q=R*q;return textureLod(t,vec2(atan(q.x,q.z)/6.2831853+.5,atan(q.y,length(q.xz))/3.1415927+.5),0.).rgb;}uniform mat3 PR;uniform vec3 PC;uniform vec4 PF;uniform int pk;
vec4 sa(vec2 p,float l){vec2 q=vec2(p.x-SR.x,SR.y-p.y)*SR.zw;vec2 e=min(q,1.-q);return vec4(pow(textureLod(sat,q,l).rgb,vec3(2.2)),so*smoothstep(0.,.03,min(e.x,e.y)));}
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 sk(vec3 d){float z=max(d.z,0.);vec3 pc=vec3(0.);bool hp=hk>.5&&wt<.5&&ni<.999;if(hp){vec3 c=hdr(d);float s=max(dot(d,SD),0.);c+=mix(vec3(1.,.93,.8),vec3(1.,.72,.36),gh)*(pow(s,1400.)*7.+pow(s,90.)*.35+pow(s,9.)*.10);float e=d.z/max(length(d.xy),.001);if(e<.12&&skL<2.){vec2 q=normalize(d.xy);float a=.014+.040*ns(q*2.3+7.)+.010*ns(q*9.),b=.004+.028*ns(q*3.7+31.)+.008*ns(q*17.);vec3 h=c;c=mix(c,mix(h,vec3(.20,.25,.27),.30),smoothstep(a+.0012,a-.0012,e));c=mix(c,mix(h,vec3(.15,.18,.13),.48),smoothstep(b+.0012,b-.0012,e));}if(ni<.001)return c;pc=c*mix(vec3(1.),vec3(.26,.27,.40),smoothstep(0.,.8,ni));}vec3 day=mix(vec3(.62,.76,.9),vec3(.10,.30,.68),pow(z,.55));float s=max(dot(d,SD),0.);day+=vec3(1.,.85,.6)*(pow(s,350.)*6.+pow(s,8.)*.12);
if(d.z>.02){vec2 q=d.xy/(d.z+.12)*1.1+tm*.004;float c=smoothstep(.5,.78,fb(q));day=mix(day,vec3(1.,.98,.95)*(.8+.25*fb(q*2.+3.)),c*.85*smoothstep(.02,.2,d.z));}
vec3 nt=mix(vec3(.10,.075,.14),vec3(.008,.014,.045),pow(z,.45));if(d.z>.05){vec2 q=d.xy/(d.z+.3)*90.;float r=h1(floor(q));if(sky==1)nt+=step(.985,r)*smoothstep(.4,.0,length(fract(q)-.5))*.7;}nt+=vec3(.8,.85,1.)*smoothstep(.9994,.9997,dot(d,normalize(vec3(-.4,.7,.42))));
day=mix(day,mix(vec3(1.10,.52,.24),vec3(.17,.25,.56),pow(z,.40))+vec3(1.,.55,.22)*pow(s,6.)*.35+vec3(1.,.8,.5)*pow(s,500.)*5.+(day-mix(vec3(.62,.76,.9),vec3(.10,.30,.68),pow(z,.55)))*vec3(1.05,.55,.38)*.55,gh);
vec2 cq=d.xy/(z+.22)*.8;float cl=wt>0.?fb(cq+tm*.012):0.;vec3 ov=mix(vec3(.56,.62,.68),vec3(.27,.32,.39),pow(z,.5))*(.62+.75*cl);day=mix(day,ov,wt);nt=mix(nt,mix(vec3(.10,.085,.11),vec3(.022,.025,.045),pow(z,.4))*(.6+.8*cl),wt);{float e=d.z/max(length(d.xy),.001);if(e<.12){vec2 q=normalize(d.xy);float a=.018+.052*ns(q*2.3+7.)+.012*ns(q*9.),b_=.006+.036*ns(q*3.7+31.)+.010*ns(q*17.);vec3 hz=day,hn=nt;day=mix(day,mix(hz,vec3(.20,.25,.27),.36),smoothstep(a+.0012,a-.0012,e));day=mix(day,mix(hz,vec3(.15,.18,.13),.55),smoothstep(b_+.0012,b_-.0012,e));nt=mix(nt,hn*.55,smoothstep(a+.0012,a-.0012,e));nt=mix(nt,hn*.32,smoothstep(b_+.0012,b_-.0012,e));}}
return mix(hp?pc:day,nt,ni);}
vec3 dPx,dPy;vec3 bmp(vec3 n,float h){float a=dFdx(h),b=dFdy(h);vec3 r1=cross(dPy,n),r2=cross(n,dPx);float d=dot(dPx,r1);return normalize(max(abs(d),1e-7)*n-sign(d)*(a*r1+b*r2));}
vec2 rip(vec2 p){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(i==0?2.6:3.7)+float(i)*5.3,c=floor(q),f=fract(q)-.5;float t=fract(tm*1.25+h1(c+float(i)*9.)*7.);f-=(vec2(h1(c+3.),h1(c+8.))-.5)*.45;float d=length(f),w=t*.42;o+=f/max(d,.02)*sin((d-w)*55.)*smoothstep(.09,.0,abs(d-w))*(1.-t);}return o;}
float bx(vec2 p,vec2 b);float wd(vec2 w,vec2 h,float y){return y==1.&&w.y>h.y-h.x?length(vec2(w.x,w.y-h.y+h.x))-h.x:bx(w,h);}
float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
vec3 tone(vec3 x){x*=mix(.80,1.5,ni);return pow(clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
void main(){
dPx=dFdx(P);dPy=dFdy(P);
if(sky==2){vec2 q=gl_FragCoord.xy/rs*2.-1.;vec3 d=normalize(F+R*q.x*tf.x+U*q.y*tf.y);float t=16./max(length(d.xy),.02);if(d.z<0.)t=min(t,-E.z/d.z);vec3 X=E+d*t,c=mix(pn(pa,RA,X-CA),pn(pb,RB,X-CB),tb);o=vec4(c*mix(vec3(1.),vec3(.2,.24,.42),ni),pf);return;}
if(sky==1){vec2 q=gl_FragCoord.xy/rs*2.-1.;o=vec4(tone(sk(normalize(F+R*q.x*tf.x+U*q.y*tf.y))),1.);return;}
int m=int(A.w+.5);
if(m==18){vec3 q=PR*(P-PC);vec2 w;float al=1.;
 if(pk==1)w=vec2(atan(q.x,q.z)/6.2831853+.5,atan(q.y,length(q.xz))/3.1415927+.5);
 else{if(q.z<.1)discard;vec2 a=q.xy/q.z;float r2=dot(a,a);a*=1.+r2*(PF.z+r2*PF.w);w=a*PF.xy+.5;vec2 e=min(w,1.-w);al=smoothstep(0.,.05,min(e.x,e.y));if(al<=0.)discard;}
 vec3 c=textureLod(ph,w,0.).rgb*mix(1.,.24,ni);float D=length(E-P);vec3 f=tone(sk(normalize(vec3((P-E).xy,D*.04))));o=vec4(mix(c,f,1.-exp(-pow(D/far,2.4)*3.2)),al);return;}
if(m==19){vec2 q=T*vec2(1.,1.);o=vec4(0.,0.,0.,.62*smoothstep(1.,.45,length(q*q)));return;}
if(m==9){float d=length(T);o=vec4(vec3(1.,.66,.3)*pow(max(0.,1.-d),2.)*.55*smoothstep(.35,.8,ni),1.);return;}
if(m==10){float d=length(T);o=vec4(C*(pow(max(0.,1.-d),3.)),1.);return;}
if(m==29){float d=length(T),k=ns(T*2.3+P.xy*.8);float a=N.x*smoothstep(1.,.15,d+(k-.5)*.7);vec3 l=mix(mix(vec3(1.05,1.,.92),vec3(1.15,.80,.52),gh),vec3(.12,.12,.17),ni);o=vec4(tone(C*l),clamp(a,0.,1.));return;}
if(m==22){float D=length(E-P),k=fract(T.x/.14);bool rail=abs(T.y-.12)<.03||abs(T.y-1.72)<.03,post=fract(T.x/2.5)<.03;if(!rail&&!post&&(D<45.?k>.2:h1(gl_FragCoord.xy)>.25))discard;}
if((m==5||m==0)&&A.x>.5&&A.z<-.5&&A.z>-1.5){if(min(length(T-vec2(1.36,.335)),length(T-vec2(-1.33,.335)))<.392)discard;}
float al_=1.;if(m==24){vec2 g=T*5.,c=floor(g),f=fract(g)-.5;float a=h1(c+A.x*17.)*6.283,k=cos(a),z=sin(a);f=vec2(f.x*k-f.y*z,f.x*z+f.y*k)+(h1(c+A.x)-.5)*.12;float w=.62-length(f*vec2(1.05,1.9+.5*sin(f.x*3.)));vec2 e=abs(T-.5);w=min(w,(.5-length(e))*2.2);float fw=max(fwidth(w),.0001);al_=clamp(w/fw+.5,0.,1.);al_*=smoothstep(2.2,5.5,length(E-P)-h1(gl_FragCoord.xy)*1.2);if(al_<.15)discard;}
vec3 C_=C;bool dr=m==3;if(dr){vec2 q=vec2(P.x,-P.y)/800.+.5;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec3 k=texture(mk,q).rgb;if(k.b>.5){m=8;dr=false;}else if(k.g>.5){m=4;C_=vec3(.66,.635,.58);}else if(k.r>.5)m=7;}}
if(m==28)m=5;if(m==26){float x=T.x,g=T.y;m=5;float se=.012;if(A.x>.5){bool w=g>.075&&g<.515&&x>-1.34+g*.30&&x<.83-g*.16;bool o_=g>.045&&g<.545&&x>-1.40+g*.30&&x<.88-g*.16;if(o_){m=0;C_=vec3(.025);}if(w&&abs(x+.44)>.038){m=12;}}else if(g>.68){bool fr=x>.20,re=x<-.95;m=12;if(abs(x-.20)<.018||abs(x+.95)<.018||g<.70){m=0;C_=vec3(.03);}}}
vec3 n=normalize(N),v=normalize(E-P),b=pow(C_,vec3(2.2)),em=vec3(0.);float hh=0.,wn=0.,gs=0.,D=length(E-P),fd=1.-smoothstep(25.,90.,D),ao=1.;if(m!=24&&m!=11&&dot(n,v)<0.)n=-n;
if(m==1||m==6){vec2 q=T*vec2(3.3,3.1);float wy=floor(A.z*.1+.01),st=A.z-wy*10.;if(st>6.5){st=q.y<3.1?0.:2.;if(st<.5)b=vec3(.60,.50,.34);}
 if(m==6){vec4 z=sa(P.xy,2.);b=mix(b,z.rgb*.95,z.a*.85);float r=fract(T.y*3.2),w=abs(fract(T.x*4.)-.5);b*=.72+.45*mix(.5,r,fd)-.35*fd*smoothstep(.36,.5,w);b*=.8+.4*h1(floor(T*vec2(4.,3.2)));hh=(sin(fract(T.x*4.)*3.1416)*.035+r*.03)*fd;}
 else{vec2 bs=st<.5?vec2(.75,.34):st>4.5?vec2(.95,.475):vec2(.26,.085);
 if(st<1.5||st==5.){float big=st<.5||st>4.5?1.:fd;if(D<24.){vec3 tg=normalize(cross(vec3(0,0,1),n));vec2 of=vec2(dot(v,tg),v.z)/max(dot(v,n),.25)*(st<.5?.036:.014)*(1.-smoothstep(13.,24.,D));for(int i=0;i<4;i++){vec2 a=q/bs;a.x+=.5*mod(floor(a.y),2.);vec2 e=abs(fract(a)-.5);float j=max(smoothstep(.5-.055/bs.x,.5-.014/bs.x,e.x),smoothstep(.5-.05/bs.y,.5-.014/bs.y,e.y));if(j<float(i)*.25+.01)break;q-=of*.25;}}vec2 k=q/bs;k.x+=.5*mod(floor(k.y),2.);vec2 f=abs(fract(k)-.5);float j=max(smoothstep(.5-.022/bs.x,.5,f.x),smoothstep(.5-.018/bs.y,.5,f.y));b*=mix(1.,(st>4.5?.90:.80)+(st>4.5?.17:.36)*h1(floor(k)+A.x),big);b*=1.-j*(st>4.5?.24:.42)*fd;hh=((1.-j)*(st<.5?.011:.005)+fb(q*11.)*(st<.5?.012:.0015))*fd;}
 else if(st==6.){vec2 k=q/vec2(1.24,.62),f=abs(fract(k)-.5);float j=max(smoothstep(.485,.5,f.x),smoothstep(.47,.5,f.y));b*=(.80+.25*h1(floor(k)+A.x)*.6+.25*fb(q*3.))*(1.-.3*j*fd);b*=1.-.22*smoothstep(.45,.8,ns(vec2(q.x*1.7,q.y*.12)+A.x*5.));hh=(1.-j)*.004*fd;}
 else{b*=.93+.1*fb(q*1.5+A.x);hh=ns(q*42.)*.0022*fd;}
 b*=.86+.24*fb(q*vec2(.5,.16)+A.x*7.);
 float nf=A.y;
 if(nf>.5){vec2 ce=floor(T),f=fract(T);float r=h1(ce+A.x*13.7),r2=h1(vec2(mod(ce.x,3.)==1.?1.:0.,A.x*31.)),gr=step(ce.y,.5);bool gz=st>2.5&&st<3.5,sc=st>3.5&&st<4.5;
  vec2 hs=gz?vec2(1.5,1.32):r2<.3?vec2(.95,.72):r2<.7?vec2(.55,.78):vec2(.75,.7);if(sc)hs=vec2(1.42,.80);vec2 ctr=vec2(1.65,sc?1.78:1.62);if(wy==1.){hs=vec2(.50,.92);ctr.y=1.60;}else if(wy==2.){hs=vec2(1.34,.66);}else if(wy==3.){hs=vec2(.92,1.12);ctr.y=1.24;}else if(wy==4.)hs=vec2(.50,.70);else if(wy==5.){hs=vec2(.62,1.36);ctr.y=1.55;}bool door=false;
  if(gr>.5&&r<.16&&!gz&&!sc){hs=vec2(.6,1.12);ctr.y=1.12;door=true;}
  vec2 w=f*vec2(3.3,3.1)-ctr;vec3 t=normalize(cross(vec3(0,0,1),n));float vn=max(dot(v,n),.12);vec2 vt=vec2(dot(v,t),v.z);float e=wd(w,hs,wy);
  if(ce.y<nf&&e<0.){wn=1.;vec2 wi=w-vt/vn*.22;float ei=wd(wi,hs,wy);
   if(ei>0.){b*=.55;ao=.7;}
   else{vec3 fr=wy==2.||wy==3.||wy==5.?vec3(.09,.095,.105):wy==1.?pow(vec3(.20,.36,.40),vec3(1.2)):st<.5?vec3(.85,.84,.8):h1(vec2(A.x,3.))<.5?vec3(.9):vec3(.16,.17,.19);
    float fm=door?.09:.065;bool bar=ei>-fm||(!door&&abs(wi.x)<.035)||(sc&&(abs(abs(wi.x)-.71)<.03||abs(wi.y-.28)<.025))||(gz&&abs(wi.y+.5)<.03)||(wy==2.&&abs(abs(wi.x)-.67)<.03)||(wy==1.&&abs(wi.y-.25)<.02)||(wy==5.&&abs(wi.y+.62)<.03);
    if(door&&!bar){b=mix(vec3(.16,.07,.03),vec3(.05,.12,.16),step(.5,h1(ce+A.x)));b*=.8+.4*step(.5,fract(wi.x*4.));}
    else if(bar)b=fr*.8;
    else{float sw=!gz&&wy!=1.&&wy!=5.&&r>.55?(r-.55)*2.2*hs.y*2.:0.;
     if(hs.y-wi.y<sw){b=vec3(.62,.61,.57)*(.72+.35*fract(wi.y*14.));}
     else{vec3 rf=reflect(-v,normalize(n+(vec3(h1(ce+A.x),h1(ce+A.x+4.),h1(ce+A.x+8.))-.5)*.035+(ns(P.xy*1.7+P.z)-.5)*.02));vec3 rc=rf.z>.04?sk(rf):vec3(.16,.17,.17)*(1.-ni*.9);float fz=.24+.76*pow(1.-max(dot(n,v),0.),4.);vec3 inn=mix(vec3(.03,.035,.045),vec3(.42,.38,.32),step(.62,h1(ce*1.7+A.x))*smoothstep(.1,.35,abs(wi.x)/hs.x)*.8);
      float hw=h1(ce*3.1+A.x*5.),on=step(.52,hw)*smoothstep(hw-.35,hw-.12,ni);em=mix(vec3(1.,.62,.26),vec3(.75,.85,1.),step(.85,r2))*on*(.75+.5*smoothstep(-hs.y,hs.y,wi.y));b=inn*.6;em+=rc*fz*.9;gs=.0;}}}}
  else if(ce.y<nf&&!gz&&!door&&wy!=2.&&wy!=3.&&wy!=5.&&bx(w+vec2(0.,hs.y+.07),vec2(hs.x+.12,.07))<0.){b=vec3(.72,.70,.65);}
  else if(ce.y<nf&&!gz&&bx(w+vec2(0.,hs.y+.24),vec2(hs.x+.12,.12))<0.)b*=.68;
if(wy==4.&&!door&&ce.y<nf&&wn<.5&&abs(w.y)<hs.y+.03&&abs(abs(w.x)-hs.x-.27)<.23){vec3 sc_=h1(vec2(A.x,8.))<.4?vec3(.10,.24,.20):h1(vec2(A.x,8.))<.7?vec3(.12,.22,.36):vec3(.28,.15,.08);b=sc_*(.6+.5*step(.3,fract(w.y*13.)));hh=0.;wn=1.;}
float fy=T.y<nf?fract(T.y)*3.1:9.;if(wn<.5&&!gz){
 if(sc&&ce.y<nf&&abs(w.x)<1.46&&w.y<-hs.y-.09&&w.y>-hs.y-.80){float k=h1(vec2(ce.x*.37+A.x,ce.y+2.));b=pow(k<.25?vec3(.16,.42,.70):k<.5?vec3(.95,.72,.20):k<.75?vec3(.88,.43,.22):vec3(.25,.60,.55),vec3(2.2))*.9;hh=0.;}
 if(fy<.17&&ce.y>0.&&(st<.5||sc)){b=mix(b,vec3(.70,.66,.58),.6);hh+=.03;}else if(fy>2.95&&fy<3.1&&(st<.5||sc))b*=.62;
 if(q.y<.55){b*=.70;hh+=.02;}}}
 float hz=q.y;ao*=mix(.62,1.,smoothstep(0.,1.6,hz));}}
else if(m==31){b=pow(texture(pl,vec3(T,A.y)).rgb,vec3(2.2))*1.15;}
else if(m==17){vec4 z=sa(P.xy,0.);b=mix(b,z.rgb*.72,z.a);b*=.94+.12*mix(.5,ns(P.xy*14.),fd);}
else if(m==2){b*=1.+.26*(fb(P.xy*.35)-.5);b*=1.-.10*smoothstep(.485,.5,ns(P.xy*.6+3.))*smoothstep(.515,.5,ns(P.xy*.6+3.))*fd;gs=.12;if(A.x>1.){float x=abs(T.x),q=abs(x-A.x*.5),w=.55+.45*fb(vec2(T.x*.7+A.y*40.,T.y*.12));b*=1.+w*(.16*exp(-pow((q-.80)/.27,2.))-.17*exp(-pow(q/.34,2.)));float e=A.x-x;b=mix(b,vec3(.155,.135,.105),.42*smoothstep(.75,.05,e)*(.35+.9*ns(P.xy*1.7))*fd);vec2 k=vec2(T.y/8.+A.y*9.,step(0.,T.x)),i=floor(k);float r=h1(i+A.y*17.);if(r>.74){vec2 f=vec2((fract(k.x)-.5)*8.,q-.1);float s_=bx(f,vec2(1.+2.2*fract(r*31.),.55+.5*fract(r*57.)));b*=mix(1.,.80,smoothstep(.03,-.03,s_));b*=1.-.42*smoothstep(.05,.0,abs(s_))*fd;}}}
else if(m==3){vec4 z=sa(P.xy,4.);float gr=mix(smoothstep(.42,.62,fb(P.xy*.05)),smoothstep(-.004,.035,z.g-z.r*.90),z.a),f=fb(P.xy*.35),d=mix(.5,ns(P.xy*11.)*.5+ns(P.xy*27.)*.5,fd);vec3 ea=mix(vec3(.20,.165,.095),vec3(.29,.25,.155),f),gs_=mix(vec3(.075,.115,.032),vec3(.15,.185,.055),f);float k=smoothstep(.02,.95,gr*.42+f*.75+(d-.5)*.55+.06);b=mix(ea,gs_,k)*(.55+.9*d);hh=(d*.03)*fd;}
else if(m==4){vec2 k=P.xy/.45,f=abs(fract(k)-.5);b*=(.86+.22*mix(.5,h1(floor(k)),fd))*(1.-.35*fd*smoothstep(.455,.5,max(f.x,f.y)))*(.9+.2*fb(P.xy*.6));}
else if(m==7){b=mix(vec3(.05,.13,.025),vec3(.13,.23,.05),fb(P.xy*.3));b*=.6+.8*ns(P.xy*11.);}
else if(m==8){float wf=1.-smoothstep(30.,220.,D);vec2 q=P.xy;vec2 g=(vec2(ns(q*vec2(.9,1.3)+tm*vec2(.5,.3)),ns(q*vec2(1.2,.8)+5.-tm*vec2(.4,.5)))-.5)*.16+(vec2(ns(q*3.1+tm*.9),ns(q*3.4+9.-tm*.8))-.5)*.12*wf;n=normalize(vec3(g*(.35+.65*wf),1.));b=mix(vec3(.012,.075,.085),vec3(.02,.12,.12),fb(q*.03));float fz=.04+.96*pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(-v,n);r.z=abs(r.z)+.01;skL=1.;em=wr>.5?vec3(0.):sk(r)*fz;skL=0.;gs=2.5;}
else if(m==11){float f=ns(P.xy*7.+P.z*5.)*.6+ns(P.xz*13.+P.y*9.)*.4;f=mix(f,ns(P.xy*31.+P.z*27.)*.55+ns(P.yz*43.+P.x*21.)*.45,.55*fd);b*=(.20+1.45*f)*vec3(.62,.60,.62);n=normalize(n+(vec3(ns(P.xy*9.),ns(P.yz*9.),ns(P.zx*9.))-.5)*1.1);ao=.65+.35*T.y;}
else if(m==24){vec2 c=floor(T*5.);b*=(.55+.75*h1(c+A.x*9.))*mix(vec3(.86,.82,.95),vec3(1.05,.95,.62),step(.88,h1(c+A.x*3.)));ao=A.y;}
else if(m==20){b=pow(texture(at,T).rgb,vec3(2.2));em=b*(ni*.42+wt*.12);}
else if(m==21){float R0=length(T),an=atan(T.y,T.x),k=(fract(an/6.2831853*5.)-.5)*1.2566*R0,sp=smoothstep(.075,.045,abs(abs(k)-.05-.10*R0));sp=max(sp,smoothstep(.24,.20,R0));sp=max(sp,smoothstep(.88,.92,R0));vec3 dk=mix(vec3(.012),vec3(.16),step(R0,.66)*step(.24,R0));b=mix(dk,vec3(.52,.54,.57),sp);b*=.75+.5*smoothstep(-.1,.1,sin(an*5.+R0*3.)*.1);if(R0<.09)b=vec3(.03);if(R0>1.)discard;gs=.8*sp;}
else if(m==25){float k=step(.5,fract(T.x*.5));if(A.x>.5)b=mix(vec3(.62,.60,.56),vec3(.50,.045,.035),k);b*=(.82+.25*ns(P.xy*9.))*(1.-.4*smoothstep(.03,.0,abs(fract(T.x)-.5)*1.));}
else if(m==22){b=vec3(.05,.07,.09);gs=.3;}
else if(m==23){vec2 f=vec2(fract(T.x/1.6)*1.6,T.y);vec3 rr=reflect(-v,n);float fz=.10+.9*pow(1.-max(dot(n,v),0.),4.);float fr=max(step(f.x,.05),max(step(T.y,.35),step(2.62,T.y)));float row=fract(T.y*1.7),it=h1(floor(vec2(T.x*(5.+3.*A.x),T.y*1.7))+A.x);vec3 goods=mix(vec3(.34,.27,.20),mix(vec3(.62,.55,.45),vec3(.42,.20,.14)+vec3(.2,.3,.35)*h1(floor(vec2(T.x*7.,T.y*1.7))+2.),step(.45,it)),step(row,.72)*step(.12,row)*step(.5,T.y));goods*=A.y>.5?.10:.62;b=mix(goods*.35,vec3(.05),fr);em=(1.-fr)*(goods*vec3(1.,.86,.62)*(.35+ni*1.5+wt*.25)+(rr.z>.02?sk(rr):vec3(.1))*fz*.55);}
if(dr){vec4 z=sa(P.xy,mix(3.6,0.,smoothstep(16.,85.,D)));float d=ns(P.xy*9.)*.5+ns(P.xy*23.)*.5;b=mix(b,z.rgb*(m==4?1.05:mix(1.,.72+.62*d,fd))*1.12,z.a*(m==4?.86:.80));}
if(hh!=0.&&wn<.5)n=bmp(n,hh);
if(m==1&&wn<.5||m==2||m==3||m==4||m==17){float w=m==1?(hh==0.?0.:1.):0.;bool wl=m==1;vec2 q=wl?T*vec2(3.3,3.1):P.xy;float l=m==2?0.:m==3?3.:m==4||m==17?1.:(A.z-floor(A.z*.1+.01)*10.<.5)?2.:1.;
 vec3 a=texture(dt,vec3(q*(m==2?.62:m==3?.55:.5),l)).rgb-.5,c=texture(dt,vec3(mat2(.8,.6,-.6,.8)*q*(m==2?.171:.137),l)).rgb-.5;float k=m==2?.42:m==3?1.5:l==2.?1.7:.85;vec2 t=(a.xy+c.xy*(m==2?.15:.8))*k;
 if(wl){vec3 tg=normalize(cross(vec3(0,0,1),n)+vec3(1e-5,0,0));n=normalize(n+tg*t.x+vec3(0,0,1)*t.y);b*=1.+(a.z+c.z*.8)*(l==2.?.95:.5);}else{n=normalize(n+vec3(t,0.));b*=1.+(m==2?a.z*.75+c.z*.30:(a.z*1.1+c.z*.9)*.8);}}

if(m==0&&Z0<.09&&N.z>.8&&C.r>.85){float w=ns(P.xy*5.)*.5+ns(P.xy*17.)*.35+ns(P.xy*51.)*.25;b=mix(b*.90,vec3(.085,.085,.09),smoothstep(.60,.86,w)*.75*(.35+.65*fd));}
if(wt>0.){if(m==2||m==0&&Z0<.09&&N.z>.8)b*=.46;else if(m==4)b*=.58;else if(m==3||m==7||m==11||m==24)b*=.72;else if(m==1||m==6)b*=.80;}
float nl=max(dot(n,S),0.),s=1.;
if(nl>0.||m==11||m==24||m==31){vec3 q=L.xyz/L.w*.5+.5;if(all(greaterThan(q,vec3(.002)))&&all(lessThan(q,vec3(.998)))){s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)*${SM?'.00095':'.0005'},q.z-.0012));s/=9.;vec2 e=abs(q.xy-.5)*2.;s=mix(s,1.,smoothstep(.85,1.,max(e.x,e.y)));}}
if(m==11||m==24)nl=nl*.7+.34*max(dot(-n,S),0.)+.10;if(m==24){vec3 L_=normalize(P-E);nl+=.35*pow(max(dot(L_,S),0.),3.)*(1.-wt);}
vec3 sun=mix(mix(mix(vec3(2.62,2.22,1.70),vec3(2.35,1.36,.74),gh),vec3(.42,.44,.47),wt),vec3(.05,.07,.13),ni)*sf,am=mix(mix(mix(mix(vec3(.30,.275,.25),vec3(.36,.46,.63),n.z*.5+.5),mix(vec3(.36,.28,.27),vec3(.38,.38,.52),n.z*.5+.5),gh),mix(vec3(.50,.51,.52),vec3(.92,.97,1.04),n.z*.5+.5),wt),vec3(.095,.10,.155),ni);
if(cs>.5&&ni<1.)s*=1.-.42*smoothstep(.46,.72,ns(P.xy*.007+tm*.035)*.7+ns(P.xy*.019-tm*.02)*.3);
vec3 li=sun*nl*s+(am+sun*vec3(.46,.39,.31)*S.z*.42*(.5-.5*n.z)*(1.-ni)+sun*vec3(.40,.33,.24)*S.z*.62*(1.-abs(n.z))*exp(-max(Z0,0.)/8.)*(1.-ni)*(1.-wt))*ao;
if(ni>0.){vec3 d=P-CP-CF*2.2;float x=dot(d,CF),l=length(d);if(x>0.)li+=vec3(1.,.93,.78)*2.6*smoothstep(.80,.97,x/l)/(1.+l*l*.0035)*max(dot(n,-d/l)+.35,0.)*ni;}
for(int i=0;i<ln_;i++){vec3 d=lp[i].xyz-P;float l=length(d),w=max(0.,1.-l/lp[i].w);if(w<=0.)continue;float k=max(dot(n,d/l)+.15,0.)/1.15;if(m==11||m==24)k=.35+.5*k;li+=lc[i].rgb*w*w/(1.+l*l*.030)*k*(n.z>.8&&Z0<.2?.55:1.);}
vec3 col=b*li+em,hv=normalize(v+S);if(m==31&&D<40.){float w=max(0.,(dot(n,S)+.5)/1.5),k=smoothstep(.02,.14,b.r-b.b)*step(b.b,b.g*1.05);col+=b*sun*s*vec3(1.,.36,.20)*k*((w-nl)*.8+pow(max(dot(-v,S),0.),3.)*pow(1.-max(dot(n,v),0.),2.)*.9);}
if(gs>0.)col+=sun*s*pow(max(dot(n,hv),0.),40.)*gs*.5;
if(m==5){float ln=0.;if(A.z<-1.5)ln=0.;else if(A.x>.5&&A.z<-.5&&T.y>.28){float a=min(abs(T.x+.66),abs(T.x-.42));ln=smoothstep(.011,.004,a)*step(T.y,.90);ln=max(ln,smoothstep(.010,.004,abs(T.y-.285))*step(abs(T.x),.9));}else if(A.z<-.5)ln=max(smoothstep(.011,.004,abs(T.x-1.06)),smoothstep(.011,.004,abs(T.x+1.86)))*step(.72,T.y);col*=1.-.85*ln;float fl=h1(floor(T*420.));col*=.92+.16*fl;}
if(m==5||m==12||m==13){vec3 r=reflect(-v,n);vec3 e=r.z>-.02?sk(normalize(vec3(r.xy,max(r.z,.0)))):mix(vec3(.10,.10,.10),vec3(.01),ni);e=mix(e,vec3(.12,.12,.11)*(1.-ni*.8),smoothstep(.12,-.06,r.z));{float az=atan(r.y,r.x),k=.07+.16*ns(vec2(az*4.,3.));e=mix(e,vec3(.30,.27,.23)*mix(mix(1.,.55,wt),.10,ni)+(ni>0.&&m!=5?vec3(1.,.62,.28)*step(.86,h1(floor(vec2(az*40.,r.z*30.))))*.5*step(.25,dot(n,v)):vec3(0.)),smoothstep(k+.05,k-.05,r.z)*step(0.,r.z));}
 float fz=pow(1.-max(dot(n,v),0.),5.);
 if(m==5)col=col*.92+mix(vec3(dot(e,vec3(.3,.5,.2))),e,.55)*(.085+.62*fz)+sun*s*(pow(max(dot(n,hv),0.),220.)*2.2+pow(max(dot(n,hv),0.),24.)*.10);
 else if(m==12)col=vec3(.012,.016,.02)+e*(.16+.84*fz)+sun*s*pow(max(dot(n,hv),0.),300.)*2.;else col=b*e*1.1+b*li*.25;}
if(m==14)col=b*(li*.6+.25)+b*(ni*1.6+br*4.);
if(m==15)col=b*(li*.5+.35)+vec3(1.,.95,.8)*ni*3.;
if(m==16)col=b*li*.5+vec3(1.,.75,.42)*ni*4.;
if(m==27){vec3 r=reflect(-v,n);vec3 e=r.z>0.?sk(r):vec3(.10,.10,.10)*(1.-ni);float fz=pow(1.-max(dot(n,v),0.),4.);float hi=pow(max(dot(n,hv),0.),260.)*s;o=vec4(tone(mix(vec3(.012,.016,.02),e,.22+.75*fz)+sun*hi*2.),clamp(.38+.55*fz+hi,0.,1.));return;}
skL=5.;vec3 fg=mix(sk(normalize(vec3((P-E).xy,D*.085))),vec3(.05,.045,.085),ni*.5);col=mix(col,fg,1.-exp(-pow(D/far,2.4)*3.2));
col=tone(col);
if(rfo>0.&&Z0<.09&&N.z>.8&&(m==2||m==4||m==0)){float pd=smoothstep(.50,.60,fb(P.xy*.21+4.))*(m==4?.6:1.),near=1.-smoothstep(12.,45.,D);vec2 rp=rip(P.xy)*near;vec2 uv=gl_FragCoord.xy/rs+rp*.012+(vec2(ns(P.xy*7.),ns(P.xy*7.+9.))-.5)*mix(.020,.003,pd);float sp=mix(.020,.0025,pd);vec3 c=vec3(0.);for(int i=-3;i<=3;i++)c+=texture(rf,uv+vec2(0.,float(i)*sp)).rgb;c/=7.;float f=mix(.10,.30,pd)+mix(.55,.70,pd)*pow(1.-max(dot(vec3(0,0,1),v),0.),3.);col=mix(col,c,clamp(f*rfo,0.,.92))+max(0.,rp.x+rp.y)*.10*near;}
if(m==8&&wr>.5){vec2 uv=clamp(gl_FragCoord.xy/rs+n.xy*vec2(.22,.42)*mix(1.,.35,smoothstep(20.,160.,D)),.002,.998);float fz=.05+.90*pow(1.-max(dot(normalize(vec3(n.xy*.6,1.)),v),0.),3.2);vec3 c=(texture(rf,uv).rgb*2.+texture(rf,uv+n.xy*.05).rgb+texture(rf,uv-vec2(0.,.004)).rgb)*.25;col=mix(col,c,fz*wr);}
o=vec4(col,al_);}`;
const PQ=`#version 300 es
precision highp float;layout(location=0)in vec3 p;out vec2 t;void main(){t=p.xy*.5+.5;gl_Position=vec4(p.xy,0.,1.);}`;
const PB=`#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D s;uniform vec2 d;uniform float k;void main(){if(k>0.){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(s,t+d*(vec2(i&1,i>>1)*2.-1.)).rgb;c*=.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(k,1.,l),1.);return;}
vec3 c=texture(s,t).rgb*.1964;c+=(texture(s,t+d*1.41).rgb+texture(s,t-d*1.41).rgb)*.2969;c+=(texture(s,t+d*3.29).rgb+texture(s,t-d*3.29).rgb)*.0945;c+=(texture(s,t+d*5.18).rgb+texture(s,t-d*5.18).rgb)*.0104;o=vec4(c,1.);}`;
const PC_=`#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D s,b,b2,ao;uniform vec2 rs;uniform float gh,ry,tm,wt,ni,sp,ins,ph;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec3 cub(vec2 u){vec2 q=u*rs,c=floor(q-.5)+.5,f=q-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(c-1.)/rs,b=(c+w2/w)/rs,d=(c+2.)/rs;vec4 r=vec4(texture(s,b).rgb,1.)*w.x*w.y;r+=vec4(texture(s,vec2(b.x,a.y)).rgb,1.)*w.x*w0.y+vec4(texture(s,vec2(a.x,b.y)).rgb,1.)*w0.x*w.y+vec4(texture(s,vec2(d.x,b.y)).rgb,1.)*w3.x*w.y+vec4(texture(s,vec2(b.x,d.y)).rgb,1.)*w.x*w3.y;return max(r.rgb/r.a,0.);}
void main(){vec2 u=t;float as=rs.x/rs.y;
if(wt>0.&&ins>0.){for(int i=0;i<2;i++){vec2 g=t*vec2(as,1.)*(i==0?9.:17.)+float(i)*3.7;vec2 c=floor(g);float r=h(c),k=fract(tm*(.10+r*.12)+r*9.);vec2 f=fract(g)-.5-(vec2(h(c+4.),h(c+7.))-.5)*.6;float R=(.10+.16*r)*smoothstep(0.,.1,k)*smoothstep(1.,.6,k)*step(.35,r),d=length(f*vec2(1.,.85));if(d<R)u=t-f*.14*(1.-.4*d/R)/(i==0?1.:2.);}}
vec2 px=1./rs;vec3 c=cub(u),n1=texture(s,u+vec2(px.x,0.)).rgb,n2=texture(s,u-vec2(px.x,0.)).rgb,n3=texture(s,u+vec2(0.,px.y)).rgb,n4=texture(s,u-vec2(0.,px.y)).rgb;{vec3 mn=min(c,min(min(n1,n2),min(n3,n4))),mx=max(c,max(max(n1,n2),max(n3,n4)));vec3 w=-sqrt(clamp(min(mn,1.-mx)/max(mx,.001),0.,1.))*.17;c=clamp((c+(n1+n2+n3+n4)*w)/(1.+4.*w),mn*.92,mx*1.08);}
if(sp>.4&&ph<.5){vec2 q=u-vec2(.5,.56);float r=smoothstep(.20,.62,length(q*vec2(1.,.85)))*smoothstep(.4,1.,sp);if(ins>0.)r*=step(.42,u.y);if(r>.01){vec3 z=c;for(int i=1;i<6;i++)z+=texture(s,u-q*float(i)*.017*r).rgb;c=mix(c,z/6.,min(1.,r*1.6));}}
vec2 fx=texture(ao,u).rg;if(ry>.5)c*=mix(vec3(1.),vec3(fx.r)*vec3(1.,.985,.97)+vec3(0.,.004,.012)*(1.-fx.r),.85);
c+=texture(b,u).rgb*(.28+.30*ni)+texture(b2,u).rgb*(.22+.42*ni);
if(wt>0.){float z=0.;for(int i=0;i<3;i++){float k=float(i),n=38.+k*34.;vec2 g=vec2((t.x-.5)*as*(1.+sp*.25*(t.y-.5))*n+t.y*(2.5+k),t.y*(2.2+k*.9)+tm*(3.4-k*.5));vec2 q=vec2(floor(g.x),0.);g.y+=h(q)*17.;float r=h(vec2(q.x,floor(g.y)));vec2 f=fract(g);z+=smoothstep(.10,.0,abs(f.x-.5-(r-.5)*.5))*smoothstep(0.,.45,f.y)*smoothstep(1.,.75,f.y)*step(.70,r)*(.30-.07*k);}c+=z*mix(vec3(.55,.58,.62),vec3(.30,.32,.40),ni)*.62;}
if(ry>.5){vec3 g=mix(vec3(1.,.95,.84),vec3(1.,.70,.36),gh)*fx.g*mix(.30,.62,gh);c=1.-(1.-min(c,1.))*(1.-min(g,.9));}
if(ph<.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10-.12*wt);c=mix(c,c*c*(3.-2.*c),.32);c*=mix(mix(vec3(.92,1.,1.07),vec3(.98,.97,1.06),gh),mix(vec3(1.045,1.005,.95),vec3(1.05,1.,.95),gh),smoothstep(.10,.70,l));c=max(c,0.);l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);}
vec2 q=t-.5;c*=1.-dot(q,q)*.48;c+=(h(t*rs+tm)-.5)*.012;o=vec4(c,1.);}`;
// ambient occlusion and sun shafts, from the depth picture
const PA_=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 t;out vec4 o;uniform sampler2D dz;uniform vec2 tf,nf,rs,sp2;uniform float ry;
float zv(vec2 u){float d=textureLod(dz,u,0.).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}
vec3 ps(vec2 u){float z=zv(u);return vec3((u*2.-1.)*tf*z,z);}
void main(){vec2 px=1./rs;vec3 p=ps(t);float a=0.;ivec2 ic=ivec2(gl_FragCoord.xy)&3;float nz=fract(float(ic.x*5+ic.y*7+(ic.x^ic.y)*3)*.0625+.03);
if(p.z<90.){vec3 r=ps(t+vec2(px.x,0.)),l=ps(t-vec2(px.x,0.)),u=ps(t+vec2(0.,px.y)),d=ps(t-vec2(0.,px.y));vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(u.z-p.z)<abs(p.z-d.z)?u-p:p-d;vec3 n=normalize(cross(dy,dx));if(dot(n,p)>0.)n=-n;
 float R=1.1,sr=min(R/(p.z*tf.y*2.),.16);if(sr>px.y*1.5){for(int i=0;i<10;i++){float k=(float(i)+nz)/10.,an=(float(i)*2.39996+nz*6.2832);vec2 q=t+vec2(cos(an)*rs.y/rs.x,sin(an))*sr*k;vec3 w=ps(q)-p;float d2=dot(w,w);a+=max(0.,dot(w,n)-.02-p.z*.0025)/(d2+.05)*smoothstep(R*R*1.6,R*R*.4,d2);}a=a*.10*1.25;}a*=1.-smoothstep(55.,90.,p.z);}
float g=0.;if(ry>0.){vec2 s=(sp2-t);float L=length(s*vec2(rs.x/rs.y,1.));s*=min(1.,.9/max(L,.001));for(int i=0;i<14;i++){vec2 q=t+s*(float(i)+nz)/14.;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;g+=step(.99995,textureLod(dz,q,0.).r)*(1.-float(i)/20.);}g=g/14.*ry*exp(-L*1.5);}
float z=min(p.z/200.,.999);o=vec4(clamp(1.-a,0.,1.),g,floor(z*255.)/255.,fract(z*255.));}`;
const PD_=`#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D s;uniform vec2 rs;void main(){vec4 c=texelFetch(s,ivec2(gl_FragCoord.xy),0);float z=c.b+c.a/255.,w=0.;vec2 r=vec2(0.);ivec2 m=ivec2(rs)-1;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec4 q=texelFetch(s,clamp(ivec2(gl_FragCoord.xy)+ivec2(x,y),ivec2(0),m),0);float k=1./(1.+abs(q.b+q.a/255.-z)/(z*.04+.0004));r+=vec2(q.r*k,q.g);w+=k;}o=vec4(r.x/w,r.y/16.,0.,1.);}`;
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
const spl=(X,Y,x)=>{const n=X.length;let i=0;while(i<n-2&&x>X[i+1])i++;const h=X[i+1]-X[i],t=Math.max(0,Math.min(1,(x-X[i])/h)),sl=j=>j<=0?(Y[1]-Y[0])/(X[1]-X[0]):j>=n-1?(Y[n-1]-Y[n-2])/(X[n-1]-X[n-2]):((Y[j+1]-Y[j])/(X[j+1]-X[j])+(Y[j]-Y[j-1])/(X[j]-X[j-1]))/2,a=t*t,b=a*t;return(2*b-3*a+1)*Y[i]+(b-2*a+t)*h*sl(i)+(3*a-2*b)*Y[i+1]+(b-a)*h*sl(i+1)};
// skin over rows of cross-sections; keeps body x,z as texture coordinates for panel lines and wheel arches
function loft(B,rows,nv,sec,mat,cab){const P=rows.map(r=>Array.from({length:nv+1},(_,j)=>sec(r,j/nv))),nu=rows.length-1,Q=P.map((R,i)=>R.map((p,j)=>{const a=P[Math.min(nu,i+1)][j],b=P[Math.max(0,i-1)][j],c=R[Math.min(nv,j+1)],d=R[Math.max(0,j-1)];return nrm(crs(c.map((x,k)=>x-d[k]),a.map((x,k)=>x-b[k])))}));
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const c=[0,1,2].map(k=>(P[i][j][k]+P[i+1][j+1][k])/2),[k,m]=mat(c,(j+.5)/nv),sd=Math.abs(c[1])>.62?1:0;for(const [a,b] of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const p=P[i+a][j+b];{const g=(j+b)/nv;B.v(...p,Q[i+a][j+b],k,p[0],cab?(g<.5?g*2:2-g*2):p[2],sd,0,cab?-2:-1,m)}}}}
function carMesh(lo){const B=new Buf(),W=[1,1,1],bl=rgb('#0b0c0f'),tr=rgb('#14161a'),ch=rgb('#d5d8dc');
 const X=[-2.27,-2.12,-1.65,-1.0,0,.9,1.4,1.85,2.12,2.27],wd=[.80,.895,.95,.925,.915,.925,.95,.905,.81,.68],tp=[.90,.965,.985,.975,.96,.945,.90,.815,.735,.655],sh=[.83,.885,.915,.895,.875,.865,.85,.765,.68,.60],bt=[.36,.25,.20,.185,.18,.18,.185,.21,.25,.32];
 const rows=[];{const n=lo?(SM?9:13):44;rows.push([-2.285,0],[-2.285,.9],[-2.27,1]);for(let i=1;i<n;i++)rows.push([-2.27+4.54*i/n,1]);rows.push([2.27,1],[2.285,.9],[2.285,0])}
 const S0=[0,.11,.2,.34,.46,.53,.60,.78,1];
 const body=([x,k],s)=>{const g=s<.5?s*2:(1-s)*2,sd=s<.5?1:-1,w=spl(X,wd,x),t=spl(X,tp,x),h=spl(X,sh,x),z=spl(X,bt,x),Y=[0,.82,.955,1,.985,.965,.90,.58,0],Zs=[z,z,z+.055,z+(h-z)*.42,h-.13,h-.03,h+.012,h+(t-h)*.75,t];const y=spl(S0,Y,g)*w,q=spl(S0,Zs,g),c=(t+z)/2;return[x,sd*y*k,c+(q-c)*k]};loft(B,rows,lo?(SM?14:18):44,body,(p,s)=>{const lowe=p[2]<spl(X,bt,p[0])+.085;return lowe?[tr,0]:[W,5]});
 // cabin
 const cx=[-1.88,-1.55,-1.05,-.5,0,.42,1.08],rz=[.975,1.13,1.335,1.425,1.43,1.335,.93],wb=[.64,.73,.80,.815,.815,.80,.735],wt=[.55,.60,.615,.61,.605,.60,.63],cr=[],n=lo?9:38;for(let i=0;i<=n;i++)cr.push([-1.88+2.96*i/n]);
 loft(B,cr,lo?(SM?12:16):40,([x],s)=>{const g=s<.5?s*2:(1-s)*2,sd=s<.5?1:-1,b=spl(cx,wb,x),t=spl(cx,wt,x),r=spl(cx,rz,x),z0=Math.min(r-.012,spl(X,sh,x)-.02),h=r-z0,S1=[0,.30,.55,.66,.76,1];return[x,sd*spl(S1,[b,b+(t-b)*.42,t+.035,t-.015,t*.80,0],g),z0+spl(S1,[0,.42*h,.84*h,.94*h,.985*h,h],g)]},()=>[W,26],1);
 // lamps follow the skin of the body
 const skin=(x0,x1,g0,g1,k,m,q=1.012)=>{for(const f of[g=>g/2,g=>1-g/2]){const R=[],n=lo?3:8;for(let i=0;i<=n;i++)R.push([x0+(x1-x0)*i/n,q]);const a=f(g0),b=f(g1),o=Math.min(a,b),e=Math.max(a,b);loft(B,R,lo?2:5,(r,t)=>body(r,o+(e-o)*t),()=>[k,m])}},ell=(x,y,z,rx,ry,rz,k,m)=>grid(B,(u,w)=>{const a=u*6.2832,c=(w-.5)*3.1416;return[x+Math.cos(a)*Math.cos(c)*rx,y+Math.sin(a)*Math.cos(c)*ry,z+Math.sin(c)*rz]},lo?8:18,lo?5:10,()=>[k,m]);
 const bx=(x,y,z,l,w,h,k,m)=>B.b(x,y,1,0,l/2,w/2,z-h/2,z+h/2,k,m);
 bx(0,0,.33,3.5,1.3,.26,bl,0);for(const x of[1.36,-1.33])bx(x,0,.48,.84,1.36,.34,bl,0);
 const red=rgb('#d5100c'),wh=rgb('#f6f8ff');bx(-2.275,0,.775,.05,1.36,.120,bl,0);bx(-2.303,0,.800,.02,1.28,.030,red,14);
 skin(1.98,2.262,.465,.575,rgb('#0d0f13'),12,1.010);skin(2.03,2.255,.535,.565,wh,15,1.018);skin(-2.262,-1.99,.44,.545,rgb('#1a0506'),0,1.008);skin(-2.258,-2.03,.475,.515,red,14,1.016);
 for(const s of[-1,1]){bx(-2.300,s*.50,.752,.02,.28,.044,red,14);ell(.72,s*1.015,.985,.085,.125,.072,W,5);ell(.735,s*.905,.945,.045,.10,.022,bl,0);bx(-.52,s*.922,.775,.17,.020,.022,ch,13);bx(-2.262,s*.50,.335,.08,.15,.06,ch,13)}
 bx(-2.262,0,.375,.06,1.2,.15,bl,0);bx(-2.285,0,.585,.04,.62,.17,bl,0);bx(2.272,0,.405,.05,.86,.10,bl,0);bx(2.284,0,.47,.02,.86,.012,ch,13);
 B.q([2.312,-.24,.357],[2.312,.24,.357],[2.312,.24,.453],[2.312,-.24,.453],[1,0,0],W,[[0,1/32],[.5,1/32],[.5,0],[0,0]],[0,0,0,20]);
 B.q([-2.312,.26,.53],[-2.312,-.26,.53],[-2.312,-.26,.64],[-2.312,.26,.64],[-1,0,0],W,[[0,1/32],[.5,1/32],[.5,0],[0,0]],[0,0,0,20]);
 return B}
function wheelMesh(lo){const B=new Buf(1024),n=lo?10:30,ty=rgb('#141518'),ri=rgb('#c9cdd3');for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,g=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r],pr=[[.262,.118],[.31,.122],[.337,.09],[.337,-.09],[.31,-.122],[.262,-.118]];
  for(let j=0;j<5;j++){const [r,y]=pr[j],[s,z]=pr[j+1],N=q=>nrm([Math.cos(q)*(y-z),(s-r),Math.sin(q)*(y-z)]);const v=[g(a,r,y),g(b,r,y),g(b,s,z),g(a,s,z)],nn=[N(a),N(b),N(b),N(a)];for(const k of[0,1,2,0,2,3])B.v(...v[k],nn[k],ty,0,0,0,0,0,0)}
  for(const s of[-1,1]){const y=s*.098,L=[g(a,.262,s*.118),g(b,.262,s*.118),g(b,.25,y),g(a,.25,y)];B.q(...L,[0,s,0],ri,[[0,0],[0,0],[0,0],[0,0]],[0,0,0,13]);for(const [q,r] of[[a,.258],[b,.258],[0,0]])B.v(...g(q,r,y),[0,s,0],ri,Math.cos(q)*r/.258,Math.sin(q)*r/.258,0,0,0,21)}}return B}
function blob(B,x,y,z,r,rz,k,sd){const f=(t,s)=>{const a=t*6.2832,b=(s-.5)*Math.PI,q=1+.16*Math.sin(a*3+sd)*Math.cos(b*4+sd*2)+.10*Math.sin(a*5+b*6+sd*3);return[x+Math.cos(a)*Math.cos(b)*r*q,y+Math.sin(a)*Math.cos(b)*r*q,z+Math.sin(b)*rz*q]};const st=B.n;grid(B,f,SM?8:11,SM?6:8,()=>[k,11]);for(let i=st;i<B.n;i++)B.a[i*15+10]=Math.max(0,Math.min(1,(B.a[i*15+2]-z)/rz*.5+.5))}
function trunk(B,x,y,x2,y2,z0,z1,r0,r1,k){for(let i=0;i<7;i++){const a=i/7*6.2832,b=(i+1)/7*6.2832,g=(q,r,X,Y,z)=>[X+Math.cos(q)*r,Y+Math.sin(q)*r,z];B.q(g(a,r0,x,y,z0),g(b,r0,x,y,z0),g(b,r1,x2,y2,z1),g(a,r1,x2,y2,z1),[Math.cos(a),Math.sin(a),.1],k,[[0,.5],[0,.5],[0,.5],[0,.5]],[0,0,0,0])}}
function leaves(B,x,y,z,r,rz,n,sz,k,sd){let s=sd*7919+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const a=R()*6.2832,u=R()*2-1,q=Math.sqrt(1-u*u),d=.55+.5*Math.sqrt(R()),N=[Math.cos(a)*q,Math.sin(a)*q,u],c=[x+N[0]*r*d,y+N[1]*r*d,z+N[2]*rz*d],t=nrm([R()-.5,R()-.5,R()-.5]),U=nrm(crs(t,nrm([N[0]+R()-.5,N[1]+R()-.5,N[2]+R()*.6]))),V=nrm(crs(U,nrm([N[0]+(R()-.5),N[1]+(R()-.5),N[2]+(R()-.5)]))),h=sz*(.75+R()*.6),p=(e,f)=>[0,1,2].map(j=>c[j]+U[j]*e*h+V[j]*f*h),n2=nrm([N[0],N[1],N[2]+.35]),o=[R(),Math.min(1,.38+.62*Math.max(0,(N[2]*d+1)/2)*(.6+.4*d)),0,24];B.q(p(-1,-1),p(1,-1),p(1,1),p(-1,1),n2,k,[[0,0],[1,0],[1,1],[0,1]],o)}}
function treeMeshes(){const LF=SM?.72:1.1;const br=rgb('#5b4433'),g=rgb('#4b6b38');const A=new Buf();trunk(A,0,0,.1,.05,0,2.6,.17,.11,br);trunk(A,.1,.05,.8,.3,2.3,3.4,.09,.05,br);trunk(A,.1,.05,-.6,-.4,2.4,3.5,.09,.05,br);for(const [x,y,z,r,s] of[[.1,0,4.75,1.05,1],[1.25,.35,3.75,.92,2],[-1.15,-.55,3.95,.95,3],[.25,-1.25,3.5,.85,4],[-.35,1.2,4.15,.95,5],[.8,-.6,4.45,.8,6],[-1.0,.65,3.2,.72,7],[.75,1.15,3.35,.75,8],[-.5,-.35,5.35,.7,9]])leaves(A,x,y,z,r*1.1,r*.82,Math.round(58*LF*r),.36/Math.sqrt(LF),g.map((k,i)=>k*(.86+.05*((s*3)%6))),s);
 const C=new Buf();trunk(C,0,0,0,0,0,1,.13,.1,br);for(let i=0;i<9;i++){const t=i/8;leaves(C,0,0,.9+t*6,.78*Math.sin(Math.PI*Math.min(1,.22+t*.80))**.7+.08,.62,Math.round(34*LF),.27/Math.sqrt(LF),rgb('#3a5c30'),i+2)}
 const P=new Buf();trunk(P,0,0,.25,.1,0,6.2,.2,.13,rgb('#7d6a52'));for(let i=0;i<14;i++){const a=i/14*6.2832+(i%2)*.2,l=2.5-(i%3)*.25,up=.55-(i%2)*.45;for(let j=0;j<5;j++){const p=t=>[.25+Math.cos(a)*l*t,.1+Math.sin(a)*l*t,6.2+up*Math.sin(t*2.2)*1.3-t*t*1.5],w=t=>.34*Math.sin(Math.min(1,t*1.15+.12)*Math.PI),t0=j/5,t1=(j+1)/5,a0=p(t0),a1=p(t1),s=[-Math.sin(a),Math.cos(a)];const q=(o,W,d)=>[o[0]+s[0]*W,o[1]+s[1]*W,o[2]-d];for(const e of[-1,1])P.q(a0,a1,q(a1,e*w(t1),w(t1)*.45),q(a0,e*w(t0),w(t0)*.45),[s[0]*e*.3,s[1]*e*.3,.95],rgb('#557d33'),[[0,.9],[0,.9],[0,.6],[0,.6]],[0,0,0,11])}}
 const L=new Buf();const m=rgb('#3a3f47');trunk(L,0,0,0,0,0,.7,.11,.09,m);trunk(L,0,0,0,0,.7,6.2,.065,.045,m);L.b(.65,0,1,0,.68,.035,6.15,6.23,m,0);L.b(1.35,0,1,0,.32,.12,6.12,6.24,m,0);L.b(1.35,0,1,0,.27,.09,6.08,6.13,rgb('#f3ead2'),16);const S_=new Buf();for(const [x,y,z,r,q] of[[0,0,.42,.55,21],[.42,.2,.32,.4,22],[-.3,.36,.34,.42,23]])leaves(S_,x,y,z,r,r*.85,Math.round((SM?15:26)*r/.5),.20,rgb('#50693a'),q);
 const G=new Buf();for(let i=0;i<(SM?24:34);i++){const a=i*2.4,R=.11*Math.sqrt(i)+.03,x=Math.cos(a)*R*1.6,y=Math.sin(a)*R*1.6,t=a*1.7,h=.17+.17*((i*7)%5)/5,w=.013,l=[Math.cos(a)*.12,Math.sin(a)*.12];const u=[Math.cos(t)*w,Math.sin(t)*w],k=i%5?rgb(i%2?'#64793f':'#708248'):rgb('#968c5c');for(const s of[-1,0,1])G.v(...(s?[x+u[0]*s,y+u[1]*s,0]:[x+l[0],y+l[1],h]),[l[0]*3,l[1]*3,.9],k,0,s?.1:1,0,1,0,30)}
 const Fw=new Buf();for(let i=0;i<9;i++){const a=i*2.4,R=.13*Math.sqrt(i),x=Math.cos(a)*R,y=Math.sin(a)*R,h=.16+.05*(i%3);Fw.b(x,y,1,0,.006,.006,0,h,rgb('#4f7a33'),30,[0,0,0]);for(let j=0;j<5;j++){const b=j*1.2566+a,c=b+1.1,p=(t,r,z)=>[x+Math.cos(t)*r,y+Math.sin(t)*r,z];for(const v of[[x,y,h],p(b,.055,h+.022),p(c,.055,h+.022)])Fw.v(...v,[0,0,1],rgb('#d3302a'),0,1,0,1,0,30)}}
 const Rk=new Buf();grid(Rk,(u,t)=>{const a=u*6.2832,b=t*3.1416,q=1+.28*Math.sin(a*3+b*4)+.16*Math.sin(a*5.3+1);const w=(u%1)*0+q;return[Math.cos(a)*Math.sin(b)*.42*w,Math.sin(a)*Math.sin(b)*.32*w,.10-Math.cos(b)*.24]},9,6,()=>[rgb('#b9ae98'),30]);for(let i=0;i<Rk.n;i++)Rk.a[i*15+12]=1;
 return[A,C,P,L,S_,G,Fw,Rk]}
function near_(lin){const g=gl,t=g.createTexture();g.activeTexture(g.TEXTURE16);g.bindTexture(g.TEXTURE_2D,t);if(lin)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));else g.texImage2D(g.TEXTURE_2D,0,g.R32F,HN,HN,0,g.RED,g.FLOAT,new Float32Array(HN*HN));for(const [a,b] of[[g.TEXTURE_MIN_FILTER,lin?g.LINEAR:g.NEAREST],[g.TEXTURE_MAG_FILTER,lin?g.LINEAR:g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return t}
