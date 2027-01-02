const HND=['dragPan','dragRotate','keyboard','doubleClickZoom','touchZoomRotate','touchPitch','scrollZoom'];
// regions and towns: name, lon, lat
const REG=[
['גליל',35.38,32.95,9.1,[['צפת',35.496,32.9646],['טבריה',35.5312,32.7922],['קריית שמונה',35.5697,33.2073],['כרמיאל',35.296,32.915],['נהריה',35.0947,33.0058],['עכו',35.0818,32.9281],['נצרת',35.3035,32.6996]]],
['חיפה והכרמל',34.99,32.70,9.9,[['חיפה',34.9896,32.794],['נשר',35.04,32.766],['טירת כרמל',34.971,32.760],['עתלית',34.941,32.689],['זכרון יעקב',34.953,32.571],['קיסריה',34.905,32.500]]],
['תל אביב',34.82,32.07,10.4,[['תל אביב',34.7745,32.0745],['רמת גן',34.8113,32.0823],['הרצליה',34.8437,32.1624],['פתח תקווה',34.8878,32.0871],['חולון',34.7794,32.0158],['בת ים',34.7503,32.0231],['ראשון לציון',34.8044,31.973]]],
['ירושלים',35.212,31.779,11.4,[['מרכז העיר',35.2178,31.7826],['קטמון',35.205,31.763],['מלחה',35.186,31.751],['גילה',35.187,31.731],['הר הרצל',35.183,31.773],['רמות',35.192,31.815]]],
['הרי יהודה',35.08,31.755,10.6,[['צור הדסה',35.0967,31.7175],['בית שמש',34.9886,31.747],['נס הרים',35.056,31.741],['עין כרם',35.161,31.767],['מבשרת ציון',35.15,31.80],['אבו גוש',35.109,31.805]]],
['שפלה וחוף',34.70,31.78,9.7,[['אשדוד',34.65,31.804],['אשקלון',34.5715,31.6688],['רחובות',34.8113,31.8928],['יבנה',34.739,31.878],['קריית גת',34.7642,31.61]]],
['נגב',34.95,30.98,8.6,[['באר שבע',34.7913,31.2518],['דימונה',35.033,31.07],['ערד',35.2128,31.2588],['מצפה רמון',34.801,30.61],['שדרות',34.595,31.525]]],
['אילת והערבה',35.02,29.76,9.3,[['אילת',34.9482,29.5569],['באר אורה',34.984,29.712],['יטבתה',35.06,29.895]]]];
const PAINT=[['אדום','#a30f18'],['כחול','#123f8c'],['לבן','#eceef0'],['שחור','#15171b'],['ירוק','#0f5a3c'],['כתום','#d9560b']],TOD=['יום','שקיעה','לילה','שעון חי'];
let ready=false,src=null,walking=false,night=false,tod=3,rain=false,free=false,pos=null,town=null,reg=3,pc=0,paintc=[.6,.05,.08],hill=false,MK=[];
let turboOff=0;const hills=()=>{};
const save=()=>{try{localStorage.setItem('drv',JSON.stringify({dy:1,tod,rain,pc,reg,town}))}catch(e){}};
try{const o=JSON.parse(localStorage.getItem('drv')||'null');if(o){tod=o.dy?o.tod&3:3;rain=!!o.rain;pc=o.pc%PAINT.length||0;reg=REG[o.reg]?o.reg:3;town=o.town&&isFinite(o.town.x)?o.town:null}}catch(e){}
const map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:[REG[reg][1],REG[reg][2]],zoom:REG[reg][3],pitch:38,maxBounds:[[32.6,28.6],[37.6,34.2]],minZoom:6.4,maxPitch:60,maxZoom:18,pixelRatio:Math.min(devicePixelRatio||1,SM?1.5:2),maxTileCacheSize:SM?10:null,attributionControl:false});
map.on('error',()=>{if(!ready)say('המפה לא נטענה. בדוק את האינטרנט ורענן.')});
map.on('style.load',()=>{const L=map.getStyle().layers;src=(L.find(l=>l['source-layer']==='building')||L.find(l=>l['source-layer']==='transportation')||{}).source;
 for(const l of L)if(l.type!=='background')map.setLayoutProperty(l.id,'visibility','none');else map.setPaintProperty(l.id,'background-color','#0e1014');
 // black map, crisp silver roads, turquoise highways. no glow
 const add=(l)=>{try{map.addLayer(l)}catch(e){console.warn('layer',l.id,e)}},vl=(id,type,sl,o)=>add({id,type,source:src,'source-layer':sl,...o});
 map.addSource('dem',{type:'raster-dem',encoding:'terrarium',tileSize:256,maxzoom:12,tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png']});
 vl('wd','fill','landcover',{filter:['==',['get','class'],'wood'],paint:{'fill-color':'#12211c','fill-opacity':.9}});
 vl('cty','fill','landuse',{filter:['==',['get','class'],'residential'],paint:{'fill-color':'#262b34'}});
 add({id:'hs',type:'hillshade',source:'dem',paint:{'hillshade-exaggeration':.6,'hillshade-shadow-color':'#000000','hillshade-highlight-color':'#3b424e','hillshade-accent-color':'#0a0b0e','hillshade-illumination-direction':315}});
 vl('wt','fill','water',{paint:{'fill-color':'#0a2530'}});vl('wl','line','water',{paint:{'line-color':'#2b7f8c','line-width':1.4}});
 const IS=(...c)=>['match',['get','class'],c,true,false],W=(k,x)=>['interpolate',['exponential',1.5],['zoom'],7,k*.6+x,10,k*1.15+x,12,k*2+x,16,k*8+x*2],rd=(id,f,k,c,mz)=>{const o={minzoom:mz||0,filter:f,layout:{'line-cap':'round','line-join':'round'}};
  vl(id+'c','line','transportation',{...o,paint:{'line-color':'#07080a','line-width':W(k,2)}});vl(id,'line','transportation',{...o,paint:{'line-color':c,'line-width':W(k,0)}})};
 rd('r5',IS('minor'),.5,'#434a56',11.5);rd('r4',IS('tertiary'),.7,'#5a6270',10);rd('r3',IS('secondary'),.85,'#7d8695',8.8);rd('r2',IS('primary'),1.15,'#b3bbc8');rd('r1',IS('trunk'),1.5,'#f2f4f7');rd('r0',IS('motorway'),2,'#19d3c5');
 ready=true;say('');region(reg,true);if(town)pickTown(town)});
function region(i,now){reg=i;const [n,x,y,z,T]=REG[i];[...$('regs').children].forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j);if(i===j)b.scrollIntoView({inline:'center',block:'nearest'})});
 for(const m of MK)m.remove();MK=T.map(([n,x,y])=>{const b=townPin('button',n);b.onclick=e=>{e.stopPropagation();pickTown({n,x,y})};return new maplibregl.Marker({element:b,anchor:'center'}).setLngLat([x,y]).addTo(map)});
 const o={center:[x,y],zoom:z-(innerWidth<600?.7:0),pitch:38,bearing:0,padding:innerWidth<760?{top:110,bottom:$('sheet').offsetHeight+14,left:20,right:20}:{top:100,bottom:30,left:30,right:Math.min(590,innerWidth*.6)}};if(!town||!now)pickTown({n:T[0][0],x:T[0][1],y:T[0][2]});now?map.jumpTo(o):map.flyTo({...o,duration:1600})}
