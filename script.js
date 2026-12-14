// =============================================================
// ALGO · V3
// 1. Entrada: Algo llega a su casa y se presenta (rápido, sin preguntas)
// 2. La casa de Algo: modo algoritmo / modo real y 4 juegos (juegos.js)
// 3. Habla con Algo: te analiza a ti con lo que has hecho y escrito.
//    A la 3.ª pregunta se estropea y te enseña su ficha sobre ti.
// Nada se guarda ni se envía: todo vive en esta pestaña.
// =============================================================

const $ = (s) => document.querySelector(s);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const azar = (l) => l[Math.floor(Math.random() * l.length)];
const limpiar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';

// ---------- poses de Algo (img/pose-N.webp) ----------
const POSE = { quieto: 1, saluda: 2, habla: 3, anda: 4, anda2: 5, empuja: 6, salta: 7, sentado: 8, piensa: 9, rie: 10, sorpresa: 11, saturado: 12, movil: 13, corre: 14, lado: 15, baila: 16, brinco: 17, sentadoSaluda: 18, duerme: 19, senala: 20, tapaOjos: 21, espalda: 22, ladoIzq: 23 };
// las poses 14-23 están en la raíz del repo, las demás en img/
const rutaPose = (n) => `img/pose-${n}.webp`;
Object.values(POSE).forEach((n) => { const i = new Image(); i.src = rutaPose(n); });
function pose(img, nombre) {
  // Algo en alta calidad: solo cambia la cara (ríe o normal); el movimiento lo hace el CSS
  if (img.closest('.cuerpo-hd')) {
    img.dataset.fija = ['rie', 'baila', 'brinco'].includes(nombre) ? 'rie' : 'base';
    img.src = `img/algo-${img.dataset.fija}.webp`;
    return;
  }
  const n = POSE[nombre] || 1;
  img.src = rutaPose(n);
  const cuerpo = img.closest('.cuerpo');
  if (cuerpo) { cuerpo.dataset.pose = n; cuerpo.style.setProperty('--forma', `url(img/pose-${n}.webp)`); }
}

// ---------- Algo habla: mueve la boca un rato ----------
function hablarImg(img, ms) {
  clearInterval(img._boca);
  const fija = () => `img/algo-${img.dataset.fija || 'base'}.webp`;
  let abierta = false;
  img._boca = setInterval(() => { abierta = !abierta && Math.random() > 0.2; img.src = abierta ? 'img/algo-habla.webp' : fija(); }, 130);
  setTimeout(() => { clearInterval(img._boca); img.src = fija(); }, ms);
}
// parpadeo de todos los Algo en alta calidad
(function parpadeoHD() {
  setTimeout(() => {
    document.querySelectorAll('.cuerpo-hd img').forEach((img) => {
      if (img.src.includes('algo-base') && Math.random() > 0.4) {
        img.src = 'img/algo-parpadea.webp';
        setTimeout(() => { if (img.src.includes('parpadea')) img.src = 'img/algo-base.webp'; }, 130);
      }
    });
    parpadeoHD();
  }, 2200 + Math.random() * 2500);
})();

// ---------- Algo está vivo: parpadea ----------
function darVida(c) {
  const img = c.querySelector('img');
  const n = (img.src.match(/pose-(\d+)/) || [0, 1])[1];
  c.dataset.pose = n;
  c.style.setProperty('--forma', `url(img/pose-${n}.webp)`);
  const parpadear = () => {
    c.classList.add('parpadea');
    setTimeout(() => c.classList.remove('parpadea'), 130);
    setTimeout(parpadear, 2200 + Math.random() * 3500);
  };
  setTimeout(parpadear, 1000 + Math.random() * 2000);
}
document.querySelectorAll('.cuerpo:not(.cuerpo-hd)').forEach(darVida);

// =============================================================
// LO QUE ALGO VA SABIENDO DE TI (solo en memoria)
// =============================================================
const huella = { inicio: Date.now(), juegos: {}, objetos: 0, real: 0, algoritmo: 0, teclas: 0, borrados: 0, primeraTecla: 0, ultimaTecla: 0 };

// =============================================================
// CAMBIAR DE ESCENA
// =============================================================
const ESCENAS = ['entrada', 'habitacion', 'hablar'];
function irA(escena) {
  if (!ESCENAS.includes(escena)) escena = 'entrada';
  document.body.dataset.escena = escena;
  setTimeout(actualizarPasos, 0);
  $('#donde').textContent = { entrada: 'entrada', habitacion: 'su casa', peluche: 'tu peluche', hablar: 'hablando con algo' }[escena];
  if (escena === 'entrada') intro();
  if (escena === 'habitacion') entrarHabitacion();
  if (escena === 'hablar') entrarHablar();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-ir]');
  if (!a) return;
  e.preventDefault();
  if (a.dataset.reiniciar) reiniciarChat();
  if (location.hash !== '#' + a.dataset.ir) history.pushState(null, '', '#' + a.dataset.ir);
  irA(a.dataset.ir);
});
window.addEventListener('popstate', () => irA(location.hash.slice(1)));

