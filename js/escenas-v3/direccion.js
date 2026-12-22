// Dirección de las escenas 2-6 (acotaciones del Word + observaciones del jefe, C-09 a C-15).
// Cada parte: rótulo, ajustes por cue (cam = corte a quien habla en lo clave; gesto; emocion; mira) y acciones extra.
// Lo que no se indica usa lo de por defecto (plano de los dos; Guadalupe «explica» en frases largas; Gonzaga quieto
// o «palmas» en las largas; el que escucha mira y asiente).

// 22-dic, tarde (persona: «Gonzaga podría hacer más gestos además de los brazos levantados»): «una» (una mano abierta: propone,
// cuenta, enumera), «pecho» (mano en el pecho: habla de sí mismo, agradece, se sincera), «palmas» (las dos: duda, pregunta,
// se sorprende) y «cruzados» (desconfía, se lo piensa).
// 21-dic, noche (persona: «horrible… cómo le va a salir la mano de ahí, eso se quita»): fuera «senala» (esas frases van con «palmas») y, después, «pensar» (sus frases, en «reposo»).
// 21-dic, noche: gestos de Gonzaga según lo que dice: «senala» (índice arriba: propone, cuenta, afirma) y «pensar»
// (índice en la barbilla: duda o razona en voz alta); «palmas» queda para explicar y preguntar, «cruzados» para la desconfianza
const OBJ1 = ['Primer objetivo', 'Reducir un 25 % el número de fichas de seguimiento de las medidas del Plan Andaluz de Acción por el Clima que estén pendientes de revisión y actualización al inicio del periodo.'];
const OBJ2 = ['Segundo objetivo', 'Conseguir que el 90 % de las medidas del Plan Andaluz de Acción por el Clima que tengo asignadas alcancen este año los resultados previstos.'];
const OBJ2N = ['Nueva formulación del segundo objetivo', 'Entregar en plazo los informes de seguimiento de las medidas asignadas, poniendo de manifiesto las desviaciones relevantes.'];
const OBJ3 = ['Tercer objetivo', 'Mejorar la detección temprana de desviaciones mediante revisiones periódicas y documentadas de alertas sobre las medidas asignadas, para poder plantear las actuaciones que correspondan.'];
const OBJ4P = ['Posible cuarto objetivo', 'Que el 100 % de los órganos responsables remitan la información de seguimiento en plazo.'];
const OBJ4 = ['Cuarto objetivo', 'Detectar las faltas de información y reclamar en el 100 % de las veces su subsanación a los órganos competentes.'];

export const ESCENAS = {
  2: { titulo: 'Escena 2. «Este te lo compro»', partes: ['e2a', 'e2b'], decisiones: { e2a: 'Decisión 1' } },
  3: { titulo: 'Escena 3. «Eso hay que corregirlo»', partes: ['e3a', 'e3b'], decisiones: { e3a: 'Decisión 2' } },
  4: { titulo: 'Escena 4. «Ahora propongo yo»', partes: ['e4'] },
  5: { titulo: 'Escena 5. «Este no te lo puedo validar así»', partes: ['e5a', 'e5b'], decisiones: { e5a: 'Decisión 3' } },
  6: { titulo: 'Escena 6. «De los objetivos al documento de compromisos»', partes: ['e6'] },
};

