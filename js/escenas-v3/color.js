// Color y sombras, v2 (21-dic, noche). Sustituye a color-prueba.js («FATAL coloreado. Ten cuidado»), que queda como
// estaba. Método de la revisión Fable:
//  - Prendas negras de Open Peeps: el trazo de línea NO se parte. Encima del dibujo va un rectángulo del color de la
//    prenda con una máscara que es el propio dibujo (lo negro en blanco) pasado por una erosión: las líneas finas
//    desaparecen y queda solo la masa de la prenda, metida unos píxeles, de modo que conserva su contorno oscuro.
//  - Piel y prenda clara comparten relleno (var(--pp-ropa)): a Gonzaga ese relleno es piel (su camiseta es negra); a
//    Guadalupe es la americana, y el cuello y las manos se pintan con una copia en color piel recortada a mano.
//  - Sombras: luz de la ventana (izquierda y algo alta). Sombra propia en media luna a la derecha y abajo de cada
//    cuerpo y cabeza (la silueta menos la misma silueta corrida), sombra proyectada suave de los personajes sobre la
//    silla y la pared, y luz y penumbra generales sobre el fondo.
// Se aplica al cargar con ?color=1 (escena-1.html). No toca el SVG de la escena.
const NS = 'http://www.w3.org/2000/svg';
const LINEA = '#2e2925';
const P = {
  pared: '#f3ead9', paredSombra: '#e6d8c1', zocalo: '#e2d2b6', suelo: '#d9c6a6',
  estanteria: '#d9b98f', estanteriaFondo: '#efe2cc', mesa: '#b98a5e', mesaCanto: '#a3764c', mesaFrente: '#c69a6c', mesaSombra: '#93693f',
  puerta: '#cfa877', puertaMarco: '#e8d6b8', puertaPanel: '#c39a69',
  cristal: '#cfe5f1', campo: '#b9d7a5', marcoVentana: '#fbf7ef',
  hoja: '#5f9a6c', hojaFondo: '#8fbf96', maceta: '#c8774f',
  azulejo: ['#2f6aa3', '#d39a2b', '#3f8a5a'], azulejoFondo: '#f7f0e0', azulejoMarco: '#c9a27a',
  libros: ['#2f6f4a', '#c9b07a', '#3c5f8a', '#b5653f', '#7fa98a', '#e0c27a', '#5b4a7a'],
  silla: '#7f8b95', sillaClara: '#97a3ac', sillaSombra: '#6a7680',
};
const PJ = {
  g: { piel: '#f1c6a2', pelo: '#4a3326', ropa: '#d6a245', oscura: '#3f8a63' },   // americana mostaza, blusa verde
  x: { piel: '#c98f6a', pelo: '#2b211c', ropa: '#c98f6a', oscura: '#4f74a8', pantalon: '#c9bba3', zapato: '#5a4334' },   // camiseta azul
};
// Piel de Guadalupe (en coordenadas de la escena): cuello y escote, y la mano de cada pose
const PIEL_G = {
  cuello: '526,398 634,398 616,440 606,452 590,470 579,500 548,472 526,456',
  explica: '534,528 621,528 632,556 628,572 590,600 534,622',
  papel: '537,589 554,574 574,564 600,560 605,564 606,569 602,573 607,574 607,577 612,578 618,581 613,594 608,600 595,601 588,608 576,611 568,617 559,622.5 547,628.5 540,628 533,597'   // sigue el contorno de la mano (antes un rectángulo que asomaba),
};

