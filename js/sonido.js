// Efectos de sonido sintetizados con Web Audio (sin ficheros ni recursos externos): clic, tecleo y apertura de ventana.
// Solo suenan mientras se reproduce la locución, con el sonido activado, y siguen su volumen.
let ctx = null, ruido = null;
const audio = () => document.getElementById('audio');

function listo() {
  const a = audio();
  if (!a || a.paused || a.muted || a.volume === 0) return null;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { return null; }
  if (!ruido) {
    ruido = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return a.volume;
}

// Golpe corto de ruido filtrado (base de clic y tecla)
function golpe(t, { f = 3000, q = 1.2, dur = 0.035, vol = 0.18 } = {}) {
  const src = ctx.createBufferSource(); src.buffer = ruido;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(ctx.destination);
  src.start(t, Math.random() * 0.2, dur + 0.01);
}

export function clic() {
  const v = listo(); if (v === null) return;
  const t = ctx.currentTime;
  golpe(t, { f: 2400, q: 2, dur: 0.03, vol: 0.22 * v });
  golpe(t + 0.06, { f: 1800, q: 2, dur: 0.025, vol: 0.14 * v });   // soltar el botón
}

export function teclear(caracteres) {
  const v = listo(); if (v === null) return;
  let t = ctx.currentTime + 0.02;
  const n = Math.min(Math.max(4, Math.round(caracteres / 3)), 28);
  for (let i = 0; i < n; i++) {
    golpe(t, { f: 2600 + Math.random() * 1600, q: 1.5, dur: 0.028, vol: (0.07 + Math.random() * 0.05) * v });
    t += 0.045 + Math.random() * 0.06;
  }
}

export function abrir() {
  const v = listo(); if (v === null) return;
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(760, t + 0.12);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05 * v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.25);
}
