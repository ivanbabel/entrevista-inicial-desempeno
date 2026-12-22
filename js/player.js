// Reproductor: el reloj maestro es audio.currentTime. Subtítulos y escena se pintan en cada fotograma (rAF)
// a partir de cues WebVTT propios (parseVTT), no de cuechange (que dispara ~250 ms tarde y no cubre seeks).
// v2 (H3, 21-dic): las escenas y las introducciones son los prototipos de la galería (js/escenas/escena.js e intro.js),
// que reciben el tiempo del audio en cada fotograma (tic). La versión v1 está en old/v1-21dic/js/player.js.
import { parseVTT, paginar, cueActivo } from './timeline.js';
import { crearEscena } from './escenas/escena.js';
import { crearIntro } from './escenas/intro.js';
import { lista } from './escenas/lista.js';

const RENDER = { escena: crearEscena, intro: crearIntro, lista: () => lista };

export class Player {
  constructor({ audio, escenario, subs, decisionRespondida, alDecision, alFinSegmento, alCambio }) {
    this.audio = audio; this.escenario = escenario; this.subs = subs;
    this.decisionRespondida = decisionRespondida; this.alDecision = alDecision;
    this.alFinSegmento = alFinSegmento; this.alCambio = alCambio;
    this.partes = []; this.idx = 0; this.seg = null; this.renderer = null; this.total = 0;
    this.reproduciendo = false; this.vel = 1; this.subsOn = true; this._raf = 0; this._carga = 0;
    audio.addEventListener('ended', () => this._finParte());
    audio.addEventListener('play', () => { this.reproduciendo = true; this._bucle(); this.alCambio(); });
    audio.addEventListener('pause', () => { this.reproduciendo = false; this.pintar(); this.alCambio(); });
    audio.addEventListener('seeked', () => this.pintar());
  }

  async cargar(seg) {
    const yo = ++this._carga;   // si se pide otro capítulo mientras este carga, gana el último
    this.pausar();
    if (this.renderer) this.renderer.desmontar();
    this.renderer = null; this.seg = null;
    this.escenario.replaceChildren(); this.escenario.dataset.tipo = seg.tipo;
    this.subs.innerHTML = ''; this._htmlSub = '';
    const partes = [];
    let off = 0, prev = null;
    for (const p of seg.partes) {
      const [vtt, palabras] = await Promise.all([fetch(p.vtt).then(r => r.text()), p.palabras ? fetch(p.palabras).then(r => r.json()) : []]);
      const cues = parseVTT(vtt);
      cues.forEach(c => {
        if (/^Narrador/.test(c.voz || '')) c.voz = null;   // obs. 3: sin etiqueta de narración (narra Guadalupe, P-01)
        c.mostrarNombre = !!c.voz && c.voz !== (prev && prev.voz); c.paginas = paginar(c, c.mostrarNombre, this.anchoLinea()); prev = c;
      });
      const dur = await this._duracion(p.audio, cues);
      partes.push({ ...p, cues, palabras, dur, off }); off += dur;
    }
    if (yo !== this._carga) return false;
    this.partes = partes; this.total = off; this.idx = 0;
    const R = RENDER[seg.tipo]();
    if (R.v3) await R.montar(this.escenario, seg, partes, { sonido: () => this.reproduciendo && !this.audio.muted && this.audio.volume > 0 });
    else R.montar(this.escenario, seg);
    if (yo !== this._carga) { R.desmontar(); return false; }
    this.renderer = R; this.seg = seg;
    if (partes.length) this._cargarAudio(0, 0); else { this.audio.removeAttribute('src'); this.audio.load(); }
    return true;
  }

  _duracion(src, cues) {
    const estimada = cues.length ? cues[cues.length - 1].fin + 0.5 : 1;
    return new Promise(res => {
      const a = new Audio(); a.preload = 'metadata';
      const fin = d => res(Number.isFinite(d) && d > 0 ? d : estimada);
      a.addEventListener('loadedmetadata', () => fin(a.duration), { once: true });
      a.addEventListener('error', () => fin(estimada), { once: true });
      setTimeout(() => fin(estimada), 3000); a.src = src;
    });
  }

  _cargarAudio(idx, t) {
    this.idx = idx; const p = this.partes[idx];
    const ya = this.audio.getAttribute('src') === p.audio;
    if (!ya) this.audio.src = p.audio;
    this.audio.playbackRate = this.vel; this._objetivo = t;
    const ir = () => { this.audio.currentTime = this._objetivo; this.audio.playbackRate = this.vel; this.pintar(); };
    if (this.audio.readyState >= 1 && ya) ir(); else { this.audio.addEventListener('loadedmetadata', ir, { once: true }); this.audio.load(); }
    this.pintar();
  }

  get tiempo() { const p = this.partes[this.idx]; return p ? p.off + (this.audio.currentTime || 0) : 0; }
  get sinAudio() { return !this.partes.length; }

