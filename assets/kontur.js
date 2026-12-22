function path(a,c,w=1,fill='',close=false){g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}}
let dots=[],frame,meshes=[]
let chosenView=0;
const presets=[...document.querySelectorAll('nav button')];
presets.forEach((el,i)=>el.addEventListener('click',()=>{if(i<presets.length-2)chosenView=i},true));
let cameraH;
// The legend may occupy extra rows below the controls. Its height must never
// determine the origin or scale of the vehicle's projection.
function projectionHeight(){
 const controls=$('controls');
 if(mobile()||!controls.offsetHeight)return H;
 const css=getComputedStyle(controls);
 const base=controls.querySelector('.bar').getBoundingClientRect().height+
            parseFloat(css.paddingTop)+parseFloat(css.paddingBottom);
 return Math.round(C.getBoundingClientRect().height+controls.getBoundingClientRect().height-base);
}
function draw(){
let d=Math.min(devicePixelRatio,2);W=C.clientWidth;H=C.clientHeight;if(W<=0||H<=0){cancelAnimationFrame(frame);return}C.width=W*d;C.height=H*d;g.scale(d,d);cameraH=projectionHeight();S=Math.min(W/5.58,cameraH/(2.42+Math.abs(Math.sin(el))*(1.15+2.14*Math.abs(Math.sin(az)))))*scale
let v=visible(),hot=focusIndex!==null&&active.has(focusIndex)?new Set(R[focusIndex].a):null;
 const muted=k=>hot&&!hot.has(k)&&k!==sel;
 hits=[];dots=[];
const light=document.documentElement.dataset.theme==='light',accent=light?highlight.light:highlight.dark;
document.querySelectorAll('nav button').forEach((btn,i)=>btn.classList.toggle('selectedView',i===chosenView));
$('bodyBtn').setAttribute('aria-pressed',String(shell!==2));

let polys=faces.filter(f=>f.id?v.has(f.id):shell!==2).map(f=>({...f,u:f.p.map(proj)}))
for(let f of polys)f.z=f.u.reduce((s,p)=>s+p[2],0)/f.u.length
polys.sort((a,b)=>a.z-b.z);meshes=polys.filter(f=>f.id).reverse()
for(let f of polys){g.globalAlpha=f.id?(f.id===sel?1:partOpacity(f.id,v)*(muted(f.id)?.36:1)):(light?.76:.84);path(f.u,'#14141477',f.id?.5:0,f.id&&f.id===sel?accent:f.c,true)}
g.globalAlpha=1
if(shell!==2)drawOutline(light);
let front=proj([nose,0,.052]);g.font='500 10px Geist, sans-serif';g.fillStyle=light?'#626664':'#a7aaa8';if(shell!==2)g.fillText(tr('◀ перед'),front[0]-21,front[1]+15)
const used=new Set(),seen=new Set();if(linksOn)for(let i of [...active].sort((a,b)=>(b===focusIndex)-(a===focusIndex))){let r=R[i];for(let [a,b,kind] of r.edges){if(!v.has(a)||!v.has(b))continue

const code=a+'|'+b+'|'+kind;if(seen.has(code))continue;seen.add(code);
const color=kinds[kind][0];used.add(kind);
const pts=pathPoints(a,b,kind);
let u=pts.map(proj);g.globalAlpha=hot&&i!==focusIndex?.28:1;path(u,light?'#ffffffbe':'#141414be',4);path(u,color+'db',2);if(!staticLinks.has(kind))dots.push([u,color,g.globalAlpha]);g.globalAlpha=1}}
// Position labels outside dense groups without covering the adjacent pick points.
const markers=[...v].map(k=>{const [x,y]=proj(D[k].p);return {x,y,k}});
const rects=[],leaders=[],places=[],compact=W<540;
const fs=compact?10:11,lh=compact?18:20;
g.font='500 '+fs+'px Geist, sans-serif';
for(const m of markers){
 const {x,y,k}=m;
 hits.push(m);
 if(x<0||y<0||x>W||y>H)continue;
 m.color=k===sel?accent:(light?'#363837':'#d4d4d4');
 g.globalAlpha=muted(k)?.42:1;
 g.fillStyle=m.color;g.beginPath();g.arc(x,y,k===sel?5:3,0,2*pi);g.fill();g.globalAlpha=1;
 if(!labels||target||compact&&muted(k))continue;
 let cx=0,cy=0,n=0;
 for(const b of markers){
  const d=Math.hypot(x-b.x,y-b.y);
  if(d>0&&d<(compact?83:122)){cx+=b.x;cy+=b.y;n++}
 }
 const direction=n?Math.atan2(y-cy/n,x-cx/n):Math.atan2(y-cameraH/2,x-W/2);
 places.push({...m,n,direction});
}
function cross(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function cuts(a,b,c,d){return cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0}
places.sort((a,b)=>Number(b.k===sel)-Number(a.k===sel)||Number(muted(a.k))-Number(muted(b.k))||a.n-b.n);
if(shell!==2)rects.push({x:front[0],y:front[1]+11,w:53});
for(const m of places){
 const {x,y,k,direction,color,n}=m;
 const w=Math.ceil(g.measureText(k).width)+(compact?10:14);
 let best=null,min=1e8;
 const r0=(compact?29:38)+Math.min(n,10)*(compact?1.55:3.2);
 for(let ring=0;ring<(places.length>32?4:6);ring++){
  const r=r0+ring*(lh+3);
  for(let j=0;j<18;j++){
   const turn=(j%2?1:-1)*Math.ceil(j/2)*Math.PI/9;
   const cost=ring*19+Math.abs(turn)*24;
   if(cost>=min)continue;
   const angle=direction+turn;
   const l=Math.round(x+r*Math.cos(angle)-w/2),t=Math.round(y+r*Math.sin(angle)-lh/2);
   if(l<4||l+w>W-4||t<5||t+lh>H-5)continue;
   const p={x:l+w/2,y:t+lh/2,w};
   if(rects.some(b=>Math.abs(p.x-b.x)<(b.w+w)/2+5&&Math.abs(p.y-b.y)<lh+4))continue;
   if(markers.some(b=>Math.abs(p.x-b.x)<w/2+6&&Math.abs(p.y-b.y)<lh/2+7))continue;
   const penalty=leaders.some(([a,b])=>cuts(m,p,a,b))?48:0;
   if(cost+penalty<min){min=cost+penalty;best=p}
  }
  if(min<=(ring+1)*19)break;
 }
 if(!best)continue;
 rects.push(best);leaders.push([m,best]);
 g.globalAlpha=muted(k)?.42:1;
 path([[x,y],[best.x,best.y]],color+'a0');
}
for(const [m,b] of leaders){
 const l=b.x-b.w/2,t=b.y-lh/2;
 g.globalAlpha=muted(m.k)?.45:1;
 g.fillStyle=m.k===sel?accent:(light?'#f7f7f5':'#202020');g.fillRect(l,t,b.w,lh);
 g.strokeStyle=m.color+'50';g.lineWidth=1;g.strokeRect(l+.5,t+.5,b.w-1,lh-1);
 g.fillStyle=m.k===sel?'#181818':m.color;
 g.fillText(m.k,l+(compact?5:7),t+lh/2+4);
 hits.push({...b,k:m.k});
}
g.globalAlpha=1;
updateLayers(used);
$('bodyBtn').textContent=['Кузов · плотный','Кузов · контур','Кузов · скрыт'][shell];localize($('bodyBtn'))
cancelAnimationFrame(frame);if(motion&&dots.length){let bg=document.createElement('canvas');bg.width=C.width;bg.height=C.height;bg.getContext('2d').drawImage(C,0,0)
function animate(t){g.clearRect(0,0,W,H);g.drawImage(bg,0,0,W,H);for(let [a,c,opacity] of dots){g.globalAlpha=opacity;let s=(t/1800%1)*(a.length-1),i=Math.floor(s),p=mix(a[i],a[i+1],s-i);g.fillStyle=c;g.beginPath();g.arc(p[0],p[1],3.2,0,pi*2);g.fill();g.globalAlpha=1}frame=requestAnimationFrame(animate)}frame=requestAnimationFrame(animate)}}
function view(a,e){az=a;el=e;dx=dy=0;draw()}
function zoom(f){scale=Math.max(.56,Math.min(13,scale*f));draw()}
// Presentation-only localisation: keep the original data, DOM, and scene state.
let lang='ru';
try{if(localStorage.getItem('kontur.'+model+'.language')==='en')lang='en'}catch{}
const requestedLang=new URLSearchParams(location.search).get('lang');
if(requestedLang==='ru'||requestedLang==='en')lang=requestedLang;
let msg='';
const originalText=new WeakMap();
const enMap=new Map(Object.entries(enUI));
for(const o of Object.values(D)){
  if(!enDesc[o.id])throw Error('Missing English component description: '+o.id);
  enMap.set(o.n,o.en);
  enMap.set(o.d,enDesc[o.id]);
  enMap.set('Это '+o.n+'. Попробуй ещё раз.','That is the '+o.en+'. Try again.');
}
for(const r of R){
  if(!enRoutes[r.n])throw Error('Missing English system translation: '+r.n);
  enMap.set(r.n,enRoutes[r.n][0]);
  enMap.set(r.note,enRoutes[r.n][1]);
}
const en=text=>enMap.get(text)??text;
for(const o of Object.values(D)){
  const types={s:'Датчик',a:'Исполнитель',m:'Механика',b:'Блок управления',e:'Электрика'};
  enMap.set(o.id+' / '+types[o.t],o.id+' / '+en(types[o.t]));
}
const tr=text=>lang==='en'?en(text):text;
function localize(root){
  if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    const parent=node.parentElement;
    if(parent?.closest('script,style,#homeLink,header strong,#theme,svg'))continue;
    if(!originalText.has(node))originalText.set(node,node.data);
    const source=originalText.get(node);
    if(!source.trim())continue;
    const replacement=lang==='en'?(parent?.dataset.en??en(source.trim())):source.trim();
    let shown=replacement;
    if(parent?.closest('h2,h3,h4,summary,#routeName') && /^[A-ZА-ЯЁ][a-zа-яё]/.test(shown))shown=shown[0].toLowerCase()+shown.slice(1);
    const value=source.replace(source.trim(),()=>shown);
    if(node.data!==value)node.data=value;
  }
}
const additions={'Связи':'Links','Потоки':'Flow','Активные системы':'Active systems','Фото детали ↗':'Component photos ↗','На автомобиле ↗':'Installed views ↗','Разъём ↗':'Connector photos ↗','Система':'System','Связанные системы':'Related systems','Открыть систему':'Open system','Выбрать систему':'Choose a system','Все системы детали':'All related systems','Скрыть систему':'Hide system','Подсветить':'Highlight','Сбросить вид':'Reset view','Выбери узел из списка ниже.':'Select a component below.','Сбросить камеру':'Reset camera','Линии показывают тип связи. Отключи «Потоки», чтобы остановить движение, или «Связи», чтобы убрать линии. Ссылки на фотографии открывают поиск в новой вкладке.':'Lines indicate connection types. Turn off Flow to stop movement or Links to hide lines. Photo searches open in a new tab.'};
for(const [,ru,enText] of Object.values(kinds))additions[ru]=enText;
Object.entries(additions).forEach(([a,b])=>enMap.set(a,b));
let linksOn=true;
try{
 const opts=JSON.parse(localStorage.getItem('kontur.'+model+'.layers')||'{}');
 if(typeof opts.labels==='boolean')labels=opts.labels;
 if(typeof opts.links==='boolean')linksOn=opts.links;
 if(typeof opts.flow==='boolean')motion=opts.flow;
 if([0,1,2].includes(opts.shell))shell=opts.shell;
}catch{}
function saveLayers(){
 try{localStorage.setItem('kontur.'+model+'.layers',JSON.stringify({shell:restorePoint?.shell??shell,labels,links:linksOn,flow:motion}))}catch{}
 $('tip').hidden=true;draw()
}
$('lab').onclick=()=>{labels=!labels;saveLayers()};
$('connections').onclick=()=>{linksOn=!linksOn;saveLayers()};
$('flow').onclick=()=>{motion=!motion;saveLayers()};
$('bodyBtn').onclick=()=>{shell=(shell+1)%3;saveLayers()};
function updateLayers(used){
 for(const [k,state] of [['lab',labels&&!target],['connections',linksOn],['flow',motion&&linksOn]]){
  const el=$(k);el.classList.toggle('on',!!state);el.setAttribute('aria-pressed',String(!!state));
 }
 $('flow').disabled=!linksOn;
 $('lab').disabled=!!target;
 const key=[...used].join(' ')+lang;
 if($('key').dataset.signature!==key){
  $('key').dataset.signature=key;
  $('key').innerHTML=[...used].map(t=>'<span><i style="background:'+kinds[t][0]+'"></i>'+kinds[t][1]+'</span>').join('');
  localize($('key'));
 }
}
function inside(u,x,y){let yes=false;for(let i=0,j=u.length-1;i<u.length;j=i++){let [a,b]=u[i],[c,d]=u[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes}return yes}
function hit(x,y){return hits.filter(h=>Math.abs(h.x-x)<(h.w?h.w/2:13)&&Math.abs(h.y-y)<13).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]?.k||meshes.find(f=>inside(f.u,x,y))?.id}

