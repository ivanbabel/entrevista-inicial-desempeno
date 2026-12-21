// Recreación de SEDA (HTML/CSS) con datos ficticios, dentro de una ventana de navegador genérica.
// Pantallas: miequipo, objetivos (fase 3), mobj (modal de mantenimiento de objetivos) y kpi (modal de mantenimiento de KPI).
// Solo lectura. Cámara con zoom al elemento en foco, cursor que se desplaza y pulsa, fila seleccionada, campos que se
// escriben letra a letra y efectos de sonido (js/sonido.js). Las claves data-f las usa content/contenido.js.
import { clic, teclear, abrir } from '../sonido.js';

const W = 1000, H = 562;
const MENU = ['Inicio', 'Mis evaluaciones', 'Competencias', 'Formación', 'Configuración'];
const PERSONA = { evaluadora: 'GARCÍA GARCÍA, GUADALUPE', evaluada: 'MORALES MORENO, GONZAGA', colaboradora: 'LÓPEZ RUIZ, TERESA' };
const KPI1 = {
  desc: 'Reducción de fichas de seguimiento pendientes de actualización atribuibles a la persona evaluada',
  formula: '(Fichas pendientes al inicio − fichas pendientes al final) ÷ fichas pendientes al inicio × 100. Se excluyen las fichas a la espera de datos de otros órganos.',
  fuente: 'Registro de fichas de seguimiento del Plan Andaluz de Acción por el Clima'
};
const OBJ = [   // v2: los cuatro objetivos con la redacción literal de la locución (C-04 a C-07, C-15); pesos ficticios
  { den: 'Reducción de fichas pendientes', des: 'Reducir un 25 % el número de fichas de seguimiento de las medidas del Plan Andaluz de Acción por el Clima que estén pendientes de revisión y actualización al inicio del periodo.', cat: 'Eficiencia y eficacia en la gestión', peso: '25' },
  { den: 'Informes de seguimiento en plazo', des: 'Entregar en plazo los informes de seguimiento de las medidas asignadas, poniendo de manifiesto las desviaciones relevantes.', cat: 'Calidad del servicio', peso: '25' },
  { den: 'Detección temprana de desviaciones', des: 'Mejorar la detección temprana de desviaciones mediante revisiones periódicas y documentadas de alertas sobre las medidas asignadas, para poder plantear las actuaciones que correspondan.', cat: 'Innovación y mejora', peso: '25' },
  { den: 'Reclamación de la información pendiente', des: 'Detectar las faltas de información y reclamar en el 100 % de las veces su subsanación a los órganos competentes.', cat: 'Eficiencia y eficacia en la gestión', peso: '25' }
];
// Campos del KPI en el orden en que se rellenan (s.campos = cuántos hay escritos)
const CAMPOS_KPI = [['k-desc', KPI1.desc], ['k-for', KPI1.formula], ['k-fue', KPI1.fuente], ['k-tipo', 'Cuantitativo'],
  ['k-fre', 'Trimestral'], ['k-uni', '%'], ['k-min', '10'], ['k-obj', '25']];

const LUPA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

const marco = (cuerpo, modal = '') => `
  <div class="seda-barra"><span class="seda-logo">SEDA</span><span class="seda-sub">Sistema de Evaluación del Desempeño · Junta de Andalucía</span>
    <span class="seda-usuario"><i aria-hidden="true">${PERSONA.evaluadora.split(', ')[1][0]}</i>${PERSONA.evaluadora}</span></div>
  <div class="seda-cuerpo">
    <nav class="seda-menu" aria-label="Menú de SEDA (recreación)"><ul>
      ${MENU.map(m => m === 'Mis evaluaciones'
        ? `<li class="abierto">${m}</li><li class="sub act" data-f="menu">Mi equipo</li><li class="sub">Mis evaluaciones</li>`
        : `<li>${m}</li>`).join('')}
    </ul></nav>
    <div class="seda-main">${cuerpo}${modal}</div>
  </div>`;

