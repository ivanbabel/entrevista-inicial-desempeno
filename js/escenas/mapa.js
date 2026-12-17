import { NORMATIVA } from '../../content/contenido.js';
import { SedaVista } from './seda.js';

const NS = 'http://www.w3.org/2000/svg';

// Mapa conceptual «aire y jerarquía» (opción A, 2026-12-14): por cada grupo de nodos (g, por defecto «main») se
// construye un árbol a partir de los conectores: tema (nivel 0) → ideas (nivel 1) → detalles (nivel 2).
// La posición NO es fija: se miden las cajas dibujadas y se reparten en columnas (escritorio) o apiladas (móvil)
// con márgenes mínimos, de modo que ninguna se toca. Si no cabe, se reducen primero los espacios y después la letra
// (hasta un mínimo legible). Se dibujan solo los nodos del grupo activo.
export const mapa = {
  montar(escenario, seg) {
    const cont = document.createElement('div');
    cont.className = 'mapa';
    cont.setAttribute('role', 'group');
    cont.setAttribute('aria-label', 'Mapa conceptual que se construye mientras suena la locución. El contenido completo está en la transcripción.');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'mapa__lineas'); svg.setAttribute('aria-hidden', 'true');
    cont.appendChild(svg);

    this.nodos = {}; this.lineas = []; this.grupos = {};
    const def = Object.fromEntries(seg.mapa.nodos.map(n => [n.id, n]));
    const grupoDe = id => def[id].g || 'main';
    for (const g of new Set(seg.mapa.nodos.map(n => n.g || 'main'))) {
      const ids = seg.mapa.nodos.filter(n => (n.g || 'main') === g).map(n => n.id);
      const hijos = {};
      for (const [a, b] of seg.mapa.conectores) if (grupoDe(a) === g && grupoDe(b) === g) (hijos[a] ||= []).push(b);
      const raiz = ids.find(id => def[id].ancho) || ids[0];
      const n1 = (hijos[raiz] || []).slice();
      const usados = new Set([raiz, ...n1]);
      const desc = id => (hijos[id] || []).filter(h => !usados.has(h)).flatMap(h => { usados.add(h); return [h, ...desc(h)]; });
      const ramas = n1.map(id => ({ id, det: desc(id) }));
      const notas = ids.filter(id => def[id].nota);
      ids.filter(id => !usados.has(id) && !def[id].nota).forEach(id => ramas.push({ id, det: [] }));   // nodos sueltos: como idea
      this.grupos[g] = { raiz, ramas, notas };
    }
    const nivel = {}; this.padre = {};
    for (const { raiz, ramas } of Object.values(this.grupos)) {
      nivel[raiz] = 0; for (const r of ramas) { nivel[r.id] = 1; r.det.forEach(d => { nivel[d] = 2; this.padre[d] = r.id; }); }
    }
    for (const n of seg.mapa.nodos) {
      const d = document.createElement('div');
      d.className = n.nota ? 'nodo nodo--nota' : `nodo nodo--n${nivel[n.id] ?? 1}`;
      d.textContent = n.t;
      cont.appendChild(d); this.nodos[n.id] = { el: d, def: n };
    }
    // Conectores: tema → idea y idea → detalle (los demás del contenido se ignoran)
    for (const { raiz, ramas } of Object.values(this.grupos)) for (const r of ramas) {
      this.linea(raiz, r.id, svg);
      r.det.forEach(d => this.linea(r.id, d, svg));
    }
    escenario.appendChild(cont);
    if (seg.mapa.normativa) {
      const card = document.createElement('div');
      card.className = 'tarjeta-norma';
      card.innerHTML = `<h2>Marco normativo</h2><ul>${NORMATIVA.map(n => `<li>${n.t}<span>${n.r}</span></li>`).join('')}</ul>`;
      escenario.appendChild(card); this.card = card;
    } else this.card = null;
    const voz = document.createElement('div');
    voz.className = 'pastilla-voz'; voz.textContent = 'Narración'; escenario.appendChild(voz);
    this.cont = cont; this.svg = svg; this.esc = escenario; this.seda = new SedaVista(escenario);
    this.ro = new ResizeObserver(() => this.layout()); this.ro.observe(escenario);
    if (document.fonts) document.fonts.ready.then(() => this.layout());
    this.layout();
  },
  linea(a, b, svg) {
    const p = document.createElementNS(NS, 'path'); p.setAttribute('pathLength', '1');
    svg.appendChild(p); this.lineas.push({ a, b, el: p });
  },

  // Coloca todos los grupos (los ocultos también, para que al cambiar de grupo ya estén en su sitio)
  layout() {
    const W = this.esc.clientWidth, H = this.esc.clientHeight; if (!W || !H) return;
    const vertical = W < 600;
    this.cont.dataset.layout = vertical ? 'v' : 'h';
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.pos = {};
    // Misma escala para todos los grupos del esquema: se prueban espacios y letra de mayor a menor hasta que todo
    // cabe (la letra nunca baja del mínimo que fija el CSS con clamp)
    for (const esc of [1, .85, .72, .62, .54]) {
      this.cont.style.setProperty('--esc-texto', esc < .8 ? String(Math.max(.82, esc + .2)) : '1');
      let cabe = true;
      for (const g of Object.values(this.grupos)) cabe = (vertical ? this.apilar(g, W, H, esc) : this.columnas(g, W, H, esc)) && cabe;
      if (cabe) break;
    }
    for (const id in this.pos) Object.assign(this.nodos[id].el.style, { left: this.pos[id].x + 'px', top: this.pos[id].y + 'px' });
    for (const ln of this.lineas) {
      const a = this.pos[ln.a], b = this.pos[ln.b]; if (!a || !b) continue;
      if (vertical) {   // en vertical: codo desde el borde izquierdo del padre
        const x1 = a.x + Math.min(18, a.w * .1), y1 = a.y + a.h, x2 = b.x, y2 = b.y + b.h / 2;
        ln.el.setAttribute('d', `M${x1} ${y1} V${y2 - 6} Q${x1} ${y2} ${x1 + 6} ${y2} H${x2 - 4}`);
      } else {
        const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x - 4, y2 = b.y + b.h / 2, m = (x1 + x2) / 2;
        ln.el.setAttribute('d', `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
      }
    }
  },
  medir(id) { const el = this.nodos[id].el; return { w: el.offsetWidth, h: el.offsetHeight }; },

  // Escritorio: tres columnas; cada idea ocupa una franja tan alta como ella o sus detalles, con huecos mínimos
  columnas({ raiz, ramas, notas = [] }, W, H, esc) {
    const altoNotas = notas.reduce((s, id) => s + this.medir(id).h + 10, 0);
    const pad = H * .07 * esc + 10, padAbajo = Math.max(pad, H * .19) + altoNotas, gapRama = Math.max(10, H * .045 * esc), gapDet = Math.max(5, H * .016 * esc);
    const x0 = W * .045, x1 = W * .33, x2 = W * .63;
    const bandas = ramas.map(r => {
      const h1 = this.medir(r.id).h, hd = r.det.map(d => this.medir(d).h);
      const altoDet = hd.reduce((s, h) => s + h, 0) + gapDet * Math.max(0, hd.length - 1);
      return { r, h1, hd, alto: Math.max(h1, altoDet), altoDet };
    });
    const total = bandas.reduce((s, b) => s + b.alto, 0) + gapRama * Math.max(0, bandas.length - 1);
    const disponible = H - pad - padAbajo;   // abajo queda sitio para los subtítulos superpuestos
    let y = pad + Math.max(0, (disponible - total) / 2);
    for (const b of bandas) {
      const c = y + b.alto / 2;
      this.pos[b.r.id] = { x: x1, y: c - b.h1 / 2, ...this.medir(b.r.id) };
      let yd = c - b.altoDet / 2;
      b.r.det.forEach((d, k) => { this.pos[d] = { x: x2, y: yd, ...this.medir(d) }; yd += b.hd[k] + gapDet; });
      y += b.alto + gapRama;
    }
    const r0 = this.medir(raiz);
    this.pos[raiz] = { x: x0, y: pad + disponible / 2 - r0.h / 2, ...r0 };
    let yn = H - padAbajo + 6;
    for (const id of notas) { const mn = this.medir(id); this.pos[id] = { x: x1, y: yn, ...mn }; yn += mn.h + 10; }
    return total <= disponible;
  },

  // Móvil: tema arriba; debajo cada idea y, sangrados, sus detalles
  apilar({ raiz, ramas, notas = [] }, W, H, esc) {
    const pad = 14, gapRama = Math.max(8, 14 * esc), gapDet = Math.max(4, 6 * esc);
    let y = pad + 34;   // deja sitio a la pastilla «Narración»
    const r0 = this.medir(raiz); this.pos[raiz] = { x: W * .06, y, ...r0 }; y += r0.h + gapRama + 4;
    for (const r of ramas) {
      const m = this.medir(r.id); this.pos[r.id] = { x: W * .1, y, ...m }; y += m.h + gapDet;
      for (const d of r.det) { const md = this.medir(d); this.pos[d] = { x: W * .2, y, ...md }; y += md.h + gapDet; }
      y += gapRama - gapDet;
    }
    for (const id of notas) { const mn = this.medir(id); this.pos[id] = { x: W * .06, y, ...mn }; y += mn.h + gapDet; }
    return y <= H - pad;
  },

  desmontar() { this.ro && this.ro.disconnect(); this.seda && this.seda.destruir(); },
  inicial() { return { vis: [], foco: [], norma: false, grupo: 'main', seda: null }; },
  reducir(e, a) {
    const s = { ...e, vis: e.vis.slice(), seda: e.seda && { ...e.seda } };
    if (a.a === 'mostrar') for (const n of a.n) if (!s.vis.includes(n)) s.vis.push(n);
    if (a.a === 'foco') s.foco = a.n.slice();
    if (a.a === 'normativa') s.norma = true;
    if (a.a === 'grupo') { s.grupo = a.g; s.foco = []; }
    if (a.a === 'seda') s.seda = a.vista === null ? null : { ...(s.seda || {}), ...Object.fromEntries(Object.entries(a).filter(([k]) => k !== 'a')) };
    return s;
  },
  pintar(e) {
    const visible = id => e.vis.includes(id) && (this.nodos[id].def.g || 'main') === e.grupo;
    const hayFoco = e.foco.some(visible);
    const activos = new Set([...e.foco, ...e.foco.map(id => this.padre[id]).filter(Boolean)]);   // la idea de un detalle en foco no se atenúa
    for (const id in this.nodos) {
      const el = this.nodos[id].el, v = visible(id), f = activos.has(id);
      el.classList.toggle('vis', v);
      el.classList.toggle('foco', f);
      el.classList.toggle('visto', v && hayFoco && !f && !el.classList.contains('nodo--n0'));
    }
    for (const ln of this.lineas) ln.el.classList.toggle('vis', visible(ln.a) && visible(ln.b));
    if (this.card) this.card.classList.toggle('vis', e.norma);
    this.cont.classList.toggle('atenuado', e.norma);
    this.seda.pintar(e.seda);
  }
};
