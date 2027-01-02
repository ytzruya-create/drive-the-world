// ---------- moving light: the real sun over the place you drive in, dusk, night, and lamps that light the street ----------
const LI={h:12,dyn:false,S:[-.5,-.45,.6],D:[-.5,-.45,.6],gh:0,ni:0,sf:1,hr:0,cs:0,la:[],pick:[],pt:0,n:0,P:new Float32Array(32),C:new Float32Array(32),tx:0};
const ss_=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},n3_=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
// Israel's clock, summer time included
const ilOff=(()=>{try{const d=new Date(),p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jerusalem',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(d).map(x=>[x.type,+x.value]));return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-d.getTime())/36e5*2)/2}catch(e){return 2}})();
{const d=new Date(Date.now()+ilOff*36e5);LI.h=d.getUTCHours()+d.getUTCMinutes()/60;LI.day=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())}
// where the sun stands: east, north, up
function sunAt(h,lon,lat){const r=Math.PI/180,d=(LI.day+(h-ilOff)*36e5)/864e5-10957.5,g=(357.529+.98560028*d)*r,L=(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=23.439*r,dc=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),H_=((18.697374558+24.06570982441908*d)*15+lon)*r-ra,f=lat*r;return[-Math.cos(dc)*Math.sin(H_),Math.sin(dc)*Math.cos(f)-Math.cos(dc)*Math.cos(H_)*Math.sin(f),Math.sin(f)*Math.sin(dc)+Math.cos(f)*Math.cos(dc)*Math.cos(H_)]}
function lightStep(dt){LI.dyn=tod===3;
 if(!LI.dyn){night=tod===2;LI.ni=night?1:0;LI.gh=tod===1&&!rain?1:0;LI.sf=1;LI.hr=0;LI.cs=0;LI.S=LI.D=n3_(night?[-.4,.7,.62]:rain?[-.4,-.35,.85]:tod===1?[-.70,-.55,.27]:[-.55,-.5,.62]);return}
 const q=pos||[35.2,31.78],z0=LI.D[2];LI.h=(LI.h+dt*(Math.abs(z0)<.24?1/70:z0>0?1/35:1/14))%24;
 const D=sunAt(LI.h,q[0],q[1]),z=D[2];LI.D=D;LI.gh=rain?0:1-ss_(.12,.38,z);LI.ni=1-ss_(-.19,.03,z);
 // the moon takes over while neither of them gives light, so shadows never jump
 const mo=LI.ni>.97;LI.sf=mo?ss_(.97,1,LI.ni):1-ss_(.72,.95,LI.ni);LI.S=mo?n3_([-.4,.7,.62]):n3_([D[0],D[1],Math.max(.09,z)]);
 LI.hr=(141.7+Math.atan2(D[1],D[0])*180/Math.PI)/360;LI.cs=rain?0:1;night=LI.ni>(night?.40:.50);
 if((LI.tx-=dt)<0){LI.tx=.5;const m=Math.floor(LI.h*60);const s=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');const b=document.querySelector('#hud [data-o=tod] b');if(b&&b.textContent!==s)b.textContent=s}}
// the nearest lamps, headlights and police lamps really light walls, cars and people
function lightPoints(c,A,br){const P=LI.P,C=LI.C,M=LT>2?0:LT?4:8;LI.n=0;if(!M||!O||LI.ni<.02&&!PO.lv)return;
 const add=(x,y,z,r,k)=>{const i=LI.n*4;if(LI.n>=M)return;P[i]=x;P[i+1]=y;P[i+2]=HG(x,y)+z;P[i+3]=r;C[i]=k[0];C[i+1]=k[1];C[i+2]=k[2];C[i+3]=0;LI.n++},on=ss_(.35,.75,LI.ni),t=performance.now()/1000;
 if(PO.lv)PO.cars.slice(0,2).forEach((p,i)=>{if(p.x==null||Math.hypot(p.x-c[0],p.y-c[1])>70)return;const b=Math.floor(t*7+i*.7)%4>1,k=.5+1.6*LI.ni;add(p.x,p.y,1.7,20,b?[.10*k,.30*k,2.2*k]:[2.2*k,.10*k,.10*k])});
 if(on<.01)return;
 if(br)add(c[0]-Math.cos(A)*3,c[1]-Math.sin(A)*3,.8,6,[1.3*on,.06*on,.04*on]);
 if(!LT)for(const q of TR.filter(q=>q.X!=null&&Math.hypot(q.X-c[0],q.Y-c[1])<60).slice(0,2))add(q.X+Math.cos(q.a)*5,q.Y+Math.sin(q.a)*5,.9,9,[1.2*on,1.1*on,.92*on]);
 const L=LI.la,d=[];for(let i=0;i<L.length;i+=8){const x=L[i]-c[0]-Math.cos(A)*12,y=L[i+1]-c[1]-Math.sin(A)*12,e=x*x+y*y;if(e<4900)d.push([Math.sqrt(e),i])}d.sort((a,b)=>a[0]-b[0]);const left=M-LI.n,edge=d[left]?d[left][0]:70;
 for(const [e,i] of d.slice(0,left)){const k=on*Math.min(1,Math.max(0,(edge-e)/7));if(k>.01)add(L[i],L[i+1],5.9,17,[2.5*k,1.62*k,.74*k])}}
// ---------- mapped street furniture: lights, trees and lamps where OpenStreetMap has them ----------
const GEO={w:[],t:[],l:[],s:[],SG:[]};
function geoRead(els){GEO.w=[];GEO.t=[];GEO.l=[];GEO.s=[];for(const e of els){const t=e.tags||{};if(e.type==='way'&&t.highway&&e.geometry){const w=parseFloat(t.width),n=parseInt(t.lanes),W=w>2.5&&w<30?w:n>0&&n<9?n*3.3:0,m=parseInt(t.maxspeed);if(W||m)GEO.w.push({p:e.geometry.map(g=>[g.lon,g.lat]),W,m:m>0&&m<150?m:0})}else if(e.type==='node'){const q=[e.lon,e.lat];if(t.natural==='tree')GEO.t.push({q,pa:/palm|phoenix|washingtonia/i.test((t.genus||'')+(t.species||'')+(t.leaf_type||''))});else if(t.highway==='street_lamp')GEO.l.push(q);else if(t.highway==='traffic_signals')GEO.s.push(q)}}}
// give every street piece the width and speed limit of the mapped way it lies on
function geoRoads(S,NO){const G=new Map();for(const w of GEO.w){const p=w.p.map(a=>loc(a,NO));for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.3)continue;const e={a,l,u:[(b[0]-a[0])/l,(b[1]-a[1])/l],w},ks=new Set();for(let t=0;;t=Math.min(l,t+12)){const x=Math.floor((a[0]+e.u[0]*t)/20),y=Math.floor((a[1]+e.u[1]*t)/20);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)ks.add((x+i)+','+(y+j));if(t>=l)break}for(const k of ks)(G.get(k)||G.set(k,[]).get(k)).push(e)}}
 let n=0;for(const g of S){if(g.f)continue;const x=(g.a[0]+g.b[0])/2,y=(g.a[1]+g.b[1])/2;let m=null;for(const e of G.get(Math.floor(x/20)+','+Math.floor(y/20))||[]){if(Math.abs(e.u[0]*g.u[0]+e.u[1]*g.u[1])<.94)continue;const p=prj(e,x,y);if(p.d<4&&(!m||p.d<m.d))m={d:p.d,w:e.w}}if(m){n++;if(m.w.W)g.w=Math.max(g.s?3.4:6.4,Math.min(17,m.w.W));g.ms=m.w.m}}return n}
const sgRed=(s,t=performance.now()/1000)=>{const k=(t/9+s.ph)%2;return k>1?1:k>.82?2:0};// 0 green, 1 red, 2 yellow
function geoSignals(B,NO){GEO.SG=[];const dk=rgb('#23272c');for(const q of GEO.s){const [x,y]=loc(q,NO);if(Math.hypot(x,y)>(SM?150:240))continue;const g=seg(x,y);if(!g||g.d>5||GEO.SG.some(s=>Math.hypot(s.x-g.x,s.y-g.y)<5))continue;const u=g.g.u,ns=Math.abs(u[1])>Math.abs(u[0]),s={x:g.x,y:g.y,u,w:g.g.w,ph:ns?0:1,h:[]};for(const e of[-1,1]){const X=g.x+u[1]*e*(g.g.w/2+.75),Y=g.y-u[0]*e*(g.g.w/2+.75);if(onR(X,Y,.1,g.g)||hit(X,Y,.3))continue;B.b(X,Y,1,0,.06,.06,0,3.3,dk,0);B.b(X,Y,u[0],u[1],.13,.17,2.45,3.45,dk,0);s.h.push([X,Y,e])}if(s.h.length)GEO.SG.push(s)}}
function signalGlow(o,e){const K_=[[.10,1.35,.55],[1.6,.10,.06],[1.5,.85,.08]];for(const s of GEO.SG){const c=sgRed(s),z=[2.62,3.28,2.95][c];for(const [X,Y,d] of s.h){if(Math.hypot(X-e[0],Y-e[1])>150)continue;const k=(e[0]-X)*s.u[0]+(e[1]-Y)*s.u[1]>0?1:-1,q=night||rain?1:.8;for(let i=0;i<2;i++)o.push(X+s.u[0]*.2*k,Y+s.u[1]*.2*k,z,0,...K_[c].map(v=>v*q),i?.13:(night?.55:.28))}}}
function geoHud(c){const s=seg(...c),m=s&&s.d<s.g.w/2+2?s.g.ms:0,e=$('lim'),a=$('alt');if(e){e.hidden=!m;if(m&&e.textContent!==String(m))e.textContent=m;if(m)e.classList.toggle('ov',Math.abs(v)*3.6>m+5)}if(a){const t=EL.base!=null?Math.round(EL.base+HG(...c))+' מ׳ גובה':'';if(a.textContent!==t)a.textContent=t}}