// los 3 pasos de arriba: dónde estás y qué te falta
let cuadernoVisto = false;
function actualizarPasos() {
  const esc = document.body.dataset.escena;
  const hecho = { 1: jugados.size > 0, 2: chat.terminado, 3: mio.creado };
  const actual = esc === 'hablar' ? 2 : esc === 'habitacion' ? (mio.buscando || mio.creado ? 3 : 1) : 0;
  const sig = [1, 2, 3].find((k) => !hecho[k]);
  document.querySelectorAll('#pasos li').forEach((li) => {
    const n = +li.dataset.paso;
    li.classList.toggle('hecho', !!hecho[n]);
    li.classList.toggle('actual', n === actual);
    li.classList.toggle('siguiente', n === sig && n !== actual);
  });
  document.body.classList.toggle('cuaderno-listo', !!(chat.terminado && chat.aprende !== null));
}

// =============================================================
// 1 · ALGO LLEGA A SU CASA (unos 3 segundos)
// =============================================================
let introEmpezada = false, introLista = false;
const entrada = $('#entrada');
const algoEntra = $('#algo-entra');
const globoEntrada = $('#globo-entrada');

async function escribirGlobo(globo, texto, ms = 28) {
  hablarImg(algoEntra.querySelector('img'), texto.length * ms + 300);
  globo.hidden = true; void globo.offsetWidth;
  globo.textContent = ''; globo.hidden = false;
  for (const l of texto) { globo.textContent += l; await esperar(ms); }
}

async function intro() {
  if (introEmpezada) return;
  introEmpezada = true;
  const img = algoEntra.querySelector('img');
  pose(img, 'corre');
  algoEntra.classList.add('andando');
  const paso = setInterval(() => pose(img, img.src.includes('pose-14') ? 'lado' : 'corre'), 220);
  await esperar(50);
  entrada.classList.add('llega');
  await esperar(1000);
  clearInterval(paso);
  if (introLista) return;
  algoEntra.classList.remove('andando');
  entrada.classList.add('abierta');
  pose(img, 'lado');
  await esperar(160);
  pose(img, 'saluda');
  await escribirGlobo(globoEntrada, ENTRADA.frases[0]);
  await esperar(450);
  if (introLista) return;
  $('#opciones').hidden = false;
  await escribirGlobo(globoEntrada, ENTRADA.frases[1]);
  terminarIntro();
}
function terminarIntro() {
  if (introLista) return;
  introLista = true;
  introEmpezada = true;
  entrada.classList.add('llega', 'abierta', 'lista');
  algoEntra.classList.remove('andando');
  pose(algoEntra.querySelector('img'), 'saluda');
  if (globoEntrada.hidden || !globoEntrada.textContent) { globoEntrada.textContent = ENTRADA.frases[1]; globoEntrada.hidden = false; }
  $('#opciones').hidden = false;
}
$('#saltar').addEventListener('click', terminarIntro);
entrada.addEventListener('pointerdown', (e) => { if (!introLista && !e.target.closest('a')) terminarIntro(); });
algoEntra.addEventListener('click', () => { if (introLista) escribirGlobo(globoEntrada, azar(ENTRADA.toques), 18); });
algoEntra.style.pointerEvents = 'auto';

// =============================================================
// 2 · LA CASA DE ALGO
// =============================================================
const cuarto = $('#cuarto');
const algoCuarto = $('#algo-cuarto');
const imgCuarto = algoCuarto.querySelector('img');
const globoCuarto = $('#globo-cuarto');
let pie = { x: 50, y: 86, esc: 1 };
let andando = false;
let primeraVisita = true;
const jugados = new Set();

function modoActual() { return document.body.classList.contains('modo-real') ? 'real' : 'algoritmo'; }

OBJETOS.forEach((o) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'objeto ' + (o.modo === 'real' ? 'real' : 'alg') + (o.id === 'cuaderno' ? ' cuaderno-obj' : '') + (o.juego ? ' es-juego' : '');
  b.style.setProperty('--x', o.x + '%');
  b.style.setProperty('--y', o.y + '%');
  b.innerHTML = `<span>${o.id === 'cuaderno' ? '✦ el cuaderno de algo' : o.juego ? '✦ ' + JUEGOS[o.juego].titulo : o.nombre}</span>`;
  b.setAttribute('aria-label', o.id === 'cuaderno' ? 'algo escondido' : (o.juego ? `${o.nombre}: jugar a ${JUEGOS[o.juego].titulo}` : o.nombre));
  b.addEventListener('click', () => irObjeto(o));
  $('#objetos').appendChild(b);
});

function colocarAlgo() {
  algoCuarto.style.left = pie.x + '%';
  algoCuarto.style.top = pie.y + '%';
  algoCuarto.style.setProperty('--esc', pie.esc.toFixed(2));
}
function decir(texto) {
  globoCuarto.hidden = true; void globoCuarto.offsetWidth;
  globoCuarto.textContent = texto;
  globoCuarto.style.left = Math.min(Math.max(pie.x, 16), 84) + '%';
  globoCuarto.style.top = Math.max(pie.y - 24 * pie.esc - 1, 14) + '%';
  globoCuarto.hidden = false;
  hablarImg(imgCuarto, Math.min(2400, 400 + texto.length * 40));
}

