// Dirección de la escena 1 «Yo también traigo mis objetivos» (H3, 21-dic). Port de las ACCIONES del prototipo aprobado
// docs/galeria/escena-v3/escena-1.html: golpes en la puerta, Gonzaga espera en el umbral con la mano en el marco y un
// fundido de 0,7 s lo deja sentado; cortes a quien habla en lo clave; paso al portátil y a la recreación de SEDA
// (Mi equipo → lupa → ficha). Si cambia la dirección del prototipo, hay que llevar el cambio aquí a mano.
const UMBRAL = 1711;   // 21-dic: 1711 para que la mano apoyada caiga en el marco
const PIES = [1692, 1223], EN_PUERTA = { k: .70, y: 868 };
const SONRISAS = { 'e1-09': 'sonrisa', 'e1-12': 'sonrisa', 'e1-03': 'sonrisa', 'e1-14': 'sonrisa' };

export function direccionE1({ svg, cues, G, X, XP, seda, camara, golpe, rotulo, rehaciendo }) {
  const $ = (s) => svg.querySelector(s);
  const cue = (id) => cues.find(c => c.id === id);
  const pie = $('#gonzaga-pie'), sentado = $('#gonzaga'), puertaA = $('#puerta-abierta');
  const colocaPie = (x, k, y) => pie && pie.setAttribute('transform', `translate(${(x - k * PIES[0]).toFixed(1)} ${(y - k * PIES[1]).toFixed(1)}) scale(${k.toFixed(4)})`);
  const cuerpoPie = (n) => { if (!pie) return; for (const c of $('#xp-cuerpo')?.children || []) if (c.id) c.style.display = c.id === `xp-cuerpo-${n}` ? '' : 'none'; };
  // Fundido; al reconstruir la escena tras un salto, sin transición
  const funde = (el, ver, dur = 260) => {
    if (!el) return;
    el.getAnimations().forEach(a => a.cancel());
    if (rehaciendo()) { el.style.display = ver ? '' : 'none'; el.style.opacity = ''; return; }
    el.style.display = '';
    el.animate([{ opacity: ver ? 0 : 1 }, { opacity: ver ? 1 : 0 }], { duration: dur, fill: 'forwards' }).finished
      .then(() => { if (!ver) el.style.display = 'none'; }).catch(() => {});
  };
  const pendientes = [];
  const tras = (t, f) => pendientes.push([t, f]);
  const habla = (id, quien, { gesto = 'explica', golpes = true, emocion, cam } = {}) => {
    const c = cue(id), P = quien === 'g' ? G : X, O = quien === 'g' ? X : G, d = (c.fin - c.ini) * 1000;
    // 22-dic: si sigue hablando la misma persona no baja los brazos entre frase y frase (se veía un tic)
    const sig = cues[cues.indexOf(c) + 1];
    if (!sig) tras(c.fin + .3, () => P.gesto('reposo', 10));   // con el corte final al plano de los dos
    else if (sig.voz !== c.voz || sig.ini - c.fin > 1.5) tras(c.fin + .35, () => P.gesto('reposo', 520));
    return [c.ini, () => {
      camara(cam || 'dos');
      if (gesto) { P.gesto(gesto, 520, 120); if (golpes && !rehaciendo()) P.golpes(d - 400, quien === 'g' ? 'L' : 'R', gesto); }
      if (emocion) P.expresion(emocion);
      O.mira(quien === 'g' ? -1.5 : 1.5); if (!rehaciendo()) O.asiente(.7, d * .45);
    }];
  };
  const A = [
    [0, () => {
      camara('todo'); seda.pintar(null);
      if (sentado) { sentado.getAnimations().forEach(a => a.cancel()); sentado.style.display = 'none'; }
      if (puertaA) puertaA.style.display = 'none';
      if (pie) { pie.style.display = 'none'; colocaPie(UMBRAL, EN_PUERTA.k, EN_PUERTA.y); }
      G.gesto('papel', 10); G.expresion({ cejas: 'fruncidas', boca: 'cerrada' }); G.mira(0, 2.5);
      X.gesto('reposo', 10); X.expresion({ boca: 'cerrada', cejas: 'neutra' });
    }],
    [0.9, golpe], [1.25, golpe], [1.6, golpe],
    [1.9, () => { G.mira(2.5, -.5); G.expresion({ cejas: 'arriba' }); G.gira(4, 500); }],
    [cue('e1-01').ini - .1, () => { G.gesto('reposo', 520); G.expresion({ cejas: 'neutra' }); G.gira(0, 700); }],
    [cue('e1-01').ini + .5, () => {
      if (puertaA) funde(puertaA, true, 200);
      if (pie) { cuerpoPie('saluda'); funde(pie, true, 200); XP?.expresion({ boca: 'sonrisa' }); }
      else funde(sentado, true, 500);
    }],
    [cue('e1-02').ini + 1.0, () => G.mira(1.5, 0)],
    [cue('e1-02').ini + 1.4, () => { if (pie) { funde(pie, false, 700); funde(sentado, true, 700); } if (puertaA) funde(puertaA, false, 700); X.expresion({ boca: 'sonrisa' }); }],
    [cue('e1-02').fin + .1, () => camara('dos', { corte: false, dur: 1400 })],
    habla('e1-03', 'x', { gesto: 'una', golpes: false, emocion: { boca: 'sonrisa' } }),
    habla('e1-04', 'x', { gesto: 'pecho', cam: 'x', emocion: { cejas: 'arriba' } }),
    [cue('e1-04').fin, () => X.expresion({ boca: 'sonrisa', cejas: 'neutra' })],
    habla('e1-05', 'g', { emocion: { cejas: 'arriba' } }),
    habla('e1-06', 'g', { cam: 'pc', golpes: false }),
    [cue('e1-06').ini + .3, () => { G.mira(2.5, 1); X.mira(-1, 1); }],
    [cue('e1-06').ini + 1.6, () => seda.pintar({ vista: 'miequipo', foco: 'menu' })],
    habla('e1-07', 'g', { gesto: null, cam: 'pc' }),
    [cue('e1-07').ini + .9, () => seda.pintar({ vista: 'miequipo', foco: 'lupa', pulsar: true })],
    [cue('e1-07').fin + .1, () => seda.pintar({ vista: 'objetivos' })],
    [cue('e1-08').ini + .2, () => seda.pintar(null)],
    habla('e1-08', 'x', { gesto: 'palmas', cam: 'x', emocion: { cejas: 'tristes' } }),
    habla('e1-09', 'g', { cam: 'g', emocion: { cejas: 'neutra' } }),          // acotación: «(Sonriendo)»
    [cue('e1-09').ini, () => X.expresion({ cejas: 'neutra' })],
    habla('e1-10', 'g', {}),
    habla('e1-11', 'x', { gesto: 'reposo', golpes: false, cam: 'x', emocion: { cejas: 'tristes' } }),
    habla('e1-12', 'g', { cam: 'g', emocion: { cejas: 'neutra' } }),
    [cue('e1-12').ini + .4, () => X.expresion({ cejas: 'neutra' })],
    habla('e1-13', 'g', {}),
    habla('e1-14', 'x', { gesto: 'una', cam: 'x', emocion: { cejas: 'arriba' } }),
    [cue('e1-14').fin + .3, () => { camara('dos'); X.expresion({ boca: 'risa', cejas: 'neutra' }); G.expresion({ boca: 'sonrisa' }); }],
  ];
  // Expresión de la boca en reposo de cada uno: sonrisa tras sus frases sonrientes
  const emo = (quien, t) => { const c2 = cues.filter(c => c.voz === quien && c.fin <= t).pop(); return (c2 && SONRISAS[c2.id]) || 'cerrada'; };
  return { acciones: A.concat(pendientes).sort((a, b) => a[0] - b[0]), sinCue: null, emo };
}
