// Escena dramatizada en plano y contraplano: un panel por personaje con fondo de despacho, retrato animado
// (boca al hablar, parpadeo, cejas y gestos según la pose) y mesa en primer plano. Decorativo (aria-hidden):
// lo que se ve se describe en la transcripción. Incluye la recreación de SEDA.
import { SedaVista } from './seda.js';
import { GUADALUPE, GONZAGA } from './retratos.js';
import { PRIMER_PLANO } from './fondos.js';
import { PROPUESTAS } from './fondos-propuestas.js';

let nFondo = 0;   // sufijo único por copia (los degradados y recortes del fondo llevan id)
const fondo = id => PROPUESTAS.A(id, `f${++nFondo}`);   // fondo elegido: A · línea con volumen (2026-12-14)

const NOMBRE = { guadalupe: ['Guadalupe', 'persona evaluadora'], gonzaga: ['Gonzaga', 'persona evaluada'] };
const RETRATO = { guadalupe: GUADALUPE, gonzaga: GONZAGA };
let nRetrato = 0;   // los filtros de luz de cada retrato llevan id: uno distinto por copia
const retrato = id => RETRATO[id].replaceAll('XID', `r${++nRetrato}`);

// Pose del guion -> expresión (boca, cejas, gesto)
const EXPRESION = {
  neutral: { boca: 'neutra', cejas: 'neutras', gesto: '' },
  sonriendo: { boca: 'sonrisa', cejas: 'alzadas', gesto: '' },
  pensativo: { boca: 'pensativa', cejas: 'esceptica', gesto: 'explica' },
  senalando: { boca: 'sonrisa', cejas: 'alzadas', gesto: 'senala' }
};
const GESTOS_AL_HABLAR = ['explica', '', 'ok', ''];

function panel(id) {
  const [n, rol] = NOMBRE[id];
  return `<figure class="pnl pnl--${id}" data-pj="${id}" data-boca="neutra" data-cejas="neutras" data-gesto="">
    ${fondo(id)}<div class="pnl__pj">${retrato(id)}</div>${PRIMER_PLANO[id]}
    <figcaption class="pnl__nombre"><b>${n}</b> <span>${rol}</span><span class="pnl__onda" aria-hidden="true"><i></i><i></i><i></i></span></figcaption></figure>`;
}

// Plano fijo (portada y pantalla final): ambos personajes con la pose indicada
export function planoHTML(poses = { guadalupe: 'sonriendo', gonzaga: 'sonriendo' }) {
  return '<div class="plano plano--fijo" aria-hidden="true">' + ['guadalupe', 'gonzaga'].map(k => {
    const x = EXPRESION[poses[k]] || EXPRESION.neutral;
    return panel(k).replace('data-boca="neutra" data-cejas="neutras" data-gesto=""', `data-boca="${x.boca}" data-cejas="${x.cejas}" data-gesto="${x.gesto}" data-pose="${poses[k]}"`);
  }).join('') + '</div>';
}