async function irObjeto(o) {
  if (andando) return;
  andando = true;
  globoCuarto.hidden = true;
  huella.objetos++;
  const x = Math.min(Math.max(o.x + (o.x < 50 ? 7 : -7), 9), 91);
  const y = Math.min(Math.max(o.y + 16, 62), 93);
  algoCuarto.classList.toggle('izquierda', x < pie.x);
  algoCuarto.classList.add('andando');
  pose(imgCuarto, 'corre');
  const paso = setInterval(() => pose(imgCuarto, imgCuarto.src.includes('pose-14') ? 'lado' : 'corre'), 230);
  pie = { x, y, esc: 0.75 + ((y - 62) / 31) * 0.4 };
  colocarAlgo();
  await esperar(1100);
  clearInterval(paso);
  algoCuarto.classList.remove('andando');

  if (o.id === 'cuaderno' && !chat.terminado) {
    pose(imgCuarto, 'tapaOjos');
    decir('mi cuaderno. aun no hay nada tuyo. primero habla conmigo');
  } else if (o.id === 'cuaderno') {
    pose(imgCuarto, 'sorpresa');
    decir('eh! mi cuaderno. no lo leas…');
    await esperar(900);
    abrirCuaderno();
  } else if (o.juego) {
    const modo = modoActual();
    pose(imgCuarto, 'senala');
    decir(JUEGOS[o.juego].antes[modo]);
    await esperar(1100);
    abrirJuego(o.juego, modo);
  } else {
    pose(imgCuarto, modoActual() === 'real' ? 'sorpresa' : 'habla');
    decir(o.algo);
  }
  setTimeout(() => pose(imgCuarto, 'quieto'), 1500);
  andando = false;
}

// si no haces nada, Algo se sienta y luego se duerme
let reposo = 0;
function despertar() {
  clearTimeout(reposo);
  if (document.body.dataset.escena !== 'habitacion') return;
  reposo = setTimeout(() => {
    if (andando || !juego.hidden) return;
    pose(imgCuarto, 'sentadoSaluda');
    reposo = setTimeout(() => { if (!andando && juego.hidden) pose(imgCuarto, 'duerme'); }, 9000);
  }, 8000);
}
cuarto.addEventListener('pointerdown', () => {
  if (imgCuarto.src.includes('pose-19') && !andando) { pose(imgCuarto, 'brinco'); globoCuarto.hidden = true; setTimeout(() => pose(imgCuarto, 'quieto'), 500); }
  despertar();
});

function cambiarModo(real) {
  document.body.classList.toggle('modo-real', real);
  $('#interruptor').setAttribute('aria-pressed', real);
}
$('#interruptor').addEventListener('click', () => {
  const real = !document.body.classList.contains('modo-real');
  cambiarModo(real);
  huella[real ? 'real' : 'algoritmo']++;
  pose(imgCuarto, real ? 'baila' : 'movil');
  decir(real ? 'eh q es esto? esto no sale en mi feed' : 'asi mejor. todo como me lo enseñan');
});

function entrarHabitacion() {
  colocarAlgo();
  pintarPista();
  despertar();
  if (!primeraVisita) return;
  primeraVisita = false;
  pose(imgCuarto, 'saluda');
  cambiarModo(false);
  setTimeout(() => decir('mi casa, como la ve instagram. toca lo q tiene ✦ para jugar. luego hablamos'), 350);
}

// ---------- los juegos ----------
const juego = $('#juego');
let juegoActual = null;
const DURACION = { coche: 20000, julio: 15000, compras: 16000, maqueta: 20000 };

function decirJuego(texto) {
  const g = document.createElement('p');
  g.className = 'globo';
  g.style.cssText = 'left:50%;top:12px;translate:-50% 0;pointer-events:none;z-index:9';
  g.textContent = texto;
  $('#juego-capa').appendChild(g);
  setTimeout(() => g.remove(), 2400);
}


// ---------- pantalla de antes de cada juego: qué haces, con qué y para qué ----------
const TECLA = (t) => `<kbd>${t}</kbd>`;
const RATON = '<svg viewBox="0 0 24 32" width="20" height="26" aria-hidden="true"><rect x="2" y="2" width="20" height="28" rx="10" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 2v11" stroke="currentColor" stroke-width="2.5"/></svg>';
const INICIO = {
  coche: {
    algoritmo: { mando: `${RATON} o ${TECLA('←')} ${TECLA('→')}`, haz: 'Conduce y esquiva lo que cae.', para: 'Instagram te lo tira todo encima: así se siente conducir con el feed.' },
    real: { mando: `${RATON} o ${TECLA('←')} ${TECLA('→')}`, haz: 'Conduce hasta la meta esquivando los conos.', para: 'Lo mismo, sin nada que te distraiga.' }
  },
  compras: {
    algoritmo: { mando: `${RATON} toca`, haz: 'Toca la ropa para vestir a Algo.', para: 'En la tienda de Instagram todo te empuja a comprar.' },
    real: { mando: `${RATON} toca`, haz: 'Toca la ropa para vestir a Algo.', para: 'Aquí no hay precios ni prisas: eliges tú.' }
  },
  maqueta: {
    algoritmo: { mando: `${TECLA('espacio')} o ${RATON} clic`, haz: 'Suelta cada piso justo encima del anterior.', para: 'Los anuncios te caen encima y te hacen fallar.' },
    real: { mando: `${TECLA('espacio')} o ${RATON} clic`, haz: 'Suelta cada piso justo encima del anterior.', para: 'Tranquilo, con cielo y sin avisos: sale mejor.' }
  }
};
const DEMOS = {
  coche: (m) => `<i class="d-carretera"></i><i class="d-cae d-cae1 ${m === 'real' ? 'cono' : 'ad'}"></i><i class="d-cae d-cae2 ${m === 'real' ? 'cono' : 'ad'}"></i><i class="d-coche"></i>${m === 'real' ? '<i class="d-meta"></i>' : ''}`,
  compras: (m) => `<i class="d-algo"></i><span class="d-prenda p1"></span><span class="d-prenda p2"></span><span class="d-prenda p3"></span><i class="d-dedo"></i>${m === 'real' ? '' : '<b class="d-oferta">-50%</b>'}`,
  maqueta: (m) => `<i class="d-piso s1"></i><i class="d-piso s2"></i><i class="d-piso s3"></i><i class="d-piso mov"></i>${m === 'real' ? '<i class="d-nube"></i>' : '<i class="d-cae d-cae1 ad"></i><i class="d-cae d-cae2 ad"></i>'}`
};

