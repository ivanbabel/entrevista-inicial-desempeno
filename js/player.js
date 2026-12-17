// Reproductor: el reloj maestro es audio.currentTime. Subtítulos y escena se pintan en cada fotograma (rAF)
// a partir de cues WebVTT propios (parseVTT), no de cuechange (que dispara ~250 ms tarde y no cubre seeks).
import { parseVTT, paginar, cueActivo, estadoEn } from './timeline.js';
import { mapa } from './escenas/mapa.js';
import { dialogo } from './escenas/dialogo.js';
import { lista } from './escenas/lista.js';

const RENDER = { mapa, dialogo, lista };

export class Player {
  constructor({ audio, escenario, subs, decisionRespondida, alDecision, alFinSegmento, alCambio }) {
    this.audio = audio; this.escenario = escenario; this.subs = subs;
    this.decisionRespondida = decisionRespondida; this.alDecision = alDecision;
    this.alFinSegmento = alFinSegmento; this.alCambio = alCambio;
    this.partes = []; this.idx = 0; this.seg = null; this.renderer = null;
    this.reproduciendo = false; this.vel = 1; this.subsOn = true; this._raf = 0; this._ultimaClave = '';
    audio.addEventListener('ended', () => this._finParte());
    audio.addEventListener('play', () => { this.reproduciendo = true; this._bucle(); this.alCambio(); });
    audio.addEventListener('pause', () => { this.reproduciendo = false; this.pintar(); this.alCambio(); });
    audio.addEventListener('seeked', () => this.pintar());
  }

  async cargar(seg) {
    this.pausar();
    if (this.renderer) this.renderer.desmontar();
    this.escenario.replaceChildren(); this.escenario.dataset.tipo = seg.tipo;
    this.seg = seg; this.renderer = RENDER[seg.tipo]; this.renderer.montar(this.escenario, seg);
    this.partes = [];
    let off = 0, prev = null;
    for (const p of seg.partes) {
      const cues = parseVTT(await (await fetch(p.vtt)).text());
      cues.forEach(c => { c.mostrarNombre = !!c.voz && c.voz !== 'Narración' && c.voz !== (prev && prev.voz); c.paginas = paginar(c, c.mostrarNombre, this.anchoLinea()); prev = c; });
      const dur = await this._duracion(p.audio, cues);
      this.partes.push({ ...p, cues, dur, off }); off += dur;
    }
    this.total = off; this.idx = 0; this._cargarAudio(0, 0);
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
    this.audio.playbackRate = this.vel;
    const ir = () => { this.audio.currentTime = t; this.pintar(); };
    if (this.audio.readyState >= 1 && ya) ir(); else { this.audio.addEventListener('loadedmetadata', ir, { once: true }); this.audio.load(); }
    this.pintar();
  }

  get tiempo() { const p = this.partes[this.idx]; return p ? p.off + (this.audio.currentTime || 0) : 0; }

  async reproducir() {
    if (!this.seg) return;
    try { await this.audio.play(); } catch (e) { console.warn('[player] play bloqueado', e); }
  }
  pausar() { this.audio.pause(); }
  alternar() { this.reproduciendo ? this.pausar() : this.reproducir(); }
  velocidad(v) { this.vel = v; this.audio.playbackRate = v; }
  silenciar(b) { this.audio.muted = b; }

  // Salta a un instante global. No se puede saltar más allá de una decisión sin responder.
  async buscar(g) {
    g = Math.min(Math.max(0, g), this.total);
    let i = this.partes.findIndex(p => g < p.off + p.dur); if (i < 0) i = this.partes.length - 1;
    for (let k = 0; k < i; k++) {
      const d = this.partes[k].decisionAlFinal;
      if (d && !this.decisionRespondida(d)) { i = k; g = this.partes[k].off + this.partes[k].dur; break; }
    }
    const t = g - this.partes[i].off, estaba = this.reproduciendo;
    if (i !== this.idx) this._cargarAudio(i, t); else { this.audio.currentTime = t; this.pintar(); }
    if (estaba && i === this.idx && t >= this.partes[i].dur - 0.05) this._finParte();
  }

  async _finParte() {
    const p = this.partes[this.idx];
    if (p.decisionAlFinal && !this.decisionRespondida(p.decisionAlFinal)) {
      this.pausar(); this.pintar();
      await this.alDecision(p.decisionAlFinal);   // se resuelve al pulsar «Ver cómo sigue…»
    }
    if (this.idx + 1 < this.partes.length) { this._cargarAudio(this.idx + 1, 0); await this.reproducir(); }
    else { this.reproduciendo = false; this.alFinSegmento(this.seg); this.alCambio(); }
  }

  _bucle() {
    cancelAnimationFrame(this._raf);
    const f = () => { this.pintar(); this.alCambio(true); if (this.reproduciendo) this._raf = requestAnimationFrame(f); };
    this._raf = requestAnimationFrame(f);
  }

  // Reconstruye de forma determinista el estado visual y el subtítulo en el instante actual
  pintar() {
    if (!this.seg) return;
    const t = this.audio.currentTime || 0, p = this.partes[this.idx];
    const cue = cueActivo(p.cues, t);
    const e = estadoEn(this.seg, this.partes, this.idx, t, this.renderer);
    const clave = this.idx + '|' + JSON.stringify(e) + '|' + (cue ? cue.id : '');
    if (clave !== this._ultimaClave) { this.renderer.pintar(e, { voz: cue && cue.voz ? cue.voz : (cue ? this.seg.voz : null) }); this._ultimaClave = clave; }
    this._subtitulo(cue, t);
  }

  _subtitulo(cue, t) {
    let html = '';
    if (cue && this.subsOn) {
      const pag = cue.paginas.find(x => t >= x.ini && t < x.fin) || cue.paginas[cue.paginas.length - 1];
      if (pag) {
        const lineas = pag.lineas.map(l => l);
        if (pag.nombre) lineas[0] = lineas[0].slice(pag.nombre.length + 2);
        html = (pag.nombre ? `<span class="sub__quien">${pag.nombre}: </span>` : '') + lineas.join('\n').replace(/</g, '&lt;');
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
    this.partes.forEach((p, i) => {
      for (const c of p.cues) {
        const d = this.seg.descripciones && this.seg.descripciones[c.id];
        if (d) out.push({ desc: d });
        out.push({ voz: c.voz, texto: c.texto });
      }
      if (p.decisionAlFinal && this.seg.descripcionDecision) out.push({ desc: this.seg.descripcionDecision[p.decisionAlFinal] });
    });
    return out;
  }
}