export const dialogo = {
  montar(escenario) {
    this.esc = escenario;
    const caja = document.createElement('div'); caja.className = 'plano'; caja.setAttribute('aria-hidden', 'true');
    caja.innerHTML = panel('guadalupe') + panel('gonzaga');
    escenario.appendChild(caja);
    this.titulo = document.createElement('div'); this.titulo.className = 'claqueta'; escenario.appendChild(this.titulo);
    this.card = document.createElement('div'); this.card.className = 'obj-card';
    this.card.innerHTML = '<p class="obj-card__e"></p><p class="obj-card__t"></p>'; escenario.appendChild(this.card);
    this.chips = document.createElement('div'); this.chips.className = 'chips'; escenario.appendChild(this.chips);
    this.pj = { guadalupe: caja.querySelector('.pnl--guadalupe'), gonzaga: caja.querySelector('.pnl--gonzaga') };
    this.turnos = 0; this.ultimaVoz = '';
    this.seda = new SedaVista(escenario);
  },
  desmontar() { this.seda && this.seda.destruir(); },
  inicial() { return { titulo: '', pose: { guadalupe: 'neutral', gonzaga: 'neutral' }, tarjeta: null, chips: [], seda: null }; },
  reducir(e, a) {
    const s = { titulo: e.titulo, pose: { ...e.pose }, tarjeta: e.tarjeta && { ...e.tarjeta }, chips: e.chips.slice(), seda: e.seda && { ...e.seda } };
    if (a.a === 'escena') return { titulo: a.titulo, pose: { guadalupe: 'neutral', gonzaga: 'neutral' }, tarjeta: null, chips: [], seda: null };
    if (a.a === 'pose') s.pose[a.p] = a.v;
    if (a.a === 'tarjeta') s.tarjeta = { ...(s.tarjeta || {}), ...Object.fromEntries(Object.entries(a).filter(([k]) => k !== 'a')) };
    if (a.a === 'sinTarjeta') s.tarjeta = null;
    if (a.a === 'chip') s.chips.push({ texto: a.texto, tipo: a.tipo || 'no' });
    if (a.a === 'limpiarChips') s.chips = [];
    if (a.a === 'seda') s.seda = a.vista === null ? null : { ...(s.seda || {}), ...Object.fromEntries(Object.entries(a).filter(([k]) => k !== 'a')) };
    return s;
  },
  pintar(e, ctx) {
    const habla = (ctx.voz || '').toLowerCase();
    if (habla && habla !== this.ultimaVoz) this.turnos++;
    this.ultimaVoz = habla;
    const rechazo = e.tarjeta && e.tarjeta.estado === 'rechazada';
    for (const k of ['guadalupe', 'gonzaga']) {
      const p = this.pj[k], pose = e.pose[k] || 'neutral', x = { ...(EXPRESION[pose] || EXPRESION.neutral) };
      const esQuien = habla === k;
      if (esQuien && !x.gesto && (pose === 'neutral' || pose === 'sonriendo')) x.gesto = GESTOS_AL_HABLAR[this.turnos % GESTOS_AL_HABLAR.length];
      if (rechazo && pose === 'neutral' && !esQuien) { x.boca = 'preocupada'; x.cejas = 'preocupadas'; }
      p.dataset.boca = x.boca; p.dataset.cejas = x.cejas; p.dataset.gesto = x.gesto; p.dataset.pose = pose;
      p.classList.toggle('habla', esQuien);
      p.classList.toggle('escucha', !!habla && !esQuien);
    }
    if (e.titulo !== this.tituloPrev) {   // rótulo de escena: se ve unos segundos y se desvanece (CSS)
      this.titulo.textContent = e.titulo; this.titulo.hidden = !e.titulo;
      this.titulo.classList.remove('entra'); void this.titulo.offsetWidth; this.titulo.classList.add('entra'); this.tituloPrev = e.titulo;
    }
    const t = e.tarjeta;
    this.card.classList.toggle('vis', !!t);
    if (t) {
      this.card.dataset.estado = t.estado || 'propuesta';
      this.card.querySelector('.obj-card__t').textContent = t.texto || '';
      this.card.querySelector('.obj-card__e').textContent = { propuesta: 'Objetivo propuesto', rechazada: '✗ Hay que reformularlo', nueva: 'Nueva formulación', ok: '✓ Objetivo acordado', descartada: '✗ No se incorpora como objetivo individual' }[t.estado] || '';
    }
    const hijos = this.chips.children;
    while (hijos.length < e.chips.length) { const c = document.createElement('div'); c.className = 'chip'; this.chips.appendChild(c); }
    for (let i = 0; i < hijos.length; i++) {
      const hay = i < e.chips.length;
      if (hay) { hijos[i].textContent = (e.chips[i].tipo === 'si' ? '✓ ' : e.chips[i].tipo === 'no' ? '✗ ' : '') + e.chips[i].texto; hijos[i].dataset.tipo = e.chips[i].tipo; }
      hijos[i].classList.toggle('vis', hay);
    }
    this.seda.pintar(e.seda);
  }
};