const VERSION = {
  algoritmo: { nombre: 'versión instagram', que: 'Así lo vive el algoritmo: te va a tapar todo lo que sale en Instagram (posts, reels, anuncios, avisos). Intenta jugar igual.' },
  real: { nombre: 'versión de verdad', que: 'Así es de verdad: sin anuncios ni nada encima. Solo tú y el juego.' }
};
function abrirJuego(id, modo) {
  cerrarJuego();
  const J = JUEGOS[id];
  cambiarModo(modo === 'real');
  juego.className = 'juego modo-' + modo;
  juego.hidden = false;
  $('#juego-titulo').textContent = J.titulo;
  $('#juego-modo').setAttribute('aria-pressed', modo === 'real');
  $('#juego-modo').onclick = () => abrirJuego(id, modo === 'real' ? 'algoritmo' : 'real');
  $('#juego-ayuda').textContent = J.ayuda[modo];
  $('#juego-final').hidden = true;
  $('#juego-tiempo').style.transform = 'scaleX(1)';
  const zona = $('#juego-zona'), capa = $('#juego-capa');
  zona.innerHTML = ''; capa.innerHTML = '';
  let resultado = null, acabado = false, empezado = false, raf = 0, parar = () => {};
  const dur = DURACION[id];

  // pantalla de antes: qué es y cómo se juega
  $('#inicio-version').textContent = VERSION[modo].nombre;
  $('#inicio-titulo').textContent = J.titulo;
  const I = INICIO[id][modo];
  $('#inicio-demo').className = `demo demo-${id} demo-${modo}`;
  $('#inicio-demo').innerHTML = DEMOS[id](modo);
  $('#inicio-mando').innerHTML = I.mando + `<small>${Math.round(dur / 1000)} s</small>`;
  $('#inicio-como').textContent = I.haz;
  $('#inicio-que').textContent = I.para;
  $('#juego-inicio').hidden = false;
  $('#inicio-empezar').onclick = arrancar;
  setTimeout(() => $('#inicio-empezar').focus(), 50);

  function arrancar() {
    if (empezado) return;
    empezado = true;
    $('#juego-inicio').hidden = true;
    const ctx = {
      modo, zona, capa,
      decir: decirJuego,
      temblor: () => { juego.classList.remove('temblor'); void juego.offsetWidth; juego.classList.add('temblor'); },
      alAcabar: (fn) => { resultado = fn; },
      terminar: () => acabar()
    };
    parar = Juegos[id](ctx);
    zona.querySelectorAll('.cuerpo').forEach(darVida);
    const inicio = performance.now();
    const reloj = () => {
      const t = performance.now() - inicio;
      $('#juego-tiempo').style.transform = `scaleX(${Math.max(0, 1 - t / dur)})`;
      if (t >= dur) acabar(); else raf = requestAnimationFrame(reloj);
    };
    raf = requestAnimationFrame(reloj);
  }

  function acabar() {
    if (acabado) return;
    acabado = true;
    cancelAnimationFrame(raf);
    const res = resultado ? resultado() : { frase: '', cifras: '', huella: {} };
    parar();
    capa.querySelectorAll('.ig, .lluvia').forEach((n) => { n.style.pointerEvents = 'none'; });
    huella.juegos[id + '-' + modo] = res.huella;
    jugados.add(id);
    actualizarPasos();
    pose($('#final-algo'), modo === 'real' ? 'baila' : 'movil');
    $('#final-frase').textContent = res.frase;
    $('#final-cifras').textContent = res.cifras;
    $('#final-dato').textContent = J.dato.texto;
    $('#final-fuente').textContent = J.dato.fuente;
    const otro = modo === 'real' ? 'algoritmo' : 'real';
    $('#final-otro').textContent = `jugar la ${VERSION[otro].nombre}`;
    $('#final-otro').onclick = () => abrirJuego(id, otro);
    $('#juego-final').hidden = false;
  }
  juegoActual = { parar: () => { if (!acabado) { acabado = true; cancelAnimationFrame(raf); parar(); } } };
}
function cerrarJuego() {
  if (juegoActual) juegoActual.parar();
  juegoActual = null;
  juego.hidden = true;
  $('#juego-zona').innerHTML = ''; $('#juego-capa').innerHTML = '';
}
$('#juego-cerrar').addEventListener('click', () => { cerrarJuego(); despuesDeJugar(); });
$('#final-volver').addEventListener('click', () => { cerrarJuego(); despuesDeJugar(); });
function despuesDeJugar() {
  if (!jugados.size) return;
  pose(imgCuarto, 'rie');
  decir(jugados.size >= 3 ? 'ya lo has jugado todo. ven a hablar conmigo' : `vale, ya se cosas de ti. quedan ${3 - jugados.size} juegos. o ven a hablar`);
}