let n = 0;
const nuevo = (tag, at = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); return e; };
const sinIds = (r) => { r.removeAttribute('id'); r.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); return r; };
// copia del contenido de un grupo (sin los añadidos de color) en un <g> nuevo
const copia = (g) => { const c = nuevo('g'); for (const k of g.childNodes) if (!(k.dataset && k.dataset.color)) c.append(k.cloneNode(true)); return sinIds(c); };
// recolorea una copia: f(relleno actual) → relleno nuevo (o null para dejarlo); los trazos con s(trazo)
const recolor = (c, f, s) => c.querySelectorAll('*').forEach(e => {
  if (e.closest('mask,clipPath,defs')) return;
  const fi = e.getAttribute('fill'); if (fi && fi !== 'none') { const v = f(fi.toLowerCase(), e); if (v) e.setAttribute('fill', v); }
  const st = e.getAttribute('stroke'); if (st && st !== 'none' && s) { const v = s(st.toLowerCase(), e); if (v) e.setAttribute('stroke', v); }
  if (e.hasAttribute('filter')) e.removeAttribute('filter');
});
const esNegro = (f) => f === 'var(--pp-linea)' || f === LINEA || f === '#2f2a26' || f === '#000' || f === '#000000';
// transformación translate(tx ty) scale(s) → su inversa (para dibujar en coordenadas de la escena dentro de un grupo)
const inversa = (g) => {
  const t = g.getAttribute('transform') || ''; const m = t.match(/translate\(\s*([-\d.]+)[ ,]+([-\d.]+)\s*\)(?:\s*scale\(\s*([-\d.]+)\s*\))?/);
  if (!m) return ''; const s = +(m[3] || 1); return `scale(${1 / s}) translate(${-m[1]} ${-m[2]})`;
};

let DEFS;
const define = (e) => { DEFS.append(e); return e.id; };

// 1. Prenda oscura en color: rect + máscara (el negro del dibujo, erosionado)
function prendaOscura(g, color, radio = 10, recorte = null) {
  const bb = g.getBBox(); if (!bb.width) return;
  const id = `cl-mk-${++n}`, fid = `cl-ero-${n}`;
  const f = nuevo('filter', { id: fid, x: bb.x - 50, y: bb.y - 50, width: bb.width + 100, height: bb.height + 100, filterUnits: 'userSpaceOnUse' });
  f.append(nuevo('feMorphology', { operator: 'erode', radius: radio })); define(f);
  const mk = nuevo('mask', { id, maskUnits: 'userSpaceOnUse', x: bb.x - 50, y: bb.y - 50, width: bb.width + 100, height: bb.height + 100 });
  const c = copia(g); recolor(c, (fi) => esNegro(fi) ? '#fff' : '#000', (st) => esNegro(st) ? '#fff' : '#000');   // los trazos negros también son «negro del dibujo» (antes abrían huecos negros en la prenda)
  const w = nuevo('g', { filter: `url(#${fid})` }); w.append(c); mk.append(w); define(mk);
  const r = nuevo('rect', { x: bb.x, y: bb.y, width: bb.width, height: bb.height, fill: color, mask: `url(#${id})` });
  if (recorte) { const cid = `cl-rc-${n}`; const cp = nuevo('clipPath', { id: cid }); cp.append(nuevo('path', { d: recorte, transform: 'translate(932 0) scale(-1 1)' })); define(cp); r.setAttribute('clip-path', `url(#${cid})`); }
  r.dataset.color = 1; g.append(r);
}
// 2. Sombra propia en media luna (luz de arriba a la izquierda): silueta menos la silueta corrida hacia la luz
function sombraPropia(g, d = [-18, -12], opac = .26, color = '#5a3b2c', fino = 0) {
  const bb = g.getBBox(); if (!bb.width) return;
  const id = `cl-sh-${++n}`, fid = `cl-bl-${n}`;
  const f = nuevo('filter', { id: fid, x: bb.x - 60, y: bb.y - 60, width: bb.width + 120, height: bb.height + 120, filterUnits: 'userSpaceOnUse' });
  f.append(nuevo('feGaussianBlur', { stdDeviation: Math.abs(d[0]) * .35 })); define(f);
  const mk = nuevo('mask', { id, maskUnits: 'userSpaceOnUse', x: bb.x - 60, y: bb.y - 60, width: bb.width + 120, height: bb.height + 120 });
  let a = copia(g); recolor(a, () => '#fff', () => '#fff');
  if (fino) { const fe = nuevo('filter', { id: `cl-er-${n}`, x: bb.x - 60, y: bb.y - 60, width: bb.width + 120, height: bb.height + 120, filterUnits: 'userSpaceOnUse' });
    fe.append(nuevo('feMorphology', { operator: 'erode', radius: fino })); define(fe); const ga = nuevo('g', { filter: `url(#cl-er-${n})` }); ga.append(a); a = ga; }   // dedos y bordes finos sin sombra
  const b = copia(g); recolor(b, () => '#000', () => '#000'); b.setAttribute('transform', `translate(${d[0]} ${d[1]})`);
  const w = nuevo('g', { filter: `url(#${fid})` }); w.append(b);
  mk.append(a, w); define(mk);
  const r = nuevo('rect', { x: bb.x, y: bb.y, width: bb.width, height: bb.height, fill: color, opacity: opac, mask: `url(#${id})`, style: 'mix-blend-mode:multiply' });
  if (fino) { const cid = `cl-sm-${n}`; const cp = nuevo('clipPath', { id: cid }); cp.append(nuevo('rect', { x: -2000, y: -2000, width: 6000, height: 2000 + 688, transform: inversa(g) })); define(cp); r.setAttribute('clip-path', `url(#${cid})`); }
  r.dataset.color = 1; g.append(r);
}
// 3. Copia en otro color recortada a unos polígonos en coordenadas de la escena (piel de Guadalupe, pantalón)
function zona(g, polis, f) {
  const id = `cl-cp-${++n}`; const cp = nuevo('clipPath', { id });
  const inv = inversa(g); for (const pts of polis) cp.append(nuevo('polygon', { points: pts, transform: inv }));
  define(cp);
  const c = copia(g); recolor(c, f, null); const w = nuevo('g', { 'clip-path': `url(#${id})` }); w.append(c);
  w.dataset.color = 1; g.append(w);
}
const mapa = (raiz, m, excluir = '') => raiz && raiz.querySelectorAll('[fill]').forEach(e => {
  if (e.closest('mask,clipPath,defs') || (excluir && e.closest(excluir))) return;
  const f = e.getAttribute('fill').toLowerCase(); if (m[f]) e.setAttribute('fill', m[f]);
});
const rellena = (g, m) => recolor(g, (fi) => m[fi] || null, null);

