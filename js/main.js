{
const pad=i=>String(i+1).padStart(2,'0'),code=i=>'mnu—0'+pad(i);
const SEC=['idea','lugar','proceso','materialidad'];
const big=document.getElementById('big'),flo=document.getElementById('flo');
const LOADED={};function ld(u,cb){if(LOADED[u])return cb();const im=new Image();let d=0;const f=()=>{if(d)return;d=1;LOADED[u]=1;cb()};im.onload=f;im.onerror=f;im.src=u}
const sm=s=>s&&/^mnu-\d{3}\//.test(s)?s.replace(/\/([^\/]+)$/,'/s/$1'):s;
const MOB=innerWidth<760;const md=s=>MOB&&s&&/^mnu-\d{3}\//.test(s)?s.replace(/\/([^\/]+)$/,'/m/$1'):s;
function apply(el){const u=el.dataset.bg;if(!u)return;ld(u,()=>{if(el.dataset.bg===u){el.style.background='#fff url("'+u+'") center/contain no-repeat';}})}
const LZ='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;LZ.unobserve(t);t.dataset.seen='1';apply(t)}),{rootMargin:'600px'}):null;
const SEEN={};let RQ=[],RB=false;
function rvRun(){if(!RQ.length){RB=false;return}RB=true;const T=el=>Math.round(el.getBoundingClientRect().top/12);RQ.sort((a,b)=>T(a)-T(b));const t0=T(RQ[0]);const row=RQ.filter(el=>T(el)===t0);RQ=RQ.filter(el=>T(el)!==t0);let n=row.length,ok=0;const done=()=>{if(ok)return;ok=1;row.forEach(el=>{const v=el.closest('.vp');(v?v.querySelectorAll('.rv'):[el]).forEach(x=>{x.classList.add('vis');if(x.dataset.bg){SEEN[x.dataset.bg]=1;apply(x)}RV&&RV.unobserve(x);RQ=RQ.filter(y=>y!==x)})});setTimeout(rvRun,380)};row.forEach(el=>{const u=el.dataset.bg;if(u)ld(u,()=>{if(--n<=0)done()});else if(--n<=0)done()});setTimeout(done,2500)}
const RV='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;RV.unobserve(e.target);RQ.push(e.target);if(!RB){RB=true;setTimeout(rvRun,350)}}),{threshold:.2}):null;
function reveal(el){if(!RV||(el.dataset.bg&&SEEN[el.dataset.bg])){el.classList.add('vis');return}RV.observe(el)}
const isV=s=>/\.mp4$/.test(s||'');
function vidOn(el,src){let v=el.querySelector('video');if(!isV(src)){if(v)v.remove();return}if(!v){v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none';el.style.position='relative';el.appendChild(v)}if(v.dataset.s!==src){v.dataset.s=src;v.src=src;v.play().catch(()=>{})}}
function paint(el,src,label,small){const vs=src;if(isV(src))src=src.replace(/\.mp4$/,'.jpg');if(src){const u=small?sm(src):md(src);el.textContent='';const had=!!el.dataset.bg;el.dataset.bg=u;const rv=el.classList.contains('rv');if(!had&&!rv){el.style.background='var(--ld)'}if(rv&&!had)el.style.background='transparent';if(rv&&!el.classList.contains('vis'))reveal(el);if(LZ&&!el.dataset.seen)LZ.observe(el);else apply(el)}else{delete el.dataset.bg;el.style.background='';el.textContent=label||''}}
function showBig(src,label,cap,count){paint(document.getElementById('bimg'),src,label);document.getElementById('bcap').textContent=cap;document.getElementById('bn').textContent=count||'';big.classList.add('on')}
function hideBig(){big.classList.remove('on')}
function zoomable(el,src,label,cap,count){el.classList.add('zoom');el.addEventListener('mouseenter',()=>{flo.classList.remove('on');showBig(src,label,cap,count)});el.addEventListener('mouseleave',hideBig)}

const list=document.getElementById('list');
list.innerHTML=PR.map((p,i)=>`<div class="row" data-i="${i}"><span class="m">${pad(i)}</span><span class="nm"></span><span class="m t3"></span><span class="m t4"></span><span class="m a"></span></div>`).join('');
list.querySelectorAll('.row').forEach((r,i)=>{const p=PR[i],c=r.children;c[1].textContent=p.n;c[2].textContent=p.tipo;c[3].textContent=p.lugar;c[4].textContent=p.anio;
 r.addEventListener('mouseenter',()=>{paint(flo,p.slide||(p.img&&p.img[0][0]),'imagen',1);flo.classList.add('on');spaused=true;showSlide(i)});
 r.addEventListener('mouseleave',()=>{flo.classList.remove('on');spaused=false;if(loop.length)showSlideAt(loop[pos]);startShow()});
 r.addEventListener('click',()=>{flo.classList.remove('on');goProject(i)})});
document.addEventListener('mousemove',e=>{flo.style.left=Math.min(e.clientX+20,innerWidth-190)+'px';flo.style.top=Math.max(e.clientY-140,50)+'px'});

const slides=document.getElementById('slides'),scap=document.getElementById('scap'),snum=document.getElementById('snum');
// pase: una imagen de cada proyecto por vuelta; en cada vuelta, otra imagen del mismo proyecto
const SL=PR.map(p=>p.slides||(p.img?p.img.map(x=>x[0]):[]));
const withImg=PR.map((p,i)=>i).filter(i=>SL[i].length);
const rounds=Math.max(1,...withImg.map(i=>SL[i].length));
const SEQ=[];for(let r=0;r<rounds;r++)withImg.forEach(i=>SEQ.push({i,src:SL[i][r%SL[i].length]}));
PR.forEach((p,i)=>{if(!SL[i].length)SEQ.push({i,src:null,hover:true})});
slides.innerHTML=SEQ.map(()=>'<div class="ph"></div>').join('');
slides.querySelectorAll('.ph').forEach((el,j)=>{const q=SEQ[j];if(q.src){el.dataset.bg=md(q.src);el.dataset.seen='1';el.style.background='var(--ld)'}else{el.textContent='imagen '+PR[q.i].n;el.style.background='var(--ph)'}});
const loop=SEQ.map((q,j)=>j).filter(j=>!SEQ[j].hover);
let si=0,pos=0,stimer=null,spaused=false;
function showSlideAt(j){si=SEQ[j].i;const E=slides.querySelectorAll('.ph');apply(E[j]);const nx=E[(j+1)%E.length];if(nx&&nx.dataset.bg)ld(nx.dataset.bg,()=>{});E.forEach((el,x)=>el.classList.toggle('on',x===j));scap.textContent=code(si)+' · '+PR[si].n;snum.textContent=pad(si)+' / 0'+PR.length}
function showSlide(i){const j=SEQ.findIndex(q=>q.i===i);if(j>=0)showSlideAt(j)}
function startShow(){clearInterval(stimer);if(matchMedia('(prefers-reduced-motion:reduce)').matches||loop.length<2)return;stimer=setInterval(()=>{if(!spaused){pos=(pos+1)%loop.length;showSlideAt(loop[pos])}},3200)}
showSlideAt(loop.length?loop[0]:0);startShow();
document.getElementById('show').addEventListener('click',()=>goProject(si));

function strip(boxId,items,label){const box=document.getElementById(boxId);box.innerHTML=items.map(()=>'<div class="ph"></div>').join('');box.querySelectorAll('.ph').forEach((t,i)=>{const it=items[i];if(it[0])t.classList.add('rv');paint(t,it[0],it[1]?'':pad(i),1);if(!it[0])t.style.background=i%2?'var(--ph2)':'var(--ph)';zoomable(t,it[0],it[1]||label+' '+pad(i),it[1]||label+' '+pad(i),pad(i)+' / '+pad(items.length-1))});return box}
const ph=(n,l)=>Array.from({length:n},(_,i)=>[null,null]);

let cur=0,k=0;
const main=document.getElementById('main'),mcap=document.getElementById('mcap'),mnum=document.getElementById('mnum');
let GAL=[],gi=0;
let ZOOM=false;
let SHOWN=0;
function show(list,i,src){GAL=list;gi=i;if(SHOWN++)[1,-1].forEach(d=>{const q=list[(i+d+list.length)%list.length];if(q&&q[0])ld(md(q[0].replace(/\.mp4$/,'.jpg')),()=>{})});if(src!==null)ZOOM=src==='plans';const hz=document.getElementById('hzoom'),mm=document.getElementById('main');if(hz)hz.style.display=ZOOM?'':'none';if(mm)mm.style.cursor=ZOOM?'zoom-in':'default';setMain(list[i],i,list.length);['thumbs','plans','tr'].forEach(id=>document.querySelectorAll('#'+id+' .ph').forEach(x=>x.style.outline=''));if(src){const t=document.querySelectorAll('#'+src+' .ph')[i];if(t)t.style.outline='.5px solid #111'}}
function setMain(it,i,n){const u0=it[0]&&md(it[0].replace(/\.mp4$/,'.jpg'));const go=()=>{main.style.opacity=0;setTimeout(()=>{paint(main,it[0],it[1]||'imagen');vidOn(main,it[0]);if(!it[0])main.style.background='var(--ph)';main.style.opacity=1},150)};if(u0)ld(u0,go);else go();mcap.textContent=it[1]||'imagen '+pad(i);mnum.textContent=pad(i)+' / '+pad(n-1)}
function goProject(i,noScroll){cur=i;const p=PR[i];
 document.getElementById('ptitle').textContent=p.n;
 document.getElementById('pcode').textContent=code(i)+' · '+pad(i)+' / 0'+PR.length;
 document.getElementById('pcode2').textContent=code(i);
 document.getElementById('pyear').textContent=p.anio;document.getElementById('pplace').textContent=p.sitio||p.lugar;
 const F=[['nº',pad(i)],['proyecto',p.n],['tipología',p.tipo],['lugar',p.sitio||p.lugar],['año',p.anio],['estado',p.estado||'académico']],F2=[['equipo',p.equipo||'—'],['herramientas',p.herr||'—']];
 const fill=(id,rows)=>{const el=document.getElementById(id);el.innerHTML=rows.map(()=>'<span class="l"></span><span></span>').join('');rows.forEach((r,j)=>{el.children[j*2].textContent=r[0];el.children[j*2+1].textContent=r[1]})};
 fill('ficha',F);fill('ficha2',F2);
 document.getElementById('pfrase').textContent=p.frase||'dos o tres frases cortas sobre el proyecto.';
 const imgs=p.img||ph(6),tb=strip('thumbs',imgs,'imagen');
 const pl=p.planos||ph(6),mq=p.maq||ph(10);strip('plans',pl,'plano');strip('tr',mq,'maqueta');
 [['thumbs',imgs],['plans',pl],['tr',mq]].forEach(([id,L])=>document.querySelectorAll('#'+id+' .ph').forEach((t,j)=>{t.style.cursor='pointer';t.style.outlineOffset='-1px';t.addEventListener('click',()=>show(L,j,id))}));
 show(imgs,0,'thumbs');k=0;mv(0);
 const acc=document.getElementById('acc'),secs=p.sec||SEC.map(t=>[t,'texto sobre '+t+'.']);
 acc.innerHTML=secs.map((s,j)=>{const bar=p.secBar&&p.secBar[j],noimg=p.secImg&&p.secImg[j]===false;return `<div class="sb" data-i="${j}"><span class="m">${pad(j)}</span><span></span><span class="m pl" style="text-align:right">+</span></div><div class="tx" id="x${j}"><div><div class="in"${bar||noimg?' style="grid-template-columns:44px minmax(0,1fr)"':''}><span></span><div><div class="txt"></div>${bar?'<div class="sbar"></div>':''}</div>${bar||noimg?'':'<div class="ph" style="aspect-ratio:4/3"></div>'}</div></div></div>`}).join('');
 acc.querySelectorAll('.sb').forEach((b,j)=>{b.children[1].textContent=secs[j][0];
  const tbox=document.querySelector('#x'+j+' .txt');secs[j][1].split('\n\n').forEach(t=>{const e=document.createElement('p');e.textContent=t;tbox.appendChild(e)});
  const bar=p.secBar&&p.secBar[j];
  if(bar){const sb=document.querySelector('#x'+j+' .sbar');sb.innerHTML=bar.map(()=>'<div class="ph"></div>').join('');sb.querySelectorAll('.ph').forEach((t,k2)=>{t.classList.add('rv');paint(t,bar[k2][0],'',1);zoomable(t,bar[k2][0],bar[k2][1],bar[k2][1],pad(k2)+' / '+pad(bar.length-1))})}
  else if(!(p.secImg&&p.secImg[j]===false)){const sim=document.querySelector('#x'+j+' .ph'),si2=(p.secImg&&p.secImg[j])||imgs[j%imgs.length];if(si2[0])sim.classList.add('rv');paint(sim,si2[0],'imagen');if(!si2[0])sim.style.background='var(--ph)'}
  b.addEventListener('click',()=>{const x=document.getElementById('x'+j),was=x.classList.contains('on');acc.querySelectorAll('.tx').forEach(e=>e.classList.remove('on'));acc.querySelectorAll('.pl').forEach(q=>q.textContent='+');if(!was){x.classList.add('on');b.querySelector('.pl').textContent='−'}})});
 if(!noScroll)document.getElementById('proyecto').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
document.getElementById('nextp').addEventListener('click',e=>{e.preventDefault();goProject((cur+1)%PR.length)});

const tr=document.getElementById('tr'),cn=document.getElementById('cn');
const vis=()=>innerWidth<=700?4:6;
function mv(d){const n=tr.children.length;document.getElementById('prev').style.visibility=document.getElementById('next').style.visibility=n>vis()?'visible':'hidden';k=Math.max(0,Math.min(n-vis(),k+d));const w=tr.children[0]?tr.children[0].getBoundingClientRect().width+5:0;tr.style.transform=`translateX(${-k*w}px)`;cn.textContent=(k+1)+'—'+Math.min(k+vis(),n)+' / '+n}
document.getElementById('prev').addEventListener('click',()=>mv(-1));
document.getElementById('hprev').addEventListener('click',()=>{if(GAL.length)show(GAL,(gi-1+GAL.length)%GAL.length,null)});
document.getElementById('hnext').addEventListener('click',()=>{if(GAL.length)show(GAL,(gi+1)%GAL.length,null)});
const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg');
function lbShow(){const it=GAL[gi];if(!it||!it[0])return;lbimg.classList.remove('z');lbimg.src=it[0];lbimg.alt=it[1]||'';document.getElementById('lbcap').textContent=it[1]||'';document.getElementById('lbnum').textContent=pad(gi)+' / '+pad(GAL.length-1)}
function lbOpen(){if(!ZOOM||!GAL[gi]||!GAL[gi][0])return;lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}
function lbClose(){lb.classList.remove('on');document.body.style.overflow=''}
function lbStep(d){show(GAL,(gi+d+GAL.length)%GAL.length,null);lbShow()}
main.addEventListener('click',lbOpen);document.getElementById('hzoom').addEventListener('click',lbOpen);
document.getElementById('lbclose').addEventListener('click',lbClose);
document.getElementById('lbprev').addEventListener('click',()=>lbStep(-1));document.getElementById('lbnext').addEventListener('click',()=>lbStep(1));
lbimg.addEventListener('click',e=>{const r=lbimg.getBoundingClientRect();lbimg.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';lbimg.classList.toggle('z')});
lbimg.addEventListener('mousemove',e=>{if(!lbimg.classList.contains('z'))return;const r=lbimg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;lbimg.style.transformOrigin=Math.max(0,Math.min(100,x))+'% '+Math.max(0,Math.min(100,y))+'%'});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbStep(1);if(e.key==='ArrowLeft')lbStep(-1)});
document.getElementById('next').addEventListener('click',()=>mv(1));
addEventListener('resize',()=>mv(0));
goProject(0,true);

zoomable(document.getElementById('me'),null,'foto','foto','');
document.getElementById('mail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('tu@email.com')}catch(e){}const o=document.getElementById('ok');o.textContent='copiado ✓';setTimeout(()=>o.textContent='',1200)});
const clk=document.getElementById('clk');
function tick(){clk.textContent='bcn '+new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour12:false})}
tick();setInterval(tick,1000);
}

{const intro=document.getElementById('intro');let seen=false;try{seen=sessionStorage.getItem('mnu-intro')==='1'}catch(e){}
 if(seen||!intro){if(intro)intro.remove()}else{
  const logo=intro.querySelector('.ilogo');let done=false;
  intro.addEventListener('mousemove',e=>{if(done)return;const x=(e.clientX/innerWidth-.5)*24,y=(e.clientY/innerHeight-.5)*18;logo.style.transform=`translate(${x}px,${y}px)`});
  const go=()=>{if(done)return;done=true;try{sessionStorage.setItem('mnu-intro','1')}catch(e){}
   const h=document.querySelector('header a'),hr=h.getBoundingClientRect(),lr=logo.getBoundingClientRect();
   intro.style.setProperty('--tx',(hr.left+hr.width/2-(lr.left+lr.width/2))+'px');intro.style.setProperty('--ty',(hr.top+hr.height/2-(lr.top+lr.height/2))+'px');
   intro.classList.add('out');setTimeout(()=>intro.remove(),1500)};
  intro.addEventListener('click',go);addEventListener('wheel',go,{once:true});addEventListener('keydown',go,{once:true});addEventListener('touchstart',go,{once:true});setTimeout(go,3200)}}
