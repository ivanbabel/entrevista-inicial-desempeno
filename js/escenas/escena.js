// Escenas 1-6 con el dibujo v3 (Open Peeps en el despacho, a color) dentro del reproductor de la píldora (H3, 21-dic).
// Porta a la píldora los prototipos aprobados de la galería: docs/galeria/escena-v3/escena-1.html (escena 1, con la
// entrada de Gonzaga por la puerta) y escena.html + direccion.js (escenas 2-6). El dibujo, el motor de personajes, el
// color y la dirección de las escenas 2-6 se copian a js/escenas-v3/ con tools/copiar-escenas.mjs (no se editan aquí).
//
// Reloj: el del <audio> del reproductor. El reproductor llama a tic(parte, t, reproduciendo) en cada fotograma y al
// pausar o saltar. Las acciones son de «una vez» (como en los prototipos); si el tiempo salta (barra, ←/→, capítulos),
// la escena se reconstruye: se restablece y se vuelven a lanzar, sin sonido, todas las acciones anteriores al instante.
import { personaje } from '../escenas-v3/anima.js';
import { colorea } from '../escenas-v3/color.js';
import { DIRECCION } from '../escenas-v3/direccion.js';
import { SedaVista } from './seda.js';
import { direccionE1 } from './direccion-e1.js';

const reducir = () => document.documentElement.dataset.rm === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
let dibujo = null;   // el SVG se descarga una vez
export async function textoDibujo(url = 'media/img/escena-v3.svg') {
  if (!dibujo) dibujo = fetch(url).then(r => { if (!r.ok) throw new Error('No se pudo cargar ' + url); return r.text(); });
  return dibujo;
}

// Inserta el dibujo coloreado en `cont` y devuelve el <svg> (también lo usa la portada)
export async function ponerDibujo(cont, { aspecto = 'xMidYMid slice' } = {}) {
  cont.insertAdjacentHTML('afterbegin', await textoDibujo());
  const svg = cont.querySelector('svg');
  svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('preserveAspectRatio', aspecto);
  svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
  svg.classList.add('v3-dibujo');
  colorea(svg);   // 21-dic: la píldora va a color (color.js, el mismo de escena-1.html?color=1)
  return svg;
}

// Planos de cámara (mismos cálculos que los prototipos)
export function planos(svg) {
  const $ = (s) => svg.querySelector(s);
  const vb0 = svg.viewBox.baseVal, TODO = [vb0.x, vb0.y, vb0.width, vb0.height];
  const caja = (sel) => $(sel).getBBox();
  const plano = (id, ancho = 1000, arriba = .22) => { const b = caja(`#${id}-cabeza`), h = ancho * 9 / 16, cx = b.x + b.width / 2 + (id === 'g' ? 20 : -60)   /* 22-dic: con 60 asomaban por la derecha los dedos de Gonzaga */ ; return [cx - ancho / 2, b.y - h * arriba, ancho, h]; };
  const dos = (() => { const bg = caja('#g-cabeza'), bx = caja('#x-cabeza'); const x0 = Math.min(bg.x, bx.x) - 230, x1 = Math.max(bg.x + bg.width, bx.x + bx.width) + 230, w = x1 - x0, h = w * 9 / 16; return [x0, Math.min(bg.y, bx.y) - h * .16, w, h]; })();
  const pc = (() => { const b = caja('#monitor-seda'), w = 820, h = w * 9 / 16; return [b.x + b.width / 2 - w * .55, b.y + b.height * .45 - h * .5, w, h]; })();
  return { todo: TODO, dos, g: plano('g'), x: plano('x'), gp: plano('g', 1000, .02), pc };
}