// =============================================================
// 3 · HABLA CON ALGO
// Una conversación con lógica: Algo te cuenta lo que ha deducido
// de lo que has hecho en su casa (con la prueba), tú dices si acierta,
// luego le preguntas tú. A la pregunta «¿me conoces de verdad?» se rompe.
// =============================================================
const chat = { aprende: null, terminado: false, empezado: false, cosas: [], veredicto: [], hechas: new Set() };
const algoImg = $('#algo-hablar');
// Algo en el chat: 4 fotos iguales en las que solo cambia la cara (base, habla, parpadea, rie)
['base', 'habla', 'parpadea', 'rie'].forEach((n) => { const i = new Image(); i.src = `img/algo-${n}.webp`; });
let caraFija = 'base', boca = 0;
function cara(n) { caraFija = n === 'rie' || n === 'baila' ? 'rie' : 'base'; algoImg.src = `img/algo-${caraFija}.webp`; }
function moverBoca(ms) {
  clearInterval(boca);
  let abierta = false;
  boca = setInterval(() => { abierta = !abierta && Math.random() > 0.2; algoImg.src = `img/algo-${abierta ? 'habla' : caraFija}.webp`; }, 130);
  setTimeout(() => { clearInterval(boca); algoImg.src = `img/algo-${caraFija}.webp`; }, ms);
}
(function parpadeo() {
  setTimeout(() => {
    if (caraFija === 'base' && algoImg.src.includes('algo-base')) { algoImg.src = 'img/algo-parpadea.webp'; setTimeout(() => { if (algoImg.src.includes('parpadea')) algoImg.src = `img/algo-${caraFija}.webp`; }, 130); }
    parpadeo();
  }, 2500 + Math.random() * 3000);
})();
const log = $('#chat-log');
const opcionesChat = $('#chat-opciones');

function entrarHablar() {
  cara('quieto');
  if (!chat.empezado) { chat.empezado = true; empezarChat(); }
}

// Algo te mira: se inclina un poco hacia el ratón
document.addEventListener('pointermove', (e) => {
  if (document.body.dataset.escena !== 'hablar') return;
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  const c = algoImg.closest('.cuerpo');
  c.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg');
  c.style.setProperty('--rx', (-y * 6).toFixed(1) + 'deg');
});

function burbuja(quien, texto) {
  const p = document.createElement('p');
  p.className = 'msg msg-' + quien;
  p.textContent = texto;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  return p;
}
// Algo escribe: primero los tres puntos, luego el mensaje entero, sin cambiar de cara a cada letra
async function algoDice(texto, gesto = 'base') {
  const p = burbuja('algo', '');
  p.classList.add('escribiendo');
  p.innerHTML = '<i></i><i></i><i></i>';
  await esperar(Math.min(900, 300 + texto.length * 10));
  p.classList.remove('escribiendo');
  p.textContent = texto;
  log.scrollTop = log.scrollHeight;
  cara(gesto);
  // mueve la boca mientras "lo dice"
  const dura = Math.min(2600, 500 + texto.length * 40);
  $('#hablar-algo').classList.add('hablando');
  moverBoca(dura);
  await esperar(dura);
  $('#hablar-algo').classList.remove('hablando');
}
function tuDices(texto) { burbuja('tu', texto); }
function opciones(lista) {
  opcionesChat.innerHTML = '';
  return new Promise((res) => lista.forEach(([texto, valor]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = texto;
    b.onclick = () => { opcionesChat.innerHTML = ''; tuDices(texto); res(valor); };
    opcionesChat.appendChild(b);
  }));
}

// ---------- lo que Algo deduce de ti: [prueba, conclusión] ----------
function observar() {
  const o = [];
  const j = huella.juegos;
  const ca = j['coche-algoritmo'], cr = j['coche-real'];
  const pa = j['compras-algoritmo'], pr = j['compras-real'];
  const ma = j['maqueta-algoritmo'], mr = j['maqueta-real'];
  const n = (k, uno, varios) => `${k} ${k === 1 ? uno : varios}`;
  if (ca) o.push(ca.tocados ? [`en el coche de instagram te paraste a mirar ${n(ca.tocados, 'anuncio', 'anuncios')}`, 'te enganchan los reels'] : [`en el coche de instagram cerraste ${n(ca.cerrados, 'anuncio', 'anuncios')} en segundos`, 'ves tantos anuncios que ya los cierras sin mirar']);
  if (pa) o.push(pa.cesta > 0 ? [`en la tienda metiste ${euros(pa.cesta)} en la cesta en unos segundos`, 'compras por impulso'] : ['en la tienda dijiste que no a todo', 'eres dificil de convencer']);
  if (ma) o.push([`mientras hacias la maqueta te saltaron ${n(ma.avisos, 'anuncio', 'anuncios')}`, 'te distraes con el movil']);
  if (cr) o.push(cr.meta ? ['en el coche de verdad llegaste a la meta', 'conduces mejor cuando nada te distrae'] : ['en el coche de verdad no llegaste a la meta', 'vas a tu ritmo, sin prisa']);
  if (pr) o.push(['te vestiste sin mirar ningun precio', 'vas a tu rollo con la ropa']);
  if (mr) o.push([`hiciste una maqueta de ${n(mr.pisos, 'piso', 'pisos')} sin prisa`, 'tienes paciencia']);
  const ahora = new Date(), h = ahora.getHours();
  const hora = `${h}:${String(ahora.getMinutes()).padStart(2, '0')}`;
  o.push([`son las ${hora} y estas aqui`, h >= 22 || h < 6 ? 'a estas horas sueles estar con el movil' : h < 12 ? 'miras el movil nada mas levantarte' : 'por la tarde haces mucho scroll']);
  o.push(matchMedia('(pointer: coarse)').matches ? ['me estas mirando desde un movil', 'no sueltas el movil'] : ['me estas mirando desde un ordenador', 'pasas muchas horas delante de una pantalla']);
  if (huella.objetos > 2) o.push([`has tocado ${huella.objetos} cosas de mi casa`, 'te gusta cotillear']);
  return o.slice(0, 3);
}