function townPin(tag,n){const b=document.createElement(tag),t=document.createElement('span');b.className='tw';b.dataset.n=n;t.textContent=n;b.append(t);return b}
// the name goes beside, under or above its dot, wherever it is free; if nowhere, only the dot stays until you zoom in
function townNames(){if(walking)return;const A=[...MK,xm].filter(Boolean).sort((a,b)=>b.getElement().classList.contains('on')-a.getElement().classList.contains('on')).map(m=>({e:m.getElement(),p:map.project(m.getLngLat())})),T=A.map(({e,p})=>({e,l:p.x-9,r:p.x+9,t:p.y-9,b:p.y+9}));
 for(const{e,p}of A){const on=e.classList.contains('on'),t=e.firstElementChild,w=t.offsetWidth,h=t.offsetHeight,g=on?15:10,C=[['L',p.x-g-w,p.y-h/2],['R',p.x+g,p.y-h/2],['B',p.x-w/2,p.y+g-1],['T',p.x-w/2,p.y-g-h+1]];let c=C.find(([,x,y])=>x>4&&x+w<innerWidth-4&&!T.some(o=>o.e!==e&&x<o.r+2&&x+w>o.l-2&&y<o.b&&y+h>o.t));if(!c&&on)c=C[0];e.dataset.s=c?c[0]:'';if(c)T.push({e:null,l:c[1],r:c[1]+w,t:c[2],b:c[2]+h})}}
