// Motor de animación facial y corporal para los dibujos por capas (ids #X-boca-*, #X-cejas-*, #X-parpados-*, #X-iris…).
// X = 'g' (Guadalupe) o 'x' (Gonzaga). Sin dependencias. Respeta prefers-reduced-motion: entonces solo cambia la boca
// (sin movimiento de cabeza, mirada ni respiración) y el parpadeo queda fuera.

const VISEMA = (c) => {
  if ('aá'.includes(c)) return 'a';
  if ('eéií'.includes(c)) return 'e';
  if ('oóuú'.includes(c)) return 'o';
  if ('mbpv'.includes(c)) return 'm';
  return null;
};

export function personaje(svg, X, opciones = {}) {
  const $ = (s) => svg.querySelector(`#${X}-${s}`);
  const reducir = () => opciones.reducir?.() ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cabeza = $('cabeza'), iris = $('iris'), torso = $('torso');
  let timers = [], parpadeoT = 0, habla = false, base = { boca: 'cerrada', cejas: 'neutra' };

  // pivote natural (base del cuello) para giros de cabeza
  if (cabeza) {
    const pv = (cabeza.getAttribute('data-pivote') || '').split(/[ ,]+/).map(Number);
    cabeza.style.transformBox = 'view-box';
    if (pv.length === 2 && !pv.some(isNaN)) cabeza.style.transformOrigin = `${pv[0]}px ${pv[1]}px`;
    else { const b = cabeza.getBBox(); cabeza.style.transformOrigin = `${b.x + b.width / 2}px ${b.y + b.height}px`; }
  }
  if (torso) { torso.style.transformBox = 'fill-box'; torso.style.transformOrigin = '50% 100%'; }

  const muestra = (grupo, nombre) => {
    const g = $(grupo); if (!g) return false;
    let hay = false;
    for (const c of g.children) if (c.id && c.id.startsWith(`${X}-${grupo}-`)) {
      const on = c.id === `${X}-${grupo}-${nombre}`; c.style.display = on ? '' : 'none'; hay ||= on;
    }
    if (!hay) { // si falta la variante, se usa una cercana
      const alt = { a: 'abierta', e: 'abierta', o: 'abierta', m: 'cerrada', risa: 'sonrisa' }[nombre];
      if (alt) return muestra(grupo, alt);
    }
    return hay;
  };
  const boca = (n) => muestra('boca', n);
  const cejas = (n) => { base.cejas = n; muestra('cejas', n); };
  const parpados = (n) => { const g = $('parpados'); if (!g) return; for (const c of g.children) c.style.display = c.id === `${X}-parpados-${n}` ? '' : 'none'; };

  // parpadeo natural: 2,5–6 s, a veces doble
  const parpadea = () => {
    if (!reducir()) {
      parpados('cerrados'); setTimeout(() => parpados('ninguno'), 110);
      if (Math.random() < .18) setTimeout(() => { parpados('cerrados'); setTimeout(() => parpados('ninguno'), 100); }, 260);
    }
    parpadeoT = setTimeout(parpadea, 2500 + Math.random() * 3500);
  };
  // respiración
  const respira = () => { if (torso && !reducir()) torso.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.008)' }, { transform: 'scaleY(1)' }], { duration: 4200 + Math.random() * 600, iterations: Infinity, easing: 'ease-in-out' }); };

  const gira = (grados, dur = 700, extra = {}) => {
    if (!cabeza || reducir()) return;
    cabeza.animate([{ transform: getComputedStyle(cabeza).transform === 'none' ? 'rotate(0deg)' : getComputedStyle(cabeza).transform },
      { transform: `translate(${extra.dx || 0}px, ${extra.dy || 0}px) rotate(${grados}deg)` }], { duration: dur, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
  };
  const mira = (dx, dy = 0, dur = 220) => { if (iris && !reducir()) iris.animate([{ transform: `translate(${dx}px, ${dy}px)` }], { duration: dur, easing: 'ease-out', fill: 'forwards' }); };
  const asiente = (fuerza = 1, retraso = 0) => {
    if (!cabeza || reducir()) return;
    const r = 3.2 * fuerza;
    cabeza.animate([{ transform: 'rotate(0deg)' }, { transform: `translate(0px, ${1.5 * fuerza}px) rotate(${r}deg)` }, { transform: 'rotate(-.6deg)' }, { transform: `translate(0px, ${fuerza}px) rotate(${r * .7}deg)` }, { transform: 'rotate(0deg)' }],
      { duration: 1100, delay: retraso, easing: 'ease-in-out' });
  };

  // habla: visemas a partir del texto, repartidos en la duración (ms)
  const dice = (texto, dur, { emocion = 'neutra' } = {}) => {
    para();
    habla = true;
    const letras = [...texto.toLowerCase()].filter(c => /[a-záéíóúüñ ,.;:¿?¡!…]/.test(c));
    const paso = Math.max(55, dur / Math.max(1, letras.length));
    let t = 0, ultimo = '';
    letras.forEach((c) => {
      let v = VISEMA(c);
      if (' ,.;:…'.includes(c)) v = ',.;:…'.includes(c) ? 'cerrada' : null;
      if (v && v !== ultimo) { const vv = v; timers.push(setTimeout(() => boca(vv), t)); ultimo = v; }
      t += ',.;:…'.includes(c) ? paso * 3 : paso;
    });
    timers.push(setTimeout(() => { boca(emocion === 'sonrisa' ? 'sonrisa' : 'cerrada'); habla = false; }, Math.min(t, dur) + 60));
    // cabeza viva mientras habla: pequeños acentos cada ~0,8 s
    if (!reducir()) for (let k = 400; k < dur - 300; k += 700 + Math.random() * 400) {
      const g = (Math.random() - .5) * 4.4, dy = (Math.random() - .5) * 2;
      timers.push(setTimeout(() => gira(g, 600, { dy }), k));
      if (Math.random() < .35) timers.push(setTimeout(() => { cejas('arriba'); setTimeout(() => cejas(emocion === 'duda' ? 'fruncidas' : 'neutra'), 420); }, k + 150));
    }
    timers.push(setTimeout(() => gira(0, 600), dur));
  };
  const para = () => { timers.forEach(clearTimeout); timers = []; };
  // ---- Habla sincronizada con el audio real: labios(palabras, t) se llama en cada fotograma con el tiempo del audio ----
  // palabras: [{t, d, p}] (de generar-audio-edge.py). Devuelve true si está hablando en t.
  let ultimaV = '', hablaA = false, acentoT = 0;
  const labios = (palabras, t, emocion) => {
    emocion = emocion || base.boca || 'cerrada';
    const w = palabras.find(x => t >= x.t && t < x.t + x.d);
    let v = 'cerrada';
    if (w) {
      const letras = [...w.p.toLowerCase()].filter(c => /[a-záéíóúüñ]/.test(c));
      const k = Math.min(letras.length - 1, Math.floor((t - w.t) / w.d * letras.length));
      v = VISEMA(letras[Math.max(0, k)]) || 'e';
    } else {
      const cerca = palabras.some(x => t >= x.t - .25 && t < x.t + x.d + .25);
      v = cerca ? 'cerrada' : emocion;
    }
    if (v !== ultimaV) { boca(v); ultimaV = v; }
    const ahora = !!w || palabras.some(x => t >= x.t - .25 && t < x.t + x.d + .25);
    habla = ahora;
    // acentos de cabeza mientras habla (cada ~0,8 s), y vuelta al centro al callar
    if (ahora && !reducir() && performance.now() > acentoT) {
      acentoT = performance.now() + 700 + Math.random() * 500;
      gira((Math.random() - .5) * 4.4, 600, { dy: (Math.random() - .5) * 2 });
      if (Math.random() < .3) { const prev = base.cejas || 'neutra'; cejas('arriba'); setTimeout(() => cejas(prev), 420); }
    }
    if (!ahora && hablaA) gira(0, 600);
    hablaA = ahora;
    return ahora;
  };
  let timersG = [];   // gestos: no los cancela el habla
  // ---- Brazos articulados (#X-brazo-L > #X-antebrazo-L > #X-mano-L, con data-pivote en hombro, codo y muñeca) ----
  const ARTIC = {};
  for (const lado of ['L', 'R']) {
    const h = $(`brazo-${lado}`), c = $(`antebrazo-${lado}`), m = $(`mano-${lado}`);
    if (!h || !c || !m) continue;
    for (const el of [h, c, m]) {
      const pv = (el.getAttribute('data-pivote') || '').split(/[ ,]+/).map(Number);
      el.style.transformBox = 'view-box';
      if (pv.length === 2 && !pv.some(isNaN)) el.style.transformOrigin = `${pv[0]}px ${pv[1]}px`;
    }
    ARTIC[lado] = { h, c, m, ang: [0, 0, 0], forma: 'apoyada' };
  }
  const forma = (lado, nombre) => {
    const a = ARTIC[lado]; if (!a || a.forma === nombre) return;
    for (const el of a.m.children) if (el.id && el.id.startsWith(`${X}-mano-${lado}-`)) el.style.display = el.id === `${X}-mano-${lado}-${nombre}` ? '' : 'none';
    a.forma = nombre;
  };
  // postura: ángulos [hombro, codo, muñeca] en grados y forma de mano; transición con aceleración natural
  const postura = (lado, [ah, ac, am], mano, dur = 520, retraso = 0) => {
    const a = ARTIC[lado]; if (!a) return;
    const ir = () => {
      if (mano) { if (reducir()) forma(lado, mano); else timersG.push(setTimeout(() => forma(lado, mano), dur * .35)); }
      const els = [a.h, a.c, a.m], fin = [ah, ac, am];
      els.forEach((el, i) => {
        const ini = a.ang[i];
        if (reducir()) { el.style.transform = `rotate(${fin[i]}deg)`; return; }
        // el codo y la muñeca llegan un poco después que el hombro (arrastre), como un brazo de verdad
        el.animate([{ transform: `rotate(${ini}deg)` }, { transform: `rotate(${fin[i]}deg)` }],
          { duration: dur + i * 40, delay: i * 30, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
      });
      a.ang = fin;
    };
    if (retraso) timersG.push(setTimeout(ir, retraso)); else ir();
  };
  // ---- Cuerpo por dibujos de pose completos (#X-cuerpo-<pose>, intermedios <pose>-1 y énfasis <pose>-b) ----
  const CUERPO = $('cuerpo');
  let actual = 'reposo', ultimoC = null, golpeId = 0;
  const hay = (n) => !!(CUERPO && $(`cuerpo-${n}`));
  const muestraC = (n) => {
    if (!hay(n)) return;
    if (ultimoC === $(`cuerpo-${n}`) && ultimoC.style.display !== 'none') return;
    const nuevo = $(`cuerpo-${n}`), viejos = [...CUERPO.children].filter(c => c.id && c !== nuevo && c.style.display !== 'none');
    nuevo.style.display = '';
    // 21-dic (revisión Fable: el fundido de 60 ms cruzaba los dos cuerpos y dejaba ver una «mano fantasma»): corte seco,
    // como en la animación dibujada; la suavidad la dan los intermedios <pose>-1 (cada 110 ms)
    ultimoC = nuevo; viejos.forEach(v => v.style.display = 'none');
  };
  const raiz = (n) => n.replace(/-(1|b)$/, '');
  // 22-dic (persona: «movimiento errático» al final de los capítulos): cada gesto nuevo cancela los pasos pendientes del
  // anterior; al reconstruir la escena (opciones.inmediato) se pone la postura final sin pasos intermedios. Antes, los
  // temporizadores de TODOS los gestos anteriores saltaban juntos y se veían pasar las poses en ráfaga
  let pasosT = [];
  const vaA = (n, retraso = 0, yaMismo = false) => {
    if (!CUERPO) return;
    pasosT.forEach(clearTimeout); pasosT = [];
    if (yaMismo || opciones.inmediato?.()) { muestraC(n); actual = n; return; }
    const ir = () => {
      const desde = raiz(actual);
      if (desde === n) { muestraC(n); actual = n; return; }
      // de un gesto a otro: deshace el intermedio de salida y entra por el de llegada
      const pasos = [];
      if (desde !== 'reposo' && hay(`${desde}-1`)) pasos.push(`${desde}-1`);
      if (n !== 'reposo' && hay(`${n}-1`)) pasos.push(`${n}-1`);
      pasos.push(n);
      if (reducir()) { muestraC(n); actual = n; return; }
      pasos.forEach((ps, k) => pasosT.push(setTimeout(() => { muestraC(ps); actual = ps; }, k * 110)));
    };
    if (retraso) pasosT.push(setTimeout(ir, retraso)); else ir();
  };
  const GESTOS = opciones.gestos || {};   // { nombre: { izq: [[h,c,m], 'forma'], der: [...] } }
  const gesto = (nombre, dur, retraso) => {
    if (CUERPO) { golpeId++; vaA(nombre, retraso, dur <= 10); return; }   // dur 10 = al instante (con un corte de plano)
    const g = GESTOS[nombre]; if (!g) return;
    for (const [sel, ver] of Object.entries(g.mostrar || {})) { const el = svg.querySelector(sel); if (el) timersG.push(setTimeout(() => { el.style.display = ver ? '' : 'none'; }, ver ? (dur || 520) * .35 : 0)); }
    for (const lado of ['L', 'R']) if (g[lado]) postura(lado, g[lado][0], g[lado][1], dur, retraso);
  };
  // acompañamiento al hablar: golpes de mano en los acentos, con el lado dominante
  const golpes = (dur, lado = opciones.dominante || 'R', gestoBase = 'explica') => {
    if (CUERPO) {   // golpes de énfasis: alterna la pose y su variante -b siguiendo el ritmo de la frase
      if (reducir() || !hay(`${gestoBase}-b`)) return;
      let t = 900; const yo = ++golpeId;   // un énfasis nuevo cancela el anterior
      while (t < dur - 500) {
        const tt = t; timersG.push(setTimeout(() => { if (yo === golpeId && raiz(actual) === gestoBase) { muestraC(`${gestoBase}-b`); actual = `${gestoBase}-b`; } }, tt));
        timersG.push(setTimeout(() => { if (yo === golpeId && raiz(actual) === gestoBase) { muestraC(gestoBase); actual = gestoBase; } }, tt + 520 + Math.random() * 380));
        t += 2000 + Math.random() * 1100;   // 22-dic: más pausado (parecía un tic)
      }
      return;
    }
    if (!ARTIC[lado] || reducir()) return;
    const base = (GESTOS[gestoBase]?.[lado]?.[0]) || [0, -25, 10];
    let t = 250, k = 0;
    while (t < dur - 400) {
      const d = k++ % 2 ? 1 : -1, amp = 3 + Math.random() * 4;
      const ang = [base[0] + d * amp * .4, base[1] - d * amp, base[2] + d * amp * 1.4];
      postura(lado, ang, null, 380, t);
      t += 520 + Math.random() * 380;
    }
  };
  // oyente vivo: microajustes cada pocos segundos (recolocar la mano, cambiar el peso)
  const vivo = () => {
    if (CUERPO && !habla && !reducir() && actual === 'reposo' && hay('reposo-b') && Math.random() < .55) {
      muestraC('reposo-b'); actual = 'reposo-b';
      timers2.push(setTimeout(() => { if (actual === 'reposo-b') { muestraC('reposo'); actual = 'reposo'; } }, 1400 + Math.random() * 1200));
    } else if (!habla && !reducir() && Object.keys(ARTIC).length && Math.random() < .5) {
      const lado = Math.random() < .5 ? 'L' : 'R', a = ARTIC[lado];
      if (a) { const v = a.ang.slice(); const o = v.slice(); v[2] += (Math.random() - .5) * 10; v[1] += (Math.random() - .5) * 5;
        postura(lado, v, null, 700); timers2.push(setTimeout(() => postura(lado, o, null, 800), 1400)); }
    }
    timers2.push(setTimeout(vivo, 2600 + Math.random() * 2600));
  };
  let timers2 = [];
  setTimeout(vivo, 1500 + Math.random() * 2000);

  // poses de brazos (#X-brazos-*): fundido cruzado de 160 ms, nunca un salto seco
  const pose = (nombre) => {
    const g = $('brazos'); if (!g) return;
    const nueva = $(`brazos-${nombre}`); if (!nueva || nueva.style.display !== 'none') return;
    const vieja = [...g.children].find(c => c.id && c.style.display !== 'none');
    nueva.style.display = '';
    if (reducir() || !vieja) { if (vieja) vieja.style.display = 'none'; return; }
    nueva.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' });
    vieja.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease-in' }).finished.then(() => { vieja.style.display = 'none'; });
  };
  // marca verde del papel: se dibuja como un trazo de rotulador
  const marca = (retraso = 300) => {
    const ck = svg.querySelector(`#${X}-check`); if (!ck) return;
    ck.style.strokeDasharray = 1; ck.style.strokeDashoffset = 1;
    if (reducir()) { ck.style.strokeDashoffset = 0; return; }
    ck.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: retraso, easing: 'ease-out', fill: 'forwards' });
  };
  const expresion = ({ boca: b, cejas: c, parpados: p }) => { if (b) { base.boca = b; boca(b); } if (c) cejas(c); if (p) parpados(p); };

  parpados('ninguno'); boca('cerrada'); cejas('neutra');
  parpadeoT = setTimeout(parpadea, 1200 + Math.random() * 2500);   // primer parpadeo desfasado: nunca los dos a la vez al empezar
  respira();
  return { labios, dice, asiente, gira, mira, expresion, para, boca, cejas, parpados, pose, marca, postura, gesto, golpes, forma, apaga: () => { para(); [...pasosT, ...timersG].forEach(clearTimeout); golpeId++; clearTimeout(parpadeoT); timers2.forEach(clearTimeout); } };
}