const objetivos = s => `
    <p class="seda-migas">Mis evaluaciones › Mi equipo › ${PERSONA.evaluada}</p>
    <ol class="seda-asistente" aria-label="Asistente de cuatro fases">
      <li>1 Datos personales</li><li>2 Personal evaluador</li><li class="act" aria-current="step">3 Objetivos</li><li>4 Evaluación individual</li>
    </ol>
    <div class="seda-cab-obj">
      <label class="seda-chk"><input type="checkbox" disabled> Entrevista inicial</label>
      <label class="seda-fecha">F. entrevista inicial <input type="text" value="" readonly aria-label="Fecha de entrevista inicial" size="9"></label>
      <span class="seda-btn">+ Crear</span><span class="seda-btn seda-btn--sec">Documento de compromisos</span>
    </div>
    <table class="seda-tabla" aria-label="Objetivos" data-f="tabla">
      <thead><tr><th scope="col" data-f="col-den">Denominación</th><th scope="col" data-f="col-des">Descripción del objetivo</th><th scope="col" data-f="col-cat">Categorías</th><th scope="col" data-f="col-peso" class="num">Peso (%)</th><th scope="col">Validado</th></tr></thead>
      <tbody>${OBJ.map((o, i) => `<tr data-f="fila-${i + 1}" class="${i < (s.filas ?? OBJ.length) ? '' : 'oculta'}"><td>${o.den}</td><td>${o.des}</td><td>${o.cat}</td><td class="num">${o.peso}</td><td class="seda-ok">&#10003;</td></tr>`).join('')}</tbody>
      <tfoot><tr data-f="pesos"><th scope="row" colspan="3">Suma de pesos</th><td class="num">100</td><td></td></tr></tfoot>
    </table>
    <div class="seda-kpis" data-f="kpi-grid"><strong>KPI del objetivo 1</strong>
      <table class="seda-tabla seda-tabla--min" aria-label="KPI del objetivo seleccionado"><thead><tr><th scope="col">Descripción</th><th scope="col">Tipo</th><th scope="col">Frecuencia</th><th scope="col">Unidad</th></tr></thead>
      <tbody><tr><td>${KPI1.desc}</td><td>Cuantitativo</td><td>Trimestral</td><td>%</td></tr></tbody></table></div>`;

const modal = (titulo, f, form) => `<div class="seda-velo"></div>
  <div class="seda-modal" data-f="${f}" role="group" aria-label="${titulo}"><div class="seda-modal-t">${titulo}<span aria-hidden="true">×</span></div>
    ${form}<div class="seda-modal-pie"><span class="seda-btn seda-btn--sec">Cancelar</span><span class="seda-btn">Guardar</span></div></div>`;

const VISTAS = {
  miequipo: () => marco(`
    <p class="seda-migas">Mis evaluaciones › Mi equipo</p>
    <div class="seda-titulo">Mi equipo</div>
    <table class="seda-tabla" aria-label="Mi equipo">
      <thead><tr><th scope="col"><span class="solo-lectores">Acción</span></th><th scope="col">Tipo de relación</th><th scope="col">Nombre completo</th><th scope="col">Periodo</th><th scope="col">Evaluador</th><th scope="col">Colaborador</th><th scope="col">Progreso</th></tr></thead>
      <tbody><tr data-f="fila-equipo">
        <td><span class="seda-lupa" data-f="lupa" aria-label="Ver ficha">${LUPA}</span></td>
        <td>EVALUADOR</td><td><b>${PERSONA.evaluada}</b></td><td>01/01/2026 –<br>31/12/2026</td>
        <td>${PERSONA.evaluadora}</td><td>${PERSONA.colaboradora}</td><td><span class="seda-prog"><i style="width:0"></i>0 %</span></td></tr>
      <tr class="seda-fila-tenue"><td><span class="seda-lupa">${LUPA}</span></td><td>EVALUADOR</td><td>PÉREZ SÁNCHEZ, ANTONIO</td><td>01/01/2026 –<br>31/12/2026</td><td>${PERSONA.evaluadora}</td><td>—</td><td><span class="seda-prog"><i style="width:25%"></i>25 %</span></td></tr></tbody>
    </table>`),

  objetivos: s => marco(objetivos(s)),

  mobj: s => marco(objetivos({ ...s, filas: 0 }), modal('Mantenimiento de objetivos', 'mobj', `
      <div class="seda-form">
        <label for="m-banco">Objetivo del banco</label><select id="m-banco" disabled><option>(vacío: alta libre)</option></select>
        <label for="m-den">Denominación</label><input id="m-den" readonly value="${OBJ[0].den}" data-f="m-den">
        <label for="m-des">Descripción del objetivo</label><textarea id="m-des" readonly rows="2" data-f="m-des">${OBJ[0].des}</textarea>
        <label for="m-cat">Categoría</label><select id="m-cat" disabled data-f="m-cat"><option>${OBJ[0].cat}</option></select>
        <label for="m-peso">Peso (%)</label><input id="m-peso" readonly value="${OBJ[0].peso}" data-f="m-peso">
        <label for="m-obs">Observaciones</label><input id="m-obs" readonly value="">
      </div>`)),

  kpi: s => {
    const n = s.campos ?? 0, v = k => (n > k ? CAMPOS_KPI[k][1] : '');
    return marco(objetivos(s), modal('Mantenimiento de KPI · Objetivo 1', 'mkpi', `
      <div class="seda-form seda-form--kpi">
        <label for="k-banco">KPI del banco</label><select id="k-banco" disabled><option>(vacío: alta manual)</option></select>
        <label for="k-desc">Descripción</label><textarea id="k-desc" readonly rows="2" data-f="kpi-desc">${v(0)}</textarea>
        <label for="k-for">Fórmula empleada</label><textarea id="k-for" readonly rows="3" data-f="kpi-formula">${v(1)}</textarea>
        <label for="k-fue">Fuente de medición</label><input id="k-fue" readonly value="${v(2)}" data-f="kpi-fuente">
        <div class="seda-fila3" data-f="kpi-tipos">
          <div><label for="k-tipo">Tipo</label><input id="k-tipo" readonly value="${v(3)}"></div>
          <div><label for="k-fre">Frecuencia de medición</label><input id="k-fre" readonly value="${v(4)}"></div>
          <div><label for="k-uni">Tipo de unidad</label><input id="k-uni" readonly value="${v(5)}"></div>
        </div>
        <div class="seda-fila3" data-f="kpi-umbrales">
          <div><label for="k-min">Umbral mínimo</label><input id="k-min" readonly value="${v(6)}"></div>
          <div><label for="k-obj">Umbral del objetivo</label><input id="k-obj" readonly value="${v(7)}"></div>
        </div>
      </div>`));
  }
};

const reducido = () => document.documentElement.dataset.rm === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;

export class SedaVista {
  constructor(escenario) {
    this.esc = escenario;
    this.root = document.createElement('div'); this.root.className = 'seda-capa';
    this.root.setAttribute('role', 'group'); this.root.setAttribute('aria-label', 'Recreación de SEDA con datos ficticios');
    this.root.innerHTML = `<div class="seda-ventana">
      <div class="seda-ventana__top" aria-hidden="true"><span class="seda-puntos"><i></i><i></i><i></i></span>
        <span class="seda-pestana">SEDA · Mis evaluaciones</span>
        <span class="seda-dir"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/></svg>Sistema de Evaluación del Desempeño</span>
        <span class="seda-aviso">Recreación · datos ficticios</span></div>
      <div class="seda-vista"><div class="seda-lienzo"></div></div></div>
      <p class="seda-nota" hidden></p>`;
    this.vistaEl = this.root.querySelector('.seda-vista');
    this.lienzo = this.root.querySelector('.seda-lienzo');
    this.lienzo.inert = true;   // decorativa: la transcripción describe lo que muestra; sus campos no reciben foco
    this.cursor = document.createElement('div'); this.cursor.className = 'seda-cursor'; this.cursor.setAttribute('aria-hidden', 'true');
    this.cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 2.5l14 9.2-6.3 1.3-3.4 6.5z" fill="#2e2925" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i class="seda-onda"></i>';
    this.lienzo.appendChild(this.cursor);
    this.nota = this.root.querySelector('.seda-nota');
    escenario.appendChild(this.root);
    this.vis = false; this.clave = ''; this.campos = 0; this.focoPrev = ''; this.tecleos = [];
    this.ro = new ResizeObserver(() => this.camara()); this.ro.observe(this.vistaEl);
  }
  destruir() { this.ro.disconnect(); this.pararTecleo(); }
  pararTecleo() { this.tecleos.forEach(clearInterval); this.tecleos = []; }

  pintar(s) {
    const on = !!(s && s.vista);
    if (on && !this.vis) abrir();
    this.root.classList.toggle('vis', on); this.vis = on;
    if (!on) { this.clave = ''; this.campos = 0; this.focoPrev = ''; this.pararTecleo(); return; }
    const clave = s.vista + '|' + (s.filas ?? '') + '|' + (s.campos ?? '');
    if (clave !== this.clave) {
      const antes = s.vista === this.clave.split('|')[0] ? this.campos : (s.campos ?? 0);
      this.pararTecleo();
      this.lienzo.querySelectorAll('.seda-pantalla').forEach(n => n.remove());
      const d = document.createElement('div'); d.className = 'seda-pantalla'; d.innerHTML = VISTAS[s.vista](s);
      this.lienzo.insertBefore(d, this.cursor); this.clave = clave;
      if (s.vista === 'kpi') this.escribir(antes, s.campos ?? 0);
      this.campos = s.campos ?? 0;
    }
    this.lienzo.querySelectorAll('.foco, .sel').forEach(n => n.classList.remove('foco', 'sel'));
    this.focoEl = s.foco ? this.lienzo.querySelector(`[data-f="${s.foco}"]`) : null;
    if (this.focoEl) {
      this.focoEl.classList.add(this.focoEl.tagName === 'TR' ? 'sel' : 'foco');
      if (s.foco !== this.focoPrev && /^(fila-|lupa|menu)/.test(s.foco)) clic();
    }
    // Pulsar la lupa: además queda seleccionada su fila
    if (s.foco === 'lupa') this.lienzo.querySelector('[data-f="fila-equipo"]')?.classList.add('sel');
    this.cursor.classList.toggle('pulsa', !!s.pulsar);
    if (s.pulsar && s.foco !== this.focoPrev) { clic(); this.cursor.classList.remove('onda'); void this.cursor.offsetWidth; this.cursor.classList.add('onda'); }
    this.focoPrev = s.foco || '';
    this.nota.hidden = !s.nota; this.nota.textContent = s.nota || '';
    this.camara();
  }

  // Escribe letra a letra los campos que se rellenan ahora (de «desde» a «hasta»)
  escribir(desde, hasta) {
    const nuevos = CAMPOS_KPI.slice(desde, hasta).map(([id, txt]) => [this.lienzo.querySelector('#' + id), txt]).filter(([el]) => el);
    if (!nuevos.length || reducido()) return;
    nuevos.forEach(([el]) => { el.value = ''; });
    let i = 0;
    const siguiente = () => {
      if (i >= nuevos.length) return;
      const [el, txt] = nuevos[i++]; let n = 0;
      const paso = Math.max(1, Math.ceil(txt.length / 40));
      el.classList.add('escribe'); teclear(txt.length);
      const t = setInterval(() => {
        n = Math.min(txt.length, n + paso); el.value = txt.slice(0, n);
        if (n >= txt.length) { clearInterval(t); el.classList.remove('escribe'); siguiente(); }
      }, 28);
      this.tecleos.push(t);
    };
    siguiente();
  }

  camara() {
    const V = this.vistaEl, sw = V.clientWidth; if (!sw) return;
    const sh = V.clientHeight, s0 = Math.min(sw / W, sh / H), L = this.lienzo;
    let sf = s0, tx = (sw - W * s0) / 2, ty = (sh - H * s0) / 2;
    if (this.focoEl) {
      const Lr = L.getBoundingClientRect(), cur = Lr.width / W || 1, r = this.focoEl.getBoundingClientRect();
      const ex = (r.left - Lr.left) / cur, ey = (r.top - Lr.top) / cur, ew = r.width / cur, eh = r.height / cur;
      const cx = ex + ew / 2, cy = ey + eh / 2;
      sf = Math.max(s0, Math.min(1.15, 0.86 * sw / Math.max(ew, 300), 0.8 * sh / Math.max(eh, 120)));
      tx = Math.min(0, Math.max(sw - W * sf, sw / 2 - cx * sf));
      ty = Math.min(0, Math.max(sh - H * sf, sh / 2 - cy * sf));
      // El cursor apunta al elemento (a la derecha y abajo del centro, como al pasar el ratón)
      this.cursor.style.left = Math.min(ex + ew - 14, cx + Math.min(ew * .3, 60)) + 'px';
      this.cursor.style.top = (cy + Math.min(eh * .2, 10)) + 'px';
    } else { this.cursor.style.left = '86%'; this.cursor.style.top = '88%'; }
    this.cursor.style.setProperty('--esc', (1 / sf).toFixed(3));
    L.style.transform = `translate(${tx}px, ${ty}px) scale(${sf})`;
  }
}