export function colorea(svg) {
  const $ = (s) => svg.querySelector(s);
  DEFS = nuevo('defs'); svg.insertBefore(DEFS, svg.firstChild);

  // ---------- Fondo ----------
  for (const e of $('#fondo')?.children || []) { const f = (e.getAttribute('fill') || '').toLowerCase();
    const m = { '#ffffff': P.pared, '#fff': P.pared, '#f5f4f2': P.zocalo, '#eae8e4': P.paredSombra, '#e7e4df': P.suelo }[f]; if (m) e.setAttribute('fill', m); }
  mapa($('#ventana'), { '#f5f4f2': P.cristal, '#ffffff': P.marcoVentana, '#eae8e4': P.campo });
  mapa($('#estanteria'), { '#f5f4f2': P.estanteria, '#ffffff': P.estanteriaFondo, '#eae8e4': P.estanteria });
  $('#estanteria')?.querySelectorAll('rect').forEach((r, i) => {
    const h = +r.getAttribute('height'), w = +r.getAttribute('width');
    if (w < 60 && h > 40) r.setAttribute('fill', P.libros[i % P.libros.length]);
  });
  mapa($('#azulejo'), { '#ffffff': P.azulejoFondo, '#f5f4f2': P.azulejoMarco });
  $('#azulejo')?.querySelectorAll('path,polygon,circle,rect').forEach((e, i) => {
    const f = (e.getAttribute('fill') || '').toLowerCase();
    if (f === '#eae8e4' || f === '#e7e4df' || f === '#6d665f') e.setAttribute('fill', P.azulejo[i % 3]);
  });
  for (const id of ['#puerta', '#puerta-abierta']) mapa($(id), { '#f5f4f2': P.puertaMarco, '#ffffff': P.puerta, '#eae8e4': P.puertaPanel });
  mapa($('#planta'), { '#eae8e4': P.hojaFondo, '#ffffff': P.hoja, '#f5f4f2': P.maceta, '#e7e4df': P.maceta });
  for (const id of ['#silla-guadalupe', '#silla-gonzaga']) mapa($(id), { '#ffffff': P.sillaClara, '#f5f4f2': P.silla, '#eae8e4': P.sillaSombra, '#d6d3cd': P.sillaSombra });
  for (const id of ['#silla-guadalupe', '#silla-gonzaga']) $(id)?.querySelectorAll('[stroke="#d6d3cd"]').forEach(e => e.setAttribute('stroke', P.sillaSombra));
  // mesa: madera más oscura que la estantería y la puerta; la pantalla y los papeles no se tocan
  mapa($('#mesa'), { '#f5f4f2': P.mesaFrente, '#eae8e4': P.mesaSombra, '#ffffff': P.mesa, '#e7e4df': P.mesaCanto }, '#monitor-seda, [id^="papeles-"]');
  // sombras claras de apoyo del portátil y los papeles (en blanco y negro eran gris claro): ahora sombra de madera
  $('#monitor-seda > ellipse')?.setAttribute('fill', P.mesaSombra);
  for (const id of ['#papeles-guadalupe', '#papeles-gonzaga']) mapa($(id), { '#eae8e4': P.mesaSombra });

  // ---------- Personajes ----------
  const G = PJ.g, X = PJ.x;
  // cuerpos de Guadalupe: americana, piel del cuello y de la mano, blusa
  for (const pose of $('#g-cuerpo')?.children || []) {
    if (!pose.id) continue;
    pose.querySelectorAll('path[d="M40 1000H225V1190H40Z"]').forEach(e => {   // bajo de la americana hasta la mesa
      e.setAttribute('fill', G.ropa); e.setAttribute('d', 'M52 1000H225V1190H52Z');   // borde izquierdo bajo el contorno, no fuera
      if (/papel/.test(pose.id)) { e.setAttribute('d', 'M64 1000L66 1069L88 1106L108 1122L110 1175H225V1000Z');
        e.after(nuevo('path', { d: 'M106 1120L110 1172', fill: 'none', stroke: LINEA, 'stroke-width': 14, 'stroke-linecap': 'round' })); }
    });
    rellena(pose, { 'var(--pp-ropa)': G.ropa });
    // parches blancos pequeños (tapan restos junto al bajo de la americana): color de la americana; el portapapeles no
    pose.querySelectorAll('[fill="#fff"],[fill="#ffffff"]').forEach(e => { if (e.closest('mask,clipPath,defs')) return; const b = e.getBBox(); if (b.width * b.height < 12000) e.setAttribute('fill', G.ropa); });
    const polis = [PIEL_G.cuello]; if (/explica/.test(pose.id)) polis.push(PIEL_G.explica); if (/papel/.test(pose.id)) polis.push(PIEL_G.papel);
    zona(pose, polis, (fi) => fi === G.ropa ? G.piel : null);
    prendaOscura(pose, G.oscura);
    sombraPropia(pose, undefined, undefined, undefined, 14);
  }
  // cuerpos de Gonzaga sentado: el relleno claro es piel; camiseta azul
  for (const pose of $('#x-cuerpo')?.children || []) {
    if (!pose.id) continue;
    rellena(pose, { 'var(--pp-ropa)': X.piel, '#fff': X.piel, '#ffffff': X.piel });
    prendaOscura(pose, X.oscura);
    // «palmas»: bajo el codo que mira a Guadalupe, la camiseta es estrecha y la máscara erosionada la dejaba negra (persona)
    if (/palmas/.test(pose.id)) { const m = pose.querySelector('g[transform*="scale(-1 1)"]'); const t = nuevo('path', { d: 'M630 1120H671V1200H630Z', fill: X.oscura }); t.dataset.color = 1; m?.append(t); }
    sombraPropia(pose, undefined, undefined, undefined, 14);
  }
  // Gonzaga de pie: piel, camiseta azul y pantalón (todo lo que queda bajo el bajo de la camiseta, menos la mano)
  for (const pose of $('#xp-cuerpo')?.children || []) {
    if (!pose.id) continue;
    rellena(pose, { 'var(--pp-ropa)': X.piel, '#fff': X.piel, '#ffffff': X.piel });
    const id = `cl-cp-${++n}`; const cp = nuevo('clipPath', { id });
    cp.append(nuevo('path', { d: 'M-400 1456H1400V3400H-400Z M250 1456L527 1456L527 1572L500 1580L470 1597L440 1614L408 1597L348 1537L286 1462Z', 'clip-rule': 'evenodd', 'fill-rule': 'evenodd', transform: 'translate(932 0) scale(-1 1)' })); define(cp);
    const c = copia(pose); recolor(c, (fi) => fi === X.piel ? X.pantalon : null, null);
    const w = nuevo('g', { 'clip-path': `url(#${id})` }); w.append(c); w.dataset.color = 1; pose.append(w);
    prendaOscura(pose, X.oscura, 10, 'M-400 -400H1400V1478H-400Z');
    prendaOscura(pose, X.zapato, 10, 'M-400 1478H1400V3400H-400Z');
    sombraPropia(pose, undefined, undefined, undefined, 14);
  }
  // cabezas: cara en piel, pelo y barba en su color, sombra propia
  const cabeza = (sel, c, pelo) => {
    const h = $(sel); if (!h) return;
    mapa(h, { '#ffffff': c.piel, '#fff': c.piel }, '[id*="-boca-"], [id*="-ojos"], [id*="gafas"]');
    for (const p of pelo) mapa($(p), { [LINEA]: c.pelo });
    sombraPropia(h, [-10, -6], .22);
  };
  cabeza('#g-cabeza', G, ['#g-pelo']);
  cabeza('#x-cabeza', X, ['#x-pelo', '#x-barba']);
  cabeza('#xp-cabeza', X, ['#xp-pelo', '#xp-barba']);

  // ---------- Luz y sombra de la sala ----------
  const grad = (id, paradas, at) => { const g = nuevo('linearGradient', { id, ...at }); for (const [o, c, a] of paradas) g.append(nuevo('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })); define(g); };
  grad('cl-luz', [[0, '#fff6dc', .55], [.45, '#fff6dc', 0]], { x1: 0, y1: 0, x2: 1, y2: .2 });
  grad('cl-penumbra', [[.35, '#6b4a33', 0], [1, '#6b4a33', .16]], { x1: 0, y1: 0, x2: 1, y2: 0 });
  grad('cl-techo', [[0, '#6b4a33', .10], [.25, '#6b4a33', 0]], { x1: 0, y1: 0, x2: 0, y2: 1 });
  const vb = svg.viewBox.baseVal; const caja = { x: vb.x, y: vb.y, width: vb.width, height: vb.height };
  const capa = (fill, modo, antes) => { const r = nuevo('rect', { ...caja, fill, style: `mix-blend-mode:${modo};pointer-events:none` }); r.dataset.color = 1; antes.parentNode.insertBefore(r, antes); };
  // sobre el fondo (detrás de personajes y mesa): luz de la ventana y penumbra hacia la puerta
  const tras = $('#gonzaga-pie') || $('#mesa');
  capa('url(#cl-penumbra)', 'multiply', tras); capa('url(#cl-techo)', 'multiply', tras); capa('url(#cl-luz)', 'screen', tras);
  // sombra proyectada de los personajes sobre silla y pared: copia de la silueta, desenfocada y corrida a la derecha
  const fsh = nuevo('filter', { id: 'cl-proy', x: '-20%', y: '-20%', width: '140%', height: '140%' });
  fsh.append(nuevo('feDropShadow', { dx: 14, dy: 8, stdDeviation: 9, 'flood-color': '#4a3020', 'flood-opacity': .28 })); define(fsh);
  for (const s of ['#g-cuerpo', '#x-cuerpo', '#xp-cuerpo']) $(s)?.setAttribute('filter', 'url(#cl-proy)');
  // penumbra junto al tablero: los cuerpos se oscurecen un poco al llegar a la mesa (une el bajo de las prendas)
  grad('cl-borde-mesa', [[0, '#4a3020', 0], [1, '#4a3020', .3]], { x1: 0, y1: 0, x2: 0, y2: 1 });
  // (solo sobre la silueta de cada cuerpo: como rectángulo suelto oscurecía también la pared y la maceta)
  for (const pose of [...($('#g-cuerpo')?.children || []), ...($('#x-cuerpo')?.children || [])]) {
    if (!pose.id) continue; const id = `cl-sil-${++n}`; const mk = nuevo('mask', { id, maskUnits: 'userSpaceOnUse', x: -3000, y: -3000, width: 9000, height: 9000 });
    const c = copia(pose); c.querySelectorAll('[data-color]').forEach(e => e.remove()); recolor(c, () => '#fff', () => '#fff'); mk.append(c); define(mk);
    const g = nuevo('g', { mask: `url(#${id})` }); g.dataset.color = 1;
    g.append(nuevo('rect', { x: 0, y: 680, width: 1920, height: 30, fill: 'url(#cl-borde-mesa)', transform: inversa(pose), style: 'mix-blend-mode:multiply' })); pose.append(g);
  }
  // sombras de suelo (mesa y maceta): suaves, del color del suelo oscurecido
  const fsu = nuevo('filter', { id: 'cl-blur-suelo', x: '-20%', y: '-300%', width: '140%', height: '700%' }); fsu.append(nuevo('feGaussianBlur', { stdDeviation: 5 })); define(fsu);
  for (const e of [$('#mesa > ellipse'), $('#planta > ellipse')]) if (e) { e.setAttribute('fill', '#6b4a33'); e.setAttribute('opacity', '.22'); e.setAttribute('filter', 'url(#cl-blur-suelo)'); }
  // sombras de contacto en la mesa (portátil y papeles)
  const mesa = $('#mesa');
  for (const s of ['#monitor-seda', '#papeles-guadalupe', '#papeles-gonzaga']) {
    const o = $(s); if (!o) continue; const b = o.getBBox();
    const e = nuevo('ellipse', { cx: b.x + b.width / 2 + 10, cy: b.y + b.height - 6, rx: b.width * .52, ry: 10, fill: '#5a3b24', opacity: .28, filter: 'url(#cl-blur-mesa)' });
    e.dataset.color = 1; o.parentNode.insertBefore(e, o);
  }
  const fb = nuevo('filter', { id: 'cl-blur-mesa', x: '-30%', y: '-200%', width: '160%', height: '500%' }); fb.append(nuevo('feGaussianBlur', { stdDeviation: 6 })); define(fb);
  // bajo el tablero, el faldón en sombra
  const fr = nuevo('rect', { x: 226, y: 806, width: 1452, height: 60, fill: 'url(#cl-faldon)', style: 'mix-blend-mode:multiply' }); fr.dataset.color = 1;
  grad('cl-faldon', [[0, '#4a3020', .35], [1, '#4a3020', 0]], { x1: 0, y1: 0, x2: 0, y2: 1 });
  mesa?.append(fr);
}

// ---------- Introducciones (21-dic: «colorea también las introducciones») ----------
// Mismo despacho y misma persona que en las escenas: la narradora es Guadalupe (americana mostaza y blusa verde).
// Dibujo: docs/galeria/intros/intro-base.svg (narradora #na-*, pizarra, ventana y azulejo).
// mano de la pose «senala» (21-dic), en coordenadas del lienzo: de la bocamanga hacia el índice
const ZONA_MANO_SENALA = '872,732 892,640 960,560 1010,566 1040,700 1000,800 924,832';
export function coloreaIntro(svg) {
  const $ = (s) => svg.querySelector(s);
  const grad = (id, paradas, at) => { const g = nuevo('linearGradient', { id, ...at }); for (const [o, c, a] of paradas) g.append(nuevo('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })); define(g); };
  DEFS = nuevo('defs'); svg.insertBefore(DEFS, svg.firstChild);
  const G = PJ.g;
  // fondo: pared, zócalo y suelo
  for (const e of $('#fondo')?.children || []) { if (e.tagName === 'g') continue; const f = (e.getAttribute('fill') || '').toLowerCase();
    const m = { '#ffffff': P.pared, '#fff': P.pared, '#f5f4f2': P.zocalo, '#eae8e4': P.paredSombra, '#e7e4df': P.suelo }[f]; if (m) e.setAttribute('fill', m); }
  mapa($('#ventana'), { '#f5f4f2': P.cristal, '#ffffff': P.marcoVentana, '#eae8e4': P.campo });
  mapa($('#azulejo'), { '#ffffff': P.azulejoFondo, '#f5f4f2': P.azulejoMarco });
  $('#azulejo')?.querySelectorAll('path,polygon,circle,rect').forEach((e, i) => {
    const f = (e.getAttribute('fill') || '').toLowerCase();
    if (f === '#eae8e4' || f === '#e7e4df' || f === '#6d665f') e.setAttribute('fill', P.azulejo[i % 3]);
  });
  // pizarra: superficie blanca (ahí se escribe el mapa), marco de aluminio y sombra de pared
  mapa($('#pizarra'), { '#f5f4f2': '#dcd8d0', '#eae8e4': P.paredSombra }, '#pizarra-area');
  // narradora: cuerpo (americana = relleno claro, blusa = negro del dibujo)
  for (const pose of $('#na-cuerpo')?.children || []) {
    if (!pose.id) continue;
    rellena(pose, { 'var(--pp-ropa)': G.ropa, '#ffffff': G.ropa, '#fff': G.ropa });
    {   // cuello y escote en piel (y la mano que señala): polígonos en coordenadas del lienzo, llevados a las de la pose
      const oculta = pose.style.display === 'none'; if (oculta) pose.style.display = '';
      const M = svg.getScreenCTM().inverse().multiply(pose.getScreenCTM()).inverse();
      if (oculta) pose.style.display = 'none';
      const id = `cl-cp-${++n}`; const cp = nuevo('clipPath', { id });
      const zonas = ['290,500 452,500 442,570 372,664 300,580'];
      if (pose.id === 'na-cuerpo-senala') zonas.push(ZONA_MANO_SENALA);
      for (const points of zonas) cp.append(nuevo('polygon', { points, transform: `matrix(${M.a} ${M.b} ${M.c} ${M.d} ${M.e} ${M.f})` }));
      define(cp);
      if (pose.id === 'na-cuerpo-senala') {   // hueco sin relleno entre el índice y los nudillos (en el original queda en blanco)
        const h = nuevo('polygon', { points: '966,670 977,669 974,690 966,690', fill: G.piel, transform: `matrix(${M.a} ${M.b} ${M.c} ${M.d} ${M.e} ${M.f})` });
        h.dataset.color = 1; pose.prepend(h); }
      const c = copia(pose); recolor(c, (fi) => fi === G.ropa ? G.piel : null, null);
      const w = nuevo('g', { 'clip-path': `url(#${id})` }); w.append(c); w.dataset.color = 1; pose.append(w);
    }
    prendaOscura(pose, G.oscura);
    sombraPropia(pose, undefined, undefined, undefined, 14);
  }
  // gafas en tres cuartos, como en las escenas (montar-cuerpos-escena.cjs): cristal lejano y su ceja al 72 % desde el
  // puente (x 600 en las coordenadas de la cabeza); la ceja lejana sube 10 para no tocar el aro
  const cp = (id, x, w) => { const c = nuevo('clipPath', { id }); c.append(nuevo('rect', { x, y: 200, width: w, height: 300 })); define(c); };
  cp('cl-na-cerca', 380, 220); cp('cl-na-lejos', 600, 200);
  const parte = (g, dy) => { if (!g) return; const hijos = [...g.childNodes];
    const cerca = nuevo('g', { 'clip-path': 'url(#cl-na-cerca)' }), lejos = nuevo('g', { transform: `translate(0 ${dy}) translate(600 0) scale(0.72 1) translate(-600 0)` }), li = nuevo('g', { 'clip-path': 'url(#cl-na-lejos)' });
    for (const k of hijos) { cerca.append(k.cloneNode(true)); li.append(k); } lejos.append(li); g.append(cerca, lejos); };
  parte($('#na-gafas'), 0);
  svg.querySelectorAll('[id^="na-cejas-"]').forEach(g => parte(g, -10));
  // franja de abajo (bajo la raya de y 920, estaba vacía; persona, 21-dic): el borde de la mesa del despacho, en madera
  // como en las escenas, con penumbra bajo el canto
  { const borde = [...svg.querySelectorAll('path')].find(e => (e.getAttribute('d') || '').startsWith('M48 920H1872'));
    if (borde) { grad('cl-intro-mesa', [[0, '#4a3020', .35], [.35, '#4a3020', 0]], { x1: 0, y1: 0, x2: 0, y2: 1 });
      const m = nuevo('g'); m.dataset.color = 1;
      m.append(nuevo('rect', { x: 0, y: 920, width: 1920, height: 160, fill: P.mesaFrente }), nuevo('rect', { x: 0, y: 920, width: 1920, height: 160, fill: 'url(#cl-intro-mesa)' }));
      borde.before(m); borde.setAttribute('d', 'M0 920H1920'); } }
  const h = $('#na-cabeza');
  if (h) { mapa(h, { '#ffffff': G.piel, '#fff': G.piel }, '[id*="-boca-"], [id*="-ojos"], [id*="gafas"]'); mapa($('#na-pelo'), { [LINEA]: G.pelo }); sombraPropia(h, [-10, -6], .22); }
}