async function empezarChat() {
  log.innerHTML = '';
  $('#ficha').hidden = true;
  cara('saluda');
  await algoDice('hola. soy algo, el algoritmo', 'saluda');
  await algoDice(jugados.size ? 'he estado mirando lo que hacias en mi casa' : 'no has jugado en mi casa, pero ya se cosas de ti igual', 'quieto');
  await algoDice('¿te cuento lo que he aprendido de ti?', 'piensa');
  let r = await opciones([['sí, cuéntamelo', 'si'], ['no, gracias', 'no']]);
  if (r === 'no') {
    chat.aprende = false;
    await algoDice('vale, no lo cuento', 'tapaOjos');
    await algoDice('pero instagram no te lo pregunta. lo hace igual', 'quieto');
    r = await opciones([['bueno, cuéntamelo', 'si'], ['volver a su casa', 'salir']]);
    if (r === 'salir') { chat.terminado = true; history.pushState(null, '', '#habitacion'); irA('habitacion'); return; }
  }
  chat.aprende = true;
  chat.cosas = observar();
  for (const [prueba, conclusion] of chat.cosas) {
    await algoDice(prueba, 'quieto');
    await algoDice(`asi que ${conclusion}. ¿acierto?`, 'piensa');
    const v = await opciones([['sí', 'si'], ['no', 'no']]);
    chat.veredicto.push(v);
    await algoDice(v === 'si' ? azar(['lo sabia', 'bien. apuntado']) : azar(['me da igual, ya lo he apuntado', 'me fio mas de lo que haces que de lo que dices']), v === 'si' ? 'rie' : 'quieto');
  }
  await algoDice('ahora pregúntame tú', 'saluda');
  preguntasTu();
}

const PREGUNTAS = {
  como: ['¿cómo lo sabes?', ['por lo que haces: lo que tocas, cuanto tardas, a que hora entras, desde donde', 'no hace falta que me digas nada']],
  para: ['¿para qué lo quieres?', ['para enseñarte cosas que te hagan quedarte mas rato', 'y anuncios. casi todo lo que gana instagram sale de la publicidad']]
};
async function preguntasTu() {
  const lista = Object.entries(PREGUNTAS).filter(([k]) => !chat.hechas.has(k)).map(([k, v]) => [v[0], k]);
  lista.push(['¿me conoces de verdad?', 'conoces']);
  const r = await opciones(lista);
  if (r === 'conoces') return romperse();
  chat.hechas.add(r);
  for (const t of PREGUNTAS[r][1]) await algoDice(t, 'quieto');
  preguntasTu();
}

// ---------- se rompe ----------
async function romperse() {
  await algoDice('claro que si. eres…', 'quieto');
  document.body.classList.add('saturando');
  cara('saturado');
  const lio = ['te gustan los perros', 'no. los coches', 'madrugas', 'no. trasnochas', 'vas a comprar una freidora', 'eres… eres…'];
  for (const t of lio) { burbuja('algo', t).classList.add('roto'); await esperar(380); }
  document.body.classList.remove('saturando');
  await esperar(300);
  const noes = chat.veredicto.filter((v) => v === 'no').length;
  await algoDice('vale. no. no te conozco', 'sentado');
  await algoDice(noes ? `me has dicho que no ${noes} ${noes === 1 ? 'vez' : 'veces'} y aun asi lo he apuntado todo` : 'solo se lo que haces. y con eso te calculo', 'sentado');
  chat.terminado = true;
  mostrarFicha();
}

function mostrarFicha() {
  const noes = chat.veredicto.filter((v) => v === 'no').length;
  $('#ficha-frase').textContent = noes
    ? `Has dicho que no a ${noes} de ${chat.cosas.length}. Instagram no te conoce: te calcula.`
    : 'Ha acertado, pero solo con lo que has hecho aquí unos minutos. Imagina con años de datos.';
  $('#ficha-lista').innerHTML = chat.cosas.map(([, c], i) => `<li><span>${c}</span><b class="v-${chat.veredicto[i]}">${chat.veredicto[i] === 'si' ? 'sí' : 'no'}</b></li>`).join('');
  opcionesChat.innerHTML = '';
  $('#ficha').hidden = false;
  actualizarPasos();
}

function reiniciarChat() {
  Object.assign(chat, { aprende: null, terminado: false, empezado: false, cosas: [], veredicto: [], hechas: new Set() });
  mio.puestas.clear(); mio.animal = 'oso'; mio.creado = false; mio.buscando = false; miAvatar.hidden = true; muneco.hidden = true;
  try { localStorage.removeItem('algo-avatar'); } catch (e) {}
  log.innerHTML = ''; opcionesChat.innerHTML = '';
  $('#ficha').hidden = true;
}

$('#ficha-buscar').addEventListener('click', empezarBusqueda);

// contexto: de qué va la web
const contexto = $('#contexto');
$('#contexto-abrir').addEventListener('click', () => { contexto.hidden = false; $('#contexto-cerrar').focus(); });
$('#contexto-cerrar').addEventListener('click', () => { contexto.hidden = true; });
contexto.addEventListener('pointerdown', (e) => { if (e.target === contexto) contexto.hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !contexto.hidden) { contexto.hidden = true; e.stopImmediatePropagation(); } }, true);