map.on('moveend',townNames);
let xm=null;function pickTown(t){town=t;$('tn').textContent=t.n;$('tr').textContent=REG[reg][0];let f=false;for(const m of MK){const e=m.getElement(),on=e.dataset.n===t.n;e.classList.toggle('on',on);f=f||on}if(xm){xm.remove();xm=null}if(!f){const d=townPin('div',t.n);d.classList.add('on');xm=new maplibregl.Marker({element:d,anchor:'center'}).setLngLat([t.x,t.y]).addTo(map)}townNames();save()}
map.on('click',e=>{if(!walking&&ready&&map.getZoom()>9.5)pickTown({n:'הנקודה שלי',x:e.lngLat.lng,y:e.lngLat.lat})});
for(const [i,g] of REG.entries()){const b=document.createElement('button');b.textContent=g[0];b.setAttribute('role','tab');b.onclick=()=>ready&&region(i);$('regs').append(b)}
function opts(){if(tod!==3)night=tod===2;LI.tx=0;paintc=[1,3,5].map(i=>parseInt(PAINT[pc][1].slice(i,i+2),16)/255);for(const b of document.querySelectorAll('[data-o=tod]'))b.lastElementChild.textContent=TOD[tod];for(const b of document.querySelectorAll('[data-o=rain]'))b.lastElementChild.textContent=rain?'גשם':'יבש';for(const b of document.querySelectorAll('[data-o=pc]')){b.lastElementChild.textContent=PAINT[pc][0];b.style.setProperty('--c',PAINT[pc][1])}save()}
for(const b of document.querySelectorAll('[data-o]'))b.onclick=()=>{const o=b.dataset.o;if(o==='tod')tod=(tod+1)%4;else if(o==='rain')rain=!rain;else pc=(pc+1)%PAINT.length;opts()};opts();
// search, Israel only
let G=[],sel=-1,tm=0,ac=null;const BB='34.2,29.4,35.95,33.4',ALL=REG.flatMap((g,i)=>g[4].map(([n,x,y])=>({n,w:g[0],x,y,i}))),nz=t=>t.toLowerCase().replace(/['׳’"״\-]/g,'').trim();
$('sb').onclick=()=>{const h=!$('f').hidden;$('f').hidden=h;if(!h)$('q').focus()};
function shut(){clearTimeout(tm);if(ac)ac.abort();G=[];sel=-1;$('sg').hidden=true;$('q').setAttribute('aria-expanded','false')}
function pick(g){shut();$('q').blur();$('f').hidden=true;$('q').value='';if(g.i!=null&&g.i!==reg)region(g.i,true);pickTown({n:g.n,x:g.x,y:g.y});map.flyTo({center:[g.x,g.y],zoom:12.5,pitch:38,duration:1600})}
function mark(){[...$('sg').children].forEach((l,i)=>{l.classList.toggle('a',i===sel);l.setAttribute('aria-selected',i===sel)})}
function show(l){G=l.slice(0,7);sel=-1;$('sg').replaceChildren(...G.map(g=>{const li=document.createElement('li'),sm=document.createElement('small');li.setAttribute('role','option');li.textContent=g.n;if(g.w){sm.textContent=g.w;li.append(sm)}li.onpointerdown=e=>e.preventDefault();li.onclick=()=>pick(g);return li}));$('sg').hidden=!G.length;$('q').setAttribute('aria-expanded',!!G.length)}
async function web(q,sg){const d=await(await fetch(`https://photon.komoot.io/api/?limit=8&bbox=${BB}&lat=31.8&lon=35&q=`+encodeURIComponent(q),{signal:sg})).json();return d.features.map(f=>{const p=f.properties,s=[p.street,p.housenumber].filter(Boolean).join(' '),n=p.name||s;return{n,w:[...new Set([p.name?s:'',p.city||p.county])].filter(v=>v&&v!==n).join(', '),x:f.geometry.coordinates[0],y:f.geometry.coordinates[1]}}).filter(g=>g.n)}
$('q').oninput=()=>{const q=$('q').value.trim();clearTimeout(tm);if(ac)ac.abort();if(!q)return shut();const k=nz(q),mine=ALL.filter(c=>nz(c.n).includes(k));show(mine);if(q.length<2)return;tm=setTimeout(async()=>{const a=ac=new AbortController();try{const w=await web(q,a.signal);if(!a.signal.aborted)show([...mine.slice(0,3),...w.filter(g=>!mine.some(m=>nz(m.n)===nz(g.n)))])}catch(_){}},300)};
$('q').onkeydown=e=>{if(e.key==='Escape'){shut();$('f').hidden=true}else if(G.length&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+G.length)%G.length;mark()}};
$('f').onsubmit=async e=>{e.preventDefault();if(G[Math.max(0,sel)])return pick(G[Math.max(0,sel)]);const q=$('q').value.trim();if(!q)return;say('מחפש…');try{const w=await web(q);say('');w[0]?pick(w[0]):say('לא מצאתי בארץ. נסה שם אחר.',3000)}catch(_){say('החיפוש לא עובד כרגע. אפשר לבחור במפה.',3500)}};

if(CODE){$('lite').hidden=false;$('lite').textContent='בפעם הקודמת המשחק נסגר באמצע, אז הפעלתי גרסה קלה יותר. קוד: '+CODE}