  async reproducir() {
    if (!this.seg || this.sinAudio) return;
    try { await this.audio.play(); } catch (e) { console.warn('[player] play bloqueado', e); }
  }
  pausar() { this.audio.pause(); }
  alternar() { this.reproduciendo ? this.pausar() : this.reproducir(); }
  velocidad(v) { this.vel = v; this.audio.playbackRate = v; }
  silenciar(b) { this.audio.muted = b; }

  // Salta a un instante global. No se puede saltar más allá de una decisión sin responder.
  async buscar(g) {
    if (this.sinAudio) return;
    g = Math.min(Math.max(0, g), this.total);
    let i = this.partes.findIndex(p => g < p.off + p.dur); if (i < 0) i = this.partes.length - 1;
    for (let k = 0; k < i; k++) {
      const d = this.partes[k].decisionAlFinal;
      if (d && !this.decisionRespondida(d)) { i = k; g = this.partes[k].off + this.partes[k].dur; break; }
    }
    const t = g - this.partes[i].off, estaba = this.reproduciendo;
    if (i !== this.idx) this._cargarAudio(i, t);
    else if (this.audio.readyState < 1) this._objetivo = t;   // aún sin metadatos: se aplica al cargar
    else { this.audio.currentTime = t; this.pintar(); }
    if (estaba && i === this.idx && t >= this.partes[i].dur - 0.05) this._finParte();
  }

  async _finParte() {
    if (!this.seg) return;   // 22-dic: el audio acabó justo mientras se cargaba otro capítulo
    const p = this.partes[this.idx]; if (!p) return;
    if (p.decisionAlFinal && !this.decisionRespondida(p.decisionAlFinal)) {
      this.pausar(); this.pintar();
      const seg = this.seg;
      await this.alDecision(p.decisionAlFinal);   // se resuelve al pulsar «Ver cómo sigue…»
      if (this.seg !== seg || this.partes[this.idx] !== p) return;   // entretanto se cambió de capítulo o de parte
    }
    if (this.idx + 1 < this.partes.length) { this._cargarAudio(this.idx + 1, 0); await this.reproducir(); }
    else { this.reproduciendo = false; this.renderer?.terminar?.(); this.alFinSegmento(this.seg); this.alCambio(); }
  }

  _bucle() {
    cancelAnimationFrame(this._raf);
    const f = () => { this.pintar(); this.alCambio(true); if (this.reproduciendo) this._raf = requestAnimationFrame(f); };
    this._raf = requestAnimationFrame(f);
  }

  // Pinta la escena y el subtítulo en el instante actual del audio
  pintar() {
    if (!this.seg || !this.renderer || this.sinAudio) return;
    const t = this.audio.currentTime || 0, p = this.partes[this.idx];
    if (this.renderer.tic) this.renderer.tic(this.idx, t, this.reproduciendo);
    this._subtitulo(cueActivo(p.cues, t), t);
  }

  _subtitulo(cue, t) {
    let html = '';
    if (this.subsOn) {
      if (cue) {
        const pag = cue.paginas.find(x => t >= x.ini && t < x.fin) || cue.paginas[cue.paginas.length - 1];
        if (pag) {
          const lineas = pag.lineas.map(l => l);
          if (pag.nombre) lineas[0] = lineas[0].slice(pag.nombre.length + 2);
          html = (pag.nombre ? `<span class="sub__quien">${pag.nombre}: </span>` : '') + lineas.join('\n').replace(/</g, '&lt;');
        }
      } else {
        const extra = this.renderer.sinCue?.(this.idx, t);   // p. ej. «[Ambos se ríen]»
        if (extra) html = extra.replace(/</g, '&lt;');
      }
    }
    if (html) html = `<span class="sub__txt">${html}</span>`;
    if (html !== this._htmlSub) { this.subs.innerHTML = html; this._htmlSub = html; }
  }

  // Caracteres por línea de subtítulo según el ancho del reproductor (2 líneas como máximo)
  anchoLinea() { const w = this.escenario.clientWidth || 800; return w >= 900 ? 64 : w >= 600 ? 50 : 37; }

  // Transcripción con descripciones visuales, en orden
  transcripcion() {
    const out = [];
    if (this.seg.descripcionInicio) out.push({ desc: this.seg.descripcionInicio });
    this.partes.forEach(p => {
      for (const c of p.cues) {
        const d = this.seg.descripciones && this.seg.descripciones[c.id];
        if (d) out.push({ desc: d });
        out.push({ voz: c.voz, texto: c.texto });
      }
      const fin = this.seg.descripcionesFinParte && this.seg.descripcionesFinParte[p.id];
      if (fin) out.push({ desc: fin });
      if (p.decisionAlFinal && this.seg.descripcionDecision) out.push({ desc: this.seg.descripcionDecision[p.decisionAlFinal] });
    });
    if (this.seg.tipo === 'lista') out.push({ desc: this.seg.descripcionLista });
    return out;
  }
}
