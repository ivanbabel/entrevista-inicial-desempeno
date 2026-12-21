import { CURSO, ATAJOS, SEGMENTOS, DECISIONES, FINAL } from '../content/contenido.js';
import { Player } from './player.js';
import { lms } from './scorm.js';
import { iniciarA11y, anunciar, enfocarTitulo, enlazarCierre } from './a11y.js';
import { crearDecisiones } from './interacciones.js';
import { mmss, legible } from './timeline.js';
import { ponerDibujo, planos } from './escenas/escena.js';
import { personaje } from './escenas-v3/anima.js';
import { abrirSobreVideo } from './sobre-video.js';

const $ = s => document.querySelector(s);
const IC = {
  play: '<path d="M8 5v14l11-7z"/>', pausa: '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
  atras: '<path d="M12 5V2L7 6.5 12 11V8a5 5 0 1 1-5 5H5a7 7 0 1 0 7-8z"/>', adelante: '<path d="M12 5V2l5 4.5L12 11V8a5 5 0 1 0 5 5h2a7 7 0 1 1-7-8z"/>',
  cc: '<path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM11 11H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/>',
  trans: '<path d="M4 4h16v2H4zm0 4h16v2H4zm0 4h10v2H4zm0 4h16v2H4z"/>',
  vol: '<path d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/>',
  mudo: '<path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.2l2.4 2.4c.1-.2.1-.4.1-.6zM19 12a6.9 6.9 0 0 1-.9 3.4l1.5 1.5A9 9 0 0 0 21 12a9 9 0 0 0-7-8.8v2.1A7 7 0 0 1 19 12zM4.3 3 3 4.3 7.7 9H3v6h4l5 5v-6.7l4.3 4.3a7 7 0 0 1-2.3 1.2v2.1a9 9 0 0 0 3.7-1.9l2 2 1.3-1.3L12 8z"/>',
  menu: '<path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/>', aj: '<path d="M19.4 13a7.9 7.9 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.9 7.9 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5A3.5 3.5 0 1 1 13 8.5a3.5 3.5 0 0 1 0 7z"/>',
  teclado: '<path d="M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zM5 8h2v2H5zm0 4h2v2H5zm4-4h2v2H9zm0 4h2v2H9zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2v2h-2zM8 16h8v1.5H8z"/>',
  pant: '<path d="M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[k]}</svg>`;

// ---------- Estado persistente (suspend_data compacto) ----------
let est = { v: 2, c: [], t: [], d: {}, f: 0, loc: '', pref: { ss: 'm', sf: 'semi', rm: 0, vel: 1, cc: 1 } };
let segActual = 0, player = null, decisiones = null;
const completado = () => SEGMENTOS.every(s => est.c.includes(s.id) || est.t.includes(s.id)) && Object.keys(DECISIONES).every(k => est.d[k]) && est.f === 1;

function guardar() {
  if (player && player.seg) { est.loc = SEGMENTOS[segActual].id; est.p = est.p || {}; est.p[est.loc] = Math.round(player.tiempo); }
  lms.guardar(est, completado());
}
function evaluarFinalizacion() { if (completado()) { lms.completar(); lms.confirmar(); } }

// ---------- Pantallas ----------
function mostrar(id) {
  for (const p of ['portada', 'player', 'final']) $('#pantalla-' + p).hidden = p !== id;
  if (id !== 'portada') quitarEscenaPortada();
  document.body.dataset.pantalla = id;   // la portada ocupa toda la ventana, sin la franja de cabecera
}

// Portada «cartel de cine» (opción A, 2026-12-14). Accesibilidad: un solo h1; el texto va siempre sobre el velo
// verde casi opaco (contraste ≥ 12:1) o, en móvil, debajo de la escena sobre verde liso; la escena es decorativa.
const ICO = {
  reloj: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  caps: '<path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  voz: '<rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  cc: '<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10.5a2 2 0 1 0 0 3M16 10.5a2 2 0 1 0 0 3" fill="none" stroke="currentColor" stroke-width="2"/>',
};
const ico = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICO[k]}</svg>`;

// v2 (obs. 1): título del Word sin el rótulo y sin subtítulo; los personajes a tamaño normal, sin texto encima: la
// escena va a la derecha y el texto a la izquierda, sobre verde liso. Fuera la pantalla de objetivos y «Cómo usar» (obs. 2).
let portadaPj = [], portadaRO = null;
function pintarPortada() {
  const P = $('#pantalla-portada');
  P.className = 'portada-cine';
  P.innerHTML = `
    <div class="pc__hero">
      <div class="pc__escena v3-portada"></div>
      <div class="pc__velo" aria-hidden="true"></div>
      <img class="pc__logo" src="media/img/logo-junta-andalucia.png" alt="Junta de Andalucía">
      <div class="pc__txt">
        <h1 id="h1-portada">${CURSO.titulo}</h1>
        <ul class="pc__meta" aria-label="Datos de la píldora">
          <li>${ico('reloj')} ${CURSO.duracion.replace('≈ ', '')}</li><li>${ico('caps')} ${SEGMENTOS.length} capítulos</li>
        </ul>
        <div class="pc__acc">
          <button type="button" class="pc__cta" id="btn-empezar"><span class="pc__play" aria-hidden="true">${svg('play')}</span>Empezar la píldora</button>
        </div>
      </div>
    </div>`;
  $('#btn-empezar').addEventListener('click', empezar);
  ponerEscenaPortada();
}
async function ponerEscenaPortada() {
  const c = $('.v3-portada'); if (!c) return;
  try {
    const s = await ponerDibujo(c);
    if (!c.isConnected) return;
    // Gonzaga ya sentado (sin la puerta abierta) y los dos en reposo; parpadean y respiran
    for (const sel of ['#gonzaga-pie', '#puerta-abierta']) { const el = s.querySelector(sel); if (el) el.style.display = 'none'; }
    const op = { reducir: () => document.documentElement.dataset.rm === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches };
    portadaPj = ['g', 'x'].map(k => { const p = personaje(s, k, op); p.gesto('reposo', 10); p.expresion({ boca: 'sonrisa', cejas: 'neutra' }); return p; });
    portadaPj[0].mira(-1.5, 0); portadaPj[1].mira(1.5, 0);
    // Plano de los dos, entero y con aire, ajustado a la forma de la caja (a la derecha en escritorio, 16:9 en móvil)
    const d = planos(s).dos, vb = s.viewBox.baseVal;
    const encuadra = () => {
      const r = c.getBoundingClientRect(); if (!r.width || !r.height) return;
      const k = r.width / r.height, w = d[2] * 1.08, h = Math.min(vb.height, w / k), ww = h * k;
      const cx = d[0] + d[2] / 2, y = Math.min(vb.y + vb.height - h, Math.max(vb.y, d[1] - h * .04));
      s.setAttribute('viewBox', [cx - ww / 2, y, ww, h].map(n => n.toFixed(1)).join(' '));
    };
    encuadra(); portadaRO = new ResizeObserver(encuadra); portadaRO.observe(c);
  } catch (e) { console.warn('[portada]', e); }
}
function quitarEscenaPortada() {
  portadaPj.forEach(p => p.apaga()); portadaPj = []; portadaRO?.disconnect(); portadaRO = null;
  $('.v3-portada')?.replaceChildren();   // el dibujo lleva ids: solo puede haber uno en la página
}

function empezar() {
  const hayProgreso = est.loc && !completado() && (est.c.length || est.t.length || (est.p && Object.values(est.p).some(x => x > 2)));
  if (hayProgreso) { $('#dlg-reanudar').showModal(); $('#btn-continuar').focus(); }
  else irASegmento(0, { reproducir: true });
}

// ---------- Reproductor ----------
function pintarControles() {
  // Al pasar el ratón se ve el nombre y, si lo tiene, su atajo de teclado (también en aria-keyshortcuts)
  const b = (id, ico, etq, extra = '', tecla = '', teclaAria = '') => `<button type="button" class="ctl" id="${id}" aria-label="${etq}" title="${etq}${tecla ? ` (${tecla})` : ''}"${teclaAria ? ` aria-keyshortcuts="${teclaAria}"` : ''} ${extra}>${svg(ico)}</button>`;
  $('#controles').innerHTML = `
    <div class="fila-ctl">
      <button type="button" class="ctl ctl--play" id="b-play" aria-label="Reproducir" title="Reproducir (Espacio o K)" aria-keyshortcuts="Space K">${svg('play')}</button>
      ${b('b-atras', 'atras', 'Retroceder 5 segundos', '', 'flecha izquierda', 'ArrowLeft')}${b('b-adelante', 'adelante', 'Avanzar 5 segundos', '', 'flecha derecha', 'ArrowRight')}
      <div class="progreso" id="progreso" role="slider" tabindex="0" aria-label="Progreso del capítulo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0 segundos">
        <div class="progreso__pista"><div class="progreso__relleno"></div><div class="progreso__tirador"></div></div>
      </div>
      <span class="tiempo" id="tiempo" aria-hidden="true">0:00 / 0:00</span>
      <span class="grupo-ctl">
        ${b('b-cc', 'cc', 'Subtítulos', 'aria-pressed="true"', 'C', 'C')}${b('b-trans', 'trans', 'Transcripción', 'aria-haspopup="dialog"', 'T', 'T')}${b('b-mudo', 'vol', 'Silenciar', 'aria-pressed="false"', 'M', 'M')}
        ${b('b-menu', 'menu', 'Capítulos', 'aria-haspopup="dialog"')}${b('b-aj', 'aj', 'Ajustes', 'aria-haspopup="dialog"')}${b('b-atajos', 'teclado', 'Atajos de teclado', 'aria-haspopup="dialog"')}
        ${b('b-pant', 'pant', 'Pantalla completa', 'hidden')}
      </span>
    </div>`;
  if (document.fullscreenEnabled) $('#b-pant').hidden = false;
}

let ultimoSeg = -1;
function actualizarUI(solo) {
  if (!player || !player.seg) return;
  const g = player.tiempo, tot = player.total;
  const pct = tot ? g / tot * 100 : 0;
  $('.progreso__relleno').style.width = pct + '%'; $('.progreso__tirador').style.left = pct + '%';
  const s = Math.floor(g);
  if (s !== ultimoSeg) {
    ultimoSeg = s; $('#tiempo').textContent = `${mmss(g)} / ${mmss(tot)}`;
    const sl = $('#progreso'); sl.setAttribute('aria-valuenow', String(s)); sl.setAttribute('aria-valuemax', String(Math.floor(tot)));
    sl.setAttribute('aria-valuetext', `${legible(g)} de ${legible(tot)}`);
  }
  if (solo) return;
  const b = $('#b-play'); const r = player.reproduciendo;
  b.innerHTML = svg(r ? 'pausa' : 'play'); b.setAttribute('aria-label', r ? 'Pausar' : 'Reproducir');
  $('#reproductor').classList.toggle('pausado', !r);   // en pausa, la escena se queda quieta (css/escenas.css) b.title = (r ? 'Pausar' : 'Reproducir') + ' (Espacio o K)';
}

function marcarDecisiones() {
  document.querySelectorAll('.progreso__marca').forEach(m => m.remove());
  player.partes.forEach(p => { if (p.decisionAlFinal) { const m = document.createElement('span'); m.className = 'progreso__marca'; m.title = 'Punto de decisión'; m.style.left = ((p.off + p.dur) / player.total * 100) + '%'; $('.progreso__pista').appendChild(m); } });
}

// Alto disponible para la escena (16:9) sin que la página necesite desplazarse
function ajustarReproductor() {
  const alto = el => (el && el.offsetHeight) || 0;
  const p = $('#pantalla-player'); if (!p || p.hidden) return;
  const cs = getComputedStyle($('.player'));
  const libre = window.innerHeight - alto($('.cabecera')) - alto($('.player__cab')) - alto($('#controles'))
    - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(getComputedStyle($('.player__cab')).marginBottom) - 4;
  document.documentElement.style.setProperty('--alto-escena', `${Math.max(270, Math.floor(libre))}px`);
}
window.addEventListener('resize', ajustarReproductor);

async function irASegmento(i, { reproducir = false, t = 0 } = {}) {
  segActual = i; const seg = SEGMENTOS[i];
  mostrar('player'); $('#fin-cap').hidden = true; esperaLista = null; ocultarFicha();
  $('#cap-n').textContent = `Capítulo ${i + 1} de ${SEGMENTOS.length}`; $('#h1-seg').textContent = seg.titulo; ajustarReproductor();
  $('#reproductor').classList.toggle('sin-audio', !seg.partes.length);
  if (!(await player.cargar(seg))) return;   // otro capítulo pedido mientras cargaba
  ultimoSeg = -1; marcarDecisiones();
  if (t > 0) await player.buscar(t);
  est.loc = seg.id; guardar(); actualizarUI();
  // Ficha de personajes antes de la escena 1 (obs. 4): la escena espera a que se pulse «Ver la escena» (o reproducir)
  const ficha = seg.ficha && t === 0;
  if (ficha) mostrarFicha(seg.ficha);
  const estado = !seg.partes.length ? '' : ficha ? ' Antes de la escena, se presentan los personajes.' : reproducir ? ' Reproduciendo.' : ' En pausa.';
  enfocarTitulo($('#h1-seg'), `Capítulo ${i + 1} de ${SEGMENTOS.length}: ${seg.titulo}.` + estado);
  if (!seg.partes.length) { finSegmento(seg); return; }   // capítulo sin locución (lista de comprobación)
  if (reproducir && !ficha) await player.reproducir();
}

function mostrarFicha(f) {
  const el = $('#ficha');
  el.innerHTML = `<div class="ficha__caja"><h2 id="ficha-t">${f.titulo}</h2><p class="ficha__lugar">${f.lugar}</p>
    <dl>${f.personas.map(p => `<div><dt>${p.nombre}</dt><dd>${p.texto}</dd></div>`).join('')}</dl>
    <button type="button" class="btn" id="btn-ficha">${svg('play')}${f.boton}</button></div>`;
  el.hidden = false;
  $('#btn-ficha').addEventListener('click', () => { ocultarFicha(); player.reproducir(); });
}
function ocultarFicha() { const el = $('#ficha'); if (el && !el.hidden) { const foco = el.contains(document.activeElement); el.hidden = true; el.replaceChildren(); if (foco) $('#b-play').focus(); } }

// Capítulo de lista: no se da por completado hasta marcar todos los requisitos
let esperaLista = null;
function estadoLista() {
  const c = [...document.querySelectorAll('#escenario .lista input[type=checkbox]')];
  return { n: c.filter(x => x.checked).length, t: c.length };
}
function textoEsperaLista(n, t) { return `Para continuar, marca todos los requisitos de la lista (${n} de ${t}).`; }

function finSegmento(seg) {
  if (!$('#fin-cap').hidden) return;   // ya anunciado (fin de la última parte por dos vías)
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (seg.tipo === 'lista') {
    const { n, t } = estadoLista();
    if (n < t) {
      esperaLista = seg; $('#fin-cap').hidden = false; $('#btn-sig').hidden = true;
      $('#fin-cap-txt').textContent = textoEsperaLista(n, t); anunciar(textoEsperaLista(n, t)); return;
    }
  }
  completarSegmento(seg);
}
function completarSegmento(seg) {
  esperaLista = null;
  if (!est.c.includes(seg.id)) est.c.push(seg.id);
  const hay = segActual + 1 < SEGMENTOS.length;
  $('#fin-cap').hidden = false; $('#btn-sig').hidden = false;
  $('#fin-cap-txt').textContent = 'Capítulo completado.';
  const b = $('#btn-sig'), etq = hay ? `Siguiente: ${SEGMENTOS[segActual + 1].titulo}` : 'Ir al resumen final';
  // Texto + flecha animada (invita a pulsar sin halos de color, C136)
  b.innerHTML = '<span></span><svg class="fin-cap__flecha" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  b.firstChild.textContent = etq;
  b.onclick = () => hay ? irASegmento(segActual + 1, { reproducir: true }) : irAFinal();
  anunciar('Capítulo completado. ' + etq + ' disponible.'); guardar(); evaluarFinalizacion(); lms.confirmar();
}

function irAFinal() {
  player.pausar(); est.f = 1; est.loc = 'fin'; guardar();
  mostrar('final');
  const ok = completado();
  const curso = FINAL.curso.url ? `<a href="${FINAL.curso.url}" target="_blank" rel="noopener">${FINAL.curso.texto}</a>` : `<strong>${FINAL.curso.texto}</strong>`;
  // Pantalla final (2026-12-17): trofeo verde animado, ideas clave en tarjetas y «Repasar capítulos» en ventana
  $('#pantalla-final').innerHTML = `<div class="final">
    <div class="final__cab">
      <div class="final__trofeo" aria-hidden="true">${TROFEO}</div>
      <div><h1 id="h1-final">${ok ? '¡Enhorabuena!' : FINAL.titulo}</h1>
      <p class="final__lead">${ok ? `Has completado “${CURSO.titulo}”.` : FINAL.pendiente}</p></div>
    </div>
    <section class="final__ideas" aria-labelledby="h2-ideas"><h2 id="h2-ideas">Ideas clave</h2>
      <ol class="final__tarjetas">${FINAL.ideas.map(x => `<li>${x}</li>`).join('')}</ol></section>
    <div class="final__pie">
      <p class="final__mas">Para profundizar: ${curso}</p>
      <button type="button" class="btn btn--sec" id="btn-repasar" aria-haspopup="dialog">${svg('menu')}Repasar capítulos</button>
    </div>
  </div>`;
  $('#btn-repasar').addEventListener('click', abrirMenu);
  enfocarTitulo($('#h1-final'), 'Pantalla final. ' + (ok ? FINAL.completado : FINAL.pendiente));
  evaluarFinalizacion();
}

// Trofeo de la pantalla final: copa verde con un brillo que la recorre y destellos (animado en css/base.css)
const TROFEO = `<svg viewBox="0 0 120 120" focusable="false">
  <g class="tr-destellos"><path class="tr-d1" d="M18 30l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/><path class="tr-d2" d="M100 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="tr-d3" d="M104 64l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path class="tr-d4" d="M14 74l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z"/></g>
  <path class="tr-asa" d="M38 30H27a11 11 0 0 0 11 20M82 30h11a11 11 0 0 1-11 20" fill="none" stroke-width="7" stroke-linecap="round"/>
  <clipPath id="tr-clip"><path d="M36 20h48v28a24 24 0 0 1-48 0z"/></clipPath>
  <path class="tr-cuerpo" d="M36 20h48v28a24 24 0 0 1-48 0z"/>
  <g clip-path="url(#tr-clip)"><rect class="tr-brillo" x="20" y="10" width="12" height="80"/></g>
  <path class="tr-estrella" d="M60 30l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9L60 48l-7.1 3.8 1.4-7.9-5.7-5.6 7.9-1.1z"/>
  <rect class="tr-osc" x="55" y="71" width="10" height="12" rx="2"/>
  <rect class="tr-cuerpo" x="44" y="82" width="32" height="8" rx="3"/>
  <rect class="tr-osc" x="38" y="90" width="44" height="11" rx="3.5"/>