// ESC: sale del juego
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!juego.hidden) { cerrarJuego(); despuesDeJugar(); }
});


// =============================================================
// TU AVATAR: al acabar el chat, Algo esconde un muñeco en la casa.
// Al encontrarlo se abre el creador (capas transparentes que encajan
// sobre el mismo cuerpo) y tu avatar se queda andando por la habitación.
// =============================================================
const AVATAR = {
  animales: ['oso', 'conejo', 'gato', 'zorro', 'pato'],
  // orden de capas, de abajo arriba
  orden: ['mochila', 'peto', 'sudadera', 'bufanda', 'pajarita', 'mejillas', 'gafas-redondas', 'gafas-sol', 'gorro', 'gorra', 'lazo', 'auriculares'],
  nombres: { gorro: 'gorro de lana', gorra: 'gorra', lazo: 'lazo', 'gafas-redondas': 'gafas redondas', 'gafas-sol': 'gafas de sol', mejillas: 'mejillas', sudadera: 'sudadera', peto: 'peto', bufanda: 'bufanda', mochila: 'mochila', auriculares: 'auriculares', pajarita: 'pajarita' },
  pestanas: { cabeza: ['gorro', 'gorra', 'lazo'], cara: ['gafas-redondas', 'gafas-sol', 'mejillas'], ropa: ['sudadera', 'peto', 'bufanda'], complementos: ['mochila', 'auriculares', 'pajarita'] },
  // piezas que no se pueden llevar a la vez
  excluyentes: [['gorro', 'gorra', 'lazo'], ['gafas-redondas', 'gafas-sol'], ['sudadera', 'peto']]
};
AVATAR.todas = Object.values(AVATAR.pestanas).flat();
AVATAR.ruta = (animal, pieza) => `avatar/${animal}/${pieza}.webp`;
AVATAR.todos = AVATAR.animales.flatMap((a) => ['base', ...AVATAR.todas].map((p) => AVATAR.ruta(a, p)));
const mio = { animal: 'oso', puestas: new Set(), pestana: 'cabeza', creado: false, buscando: false };
try { const g = JSON.parse(localStorage.getItem('algo-avatar') || 'null'); if (g && AVATAR.animales.includes(g.animal)) { mio.animal = g.animal; g.puestas.forEach((p) => mio.puestas.add(p)); } } catch (e) {}

function capasAvatar(animal, puestas) {
  const ps = AVATAR.orden.filter((p) => puestas.has(p));
  return [AVATAR.ruta(animal, 'base'), ...ps.map((p) => AVATAR.ruta(animal, p))].map((r) => `<img src="${r}" alt="" draggable="false">`).join('');
}

// ---- el muñeco escondido en la habitación ----
const MUNECO_POS = { algoritmo: { x: 63, y: 83 }, real: { x: 63, y: 83 } };
const muneco = document.createElement('button');
muneco.type = 'button'; muneco.className = 'muneco-escondido'; muneco.hidden = true;
muneco.setAttribute('aria-label', 'un peluche tapado con un paño');
muneco.innerHTML = '<img src="img/muneco-tapado.webp" alt="" onerror="this.onerror=null;this.src=\'muneco-tapado.webp\'">';
muneco.addEventListener('click', encontrarMuneco);
$('#objetos').appendChild(muneco);
function colocarMuneco() {
  const p = MUNECO_POS[modoActual()];
  muneco.style.setProperty('--x', p.x + '%'); muneco.style.setProperty('--y', p.y + '%');
}
function empezarBusqueda() {
  mio.buscando = true;
  muneco.hidden = false; colocarMuneco();
  muneco.classList.remove('late');
  clearTimeout(muneco._t); muneco._t = setTimeout(() => muneco.classList.add('late'), 14000);
  history.pushState(null, '', '#habitacion'); irA('habitacion');
  pintarPista();
  setTimeout(() => decir('he escondido algo. busca bien'), 700);
}
async function encontrarMuneco() {
  if (andando || !mio.buscando) return;
  mio.buscando = false; muneco.hidden = true; clearTimeout(muneco._t);
  pose(imgCuarto, 'sorpresa');
  decir('lo has encontrado! ahora es tuyo');
  pintarPista();
  await esperar(1100);
  abrirCreador();
}