// ctx: { cue, G, X, seda, tarjeta, camara, marca } ; cada parte devuelve { cues: {...}, extra: [[t, fn], ...] }
export const DIRECCION = {
  e2a: ({ cue, X, tarjeta }) => ({
    cues: {
      'e2-01': { cam: 'g', emocion: { cejas: 'arriba', boca: 'sonrisa' } },
      'e2-02': { gesto: 'pecho' },
      'e2-04': { cam: 'x', gesto: 'una' },
      'e2-06': { cam: 'g', emocion: { boca: 'sonrisa' } },
      'e2-08': { cam: 'g', emocion: { cejas: 'fruncidas' } },
      'e2-09': { cam: 'x', gesto: 'una', emocion: { boca: 'sonrisa' } },
    },
    extra: [
      [cue('e2-04').ini + .3, () => tarjeta(OBJ1)],   // C-09
    ]
  }),
  e2b: ({ cue, G, X, tarjeta, marca }) => ({
    cues: {
      'e2-10': { cam: 'g', emocion: { cejas: 'arriba' } },
      'e2-12': { cam: 'x', gesto: 'pecho', emocion: { cejas: 'arriba' } },
      'e2-14': { gesto: 'explica' },
      'e2-15': { cam: 'gp', gesto: 'papel', suelta: .75, golpes: false, emocion: { cejas: 'fruncidas' } },   // (marca el documento)
      'e2-16': { cam: 'x', gesto: 'una', emocion: { boca: 'risa', cejas: 'arriba' } },
      'e2-17': { gesto: 'una' },
      'e2-18': { emocion: { boca: 'sonrisa' } },
    },
    extra: [
      [0, () => tarjeta(OBJ1)],
      [cue('e2-14').ini, () => tarjeta(null)],
      [cue('e2-15').ini + .6, () => { G.expresion({ cejas: 'arriba' }); marca(250); }],   // entre «Este…» y «te lo compro»
    ]
  }),
  e3a: ({ cue, tarjeta }) => ({
    cues: { 'e3-01': { gesto: null }, 'e3-02': { cam: 'x', gesto: 'una', emocion: { cejas: 'arriba', boca: 'sonrisa' } } },
    extra: [[cue('e3-02').ini + .3, () => tarjeta(OBJ2)]]   // C-10
  }),
  e3b: ({ cue, G, X, tarjeta }) => ({
    cues: {
      'e3-03': { cam: 'g', gesto: null, emocion: { cejas: 'fruncidas' } },
      'e3-04': { emocion: { cejas: 'arriba' } },
      'e3-05': { cam: 'x', gesto: 'palmas', emocion: { boca: 'sonrisa' } },
      'e3-06': { cam: 'g', emocion: { cejas: 'arriba' } },
      'e3-07': { gesto: null },
      'e3-09': { gesto: null, emocion: { cejas: 'tristes' } },
      'e3-11': { cam: 'x', gesto: 'reposo', emocion: { cejas: 'tristes' } },
      'e3-12': { cam: 'g', emocion: { cejas: 'fruncidas' } },
      'e3-14': { cam: 'x', gesto: 'cruzados', golpes: false, emocion: { cejas: 'tristes' }, mira: [0, 2.5] },   // (Mira su papel)
      'e3-15': { cam: 'g', emocion: { boca: 'sonrisa', cejas: 'neutra' } },
      'e3-18': { gesto: 'explica' },
      'e3-20': { cam: 'x', gesto: 'pecho', emocion: { cejas: 'arriba' } },
      'e3-30': { cam: 'x', gesto: 'pecho', golpes: false, emocion: { boca: 'sonrisa' } },
      'e3-31': { cam: 'g', emocion: { boca: 'sonrisa', cejas: 'arriba' } },
      'e3-32': { cam: 'x', gesto: 'una', emocion: { boca: 'risa' } },
    },
    extra: [
      [0, () => { tarjeta(OBJ2); G.gesto('papel', 10); G.mira(0, 2.5); G.expresion({ cejas: 'fruncidas' }); G.gira(-3, 10); }],
      [.3, () => { G.gira(0, 1500); G.mira(-1, 0); }],                  // (Levanta lentamente la cabeza)
      [cue('e3-03').ini + .2, () => G.gesto('reposo', 600)],
      [cue('e3-13').fin, () => tarjeta(null)],
      [cue('e3-14').fin + .1, () => X.expresion({ cejas: 'neutra' })],
      [cue('e3-18').ini + .4, () => tarjeta(OBJ2N)],                    // C-11
      [cue('e3-22').ini, () => tarjeta(null)],
    ]
  }),
  e4: ({ cue, G, X, tarjeta }) => ({
    cues: {
      'e4-01': { cam: 'g', emocion: { boca: 'sonrisa' } },
      'e4-02': { cam: 'x', gesto: 'palmas', emocion: { cejas: 'arriba' } },
      'e4-03': { cam: 'g', gesto: null, emocion: { boca: 'sonrisa' } },
      'e4-05': { gesto: 'cruzados', golpes: false },
      'e4-10': { gesto: 'explica' },
      'e4-12': { cam: 'x', gesto: 'cruzados', golpes: false, emocion: { cejas: 'fruncidas' } },   // (Con cierta desconfianza)
      'e4-13': { cam: 'g', emocion: { boca: 'sonrisa', cejas: 'arriba' } },
      'e4-17': { cam: 'x', gesto: 'una', emocion: { cejas: 'neutra', boca: 'sonrisa' } },
      'e4-18': { gesto: 'una' },
      'e4-20': { gesto: 'palmas' },
      'e4-24': { cam: 'x', gesto: 'pecho', emocion: { boca: 'sonrisa' } },
      'e4-25': { gesto: 'palmas', emocion: { boca: 'risa' } },
    },
    extra: [
      [cue('e4-10').ini + .4, () => tarjeta(OBJ3)],                     // C-12
      [cue('e4-12').ini, () => { tarjeta(null); X.gira(-4, 900); }],
      [cue('e4-13').ini, () => X.gira(0, 900)],
    ]
  }),
  e5a: ({ cue, tarjeta }) => ({
    cues: { 'e5-01': { cam: 'g', emocion: { boca: 'sonrisa' } }, 'e5-03': { gesto: 'explica' } },
    extra: [[cue('e5-03').ini + .4, () => tarjeta(OBJ4P)]]               // C-13
  }),
  e5b: ({ cue, G, X, tarjeta }) => ({
    cues: {
      'e5-04': { cam: 'x', gesto: 'reposo', emocion: { cejas: 'fruncidas' } },
      'e5-05': { cam: 'g', gesto: null, emocion: { cejas: 'arriba' } },
      'e5-06': { emocion: { cejas: 'tristes' } },
      'e5-07': { emocion: { cejas: 'arriba' } },
      'e5-09': { gesto: 'una' },
      'e5-11': { cam: 'x', gesto: 'palmas' },
      'e5-12': { gesto: null, emocion: { cejas: 'arriba' } },
      'e5-13': { cam: 'x', gesto: 'palmas', emocion: { cejas: 'tristes' } },
      'e5-14': { emocion: { boca: 'sonrisa' } },
      'e5-15': { gesto: 'pecho' },
      'e5-24': { gesto: 'pecho' },
      'e5-27': { gesto: 'reposo' },
      'e5-16': { gesto: 'una' },
      'e5-17': { gesto: 'palmas', emocion: { cejas: 'tristes' } },
      'e5-19': { cam: 'x', gesto: 'reposo', emocion: { cejas: 'tristes' } },
      'e5-20': { gesto: 'pecho' },
      'e5-21': { cam: 'g', gesto: null, emocion: { cejas: 'neutra' } },
      'e5-28': { gesto: 'una' },
      'e5-29': { cam: 'g', emocion: { boca: 'sonrisa', cejas: 'arriba' } },   // (Asiente)
      'e5-36': { cam: 'x', gesto: 'pecho', golpes: false, emocion: { boca: 'sonrisa' } },
      'e5-37': { gesto: 'palmas', emocion: { cejas: 'arriba' } },
    },
    extra: [
      [0, () => { tarjeta(OBJ4P); X.gesto('cruzados', 10); X.expresion({ cejas: 'fruncidas' }); X.mira(0, -2); }],   // pensativo unos segundos
      [cue('e5-06').fin, () => tarjeta(null)],
      [cue('e5-20').fin + .4, () => { G.expresion({ cejas: 'fruncidas' }); G.mira(0, -2); G.gira(-3, 900); }],       // Guadalupe piensa unos segundos
      [cue('e5-21').ini - .1, () => { G.mira(-1.5, 0); G.gira(0, 600); }],
      [cue('e5-29').ini + .2, () => G.asiente(1.2)],
      [cue('e5-32').ini + .4, () => tarjeta(OBJ4)],                      // C-14
      [cue('e5-35').fin, () => tarjeta(null)],
      [cue('e5-37').fin + .2, () => { G.expresion({ boca: 'risa', cejas: 'arriba', parpados: 'entornados' }); X.expresion({ boca: 'risa', cejas: 'arriba', parpados: 'entornados' }); G.asiente(.8); X.asiente(1); }],   // Ambos se ríen
    ],
    rotuloFinal: [cue('e5-37').fin + .2, '[Ambos se ríen]']
  }),
  e6: ({ cue, G, X, seda }) => ({
    cues: {
      'e6-01': { cam: 'pc', gesto: null },
      'e6-05': { cam: 'x', gesto: 'pecho', emocion: { boca: 'sonrisa' } },
      'e6-07': { cam: 'x', gesto: 'palmas', emocion: { cejas: 'tristes', boca: 'sonrisa' } },
      'e6-08': { cam: 'g', gesto: null, emocion: { boca: 'sonrisa', cejas: 'arriba' } },
      'e6-09': { cam: 'x', emocion: { boca: 'sonrisa' } },
      'e6-12': { cam: 'x', emocion: { boca: 'sonrisa' } },
      'e6-17': { cam: 'x', gesto: 'pecho', emocion: { boca: 'sonrisa' } },
      'e6-18': { cam: 'g', gesto: null, emocion: { boca: 'sonrisa' } },
      'e6-19': { gesto: 'una', emocion: { boca: 'sonrisa' } },
      'e6-21': { cam: 'g', emocion: { boca: 'sonrisa' } },
      'e6-25': { cam: 'x', gesto: 'una', emocion: { boca: 'sonrisa' } },
      'e6-26': { gesto: 'pecho' },
      'e6-27': { cam: 'g', emocion: { boca: 'sonrisa' } },
      'e6-28': { cam: 'x', gesto: null, emocion: { boca: 'sonrisa' } },
    },
    extra: [
      // Guadalupe mira la pantalla: SEDA abierta en la fase 3 «Objetivos» de la ficha de Gonzaga (C-15)
      [0, () => { G.mira(2.5, 1); X.mira(-1, 1); seda.pintar({ vista: 'objetivos', foco: 'tabla' }); }],
      [cue('e6-03').ini, () => seda.pintar({ vista: 'objetivos', foco: 'fila-1' })],
      [cue('e6-05').ini, () => seda.pintar(null)],
      [cue('e6-06').ini, () => seda.pintar({ vista: 'objetivos', foco: 'fila-2' })],
      [cue('e6-07').ini, () => seda.pintar(null)],
      [cue('e6-10').ini, () => seda.pintar({ vista: 'objetivos', foco: 'fila-3' })],
      [cue('e6-12').ini, () => seda.pintar(null)],
      [cue('e6-14').ini, () => seda.pintar({ vista: 'objetivos', foco: 'fila-4' })],
      [cue('e6-15').ini, () => seda.pintar(null)],
      [cue('e6-22').ini, () => seda.pintar({ vista: 'objetivos', foco: 'tabla' })],
      [cue('e6-23').ini, () => seda.pintar({ vista: 'objetivos', foco: 'kpi-grid' })],
      [cue('e6-24').ini, () => seda.pintar({ vista: 'objetivos', foco: 'pesos' })],
      [cue('e6-25').ini, () => seda.pintar(null)],
      // Ambos sonríen y vuelven a mirar la fase «Objetivos» de SEDA
      [cue('e6-28').fin + .3, () => { G.expresion({ boca: 'sonrisa' }); X.expresion({ boca: 'sonrisa' }); G.mira(2.5, 1); X.mira(-1.5, 1); }],
      [cue('e6-28').fin + 1.3, () => seda.pintar({ vista: 'objetivos', foco: 'tabla' })],
    ]
  }),
};
