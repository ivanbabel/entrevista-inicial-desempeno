// Utilidades de línea de tiempo: WebVTT, paginación de subtítulos, estado determinista.
// Las acciones se anclan a cue.id; el estado visual se reconstruye SIEMPRE desde cero (no acumulativo en el tiempo).

export function parseVTT(texto) {
  const cues = [];
  const bloques = texto.replace(/\r/g, '').split(/\n\n+/);
  for (const b of bloques) {
    const lin = b.split('\n').filter(Boolean);
    const i = lin.findIndex(l => l.includes('-->'));
    if (i < 0) continue;
    const id = i > 0 ? lin[0].trim() : `cue-${cues.length}`;
    const [a, z] = lin[i].split('-->').map(s => seg(s.trim().split(' ')[0]));
    let cuerpo = lin.slice(i + 1).join('\n');
    let voz = null;
    const m = cuerpo.match(/^<v ([^>]+)>([\s\S]*)$/);
    if (m) { voz = m[1]; cuerpo = m[2]; }
    cues.push({ id, ini: a, fin: z, voz, texto: cuerpo.replace(/<[^>]+>/g, '').trim() });
  }
  return cues;
}

function seg(t) {
  const p = t.split(':').map(Number);
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
}

// Subtítulos: máx. 2 líneas de ~37 caracteres. Devuelve páginas con tiempos proporcionales a los caracteres.
export function paginar(cue, mostrarNombre, max = 37) {
  let t = cue.texto.replace(/\s+/g, ' ');
  const prefijo = mostrarNombre && cue.voz ? cue.voz.toUpperCase() + ': ' : '';
  const palabras = (prefijo + t).split(' ');
  const lineas = []; let l = '';
  for (const p of palabras) {
    if ((l + ' ' + p).trim().length > max && l) { lineas.push(l); l = p; } else l = (l + ' ' + p).trim();
  }
  if (l) lineas.push(l);
  const paginas = [];
  for (let i = 0; i < lineas.length; i += 2) paginas.push(lineas.slice(i, i + 2));
  const pesos = paginas.map(p => p.join(' ').length);
  const tot = pesos.reduce((a, b) => a + b, 0) || 1;
  const dur = cue.fin - cue.ini;
  let acc = cue.ini;
  return paginas.map((p, i) => {
    const ini = acc; acc += dur * pesos[i] / tot;
    let txt = p.join('\n');
    return { ini, fin: acc, lineas: p, nombre: i === 0 && prefijo ? cue.voz.toUpperCase() : null };
  });
}

export function cueActivo(cues, t) {
  for (let i = cues.length - 1; i >= 0; i--) if (t >= cues[i].ini && t < cues[i].fin) return cues[i];
  return null;
}

// Estado en (parte, t): pliega acciones de las partes previas completas y de los cues iniciados de la parte actual
export function estadoEn(segmento, partes, idx, t, renderer) {
  let e = renderer.inicial(segmento);
  for (let p = 0; p <= idx; p++) {
    for (const c of partes[p].cues) {
      if (p < idx || c.ini <= t + 1e-3) for (const a of segmento.acciones[c.id] || []) e = renderer.reducir(e, a);
    }
  }
  return e;
}

export function mmss(s) {
  s = Math.max(0, Math.floor(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function legible(s) {
  s = Math.max(0, Math.round(s));
  const m = Math.floor(s / 60), r = s % 60;
  if (!m) return `${r} segundos`;
  return `${m} ${m === 1 ? 'minuto' : 'minutos'} ${r} segundos`;
}