export function crearEscena() {
  let raiz, svg, G, X, XP, seda, rotulo, tarjetaEl, CAM, seg, partes, sonidoOn, ultimo = null, camAnim = 0, camNombre = '';
  let porParte = [];   // [{ acciones: [[t, fn, hecho]], palG, palX, palXP, emo, sinCue }]
  let reproduciendoAntes = false, rehaciendo = false, colaFin = [];

  const pon = (v) => svg.setAttribute('viewBox', v.map(n => n.toFixed(1)).join(' '));
  const camara = (n, { corte = true, dur = 1200 } = {}) => {
    if (n === camNombre) return; camNombre = n;
    const fin = CAM[n], ini = svg.getAttribute('viewBox').split(/\s+/).map(Number), t0 = performance.now();
    cancelAnimationFrame(camAnim);
    if (rehaciendo || reducir()) { pon(fin); return; }
    const ease = (k) => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    if (corte) {   // corte seco + empuje lento del 2 % durante el plano
      const fin2 = [fin[0] + fin[2] * .01, fin[1] + fin[3] * .01, fin[2] * .98, fin[3] * .98];
      const paso = (t) => { const k = Math.min(1, (t - t0) / 6000); pon(fin.map((v, i) => v + (fin2[i] - v) * k)); if (k < 1) camAnim = requestAnimationFrame(paso); };
      pon(fin); if (n !== 'dos' && n !== 'todo') camAnim = requestAnimationFrame(paso);
    } else {        // reencuadre suave
      const paso = (t) => { const k = ease(Math.min(1, (t - t0) / dur)); pon(ini.map((v, i) => v + (fin[i] - v) * k)); if (k < 1) camAnim = requestAnimationFrame(paso); };
      camAnim = requestAnimationFrame(paso);
    }
  };
  const tarjeta = (o) => { if (!o) { tarjetaEl.hidden = true; return; } rotulo.classList.add('fuera'); tarjetaEl.innerHTML = `<b>${o[0]}:</b> ${o[1]}`; tarjetaEl.hidden = false; };
  const marca = (ms) => G.marca(ms);

  // Restablece el estado de partida de la escena (el de la acción 0 de los prototipos)
  const restablecer = () => {
    camNombre = ''; tarjeta(null); seda.pintar(null);
    svg.querySelectorAll('[id$="-check"]').forEach(c => { c.getAnimations().forEach(a => a.cancel()); c.style.strokeDasharray = 1; c.style.strokeDashoffset = 1; });
    for (const P of [G, X]) { P.para(); P.gesto('reposo', 10); P.expresion({ boca: 'cerrada', cejas: 'neutra', parpados: 'ninguno' }); P.gira(0, 10); }
    G.mira(-1.5, 0); X.mira(1.5, 0);
    const sentado = svg.querySelector('#gonzaga'), pie = svg.querySelector('#gonzaga-pie'), puerta = svg.querySelector('#puerta-abierta');
    for (const el of [sentado, pie, puerta]) if (el) { el.getAnimations().forEach(a => a.cancel()); el.style.opacity = ''; }
    if (sentado) sentado.style.display = '';
    if (pie) pie.style.display = 'none';
    if (puerta) puerta.style.display = 'none';
    camara('dos');
  };

  // Acciones de una parte de las escenas 2-6 (port de accionesDe() de escena.html)
  const accionesDe = (P, primera) => {
    const cue = (id) => P.cues.find(c => c.id === id);
    const D = DIRECCION[P.id]({ cue, G, X, seda, tarjeta, camara, marca });
    const pend = [];
    const A = [[0, () => {
      camara('dos'); tarjeta(null); seda.pintar(null);
      G.gesto('reposo', 10); X.gesto('reposo', 10);
      svg.querySelectorAll('[id$="-check"]').forEach(c => { c.getAnimations().forEach(a => a.cancel()); c.style.strokeDasharray = 1; c.style.strokeDashoffset = 1; });
      G.expresion({ boca: 'cerrada', cejas: 'neutra', parpados: 'ninguno' }); X.expresion({ boca: 'cerrada', cejas: 'neutra', parpados: 'ninguno' });
      G.mira(-1.5, 0); X.mira(1.5, 0);
    }]];
    for (const c of P.cues) {
      const quien = c.voz === 'Guadalupe' ? 'g' : 'x', Pp = quien === 'g' ? G : X, O = quien === 'g' ? X : G, d = (c.fin - c.ini) * 1000;
      const o = D.cues[c.id] || {};
      const porDefecto = quien === 'g' ? (d > 2600 ? 'explica' : null) : (d > 4200 ? 'una' : null);
      const gesto = 'gesto' in o ? o.gesto : porDefecto, golpes = o.golpes ?? true;
      A.push([c.ini, () => {
        camara(o.cam || 'dos');
        if (gesto) { Pp.gesto(gesto, 520, 120); if (golpes && d > 1800 && !rehaciendo) Pp.golpes(d - 400, quien === 'g' ? 'L' : 'R', gesto); }
        if (o.emocion) Pp.expresion(o.emocion);
        if (o.mira) Pp.mira(...o.mira); else Pp.mira(quien === 'g' ? -1.5 : 1.5, 0);
        O.mira(quien === 'g' ? -1.5 : 1.5, 0); if (d > 1500 && !rehaciendo) O.asiente(.7, d * .45);
      }]);
      // última frase: los brazos bajan justo con el corte al plano de los dos (un solo cambio, no dos seguidos)
      if (gesto && c === P.cues[P.cues.length - 1]) pend.push([c.fin + .5, () => Pp.gesto('reposo', 10)]);
      else if (gesto) pend.push([c.fin + (o.suelta ?? .35), () => { const sig = P.cues[P.cues.indexOf(c) + 1]; if (!sig || sig.voz !== c.voz || !(D.cues[sig.id]?.gesto ?? true)) Pp.gesto('reposo', 520); }]);
    }
    const fin = P.cues[P.cues.length - 1].fin;
    A.push([fin + .5, () => camara('dos')]);
    return { acciones: A.concat(pend, D.extra).sort((a, b) => a[0] - b[0]), sinCue: D.rotuloFinal ? { t: D.rotuloFinal[0], texto: D.rotuloFinal[1].replace(/<[^>]+>/g, '') } : null };
  };

  // Golpes en la puerta (sintetizados, como en el prototipo); solo con la locución sonando y sin silenciar
  let ac = null;
  const golpe = () => {
    if (rehaciendo || !sonidoOn()) return;
    try {
      ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'triangle'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(70, t + .08);
      f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.6, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
      o.connect(f).connect(g).connect(ac.destination); o.start(t); o.stop(t + .2);
    } catch { /* sin audio: no pasa nada */ }
  };

  // Lanza las acciones pendientes de la parte i hasta el instante t
  const lanzar = (i, t) => { for (const a of porParte[i].acciones) if (a[0] <= t && !a.hecho) { a.hecho = true; try { a[1](); } catch (e) { console.error('[escena]', e); } } };
  // Reconstruye el estado en (i, t): restablece y lanza en silencio todo lo anterior
  const rehacer = (i, t) => {
    colaFin.forEach(clearTimeout); colaFin = [];
    rehaciendo = true;
    porParte.forEach(p => p.acciones.forEach(a => { a.hecho = false; }));
    restablecer();
    for (let k = 0; k < i; k++) lanzar(k, Infinity);
    lanzar(i, t);
    rehaciendo = false;
  };

  return {
    v3: true,
    async montar(escenario, s, ps, { sonido }) {
      seg = s; partes = ps; sonidoOn = sonido;
      raiz = document.createElement('div'); raiz.className = 'v3-lienzo';
      raiz.innerHTML = `<p class="v3-rotulo fuera" aria-hidden="true"></p><p class="v3-objetivo" aria-hidden="true" hidden></p>`;
      escenario.appendChild(raiz);
      svg = await ponerDibujo(raiz);
      rotulo = raiz.querySelector('.v3-rotulo'); tarjetaEl = raiz.querySelector('.v3-objetivo');
      seda = new SedaVista(raiz);
      const op = { reducir, inmediato: () => rehaciendo };
      G = personaje(svg, 'g', op); X = personaje(svg, 'x', op);
      XP = svg.querySelector('#gonzaga-pie') ? personaje(svg, 'xp', op) : null;
      CAM = planos(svg);
      porParte = partes.map((P, i) => {
        const vozDe = Object.fromEntries(P.cues.map(c => [c.id, c.voz]));
        const palG = P.palabras.filter(p => vozDe[p.cue] === 'Guadalupe'), palX = P.palabras.filter(p => vozDe[p.cue] === 'Gonzaga');
        const primera = i === 0 || partes[i - 1].escena !== P.escena;
        let r;
        if (P.id === 'e1') r = direccionE1({ svg, cues: P.cues, G, X, XP, seda, camara, golpe, rotulo, rehaciendo: () => rehaciendo });
        else r = accionesDe(P, primera);
        r.acciones.forEach(a => { a.hecho = false; });
        const placas = (P.placas || []).map(pl => {
          const el = document.createElement('p'); el.className = `v3-placa v3-placa--${pl.lado} fuera`; el.setAttribute('aria-hidden', 'true');
          el.innerHTML = `<b>${pl.nombre}</b><span>${pl.cargo}</span>`; raiz.appendChild(el);
          const c0 = P.cues.find(c => c.id === pl.desde), c1 = P.cues.find(c => c.id === pl.hasta);
          return { el, ini: c0.ini, fin: c1.fin + .3 };
        });
        return { ...r, palG, palX, primera, placas, emo: r.emo || (() => null) };
      });
      ultimo = null;
      rehacer(0, 0);
    },
    // Llamado por el reproductor en cada fotograma (y al pausar o saltar)
    tic(i, t, reproduciendo) {
      if (!porParte.length) return;
      const P = porParte[i];
      // ¿avance continuo? misma parte un poco más adelante, o la parte siguiente desde el principio
      const continuo = ultimo && ((ultimo.i === i && t >= ultimo.t - .02 && t - ultimo.t < 1.2) || (ultimo.i + 1 === i && t < 1.2));
      if (!continuo) rehacer(i, t);
      else { if (ultimo.i !== i) lanzar(ultimo.i, Infinity); lanzar(i, t); }
      ultimo = { i, t };
      // Rótulo de escena (y lugar): los primeros segundos de la primera parte de cada escena
      const pr = partes[i], htmlR = (pr.rotulo || '') + (pr.lugar ? `<span class="v3-lugar">${pr.lugar}</span>` : '');
      if (rotulo.innerHTML !== htmlR) rotulo.innerHTML = htmlR;
      rotulo.classList.toggle('fuera', !(P.primera && t < (pr.lugar ? 3.0 : 2.6) && tarjetaEl.hidden));
      // Placas con nombre y cargo (obs. 4): mientras dura la primera intervención de cada personaje
      for (const pl of P.placas) pl.el.classList.toggle('fuera', !(t >= pl.ini && t < pl.fin));
      // Labios: con el tiempo real del audio; en pausa, boca en reposo
      const tt = reproduciendo ? t : -99;
      G.labios(P.palG, tt, P.emo('Guadalupe', t)); X.labios(P.palX, tt, P.emo('Gonzaga', t));
      if (XP) XP.labios(P.palX, tt, 'sonrisa');
      reproduciendoAntes = reproduciendo;
    },
    // Texto del subtítulo cuando no habla nadie (p. ej. «[Ambos se ríen]»)
    sinCue(i, t) { const s = porParte[i]?.sinCue; return s && t >= s.t ? s.texto : ''; },
    // Al terminar el capítulo, la escena queda en su último estado
    // 22-dic: lo que quedaba por hacer sale a su ritmo (antes, todo de golpe y con la escena reconstruida a la vez)
    terminar() {
      const i = porParte.length - 1; if (i < 0 || !ultimo) return;
      const t0 = ultimo.t;
      for (const a of porParte[i].acciones) if (!a.hecho) colaFin.push(setTimeout(() => { if (!a.hecho) { a.hecho = true; try { a[1](); } catch (e) { console.error('[escena]', e); } } }, Math.max(0, a[0] - t0) * 1000));
    },
    desmontar() {
      colaFin.forEach(clearTimeout); cancelAnimationFrame(camAnim);
      for (const P of [G, X, XP]) P?.apaga();
      seda?.destruir(); raiz?.remove(); porParte = [];
    }
  };
}
