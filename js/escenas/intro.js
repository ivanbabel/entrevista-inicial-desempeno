// Introducciones 1-4: Guadalupe narra delante de la pizarra (H3, 21-dic). Port del prototipo aprobado
// docs/galeria/intros/intro.html: dibujo media/img/intro-v3.svg (copia de intros/intro-base.svg) y láminas de
// js/escenas-v3/pizarra.js (copia de intros/pizarra.js; todo su texto es literal del Word, tools/comprobar_pizarra.py).
//
// A diferencia del prototipo, la pizarra se pinta de forma determinista desde el tiempo del <audio> del reproductor:
// en cada instante se sabe qué lámina toca y qué elementos ya han salido, así que pausar, saltar o cambiar la
// velocidad no la descuadra.
import { personaje } from '../escenas-v3/anima.js';
import { coloreaIntro } from '../escenas-v3/color.js';
import { PIZARRA } from '../escenas-v3/pizarra.js';
import { ICONOS } from '../../vendor/iconos-lucide.js';

const reducir = () => document.documentElement.dataset.rm === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
let dibujo = null;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONOS[n] || ''}</svg>`;
const FLECHA = '<svg viewBox="0 0 44 24" aria-hidden="true" focusable="false"><path d="M2 12H40M31 4L41 12L31 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BAJA = '<svg viewBox="0 0 24 36" aria-hidden="true" focusable="false"><path d="M12 2V32M4 24L12 33L20 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Maqueta una lámina (todo oculto y con su sitio reservado). Devuelve el html y la lista de cues de cada elemento.
function maquetar(Lm) {
  const lista = [];
  const marca = (cue, html) => { const k = lista.length; lista.push(cue); return html.replace(/^<(\w+)/, `<$1 data-k="${k}"`); };
  const tarjeta = (it, n, extra = '') => marca(it.cue, `<div class="tarjeta oculto ${it.tipo || ''} ${extra}">${n ? `<span class="n">${n}</span>` : ''}${ico(it.icono)}` +
    (it.tipo === 'no' || it.tipo === 'si' ? `<div><span class="t">${cap(it.t)}</span>${it.d ? `<span class="d">${cap(it.d[1])}</span>` : ''}</div>`
      : it.d?.[2] === 'antes' ? `<p class="txt"><span class="d">${cap(it.d[1])}</span> <span class="t">${it.t}</span></p>`   /* 21-dic: una sola frase, seguida */ : `<span class="t">${cap(it.t)}</span>${it.d ? `<span class="d">${cap(it.d[1])}</span>` : ''}`) + '</div>');
  const P = {
    columnas: (g, d = 0) => `<div class="cols" style="--n:${g.items.length}">${g.items.map((it, i) => tarjeta(it, d + i + 1)).join('')}</div>`,
    proceso: (g) => `<div class="cols proceso" style="--plantilla:${g.items.map(() => 'minmax(0,1fr)').join(' auto ')}">` +
      g.items.map((it, i) => (i ? marca(it.cue, `<div class="flecha oculto">${g.enlaces?.[i - 1] ? `<span class="enlace">${g.enlaces[i - 1][1]}</span>` : ''}${FLECHA}</div>`) : '') + tarjeta(it, i + 1)).join('') + '</div>',
    contraste: (g) => `<div class="cols" style="--n:2">${g.items.map(it => tarjeta(it)).join('')}</div>`,
    converge: (g) => `<div class="cols" style="--n:${g.items.length}">${g.items.map((it, i) => tarjeta(it, i + 1)).join('')}</div>` +
      marca(g.resultado.cue, `<div class="baja oculto">${BAJA}${g.resultado.d ? `<span class="enlace">${g.resultado.d[1]}</span>` : ''}</div>`) +
      tarjeta({ ...g.resultado, d: null }, 0, 'resultado'),
    filas: (g) => `<div class="filas">${g.items.map((it, i) => marca(it.cue, `<div class="fila oculto"><span class="num">${i + 1}</span><div class="tarjeta">` +
      `<div>${it.d?.[2] === 'antes' ? `<p class="txt"><span class="d">${cap(it.d[1])}</span> <span class="t">${it.t}</span></p>`   /* 21-dic: una sola frase, seguida */ : `<span class="t">${cap(it.t)}</span>${it.d ? `<span class="d">${cap(it.d[1])}</span>` : ''}`}</div>${ico(it.icono)}</div></div>`)).join('')}</div>`,
    anillo: (g) => {
      const punto = (it, i) => marca(it.cue, `<div class="punto oculto">${ico(it.icono)}<div><span class="nn">0${i + 1}</span> <span class="t">${cap(it.t)}</span>${it.d ? `<br><span class="d">${cap(it.d[1])}</span>` : ''}</div></div>`);
      // 22-dic (persona: «por un lato lo veo apretado y por otro aire»): los puntos se reparten por cantidad de texto
      const largo = g.items.map(it => 30 + it.t.length + (it.d ? it.d[1].length + 12 : 0)), total = largo.reduce((a, b) => a + b, 0);
      let m = 1, mejor = Infinity; for (let k = 1, izq = 0; k < largo.length; k++) { izq += largo[k - 1]; const dif = Math.abs(total - 2 * izq); if (dif < mejor) { mejor = dif; m = k; } }
      return `<div class="anillo"><div class="lado izq">${g.items.slice(0, m).map(punto).join('')}</div>` +
        marca(g.centro.cue, `<div class="aro oculto"><div>${ico(g.centro.icono)}<span>${cap(g.centro.t)}</span></div></div>`) +
        `<div class="lado der">${g.items.slice(m).map((it, i) => punto(it, i + m)).join('')}</div></div>`;
    },
    ciclo: (g) => { const n = g.items.length;
      return `<div class="ciclo2" style="--n:${n}"><div class="cols proceso" style="--plantilla:${g.items.map(() => 'minmax(0,1fr)').join(' auto ')}">` +
        g.items.map((it, i) => (i ? marca(it.cue, `<div class="flecha oculto">${FLECHA}</div>`) : '') + tarjeta(it, i + 1)).join('') + '</div>' +
        marca(g.items[n - 1].cue, `<div class="vuelta oculto"><svg preserveAspectRatio="none" viewBox="0 0 100 30" aria-hidden="true" focusable="false"><path d="M100 0V24H0V3" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/></svg>` +
          `<svg viewBox="0 0 100 30" preserveAspectRatio="xMinYMin meet" style="width:2em;left:-1em" aria-hidden="true" focusable="false"><path d="M10 12L18 2L26 12" transform="translate(-8 0)" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>` +
          `<span>${ico(g.centro.icono)}${cap(g.centro.t)}</span></div>`) + '</div>'; },
  };
  let html = `<h2>${cap(Lm.titulo[1])}</h2>` + (Lm.resumen ? marca(Lm.resumen[0], `<p class="resumen oculto">${cap(Lm.resumen[1])}</p>`) : '') + '<div class="grupos">';
  let num = 0;   // 22-dic: un grupo sin cabecera propia sigue la numeración del anterior (salía 1-2 y otra vez 1-2)
  for (const g of Lm.grupos) { if (g.cabecera) num = 0; html += '<div class="grupo">' + (g.cabecera ? marca(g.cabecera[0], `<p class="cabecera oculto">${cap(g.cabecera[1])}</p>`) : '') + P[g.plantilla](g, num) + '</div>'; num += g.items?.length || 0; }
  html += '</div>' + (Lm.cierre ? marca(Lm.cierre[0], `<p class="cierre oculto">${ico('lightbulb')}<span>${cap(Lm.cierre[1])}</span></p>`) : '');
  return { html, lista };
}

// Texto de una lámina para la transcripción (descripción de lo que se ve)
export function describirLamina(Lm) {
  const t = [];
  const it = (x) => cap(x.d?.[2] === 'antes' ? `${x.d[1]} ${x.t}` : x.t + (x.d ? `: ${x.d[1]}` : ''));
  for (const g of Lm.grupos) {
    if (g.cabecera) t.push(cap(g.cabecera[1]));
    if (g.centro) t.push(cap(g.centro.t));
    t.push(...g.items.map(it));
    if (g.resultado) t.push(it(g.resultado));
  }
  return `En la pizarra, “${cap(Lm.titulo[1])}”` + (Lm.resumen ? ` (${Lm.resumen[1]})` : '') + ': ' + t.join('; ') + '.' + (Lm.cierre ? ` Idea clave: ${cap(Lm.cierre[1])}.` : '');
}
export function laminasDe(id) { return PIZARRA[id] || []; }

export function crearIntro() {
  // antebrazo de la pose «senala» (data-brazo): giro alrededor del codo, en coordenadas de peep. Se anima
  // el atributo, no con WAAPI, para que lo repita también la copia <use> de la capa .v3-delante
  let brazo = null, giroId = 0;
  // 22-dic: el antebrazo gira en el CODO, apoyado en la mesa (antes en el hombro, que se abría): 118° = brazo caído,
  // escondido tras la mesa e idéntico a la pose de reposo; 32° = señala por debajo de la tarjeta sin tapar el texto.
  // tools/narradora-senala.cjs v5
  const REPOSO_BRAZO = 32, GIRO_MAX = 118, CODO = '738 922';   // brazo: el dibujo y las copias del color (sombras)
  const giraBrazo = (desde, hasta, ms, fin) => {
    const pon = (a) => brazo?.forEach(b => { b.setAttribute('transform', `rotate(${a.toFixed(2)} ${CODO})`); const c = b.querySelector('[data-codo]'); if (c) c.style.opacity = Math.max(0, Math.min(1, (80 - a) / 25)).toFixed(2); });
    if (!brazo?.length || reducir()) { pon(hasta); fin?.(); return; }
    const yo = ++giroId, t0 = performance.now();
    const paso = (ahora) => {
      if (yo !== giroId) return;
      const k = Math.min(1, (ahora - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      pon(desde + (hasta - desde) * e);
      if (k < 1) requestAnimationFrame(paso); else fin?.();
    };
    pon(desde); requestAnimationFrame(paso);
  };
  let cabeMano = null, angulo = 32, raiz, svg, piz, rotulo, Pj, laminas = [], ini = {}, actual = -1, horario = [], partes, palabras = [], ro, gestos = [];

  // la letra se reduce hasta que nada se sale de su caja (como en el prototipo)
  const ajusta = () => {
    let k = 1.4; piz.style.setProperty('--k', k);
    const gr = piz.querySelector('.grupos'); if (!gr || !piz.clientHeight) return;
    // 22-dic: ninguna palabra larga («Alcanzables») pegada al borde de su tarjeta; el margen va en la letra (em), no en el ancho
    const justo = () => [...piz.querySelectorAll('.tarjeta')].some(c => { const r = c.getBoundingClientRect(), m = parseFloat(getComputedStyle(c).fontSize) * .4 * (r.width / (c.offsetWidth || 1));
      return [...c.querySelectorAll('.t, .d')].some(e => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].some(q => q.width && (q.left < r.left + m || q.right > r.right - m)); }); });
    const sale = () => piz.scrollHeight > piz.clientHeight + 1 || gr.scrollHeight > gr.clientHeight + 1 || [...piz.querySelectorAll('.aro > div')].some(e => e.scrollWidth > e.clientWidth + 1 || e.offsetHeight > e.parentElement.clientHeight) || [...piz.querySelectorAll('.tarjeta, .punto, .cabecera, .fila')].some(e => e.scrollWidth > e.clientWidth + 1) || justo();
    while (sale() && k > .6) { k -= .03; piz.style.setProperty('--k', k); }
  };
  const ponLamina = (L, animar) => {
    actual = L;
    if (L < 0) { piz.replaceChildren(); horario = []; return; }
    const Lm = laminas[L], { html, lista } = maquetar(Lm);
    piz.innerHTML = html;
    if (animar && !reducir()) piz.firstElementChild.classList.add('entra');
    ajusta(); cabeMano = null;
    // 22-dic: si Montserrat aún no había cargado, se midió con otra letra y las tarjetas salían cortadas: se repite
    const mia = piz.firstElementChild;
    Promise.all(['400', '500', '600', '700'].map(w => document.fonts.load(`${w} 20px Montserrat`))).then(() => document.fonts.ready)
      .then(() => { if (piz.firstElementChild === mia) { ajusta(); cabeMano = null; } }).catch(() => {});
    // horario de aparición: al empezar su frase (no antes de 0,8 s tras la lámina), escalonando los de la misma frase
    const usados = {}, t0 = ini[Lm.cue];
    horario = lista.map((cue, k) => { const n = usados[cue] = (usados[cue] ?? -1) + 1; return { t: Math.max(ini[cue] + .35, t0 + .8) + n * .8, el: piz.querySelector(`[data-k="${k}"]`), vis: false }; });
  };

  return {
    v3: true,
    async montar(escenario, seg, ps) {
      partes = ps;
      raiz = document.createElement('div'); raiz.className = 'v3-lienzo v3-intro';
      raiz.innerHTML = `<p class="v3-rotulo fuera" aria-hidden="true"></p><div class="pizarra" aria-hidden="true"></div>`;
      escenario.appendChild(raiz);
      if (!dibujo) dibujo = fetch('media/img/intro-v3.svg').then(r => r.text());
      raiz.insertAdjacentHTML('afterbegin', await dibujo);
      svg = raiz.querySelector('svg');
      svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
      piz = raiz.querySelector('.pizarra'); rotulo = raiz.querySelector('.v3-rotulo');
      // el motor espera grupos padre #na-boca, #na-cejas, #na-parpados; si el dibujo trae solo las variantes, se agrupan
      const agrupa = (P, grupo, vacia) => {
        if (svg.querySelector(`#${P}-${grupo}`)) return;
        const hijos = [...svg.querySelectorAll(`[id^="${P}-${grupo}-"]`)]; if (!hijos.length) return;
        const g = document.createElementNS(NS, 'g'); g.id = `${P}-${grupo}`;
        hijos[0].before(g); hijos.forEach(h => g.append(h));
        if (vacia && !svg.querySelector(`#${P}-${grupo}-${vacia}`)) { const v = document.createElementNS(NS, 'g'); v.id = `${P}-${grupo}-${vacia}`; g.prepend(v); }
      };
      for (const P of ['na', 'no']) { agrupa(P, 'boca'); agrupa(P, 'cejas'); agrupa(P, 'parpados', 'ninguno'); }
      coloreaIntro(svg);   // 21-dic (persona: «colorea también las introducciones»): mismo color que las escenas
      // 21-dic (persona): Guadalupe narra las 4 introducciones con su voz y su dibujo
      Pj = personaje(svg, 'na', { reducir });
      Pj.expresion({ boca: 'cerrada', cejas: 'neutra', parpados: 'ninguno' });
      // 21-dic: al señalar, el brazo pasa POR DELANTE de la pizarra (el texto va en una capa HTML encima del dibujo): una
      // segunda capa SVG, encima del texto, repite solo la pose «senala» recortada a la zona de la pizarra
      const sn = svg.querySelector('#na-cuerpo-senala');
      // en todo el dibujo, no solo en la pose: las sombras del color guardan copias de la pose en máscaras de <defs>
      brazo = sn ? [...svg.querySelectorAll('[data-brazo]')] : null;
      brazo?.forEach(b => b.setAttribute('transform', `rotate(${REPOSO_BRAZO} ${CODO})`));
      if (sn) {
        const M = svg.getScreenCTM()?.inverse().multiply(sn.parentNode.getScreenCTM());
        const vb = svg.getAttribute('viewBox');
        raiz.insertAdjacentHTML('beforeend', `<svg class="v3-delante" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <defs><clipPath id="cl-delante"><rect x="700" y="0" width="1220" height="918"/></clipPath></defs>
          <g clip-path="url(#cl-delante)"><g transform="${M ? `matrix(${M.a} ${M.b} ${M.c} ${M.d} ${M.e} ${M.f})` : ''}"><use href="#na-cuerpo-senala"/></g></g></svg>`);
      }
      // zona útil de la pizarra, en % del lienzo
      const vb = svg.viewBox.baseVal, area = svg.querySelector('#pizarra-area')?.getBBox() ?? { x: 690, y: 152, width: 1128, height: 662 };
      Object.assign(piz.style, { left: (area.x - vb.x) / vb.width * 100 + '%', top: (area.y - vb.y) / vb.height * 100 + '%',
        width: area.width / vb.width * 100 + '%', height: area.height / vb.height * 100 + '%' });
      const P = partes[0];
      ini = Object.fromEntries(P.cues.map(c => [c.id, c.ini]));
      laminas = PIZARRA[P.id] || [];
      palabras = P.palabras;
      rotulo.textContent = P.rotulo || seg.titulo;
      // gestos: «explica» (consulta sus notas) en una de cada tres frases largas, como en el prototipo
      let largas = 0;
      gestos = P.cues.filter(c => (c.fin - c.ini) > 4 && largas++ % 3 === 1).map(c => [c.ini, c.fin - .5]);
      ro = new ResizeObserver(() => { if (piz.firstChild) { ajusta(); cabeMano = null; } }); ro.observe(piz);
      document.fonts?.ready.then(() => piz.firstChild && ajusta());
      actual = -2;
    },
    tic(i, t, reproduciendo) {
      if (!piz) return;
      // lámina en curso: la última que ha empezado (0,2 s antes de su frase)
      let L = -1; laminas.forEach((Lm, k) => { if (ini[Lm.cue] - .2 <= t) L = k; });
      if (L !== actual) ponLamina(L, reproduciendo);
      for (const h of horario) {
        const ver = h.t <= t;
        if (ver !== h.vis) { h.vis = ver; h.el.classList.toggle('oculto', !ver); h.el.classList.toggle('entra', ver && reproduciendo && !reducir()); }
      }
      rotulo.classList.toggle('fuera', !(t < 3.2));
      // 21-dic (persona): señala la pizarra cuando aparece una tarjeta o un punto (2,4 s), y mira unas veces a cámara
      // («como si se lo dijera a quien lo ve») y otras a la pizarra: al señalar, al cambiar de lámina y en un tramo de
      // cada 8 s. Brazo de Open Peeps (PointingFingerWB), ver tools/narradora-senala.cjs
      // 22-dic: el índice señala por debajo de las tarjetas de la lámina; si no queda hueco, no señala (tapaba texto)
      if (cabeMano === null) { const L0 = raiz.getBoundingClientRect(), ex = L0.width / 1920, ey = L0.height / 1080;
        const bajo = Math.max(0, ...[...piz.querySelectorAll('.tarjeta, .punto, .cabecera, .cierre, .baja, .vuelta')].map(e => e.getBoundingClientRect()).filter(r => r.width && (r.left - L0.left) / ex < 1040).map(r => (r.bottom - L0.top) / ey));
        cabeMano = bajo <= 745; angulo = 32; if (!cabeMano && bajo <= 800) { cabeMano = true; angulo = 41; } }   // más abajo si las tarjetas son altas
      const senala = cabeMano && horario.some(h => h.t <= t && t < h.t + 2.4);
      const g = senala ? 'senala' : gestos.some(([a, b]) => t >= a && t < b) ? 'explica' : 'reposo';
      if (g !== this._g) {
        // 21-dic (persona: «el efecto raro al levantar el brazo… que se vea más orgánico»): el antebrazo sube
        // girando desde el codo (0,52 s) y baja igual (0,42 s) antes de volver a la pose de reposo, en vez de aparecer de golpe
        const antes = this._g; this._g = g;
        if (g === 'senala') { Pj.gesto(g, 600); giraBrazo(GIRO_MAX, angulo, 520); }
        else if (antes === 'senala' && brazo?.length && !reducir()) giraBrazo(angulo, GIRO_MAX, 420, () => { if (this._g === g) Pj.gesto(g, 600); });
        else Pj.gesto(g, 600);
      }
      const t0 = laminas[L] ? ini[laminas[L].cue] - .2 : -99;
      const aPizarra = senala || (t - t0 >= 0 && t - t0 < 1.6) || (t % 8 >= 5.5);
      if (aPizarra !== this._m) { this._m = aPizarra; aPizarra ? Pj.mira(6, -2, 300) : Pj.mira(-6, 0, 300); }
      raiz.dataset.mano = cabeMano ? angulo : 'no';
      Pj.labios(palabras, reproduciendo ? t : -99);
    },
    sinCue() { return ''; },
    terminar() {},
    desmontar() { ro?.disconnect(); Pj?.apaga(); raiz?.remove(); piz = null; }
  };
}