// ---- el creador ----
const creador = $('#creador');
function pintarCreador() {
  $('#av-lienzo').innerHTML = capasAvatar(mio.animal, mio.puestas);
  $('#av-animales').innerHTML = AVATAR.animales.map((a) => `<button type="button" class="av-animal${a === mio.animal ? ' sel' : ''}" data-animal="${a}" aria-label="${a}"><img src="${AVATAR.ruta(a, 'base')}" alt=""><span>${a}</span></button>`).join('');
  $('#av-pestanas').innerHTML = Object.keys(AVATAR.pestanas).map((p) => `<button type="button" class="av-pestana${p === mio.pestana ? ' sel' : ''}" data-pestana="${p}">${p}</button>`).join('');
  $('#av-piezas').innerHTML = AVATAR.pestanas[mio.pestana].map((p) => `<button type="button" class="av-pieza${mio.puestas.has(p) ? ' sel' : ''}" data-pieza="${p}">${AVATAR.nombres[p]}</button>`).join('');
}
function abrirCreador() { creador.hidden = false; pintarCreador(); }
creador.addEventListener('click', (e) => {
  const an = e.target.closest('[data-animal]'), pe = e.target.closest('[data-pestana]'), pi = e.target.closest('[data-pieza]');
  if (an) mio.animal = an.dataset.animal;
  if (pe) mio.pestana = pe.dataset.pestana;
  if (pi) {
    const p = pi.dataset.pieza;
    if (mio.puestas.has(p)) mio.puestas.delete(p);
    else { AVATAR.excluyentes.forEach((g) => { if (g.includes(p)) g.forEach((o) => mio.puestas.delete(o)); }); mio.puestas.add(p); }
  }
  if (an || pe || pi) pintarCreador();
});
$('#av-azar').addEventListener('click', () => {
  mio.puestas.clear();
  AVATAR.todas.forEach((p) => { if (Math.random() < 0.3) { AVATAR.excluyentes.forEach((g) => { if (g.includes(p)) g.forEach((o) => mio.puestas.delete(o)); }); mio.puestas.add(p); } });
  pintarCreador();
});
$('#av-descargar').addEventListener('click', async () => {
  const c = document.createElement('canvas'); c.width = c.height = 320;
  const g = c.getContext('2d');
  const rutas = [AVATAR.ruta(mio.animal, 'base'), ...AVATAR.orden.filter((p) => mio.puestas.has(p)).map((p) => AVATAR.ruta(mio.animal, p))];
  for (const r of rutas) await new Promise((ok) => { const i = new Image(); i.onload = () => { g.drawImage(i, 0, 0); ok(); }; i.onerror = ok; i.src = r; });
  const a = document.createElement('a'); a.download = 'mi-avatar.png'; a.href = c.toDataURL('image/png'); a.click();
});
$('#av-listo').addEventListener('click', () => {
  creador.hidden = true; mio.creado = true;
  try { localStorage.setItem('algo-avatar', JSON.stringify({ animal: mio.animal, puestas: [...mio.puestas] })); } catch (e) {}
  ponerMiAvatar(); pintarPista(); actualizarPasos();
  pose(imgCuarto, 'rie'); decir('que guapo! llevalo a donde quieras. tocalo');
});

// ---- tu avatar andando por la habitación ----
const miAvatar = document.createElement('div');
miAvatar.className = 'mi-avatar'; miAvatar.hidden = true;
$('#cuarto').appendChild(miAvatar);
let miPie = { x: 62, y: 84, esc: 1 }, miAndando = false;
function ponerMiAvatar() {
  miAvatar.innerHTML = `<span class="av-sombra"></span><span class="av-cuerpo">${capasAvatar(mio.animal, mio.puestas)}</span>`;
  miAvatar.hidden = false; colocarMiAvatar();
}
function colocarMiAvatar() {
  miAvatar.style.left = miPie.x + '%'; miAvatar.style.top = miPie.y + '%';
  miAvatar.style.setProperty('--esc', miPie.esc.toFixed(2));
}
async function irMiAvatar(x, y) {
  if (miAndando) return;
  miAndando = true;
  y = Math.min(Math.max(y, 62), 93); x = Math.min(Math.max(x, 8), 92);
  miAvatar.classList.toggle('izquierda', x < miPie.x);
  miAvatar.classList.add('andando');
  miPie = { x, y, esc: 0.75 + ((y - 62) / 31) * 0.4 };
  colocarMiAvatar();
  await esperar(1150);
  miAvatar.classList.remove('andando'); miAndando = false;
}
// tocar el suelo (no un objeto) lleva a tu avatar hasta ahí; tocarlo a él lo hace saltar
cuarto.addEventListener('click', (e) => {
  if (!mio.creado || e.target.closest('.objeto, .muneco-escondido')) return;
  const r = cuarto.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
  if (e.target.closest('.mi-avatar')) { miAvatar.classList.add('salta'); setTimeout(() => miAvatar.classList.remove('salta'), 600); return; }
  irMiAvatar(x, y);
});
// si tocas un objeto, tu avatar también se acerca
document.addEventListener('click', (e) => {
  const o = e.target.closest('.objeto');
  if (!o || !mio.creado) return;
  const x = parseFloat(o.style.getPropertyValue('--x')), y = parseFloat(o.style.getPropertyValue('--y'));
  irMiAvatar(x + (x < 50 ? -8 : 8), y + 16);
});
// al cambiar de habitación, vuelve a colocar el muñeco escondido
$('#interruptor').addEventListener('click', () => { if (mio.buscando) colocarMuneco(); });
setTimeout(() => AVATAR.todos.forEach((r) => { const i = new Image(); i.src = r; }), 4000);

function pintarPista() {
  let txt;
  if (mio.buscando) txt = '<b>Algo ha escondido algo en su casa.</b> Mira bien: ¿qué antes no estaba?';
  else if (mio.creado) txt = '<b>Este es tu avatar.</b> Toca el suelo para moverlo, tócalo a él para que salte.';
  else txt = '<b>Explora la casa de Algo.</b> Las cosas marcadas con ✦ son juegos. Cuando acabes, habla con él.';
  $('#pista').innerHTML = txt;
  $('#ir-final').hidden = !mio.creado;
  actualizarPasos();
}

// =============================================================
// EMPEZAR
// =============================================================
const inicio = location.hash.slice(1);
if (inicio === 'hablar' || inicio === 'habitacion') terminarIntro();
irA(inicio || 'entrada');
