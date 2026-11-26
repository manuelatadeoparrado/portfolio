{
const big=document.getElementById('big'),flo=document.getElementById('flo');
function showBig(label,cap,count,bg){const b=document.getElementById('bimg');b.textContent=label;b.style.background=bg||'';document.getElementById('bcap').textContent=cap;document.getElementById('bn').textContent=count||'';big.classList.add('on')}
function hideBig(){big.classList.remove('on')}
function zoomable(el,label,cap,count){el.classList.add('zoom');el.addEventListener('mouseenter',()=>{flo.classList.remove('on');showBig(label,cap,count,el.style.background)});el.addEventListener('mouseleave',hideBig)}

const P=[['vivienda','garraf','2026'],['equipamiento','barcelona','2026'],['refugio','barcelona','2025'],['experimentación','—','2026'],['detalle','—','2026']];
const list=document.getElementById('list');
list.innerHTML=P.map((p,i)=>{const n=String(i+1).padStart(2,'0');return `<div class="row" data-i="${i}"><span class="m">${n}</span><span class="nm">proyecto ${n}</span><span class="m t3">${p[0]}</span><span class="m t4">${p[1]}</span><span class="m a">${p[2]}</span></div><div class="open" id="o${i}"><div><div class="in"><div class="mini">${['imagen','plano','maqueta'].map((c,j)=>`<div class="ph" data-c="${c}" style="background:${j%2?'var(--ph2)':'var(--ph)'}">${c}</div>`).join('')}</div><a class="m u" href="#proyecto">ver proyecto ↗</a></div></div></div>`}).join('');
list.querySelectorAll('.row').forEach(r=>{
 r.addEventListener('mouseenter',()=>flo.classList.add('on'));
 r.addEventListener('mouseleave',()=>flo.classList.remove('on'));
 r.addEventListener('click',()=>{flo.classList.remove('on');goProject(+r.dataset.i)});
});
function goProject(i){const n=String(i+1).padStart(2,'0'),p=P[i];
 document.querySelector('#proyecto .title').textContent='proyecto '+n;
 document.getElementById('pcode').textContent='mnu—0'+n+' · '+n+' / 0'+P.length;
 const v=document.querySelectorAll('#ficha span:nth-child(even)');v[0].textContent=n;v[1].textContent='proyecto '+n;v[2].textContent=p[0];v[3].textContent=p[1];v[4].textContent=p[2];
 const nx=document.getElementById('nextp');nx.dataset.i=(i+1)%P.length;
 document.getElementById('proyecto').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
document.getElementById('nextp').addEventListener('click',e=>{e.preventDefault();goProject(+e.currentTarget.dataset.i)});
document.addEventListener('mousemove',e=>{flo.style.left=Math.min(e.clientX+20,innerWidth-160)+'px';flo.style.top=Math.max(e.clientY-120,50)+'px'});

function fill(id,names){const box=document.getElementById(id);box.innerHTML=names.map((n,i)=>`<div class="ph" data-i="${i}" style="background:${i%2?'var(--ph2)':'var(--ph)'}">${String(i+1).padStart(2,'0')}</div>`).join('');box.querySelectorAll('.ph').forEach(t=>{const i=+t.dataset.i;zoomable(t,names[i],names[i],(i+1)+' / '+names.length)})}
{const N=['render','vista interior','vista exterior','axonometría','collage','detalle'],box=document.getElementById('thumbs'),main=document.getElementById('main'),mc=document.getElementById('mcap'),mn=document.getElementById('mnum');
box.innerHTML=N.map((n,i)=>`<div class="ph" data-i="${i}" style="cursor:pointer;outline-offset:-1px;${i?'':'outline:.5px solid #111;'}background:${i%2?'var(--ph2)':'var(--ph)'}">${String(i+1).padStart(2,'0')}</div>`).join('');
box.querySelectorAll('.ph').forEach(t=>t.addEventListener('click',()=>{const i=+t.dataset.i;main.style.opacity=0;setTimeout(()=>{main.textContent=N[i];main.style.background=t.style.background;main.style.opacity=1},180);mc.textContent=N[i];mn.textContent=String(i+1).padStart(2,'0')+' / 0'+N.length;box.querySelectorAll('.ph').forEach(x=>x.style.outline='');t.style.outline='.5px solid #111'}));}
fill('plans',['planta baja','planta primera','sección a','sección b','alzado','situación']);

const MQ=['maqueta 1:50','maqueta 1:100','detalle','proceso','vista interior','luz','barro','montaje','fragmento','conjunto'],tr=document.getElementById('tr'),cn=document.getElementById('cn');
tr.innerHTML=MQ.map((c,i)=>`<div class="ph" data-i="${i}" style="background:${i%2?'var(--ph2)':'var(--ph)'}">${String(i+1).padStart(2,'0')}</div>`).join('');
tr.querySelectorAll('.ph').forEach(t=>{const i=+t.dataset.i;zoomable(t,MQ[i],MQ[i],(i+1)+' / '+MQ.length)});
let k=0;const vis=()=>innerWidth<=700?4:6;
function mv(d){k=Math.max(0,Math.min(MQ.length-vis(),k+d));const w=tr.children[0].getBoundingClientRect().width+5;tr.style.transform=`translateX(${-k*w}px)`;cn.textContent=(k+1)+'—'+(k+vis())+' / '+MQ.length}
document.getElementById('prev').addEventListener('click',()=>mv(-1));
document.getElementById('next').addEventListener('click',()=>mv(1));
addEventListener('resize',()=>mv(0));mv(0);

const S=[['01','idea'],['02','lugar'],['03','proceso'],['04','materialidad']],acc=document.getElementById('acc');
acc.innerHTML=S.map(([n,t],i)=>`<div class="sb" data-i="${i}"><span class="m">${n}</span><span>${t}</span><span class="m pl" style="text-align:right">+</span></div><div class="tx" id="x${i}"><div><div class="in"><span></span><div><p>texto de explicación sobre ${t}. aquí se cuenta con más detalle, en párrafos cortos, lo que haga falta del proyecto.</p><p>un segundo párrafo, si hace falta.</p></div><div class="ph" data-t="${t}" style="aspect-ratio:4/3">imagen</div></div></div></div>`).join('');
acc.querySelectorAll('.tx .ph').forEach(p=>zoomable(p,p.dataset.t,p.dataset.t,''));
acc.querySelectorAll('.sb').forEach(b=>b.addEventListener('click',()=>{const x=document.getElementById('x'+b.dataset.i),was=x.classList.contains('on');acc.querySelectorAll('.tx').forEach(e=>e.classList.remove('on'));acc.querySelectorAll('.pl').forEach(p=>p.textContent='+');if(!was){x.classList.add('on');b.querySelector('.pl').textContent='−'}}));

zoomable(document.getElementById('me'),'foto','foto','');

document.getElementById('mail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('tu@email.com')}catch(e){}const o=document.getElementById('ok');o.textContent='copiado ✓';setTimeout(()=>o.textContent='',1200)});

const clk=document.getElementById('clk');
function tick(){clk.textContent='bcn '+new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour12:false})}
tick();setInterval(tick,1000);
}