// Kontur · shared view model for the canvas, the outliner and the inspector.
const root=document.documentElement,narrow=matchMedia('(max-width:820px), (pointer:coarse) and (max-height:540px)');
const txt=(ru,eng)=>lang==='ru'?ru:eng;
const sentence=s=>s.replace(/^[А-ЯЁA-Z](?=[а-яёa-z])/,c=>c.toLowerCase());
const clamp=(a,l,h)=>Math.max(l,Math.min(h,a));
const symbols={
 eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',
 blind:'<path d="M3 3l18 18M4 8.8 2 12q5.5 8 13 6.7M8 5.8Q16 3 22 12l-2.5 3.6M9 10a3 3 0 0 0 4.8 4"/>',
 right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
 search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
 shrink:'<path d="m6 4 6 6 6-6m0 16-6-6-6 6"/>',
 filter:'<path d="M2 7h11m5 0h4M2 17h5m5 0h10"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
 locate:'<circle cx="12" cy="12" r="7.4"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/><circle cx="12" cy="12" r="1"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 contract:'<path d="M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6"/>',
 undo:'<path d="M3 10h11a6 6 0 0 1 0 12h-3M8 5l-5 5 5 5" transform="translate(0 -2)"/>',
 panel:'<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M15 4v16m-8-11 3 3-3 3"/>',
 system:'<path d="M4 9v6m4 4h8"/><circle cx="4.5" cy="5" r="3"/><rect x="1.5" y="16" width="6" height="6" rx="1"/><circle cx="19" cy="19" r="3"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>'
};
const icon=s=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+symbols[s]+'</svg>';
const hint=(el,s)=>{el.title=s;el.setAttribute('aria-label',s)};
const byGroup=[...new Set(R.map(r=>r.group))].map(name=>({name,ids:R.flatMap((r,i)=>r.group===name?[i]:[])}));
const codes=Object.keys(D),relatedTo=k=>R.flatMap((r,i)=>r.a.includes(k)?[i]:[]);
const typeName={s:'Датчик',a:'Исполнитель',m:'Механика',b:'Блок управления',e:'Электрика'};
let mode='all',anchorId=sel,focusIndex=null,restorePoint=null,solved=false,extraOwner=new Map();
const expansion={all:new Set(['g0','r0']),related:new Set(),visible:new Set()};
const scrollTops={all:0,related:0,visible:0};
const prefsKey='kontur.'+model+'.workspace.v1';
let prefs={};
try{prefs=JSON.parse(localStorage.getItem(prefsKey)||'{}')||{}}catch{}
function savePref(){try{localStorage.setItem(prefsKey,JSON.stringify(prefs))}catch{}}
if(Array.isArray(prefs.branches))expansion.all=new Set(prefs.branches);
const mobile=()=>narrow.matches,wide=()=>document.body.classList.contains('full');
let returnY=0,fromModel=false,pickedInFull=false;
function applyLayout(){
 const side=$('side'),isMobile=mobile();
 if(prefs.width)root.style.setProperty('--width',clamp(prefs.width,316,Math.min(innerWidth*.48,640))+'px');
 const folded=!isMobile&&!!prefs.fold;
 $('workspace').classList.toggle('folded',folded);
 $('fold').innerHTML=icon('panel');
 $('fold').firstChild.style.transform=folded?'scaleX(-1)':'';
 $('fold').setAttribute('aria-expanded',String(!folded));
 hint($('fold'),folded?txt('Показать панель','Show sidebar'):txt('Скрыть панель','Hide sidebar'));
 $('wide').innerHTML=icon(wide()?'contract':'expand');
 hint($('wide'),wide()?txt('Вернуться к атласу','Exit full view'):txt('На весь экран','Full view'));
 for(const key of ['nav','prop']){
  const closed=!isMobile&&!!prefs[key];
  side.classList.toggle(key+'Closed',closed);
  $(key+'Head').setAttribute('aria-expanded',String(!closed));
  $(key+'Tab').setAttribute('aria-selected',String(side.dataset.pane===(key==='nav'?'nav':'props')));
 }
 const show=isMobile?!!prefs.mobileSettings:prefs.settings!==false;
 $('controls').hidden=!show;
 $('settingsHead').setAttribute('aria-expanded',String(show));
 if(!isMobile&&side.clientHeight){
  const h=side.clientHeight,min=$('query').offsetHeight+157;
  const y=clamp((prefs.split||.57)*h,min,h-135);
  root.style.setProperty('--split',Math.round(y)+'px');
  $('heightGrip').setAttribute('aria-valuenow',Math.round(y/h*100));
  $('widthGrip').setAttribute('aria-valuenow',Math.round(side.clientWidth/innerWidth*100));
 }
 $('heightGrip').tabIndex=prefs.nav||prefs.prop?-1:0;
}
function pane(which,reason){
 if(wide()){if(which==='props'&&reason==='canvas')pickedInFull=true;return}
 if(!mobile()){
  if(reason==='canvas'&&prefs.prop&&!prefs.fold)reason='force';
  if(reason==='force'&&(prefs.fold||prefs[which==='nav'?'nav':'prop'])){prefs.fold=false;prefs[which==='nav'?'nav':'prop']=false;savePref();applyLayout()}
  return;
 }
 const side=$('side'),previous=side.dataset.pane;
 if(previous==='nav'&&which==='props'){returnY=window.scrollY;fromModel=reason==='canvas'}
 side.dataset.pane=which;applyLayout();
 const top=window.scrollY+side.getBoundingClientRect().top;
 if(which==='props'&&reason!=='canvas'&&window.scrollY>top)window.scrollTo(0,top);
 if(which==='nav'&&previous==='props'){
  if(reason==='force')window.scrollTo(0,Math.min(window.scrollY,top));
  else if(!fromModel)window.scrollTo(0,returnY);
 }
}
function jumpToModel(){if(mobile()&&!wide())window.scrollTo(0,0)}
let pagePos=0;
function fullScreen(){
 if(!wide()){pagePos=scrollY;pickedInFull=false}
 document.body.classList.toggle('full');
 $('wide').setAttribute('aria-pressed',String(wide()));
 applyLayout();$('tip').hidden=true;
 if(!wide()){window.scrollTo(0,pagePos);if(pickedInFull&&mobile())pane('props','canvas');pickedInFull=false}
}
$('wide').onclick=fullScreen;
$('fold').onclick=()=>{prefs.fold=!prefs.fold;savePref();applyLayout()};
$('settingsHead').onclick=()=>{prefs[mobile()?'mobileSettings':'settings']=$('controls').hidden;savePref();applyLayout()};
$('navTab').onclick=()=>pane('nav');
$('propTab').onclick=()=>pane('props');
$('backUp').onclick=jumpToModel;
for(const [key,other] of [['nav','prop'],['prop','nav']]){
 $(key+'Head').onclick=()=>{prefs[key]=!prefs[key];if(prefs[key])prefs[other]=false;applyLayout();savePref()}
}
for(const horiz of [true,false]){
 const grip=$(horiz?'widthGrip':'heightGrip');
 function setPos(v){
  if(horiz)prefs.width=clamp(v,316,Math.min(innerWidth*.48,640));
  else prefs.split=clamp(v/$('side').clientHeight,.23,.86);
  applyLayout();
 }
 grip.onpointerdown=e=>{if(e.button===0)grip.setPointerCapture(e.pointerId)};
 grip.onpointermove=e=>{if(grip.hasPointerCapture(e.pointerId))setPos(horiz?innerWidth-e.clientX:e.clientY-$('side').getBoundingClientRect().top)};
 grip.onlostpointercapture=savePref;
 grip.onkeydown=e=>{
  const delta=horiz?{ArrowLeft:16,ArrowRight:-16}:{ArrowUp:-16,ArrowDown:16};
  if(delta[e.key]){e.preventDefault();setPos((horiz?$('side').offsetWidth:$('navigation').offsetHeight)+delta[e.key]);savePref()}
 };
 grip.ondblclick=()=>{if(horiz){delete prefs.width;root.style.removeProperty('--width')}else delete prefs.split;savePref();applyLayout()};
}
function themeUI(){
 const dark=root.dataset.theme==='dark';
 hint($('theme'),dark?txt('Светлая тема','Light theme'):txt('Тёмная тема','Dark theme'));
}
$('theme').hidden=false;
$('theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('vault-theme',root.dataset.theme)}catch{}themeUI();draw()};
function switchLanguage(next){
 lang=next;root.lang=lang;document.title=txt(...pageTitle);
 try{localStorage.setItem('kontur.'+model+'.language',lang)}catch{}
 $('homeLink').href=!location.pathname.includes('/atlas/')?'https://vali-ev.com/'+lang+'/':'../'+lang+'/index.html';
 $('homeLink').title=txt('На главную','Home');
 for(const key of ['en','ru']){$(key+'Lang').classList.toggle('on',lang===key);$(key+'Lang').setAttribute('aria-pressed',lang===key)}
 $('langSwitch').setAttribute('aria-label',txt('Язык','Language'));
 for(const n of document.querySelectorAll('[data-hint]'))hint(n,txt(...n.dataset.hint.split('|')));
 for(const n of [document.querySelector('header'),document.querySelector('nav'),document.querySelector('footer'),$('help'),$('side')])localize(n);
 $('q').placeholder=mobile()?txt('Поиск','Search'):txt('Поиск узла или системы','Find part or system');
 $('q').setAttribute('aria-label',$('q').placeholder);
 $('role').setAttribute('aria-label',txt('Тип узла','Part type'));
 themeUI();applyLayout();refresh();
}
for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon);
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[·.,-]/g,' ').replace(/\s+/g,' ').trim();
const searchData=Object.fromEntries(codes.map(k=>{
 const o=D[k],syn=aliases;
 return [k,norm([k,o.n,o.en,syn[k]||''].join(' '))];
}));
// A switch on a branch contributes all its members. A part belongs to the union once.
function visible(){
 const v=new Set(extra);
 for(const i of active)for(const k of R[i].a)v.add(k);
 for(const k of hide)v.delete(k);
 return v;
}
function enable(i){
 active.add(i);
 for(const k of R[i].a){hide.delete(k);extra.delete(k);extraOwner.delete(k)}
}
function disable(i){
 active.delete(i);
 for(const k of R[i].a)if(extraOwner.get(k)===i){extra.delete(k);extraOwner.delete(k)}
}
function reveal(k,i){
 hide.delete(k);
 if(!visible().has(k)){extra.add(k);extraOwner.set(k,i>=0&&R[i]?.a.includes(k)?i:relatedTo(k)[0])}
}
function changePart(k,i){
 if(visible().has(k)){
  hide.add(k);extra.delete(k);extraOwner.delete(k);
  for(const j of [...active])if(R[j].a.every(v=>hide.has(v)))active.delete(j);
 }else reveal(k,i);
}
function levels(i,v){
 const members=R[i].a;
 if(active.has(i))return members.every(k=>v.has(k))?2:1;
 return members.some(k=>extraOwner.get(k)===i)?1:0;
}
const combine=states=>states.every(x=>x===2)?2:states.some(Boolean)?1:0;
function emptyLayers(){active.clear();extra.clear();hide.clear();extraOwner.clear();focusIndex=null}
function resetLayers(all){
 stopQuiz();
 // Leave isolation without restoring the earlier camera or changing the selected node.
 if(restorePoint?.token?.startsWith('part')&&shell===2)shell=restorePoint.shell;
 restorePoint=null;
 emptyLayers();
 if(all)R.forEach((r,i)=>enable(i));
 refresh();
}
$('showAll').onclick=$('allMobile').onclick=()=>resetLayers(true);
$('hideAll').onclick=$('noneMobile').onclick=()=>resetLayers(false);
function snapshot(){
 if(restorePoint)return;
 restorePoint={active:[...active],extra:[...extra],hide:[...hide],owners:[...extraOwner],sel,current,focusIndex,az,el,center,scale,dx,dy,chosenView,shell};
}
function undo(){
 if(!restorePoint)return;
 const p=restorePoint;restorePoint=null;
 active=new Set(p.active);extra=new Set(p.extra);hide=new Set(p.hide);extraOwner=new Map(p.owners);
 ({sel,current,focusIndex,az,el,center,scale,dx,dy,chosenView,shell}=p);
 stopQuiz();refresh();
}
$('restore').onclick=undo;
function isolateRow(kind,id,i){
 const token=kind+id;
 if(restorePoint?.token===token){undo();return}
 snapshot();restorePoint.token=token;
 stopQuiz();emptyLayers();
 if(kind==='part'){
  sel=id;current=i;reveal(sel,i);shell=2;focusPart();
 }else{
  const list=kind==='system'?[+id]:byGroup[id].ids;
  list.forEach(enable);current=list[0];sel='';shell=restorePoint.shell;home();
 }
 refresh();jumpToModel()
}
function selectSystem(i){
 stopQuiz();
 const same=focusIndex===i&&active.has(i);
 if(!active.has(i))enable(i);
 current=i;sel='';focusIndex=same?null:i;
 expansion[mode].add('r'+i);rememberTree();
 refresh();if(!mobile()&&prefs.prop)pane('props','force')
}
function choose(k,i,source='tree'){
 if(!D[k])return;
 stopQuiz();sel=k;
 current=R[i]?.a.includes(k)?i:R[current]?.a.includes(k)?current:([...active].find(j=>R[j].a.includes(k))??relatedTo(k)[0]);
 reveal(k,current);
 if(focusIndex!==null&&focusIndex!==current)focusIndex=null;
 if(source==='canvas'&&mode!=='related'&&!$('q').value&&!$('role').value){
  expansion[mode].add('g'+byGroup.findIndex(g=>g.ids.includes(current)));expansion[mode].add('r'+current);
 }
 refresh();
 if(!mobile()&&source!=='tree')scrollToSelected();
 pane('props',source==='canvas'?'canvas':'force');
}
function scrollToSelected(){
 const t=$('tree'),row=t.querySelector('.selected');
 if(!row||mobile())return;
 const a=t.getBoundingClientRect(),b=row.getBoundingClientRect();
 if(b.bottom>a.bottom)t.scrollTop+=b.bottom-a.bottom+6;
 else if(b.top<a.top)t.scrollTop+=b.top-a.top-6;
}
function stepPart(d){
 const a=R[current]?.a;if(!a)return;
 const n=a.indexOf(sel);
 choose(a[n<0?(d>0?0:a.length-1):(n+d+a.length)%a.length],current,'step')
}
$('prev').onclick=()=>stepPart(-1);$('next').onclick=()=>stepPart(1);
function rememberTree(){if(mode==='all'){prefs.branches=[...expansion.all];savePref()}}
function resetFilter(){
 $('q').value=$('role').value='';$('query').classList.remove('filtering');$('filter').classList.remove('active');
 $('filter').setAttribute('aria-expanded','false');
}
function setMode(next,reanchor=false){
 scrollTops[mode]=$('tree').scrollTop;
 if(next==='related'&&(reanchor||mode!=='related')&&sel&&anchorId!==sel){
  anchorId=sel;expansion.related.clear();scrollTops.related=0;
 }
 mode=next;resetFilter();
 pane('nav','force');renderTree();$('tree').scrollTop=scrollTops[next];applyLayout();
}
document.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>setMode(el.dataset.mode));
$('shrink').onclick=()=>{expansion[mode].clear();resetFilter();rememberTree();renderTree();applyLayout()};
$('filter').onclick=()=>{
 const on=$('query').classList.toggle('filtering');
 $('filter').classList.toggle('active',on);$('filter').setAttribute('aria-expanded',on);
 if(!on){$('role').value='';renderTree()}applyLayout();
};
$('q').oninput=$('role').onchange=()=>{renderTree();$('tree').scrollTop=0};
let results=[];
function renderTree(){
 const tree=$('tree'),pos=tree.scrollTop,was=tree.contains(document.activeElement)?document.activeElement.dataset.act:null;
 const v=visible(),states=R.map((r,i)=>levels(i,v)),open=expansion[mode];
 const q=norm($('q').value),type=$('role').value;
 const allowed=R.flatMap((r,i)=>mode==='all'||(mode==='related'?r.a.includes(anchorId):states[i])?[i]:[]);
 $('count').textContent=v.size+' / '+codes.length;
 $('count').title=txt('Видно узлов','Visible components');
 $('num').textContent=mobile()?v.size:'';
 $('num').title=$('count').title;
 for(const el of document.querySelectorAll('[data-mode]')){
  el.setAttribute('aria-selected',el.dataset.mode===mode);
  el.disabled=el.dataset.mode==='related'&&!sel&&mode!=='related';
 }
 const context=$('context');context.hidden=mode!=='related';context.innerHTML='';
 if(mode==='related'){
  context.innerHTML='<span>'+anchorId+' · '+tr(D[anchorId].n)+'</span>';
  if(sel&&sel!==anchorId)context.innerHTML+='<button onclick="setMode(\'related\',true)">'+txt('К ','Use ')+sel+' →</button>';
 }
 function row(kind,id,i,name,lv,state,last=false,stem=true){
  const part=kind==='part',group=kind==='group',key=(group?'g':'r')+id,expanded=open.has(key);
  const selected=part?sel===id&&(!R[current]?.a.includes(id)||current===i||!!q||!!type||!allowed.includes(current)):!group&&!sel&&current===i;
  const ident=kind+':'+id+':'+i;
  const title=part?name+' · '+id+' / '+(lang==='ru'?D[id].en:D[id].n):name;
  const label=state===2?txt('Скрыть','Hide'):state===1?txt('Показать целиком','Show complete branch'):txt('Показать','Show');
  const eyeTitle=label+' · '+name+' · Alt + '+txt('клик для изоляции','click to isolate');
  return '<div data-level="'+lv+'" style="--level:'+lv+'" class="entry '+kind+(selected?' selected':'')+(!part&&!group&&focusIndex===i?' focused':'')+(last?' last':'')+(stem?'':' noStem')+'">'+
   (part?'<span class="branchEnd"></span>':'<button class="toggle" data-act="open:'+ident+'" aria-expanded="'+expanded+'" aria-label="'+(expanded?txt('Свернуть','Collapse'):txt('Раскрыть','Expand'))+' · '+name+'">'+icon(expanded?'down':'right')+'</button>')+
   '<button class="subject" data-act="select:'+ident+'" title="'+title+'" '+(group?'aria-expanded="'+expanded+'"':'aria-pressed="'+!!selected+'"')+'>'+(!part&&!group?icon('system'):'')+'<span class="name">'+name+'</span>'+(part?'<small>'+id+'</small>':'')+'</button>'+
   '<button class="eye '+['off','partial','on'][state]+'" title="'+eyeTitle+'" aria-label="'+eyeTitle+'" aria-pressed="'+['false','mixed','true'][state]+'" data-act="eye:'+ident+'">'+icon(state?'eye':'blind')+'</button></div>';
 }
 const listFor=i=>R[i].a.filter(k=>mode!=='visible'||(v.has(k)&&(active.has(i)||extraOwner.get(k)===i)));
 let html='';results=[];
 if(q||type){
  const possible=new Map();
  for(const i of allowed)for(const k of listFor(i))if(!possible.has(k)||i===current)possible.set(k,i);
  const routes=allowed.filter(i=>!type&&q&&!D[q.toUpperCase()]&&norm([R[i].n,en(R[i].n),R[i].group,en(R[i].group)].join(' ')).includes(q));
  for(const i of routes){
   html+=row('system',i,i,tr(R[i].n),0,states[i]);
   if(open.has('r'+i))listFor(i).forEach((k,j,a)=>html+=row('part',k,i,tr(D[k].n),1,+v.has(k)*2,j===a.length-1))
  }
  let matches=[...possible].filter(([k])=>(!type||D[k].t===type)&&searchData[k].includes(q));
  if(!matches.length&&!routes.length)matches=[...possible].filter(([k])=>(!type||D[k].t===type)&&norm(D[k].d+' '+enDesc[k]).includes(q));
  matches.sort(([a],[b])=>(norm(b)===q)-(norm(a)===q));
  results=matches;
  if(results.length>1)html+='<button class="text" onclick="addResults()">'+txt('Показать найденные','Show results')+' · '+matches.length+'</button>';
  for(const [k,i] of matches)if(!routes.some(j=>open.has('r'+j)&&listFor(j).includes(k)))html+=row('part',k,i,tr(D[k].n),0,v.has(k)?2:0);
 }else{
  byGroup.forEach((group,j)=>{
   const indices=group.ids.filter(i=>allowed.includes(i));
   if(!indices.length)return;
   const grouped=mode==='all';
   if(grouped){
    html+=row('group',j,-1,tr(group.name),0,combine(indices.map(i=>states[i])));
    if(!open.has('g'+j))return;
   }
   indices.forEach((i,n)=>{
    const last=n===indices.length-1;
    html+=row('system',i,i,tr(R[i].n),+grouped,states[i],last);
    if(open.has('r'+i))listFor(i).forEach((k,m,a)=>html+=row('part',k,i,tr(D[k].n),1+Number(grouped),v.has(k)?2:0,m===a.length-1,!grouped||!last));
   });
  });
 }
 if(!html)html='<div class="empty">'+(q||type?txt('Ничего не найдено','No matches'):txt('Всё скрыто','All parts hidden'))+'<br><button class="boxed" onclick="setMode(\'all\')">'+txt('К полному дереву','View full tree')+'</button></div>';
 tree.innerHTML=html;tree.scrollTop=pos;
 if(was)tree.querySelector('[data-act="'+was+'"]')?.focus({preventScroll:true});
}
function addResults(){stopQuiz();for(const [k,i] of results)reveal(k,i);refresh()}
let lastClick={};
$('tree').onclick=e=>{
 const button=e.target.closest('[data-act]');if(!button)return;
 const [op,kind,id,idx]=button.dataset.act.split(':'),i=+idx,group=kind==='group',key=(group?'g':'r')+id;
 if(op==='open'||op==='select'&&group){
  const open=expansion[mode];open[open.has(key)?'delete':'add'](key);rememberTree();renderTree();return
 }
 if(op==='eye'){
  if(e.altKey){isolateRow(kind,id,i);return}
  stopQuiz();
  if(kind==='part')changePart(id,i);
  else{
   const list=group?byGroup[+id].ids:[i],v=visible();
   const on=list.every(x=>levels(x,v)===2);
   list.forEach(on?disable:enable);
  }
  if(!active.has(focusIndex))focusIndex=null;
  refresh();return;
 }
 if(kind==='system'){selectSystem(i);return}
 const twice=lastClick.id===id&&performance.now()-lastClick.time<420&&e.detail>0;
 lastClick={id,time:performance.now()};choose(id,i);
 if(twice)focusPart()
};
function renderProps(){
 const o=D[sel],r=R[current],p=$('reading'),scroll=p.scrollTop,token=sel||'system-'+current;
 const at=r?r.a.indexOf(sel):-1;
 $('steps').hidden=!r||!!target;
 $('stepNo').textContent=r?(at<0?r.a.length:(at+1)+' / '+r.a.length):'';
 const make=(name,action)=>'<button onclick="'+action+'">'+name+'</button>';
 let html='';
 if(target)html='<h2>'+txt('Найди деталь на модели','Find the part on the model')+'</h2><p>'+tr(D[target].n)+'</p>';
 else if(o){
  html='<div class="tag"><b>'+o.id+'</b> / '+tr(typeName[o.t])+(!visible().has(sel)?' · '+txt('скрыто','hidden'):'')+'</div><h2>'+sentence(tr(o.n))+'</h2>'+
    (lang==='ru'?'<small lang="en">'+o.en+'</small>':'')+'<p>'+tr(o.d)+'</p>'+photoLinks(o)+
    '<div class="actions">'+make(txt('Приблизить','Zoom in'),'zoomSelected()')+
    make(txt('Изолировать','Isolate'),"isolateRow('part',sel,current)")+
    make(txt('Связанные','Related'),"setMode('related',true)")+'</div>';
 }else if(r){
   html='<div class="tag">'+tr(r.group)+'</div><h2>'+sentence(tr(r.n))+'</h2><p>'+tr(r.note)+'</p><div class="actions">'+
    make(txt('Изолировать','Isolate'),"isolateRow('system',current,current)")+
    make(txt('К первому узлу','First component'),'stepPart(1)')+'</div>';
 }else html='<h2>'+txt('выбери узел','select a part')+'</h2><p>'+txt('Нажми на модель или название в дереве.','Pick a part on the model or in the tree.')+'</p>';
 p.innerHTML=html;localize(p.querySelector('.photos'));
 if(mobile()&&r&&!target)p.insertAdjacentHTML('beforeend','<div class="actions">'+make(txt('← Назад','← Previous'),'stepPart(-1)')+'<small>'+ (at<0?r.a.length:(at+1)+' / '+r.a.length)+'</small>'+make(txt('Далее →','Next →'),'stepPart(1)')+'</div>');
 p.scrollTop=p.dataset.token===token?scroll:0;p.dataset.token=token;
}
function zoomSelected(){if(!sel)return;reveal(sel,current);refresh();focusPart();jumpToModel()}
function refresh(){
 for(const btn of document.querySelectorAll('[data-scenario]')){
  const i=Number(btn.dataset.scenario);
  const enabled=active.size===1&&active.has(i)&&!extra.size&&R[i].a.every(k=>!hide.has(k));
  btn.setAttribute('aria-pressed',String(enabled));
 }
 $('tip').hidden=true;$('restore').hidden=!restorePoint;
 renderTree();renderProps();renderQuiz();draw()
}
function stopQuiz(){target='';msg='';solved=false}
function quiz(){
 stopQuiz();
 let a=[...visible()];
 if(a.length<3||a.length>14){snapshot();emptyLayers();current=Math.floor(Math.random()*R.length);enable(current);a=[...visible()]}
 target=a[Math.floor(Math.random()*a.length)];sel='';focusIndex=null;
 home();if(a.every(k=>D[k].p[0]<-.35)){chosenView=4;engine()}
 refresh();jumpToModel()
}
function renderQuiz(){
 const box=$('challenge');box.hidden=!target&&!solved; $('restore').hidden=!restorePoint||!box.hidden;
 if(box.hidden){box.textContent='';return}
 box.innerHTML=(target?'<span>'+txt('Найди на модели','Find on the model')+'</span><b>'+tr(D[target].n)+'</b>'+
   (msg?'<span>'+txt('Это ','That is ')+tr(D[msg].n)+'</span>':'')+
   '<button class="boxed" onclick="answer(target,true)">'+txt('Показать ответ','Reveal')+'</button>':
   '<b>'+txt('Верно!','Correct!')+'</b><button onclick="quiz()">'+txt('Ещё раз','Again')+'</button>')+
   '<button id="endQuiz" aria-label="'+txt('Закрыть','Close')+'" onclick="stopQuiz();refresh()">'+icon('close')+'</button>';
}
$('find').onclick=quiz;
function answer(k,revealed=false){
 if(!D[k])return;
 if(target&&k!==target){msg=k;renderQuiz();return}
 const correct=target&&!revealed;
 choose(k,-1,'canvas');
 if(correct){solved=true;renderQuiz()}
}
const pointers=new Map();
let drag=null,pinch=null;
function distance(){
 const [a,b]=[...pointers.values()];
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))}
}
function eventPoint(e){const box=C.getBoundingClientRect();return {x:e.clientX-box.left,y:e.clientY-box.top}}
C.oncontextmenu=e=>e.preventDefault();
// Suppress native middle-button autoscroll only on the 3D viewport.
C.onmousedown=C.onauxclick=e=>{if(e.button===1)e.preventDefault()};
C.onpointerdown=e=>{
 if(![0,1,2].includes(e.button))return;
 if(e.button===1)e.preventDefault();
 C.setPointerCapture(e.pointerId);
 const p=eventPoint(e);
 pointers.set(e.pointerId,p);
 drag={...p,az,el,dx,dy,button:e.button,move:e.shiftKey||e.button===2,moved:false};
 $('tip').hidden=true;
 if(pointers.size>=2){pinch={...distance(),dx,dy,scale};drag=null}
};
C.onpointermove=e=>{
 const {x,y}=eventPoint(e);
 if(!pointers.has(e.pointerId)){
  if(e.pointerType!=='mouse'||target||!labels)return;
  const k=hit(x,y),t=$('tip');t.hidden=!k;
  if(k){
   t.innerHTML=tr(D[k].n)+'<br><small>'+txt(D[k].en,k)+'</small>';
   t.style.left=clamp(x+12,0,W-t.offsetWidth)+'px';t.style.top=clamp(y-t.offsetHeight-9,0,H-t.offsetHeight)+'px'
  }return
 }
 pointers.set(e.pointerId,{x,y});
 if(pointers.size>=2&&pinch){
  const p=distance();scale=clamp(pinch.scale*p.r/pinch.r,.56,13);
  dx=p.x-W/2-(pinch.x-W/2-pinch.dx)*scale/pinch.scale;
  dy=p.y-cameraH/2-(pinch.y-cameraH/2-pinch.dy)*scale/pinch.scale;draw();return
 }
 if(!drag)return;
 const X=x-drag.x,Y=y-drag.y;
 if(Math.hypot(X,Y)<5&&!drag.moved)return;
 drag.moved=true;
 if(drag.move){dx=drag.dx+X;dy=drag.dy+Y}
 else{
  chosenView=-1;az=drag.az+X*.009;
  if(e.pointerType!=='touch'||!mobile()||wide())el=clamp(drag.el+Y*.009,-pi/2,pi/2)
 }
 draw()
};
C.onpointerleave=()=>{$('tip').hidden=true};
function release(e){pointers.delete(e.pointerId);pinch=null;drag=null}
C.onpointercancel=release;C.onlostpointercapture=e=>{if(pointers.has(e.pointerId))release(e)};
C.onpointerup=e=>{
 const click=drag&&!drag.moved&&drag.button===0&&e.button===0;
 release(e);if(!click)return;
 const {x,y}=eventPoint(e);answer(hit(x,y))
};
C.ondblclick=e=>{if(!target&&hit(e.offsetX,e.offsetY))zoomSelected()};
C.addEventListener('wheel',e=>{
 if(mobile()&&!wide())return;
 e.preventDefault();const prev=scale;scale=clamp(prev*Math.exp(-e.deltaY*.0014),.56,13);
 dx+=(e.offsetX-W/2-dx)*(1-scale/prev);dy+=(e.offsetY-cameraH/2-dy)*(1-scale/prev);draw()
},{passive:false});
document.addEventListener('keydown',e=>{
 if($('help').open||e.target.closest('select,input'))return;
 if(e.key==='Escape'){
  if(wide())fullScreen();else if(target||solved){stopQuiz();refresh()}else if(restorePoint)undo();return
 }
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!wide()){e.preventDefault();pane('nav','force');$('q').focus()}
 if(e.target===C){
  if(e.key==='Home')home();
  if(e.key==='+'||e.key==='=')zoom(1.2);
  if(e.key==='-')zoom(.83);
  if(e.key.startsWith('Arrow')){e.preventDefault();chosenView=-1;az+=e.key==='ArrowLeft'?-.1:e.key==='ArrowRight'?.1:0;el=clamp(el+(e.key==='ArrowDown'?.1:e.key==='ArrowUp'?-.1:0),-pi/2,pi/2);draw()}
 }
});
$('side').dataset.pane='nav';
narrow.addEventListener('change',()=>switchLanguage(lang));
window.addEventListener('resize',applyLayout);
switchLanguage(lang);
new ResizeObserver(()=>draw()).observe(C);
document.fonts.ready.then(draw);