</svg>`;

// ---------- Diálogos ----------
function abrirMenu() {
  const enFinal = !$('#pantalla-final').hidden;
  const ul = $('#lista-capitulos');
  const actual = enFinal ? -1 : segActual;   // en la pantalla final no hay capítulo en curso
  ul.innerHTML = SEGMENTOS.map((s, i) => `<li><button type="button" class="btn ${i === actual ? '' : 'btn--sec'}" data-i="${i}" ${i === actual ? 'aria-current="true"' : ''}>${i + 1}. ${s.titulo}${est.c.includes(s.id) ? ' (completado)' : ''}</button></li>`).join('');
  // Con todos los capítulos vistos o leídos, el resumen final queda accesible desde el menú
  if (!enFinal && SEGMENTOS.every(s => est.c.includes(s.id) || est.t.includes(s.id))) ul.insertAdjacentHTML('beforeend', '<li><button type="button" class="btn" data-final>Ir al resumen final</button></li>');
  ul.querySelectorAll('button[data-i]').forEach(b => b.addEventListener('click', () => { $('#dlg-menu').close(); irASegmento(+b.dataset.i, { reproducir: true }); }));
  ul.querySelector('[data-final]')?.addEventListener('click', () => { $('#dlg-menu').close(); irAFinal(); });
  abrirSobreVideo($('#dlg-menu'));
}

function abrirTranscripcion() {
  const seg = SEGMENTOS[segActual];
  $('#cuerpo-trans').innerHTML = `<h3>${seg.titulo}</h3>` + player.transcripcion().map(x => x.desc ? `<p class="desc">[${x.desc}]</p>` : `<p>${x.voz ? `<span class="quien">${x.voz}:</span> ` : ''}${x.texto}</p>`).join('');
  if (!est.t.includes(seg.id)) { est.t.push(seg.id); guardar(); evaluarFinalizacion(); lms.confirmar(); }
  abrirSobreVideo($('#dlg-transcripcion'));
}

function aplicarPrefs() {
  const p = est.pref;
  $('#subtitulos').dataset.tam = p.ss; $('#subtitulos').dataset.fondo = p.sf;
  document.documentElement.dataset.rm = (p.rm || matchMedia('(prefers-reduced-motion: reduce)').matches) ? '1' : '0';
  if (player) { player.velocidad(+p.vel); player.subsOn = !!p.cc; player.pintar(); }
  const cc = $('#b-cc'); if (cc) cc.setAttribute('aria-pressed', p.cc ? 'true' : 'false');
  document.querySelectorAll('input[name=ss]').forEach(i => i.checked = i.value === p.ss);
  document.querySelectorAll('input[name=sf]').forEach(i => i.checked = i.value === p.sf);
  document.querySelectorAll('input[name=vel]').forEach(i => i.checked = +i.value === +p.vel);
  $('#chk-rm').checked = !!p.rm;
}

function atajoDeTeclado(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target, esBoton = t.closest('button, a, input, select, textarea, summary');
  const k = e.key.toLowerCase();
  if ((e.key === ' ' && !esBoton) || (k === 'k' && !t.closest('input, textarea, select'))) { e.preventDefault(); player.alternar(); }
  else if (e.key === 'ArrowLeft' && !t.closest('input, select, textarea')) { e.preventDefault(); player.buscar(player.tiempo - 5); }
  else if (e.key === 'ArrowRight' && !t.closest('input, select, textarea')) { e.preventDefault(); player.buscar(player.tiempo + 5); }
  else if (k === 'c') { alternarSubs(); }
  else if (k === 't') { abrirTranscripcion(); }
  else if (k === 'm') { alternarMudo(); }
}
function alternarSubs() { est.pref.cc = est.pref.cc ? 0 : 1; aplicarPrefs(); anunciar(est.pref.cc ? 'Subtítulos activados' : 'Subtítulos desactivados'); guardar(); }
function alternarMudo() { const m = !player.audio.muted; player.silenciar(m); const b = $('#b-mudo'); b.setAttribute('aria-pressed', String(m)); b.innerHTML = svg(m ? 'mudo' : 'vol'); anunciar(m ? 'Sonido silenciado' : 'Sonido activado'); }

function enlazarControles() {
  const r = $('#reproductor');
  $('#b-play').addEventListener('click', () => player.alternar());
  $('#b-atras').addEventListener('click', () => player.buscar(player.tiempo - 5));
  $('#b-adelante').addEventListener('click', () => player.buscar(player.tiempo + 5));
  $('#b-cc').addEventListener('click', alternarSubs);
  $('#b-trans').addEventListener('click', abrirTranscripcion);
  $('#b-mudo').addEventListener('click', alternarMudo);
  $('#b-menu').addEventListener('click', abrirMenu);
  $('#b-aj').addEventListener('click', () => abrirSobreVideo($('#dlg-ajustes')));
  $('#b-atajos').addEventListener('click', () => abrirSobreVideo($('#dlg-atajos')));
  $('#b-pant').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else { const pp = $('#pantalla-player'); pp.requestFullscreen && pp.requestFullscreen(); } });
  r.addEventListener('keydown', atajoDeTeclado);

  // Barra de progreso (role=slider)
  const sl = $('#progreso'); let arrastrando = false;
  const desde = e => { const b = sl.querySelector('.progreso__pista').getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)) * player.total; };
  sl.addEventListener('pointerdown', e => { arrastrando = true; sl.setPointerCapture(e.pointerId); player.buscar(desde(e)); });
  sl.addEventListener('pointermove', e => { if (arrastrando) player.buscar(desde(e)); });
  sl.addEventListener('pointerup', () => { arrastrando = false; });
  sl.addEventListener('keydown', e => {
    const mapa = { Home: () => 0, End: () => player.total, PageUp: () => player.tiempo + 30, PageDown: () => player.tiempo - 30 };
    if (mapa[e.key]) { e.preventDefault(); player.buscar(mapa[e.key]()); }
  });

  // Controles que se ocultan en móvil horizontal
  let tmo; const mostrarCtl = () => { r.classList.remove('oculta-controles'); clearTimeout(tmo); tmo = setTimeout(() => { if (player.reproduciendo) r.classList.add('oculta-controles'); }, 3500); };
  ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'focusin'].forEach(ev => r.addEventListener(ev, mostrarCtl, { passive: true }));
}

function enlazarAjustes() {
  document.querySelectorAll('input[name=ss]').forEach(i => i.addEventListener('change', () => { est.pref.ss = i.value; aplicarPrefs(); guardar(); }));
  document.querySelectorAll('input[name=sf]').forEach(i => i.addEventListener('change', () => { est.pref.sf = i.value; aplicarPrefs(); guardar(); }));
  document.querySelectorAll('input[name=vel]').forEach(i => i.addEventListener('change', () => { est.pref.vel = +i.value; aplicarPrefs(); guardar(); }));
  $('#chk-rm').addEventListener('change', e => { est.pref.rm = e.target.checked ? 1 : 0; aplicarPrefs(); guardar(); });
}

// ---------- Arranque ----------
function iniciar() {
  iniciarA11y();
  const previo = lms.iniciar();
  // v2: el progreso guardado con la estructura v1 (s1…s9) no vale; se conservan solo las preferencias
  if (previo) est = previo.v === est.v ? { ...est, ...previo, pref: { ...est.pref, ...(previo.pref || {}) } } : { ...est, pref: { ...est.pref, ...(previo.pref || {}) } };
  document.querySelectorAll('dialog').forEach(enlazarCierre);
  $('#tabla-atajos').innerHTML = ATAJOS.map(([k, a]) => `<tr><td><kbd>${k}</kbd></td><td>${a}</td></tr>`).join('');
  decisiones = crearDecisiones($('#dlg-decision'), {
    alResponder: (id, op, acierto) => {
      if (est.d[id]) return;
      est.d[id] = op;
      const d = DECISIONES[id], cod = Object.fromEntries(d.opciones.map(o => [o.id, o.cod]));
      lms.interaccion({ id, type: 'choice', description: d.pregunta, learnerResponse: cod[op], correctResponses: [cod[d.correcta]], result: acierto ? 'correct' : 'wrong' }, est.ni || 0);
      est.ni = (est.ni || 0) + 1;
      guardar(); evaluarFinalizacion(); lms.confirmar();
    }
  });
  pintarPortada(); pintarControles();
  $('#audio').addEventListener('play', ocultarFicha);
  player = new Player({
    audio: $('#audio'), escenario: $('#escenario'), subs: $('#subtitulos'),
    decisionRespondida: id => !!est.d[id],
    alDecision: id => decisiones.mostrar(id),
    alFinSegmento: finSegmento,
    alCambio: solo => actualizarUI(solo === true)
  });
  enlazarControles(); enlazarAjustes(); aplicarPrefs();
  $('#escenario').addEventListener('lista-progreso', e => {
    if (!esperaLista) return;
    const { n, total } = e.detail;
    if (n < total) $('#fin-cap-txt').textContent = textoEsperaLista(n, total);
    else completarSegmento(esperaLista);
  });
  $('#btn-continuar').addEventListener('click', () => {
    $('#dlg-reanudar').close();
    const i = Math.max(0, SEGMENTOS.findIndex(s => s.id === est.loc));
    irASegmento(i, { reproducir: false, t: (est.p && est.p[SEGMENTOS[i].id]) || 0 });
  });
  $('#btn-reiniciar').addEventListener('click', () => {
    $('#dlg-reanudar').close(); est = { ...est, c: [], t: [], d: {}, f: 0, loc: '', p: {} }; guardar(); irASegmento(0, { reproducir: true });
  });
  mostrar('portada'); $('#h1-portada').setAttribute('tabindex', '-1');
  setInterval(() => { if (player.reproduciendo) guardar(); }, 5000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { player.pausar(); guardar(); lms.confirmar(); } });
  window.__app = { get est() { return est; }, player, lms, ir: irASegmento, final: irAFinal };   // depuración en desarrollo
}
iniciar();
