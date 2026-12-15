{
const pad=i=>String(i+1).padStart(2,'0'),code=i=>'mnu—0'+pad(i);
const SEC=['idea','lugar','proceso','materialidad'];
const big=document.getElementById('big'),flo=document.getElementById('flo');
const LOADED={};function ld(u,cb){if(LOADED[u])return cb();const im=new Image();let d=0;const f=()=>{if(d)return;d=1;LOADED[u]=1;cb()};im.onload=f;im.onerror=f;im.src=u}
const sm=s=>s&&/^mnu-\d{3}\//.test(s)?s.replace('/n/','/s/'):s;
const MOB=innerWidth<760;const md=s=>s;
function apply(el){const u=el.dataset.bg;if(!u)return;ld(u,()=>{if(el.dataset.bg===u){el.style.background='#fff url("'+u+'") center/contain no-repeat';}})}
const LZ='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;LZ.unobserve(t);t.dataset.seen='1';apply(t)}),{rootMargin:'600px'}):null;
const SEEN={};let RQ=[],RB=false;
function rvRun(){if(!RQ.length){RB=false;return}RB=true;const T=el=>Math.round(el.getBoundingClientRect().top/12);RQ.sort((a,b)=>T(a)-T(b));const t0=T(RQ[0]);const row=RQ.filter(el=>T(el)===t0);RQ=RQ.filter(el=>T(el)!==t0);let n=row.length,ok=0;const done=()=>{if(ok)return;ok=1;row.forEach(el=>{const v=el.closest('.vp');(v?v.querySelectorAll('.rv'):[el]).forEach(x=>{x.classList.add('vis');if(x.dataset.bg){SEEN[x.dataset.bg]=1;apply(x)}RV&&RV.unobserve(x);RQ=RQ.filter(y=>y!==x)})});setTimeout(rvRun,380)};row.forEach(el=>{const u=el.dataset.bg;if(u)ld(u,()=>{if(--n<=0)done()});else if(--n<=0)done()});setTimeout(done,2500)}
const RV='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;RV.unobserve(e.target);RQ.push(e.target);if(!RB){RB=true;setTimeout(rvRun,350)}}),{threshold:.2}):null;
function reveal(el){el.classList.add('vis')}
function paint(el,src,label,small){if(src){const u=small?sm(src):md(src);el.textContent='';const had=!!el.dataset.bg;el.dataset.bg=u;const rv=el.classList.contains('rv');if(!had&&!rv){el.style.background='var(--ld)'}if(rv&&!had)el.style.background='transparent';if(rv&&!el.classList.contains('vis'))reveal(el);apply(el)}else{delete el.dataset.bg;el.style.background='';el.textContent=label||''}}
function showBig(src,label,cap,count){paint(document.getElementById('bimg'),src,label);document.getElementById('bcap').textContent=cap;document.getElementById('bn').textContent=count||'';big.classList.add('on')}
function hideBig(){big.classList.remove('on')}
function zoomable(el,src,label,cap,count){el.classList.add('zoom');el.addEventListener('mouseenter',()=>{showBig(src,label,cap,count)});el.addEventListener('mouseleave',hideBig)}

const list=document.getElementById('list');
list.innerHTML=PR.map((p,i)=>`<div class="row" data-i="${i}"><span class="m">${pad(i)}</span><span class="nm"></span><span class="m t3"></span><span class="m t4"></span><span class="m a"></span></div>`).join('');
list.querySelectorAll('.row').forEach((r,i)=>{const p=PR[i],c=r.children;c[1].textContent=p.n;c[2].textContent=p.tipo;c[3].textContent=p.lugar;c[3].classList.add('cap');c[4].textContent=p.anio;
 r.addEventListener('mouseenter',()=>{const fs=p.slide||(p.img&&p.img[0]&&p.img[0][0]);paint(flo,fs,'imagen',1);if(fs){const q=new Image();q.onload=()=>{flo.style.aspectRatio=q.naturalWidth+'/'+q.naturalHeight};q.src=sm(fs)}else flo.style.aspectRatio='';flo.classList.add('on')});
 r.addEventListener('mouseleave',()=>flo.classList.remove('on'));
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
function showSlideAt(j){si=SEQ[j].i;const E=slides.querySelectorAll('.ph');apply(E[j]);const nx=E[(j+1)%E.length];if(nx&&nx.dataset.bg)ld(nx.dataset.bg,()=>{});E.forEach((el,x)=>el.classList.toggle('on',x===j));scap.innerHTML=code(si)+' · <span class="cap"></span>';scap.querySelector('.cap').textContent=PR[si].n;snum.textContent=pad(si)+' / 0'+PR.length}
function showSlide(i){const j=SEQ.findIndex(q=>q.i===i);if(j>=0)showSlideAt(j)}
function startShow(){clearInterval(stimer);return;if(matchMedia('(prefers-reduced-motion:reduce)').matches||loop.length<2)return;stimer=setInterval(()=>{if(!spaused){pos=(pos+1)%loop.length;showSlideAt(loop[pos])}},3200)}
showSlideAt(loop.length?loop[0]:0);startShow();
document.getElementById('show').addEventListener('click',()=>goProject(si));

function strip(box,items,label){box.innerHTML=items.map(()=>'<div class="ph"></div>').join('');box.querySelectorAll('.ph').forEach((t,i)=>{const it=items[i];if(it[0])t.classList.add('rv');paint(t,it[0],it[1]?'':pad(i),1);if(!it[0])t.style.background=i%2?'var(--ph2)':'var(--ph)'});return box}
const ph=(n,l)=>Array.from({length:n},(_,i)=>[null,null]);

// todos los proyectos uno detrás de otro: la sección #proyecto es la plantilla y se clona por proyecto
const TPL=document.getElementById('proyecto');
TPL.querySelectorAll('[id]').forEach(e=>{e.dataset.id=e.id;e.removeAttribute('id')});
TPL.removeAttribute('id');TPL.classList.add('proj');
const HOST=TPL.parentNode,ANCH=TPL.nextSibling;TPL.remove();
const VIEWS=[];let GAL=[],gi=0,AP=null;
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function goProject(i){const V=VIEWS[i];if(V)V.root.scrollIntoView({behavior:reduced()?'auto':'smooth'})}
const vis=()=>innerWidth<=700?4:6;
function mv(V,d){const tr=V.tr,n=tr.children.length;V.$('prev').style.visibility=V.$('next').style.visibility=n>vis()?'visible':'hidden';V.k=Math.max(0,Math.min(n-vis(),V.k+d));const w=tr.children[0]?tr.children[0].getBoundingClientRect().width+5:0;tr.style.transform=`translateX(${-V.k*w}px)`;V.cn.textContent=(V.k+1)+'—'+Math.min(V.k+vis(),n)+' / '+n}
function show(V,list,i,src){V.GAL=list;V.gi=i;if(V.SHOWN++)[1,-1].forEach(d=>{const q=list[(i+d+list.length)%list.length];if(q&&q[0])ld(md(q[0]),()=>{})});if(src!==null)V.ZOOM=true;V.$('hzoom').style.display=V.ZOOM?'':'none';V.main.style.cursor=V.ZOOM?'zoom-in':'default';setMain(V,list[i],i,list.length);['thumbs','plans','tr','rens'].forEach(id=>V.$(id).querySelectorAll('.ph').forEach(x=>x.style.outline=''));if(src){const t=V.$(src).querySelectorAll('.ph')[i];if(t)t.style.outline='.5px solid #111'}}
function setMain(V,it,i,n){const main=V.main,u0=it[0]&&md(it[0]);const go=()=>{paint(main,it[0],it[1]||'imagen');if(!it[0])main.style.background='var(--ph)'};if(u0)ld(u0,go);else go();V.mcap.textContent=it[1]||'imagen '+pad(i);V.mnum.textContent=pad(i)+' / '+pad(n-1)}
function build(i){const p=PR[i],root=TPL.cloneNode(true);root.id='p'+pad(i);HOST.insertBefore(root,ANCH);
 const $=id=>root.querySelector('[data-id="'+id+'"]');
 const V={root,i,$,GAL:[],gi:0,ZOOM:false,SHOWN:0,k:0,main:$('main'),mcap:$('mcap'),mnum:$('mnum'),tr:$('tr'),cn:$('cn')};VIEWS[i]=V;
 $('ptitle').textContent=p.n;
 $('pcode').textContent=pad(i)+' / 0'+PR.length;
 $('pcode2').textContent=code(i);
 $('pyear').textContent=p.anio;$('pplace').textContent=p.sitio||p.lugar;
 const F=[['nº',pad(i)],['proyecto',p.n],['tipología',p.tipo],['lugar',p.sitio||p.lugar],['año',p.anio],['estado',p.estado||'académico']],F2=[['equipo',p.equipo||'—'],['herramientas',p.herr||'—']];
 const fill=(id,rows)=>{const el=$(id);el.innerHTML=rows.map(()=>'<span class="l"></span><span></span>').join('');rows.forEach((r,j)=>{el.children[j*2].textContent=r[0];el.children[j*2+1].textContent=r[1]})};
 fill('ficha',F);fill('ficha2',F2);$('ficha').children[3].classList.add('cap');$('ficha').children[7].classList.add('cap');$('ficha2').children[1].classList.add('cap');
 $('pfrase').textContent=p.frase||'dos o tres frases cortas sobre el proyecto.';{const sb=$('acc').previousElementSibling;if(sb)sb.style.display=(p.sec&&!p.sec.length)?'none':''}
 const imgs=p.img||ph(6);strip($('thumbs'),imgs,'imagen');
 const pl=p.planos||ph(6),mq=p.maq||ph(10);strip($('plans'),pl,'plano');strip(V.tr,mq,'maqueta');$('plans').closest('.blk').style.display=pl.length?'':'none';V.tr.closest('.blk').style.display=mq.length?'':'none';
 const rn=p.ren||null;$('renblk').style.display=rn?'':'none';if(rn)strip($('rens'),rn,'render');
 [['thumbs',imgs],['plans',pl],['tr',mq],['rens',rn||[]]].forEach(([id,L])=>$(id).querySelectorAll('.ph').forEach((t,j)=>{t.style.cursor='pointer';t.style.outlineOffset='-1px';t.addEventListener('mouseenter',()=>show(V,L,j,id));t.addEventListener('mouseleave',()=>{if(V.pin)show(V,V.pin[0],V.pin[1],V.pin[2])});t.addEventListener('click',()=>{V.pin=[L,j,id];show(V,L,j,id)})}));
 const noImg=p.img&&!p.img.length;$('thumbs').closest('.blk').style.display=noImg?'none':'';if(noImg&&rn){V.pin=[rn,0,'rens'];show(V,rn,0,'rens')}else if(noImg&&pl.length){V.pin=[pl,0,'plans'];show(V,pl,0,'plans')}else{const L0=imgs.length?imgs:ph(1);V.pin=[L0,0,'thumbs'];show(V,L0,0,'thumbs')}
 const acc=$('acc'),secs=p.sec||SEC.map(t=>[t,'texto sobre '+t+'.']),X=j=>acc.querySelector('[data-x="'+j+'"]');
 acc.innerHTML=secs.map((s,j)=>{const bar=p.secBar&&p.secBar[j],noimg=p.secImg&&p.secImg[j]===false;return `<div class="sb" data-i="${j}"><span class="m">${pad(j)}</span><span></span><span class="m pl" style="text-align:right">+</span></div><div class="tx" data-x="${j}"><div><div class="in"${bar||noimg?' style="grid-template-columns:44px minmax(0,1fr)"':''}><span></span><div><div class="txt"></div>${bar?'<div class="sbar"></div>':''}</div>${bar||noimg?'':'<div class="ph" style="aspect-ratio:4/3"></div>'}</div></div></div>`}).join('');
 acc.querySelectorAll('.sb').forEach((b,j)=>{b.children[1].textContent=secs[j][0];
  const tbox=X(j).querySelector('.txt');secs[j][1].split('\n\n').forEach(t=>{const e=document.createElement('p');e.textContent=t;tbox.appendChild(e)});
  const bar=p.secBar&&p.secBar[j];
  if(bar){const sb=X(j).querySelector('.sbar');sb.innerHTML=bar.map(()=>'<div class="ph"></div>').join('');sb.querySelectorAll('.ph').forEach((t,k2)=>{t.classList.add('rv');paint(t,bar[k2][0],'',1);zoomable(t,bar[k2][0],bar[k2][1],bar[k2][1],pad(k2)+' / '+pad(bar.length-1));t.style.cursor='zoom-in';t.addEventListener('click',()=>{hideBig();lbList(bar,k2)})})}
  else if(!(p.secImg&&p.secImg[j]===false)){const sim=X(j).querySelector('.ph'),si2=(p.secImg&&p.secImg[j])||(imgs.length?imgs[j%imgs.length]:null)||[null,''];if(si2[0])sim.classList.add('rv');paint(sim,si2[0],'imagen');if(!si2[0])sim.style.background='var(--ph)';else{sim.style.cursor='zoom-in';sim.addEventListener('click',()=>lbList([si2],0))}}
  b.addEventListener('click',()=>{const x=X(j),was=x.classList.contains('on');acc.querySelectorAll('.tx').forEach(e=>e.classList.remove('on'));acc.querySelectorAll('.pl').forEach(q=>q.textContent='+');if(!was){x.classList.add('on');b.querySelector('.pl').textContent='−'}})});
 const nx=$('nextp');if(i===PR.length-1){nx.textContent='volver al inicio ↑';nx.href='#proyectos'}else{nx.href='#p'+pad(i+1);nx.addEventListener('click',e=>{e.preventDefault();goProject(i+1)})}
 $('prev').addEventListener('click',()=>mv(V,-1));$('next').addEventListener('click',()=>mv(V,1));
 $('hprev').addEventListener('click',()=>{if(V.GAL.length){const ni=(V.gi-1+V.GAL.length)%V.GAL.length;if(V.pin)V.pin[1]=ni;show(V,V.GAL,ni,null)}});
 $('hnext').addEventListener('click',()=>{if(V.GAL.length){const ni=(V.gi+1)%V.GAL.length;if(V.pin)V.pin[1]=ni;show(V,V.GAL,ni,null)}});
 V.main.addEventListener('click',()=>lbOpen(V));$('hzoom').addEventListener('click',()=>lbOpen(V));
 mv(V,0)}
const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg');
function lbShow(){const it=GAL[gi];if(!it||!it[0])return;lbimg.classList.remove('z');lbimg.src=it[0];lbimg.alt=it[1]||'';document.getElementById('lbcap').textContent=it[1]||'';document.getElementById('lbnum').textContent=pad(gi)+' / '+pad(GAL.length-1)}
let LBX=false;
function lbList(list,i){if(!list||!list[i]||!list[i][0])return;GAL=list;gi=i;LBX=true;lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}
function lbOpen(V){if(!V.ZOOM||!V.GAL[V.gi]||!V.GAL[V.gi][0])return;AP=V;GAL=V.GAL;gi=V.gi;LBX=false;lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}
function lbClose(){lb.classList.remove('on');document.body.style.overflow=''}
function lbStep(d){const n=GAL.length;if(!n)return;gi=(gi+d+n)%n;if(!LBX&&AP)show(AP,GAL,gi,null);lbShow()}
{let x0=null,y0=null;lb.addEventListener('touchstart',e=>{if(e.touches.length!==1){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});lb.addEventListener('touchend',e=>{if(x0===null||lbimg.classList.contains('z'))return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))lbStep(dx<0?1:-1)},{passive:true})}
document.getElementById('lbclose').addEventListener('click',lbClose);
document.getElementById('lbprev').addEventListener('click',()=>lbStep(-1));document.getElementById('lbsp').addEventListener('click',e=>{e.stopPropagation();lbStep(-1)});document.getElementById('lbsn').addEventListener('click',e=>{e.stopPropagation();lbStep(1)});document.getElementById('lbnext').addEventListener('click',()=>lbStep(1));
lbimg.addEventListener('click',e=>{const r=lbimg.getBoundingClientRect();lbimg.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';lbimg.classList.toggle('z')});
lbimg.addEventListener('mousemove',e=>{if(!lbimg.classList.contains('z'))return;const r=lbimg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;lbimg.style.transformOrigin=Math.max(0,Math.min(100,x))+'% '+Math.max(0,Math.min(100,y))+'%'});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbStep(1);if(e.key==='ArrowLeft')lbStep(-1)});
addEventListener('resize',()=>VIEWS.forEach(V=>mv(V,0)));
PR.forEach((p,i)=>build(i));

document.getElementById('mail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('mtadeo@elisava.net')}catch(e){}const o=document.getElementById('ok');o.textContent='copiado ✓';setTimeout(()=>o.textContent='',1200)});
const clk=document.getElementById('clk');
function tick(){clk.textContent='bcn '+new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour12:false})}
tick();setInterval(tick,1000);
const ddm=document.getElementById('ddm');
if(ddm){ddm.innerHTML=PR.map(()=>'<a href="#proyecto"><span></span><span></span></a>').join('');
 ddm.querySelectorAll('a').forEach((a,i)=>{a.children[0].textContent=pad(i);a.children[1].textContent=PR[i].n;a.children[1].classList.add('cap');a.addEventListener('click',e=>{e.preventDefault();a.blur();goProject(i)})})}
}

{const intro=document.getElementById('intro');let seen=false;try{seen=sessionStorage.getItem('mnu-intro')==='1'}catch(e){}
 if(seen||!intro){if(intro)intro.remove()}else{
  const logo=intro.querySelector('.ilogo');let done=false;
  intro.addEventListener('mousemove',e=>{if(done)return;const x=(e.clientX/innerWidth-.5)*24,y=(e.clientY/innerHeight-.5)*18;logo.style.transform=`translate(${x}px,${y}px)`});
  const go=()=>{if(done)return;done=true;try{sessionStorage.setItem('mnu-intro','1')}catch(e){}
   const h=document.querySelector('header a'),hr=h.getBoundingClientRect(),lr=logo.getBoundingClientRect();
   intro.style.setProperty('--tx',(hr.left+hr.width/2-(lr.left+lr.width/2))+'px');intro.style.setProperty('--ty',(hr.top+hr.height/2-(lr.top+lr.height/2))+'px');
   intro.classList.add('out');setTimeout(()=>intro.remove(),700)};
  intro.addEventListener('click',go);addEventListener('wheel',go,{once:true});addEventListener('keydown',go,{once:true});addEventListener('touchstart',go,{once:true});setTimeout(go,1200)}}
