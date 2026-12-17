// Todo el contenido textual y las acciones por cue viven aquí (no en la lógica).
// Las animaciones se anclan a cue.id del VTT (locucion/guion_locucion.md), no a segundos.
// Acciones: mapa → mostrar | foco | grupo | normativa | seda ; diálogo → escena | pose | tarjeta | chip | limpiarChips | seda

export const CURSO = {
  titulo: 'La entrevista inicial de desempeño',
  subtitulo: 'Aprende a acordar objetivos que dependen de tu trabajo y a validarlos en SEDA, a través de una conversación real.',
  etiqueta: 'Píldora formativa',
  duracion: '≈ 14 minutos',
  objetivos: [   // literales del DI aprobado (_build/curso_di.json, O1.1-O1.4)
    'Determinar, como persona evaluadora, si un objetivo propuesto en la entrevista inicial puede validarse tal cual, con alguna precisión o debe reformularse, según el criterio de que dependa razonablemente del trabajo de la persona evaluada.',
    'Aplicar el principio de corresponsabilidad desde el papel de persona evaluada, según el criterio de que el resultado dependa razonablemente de su trabajo, para decidir si acepta un objetivo que propone la persona evaluadora.',
    'Describir los elementos de un KPI completo (descripción, fórmula, fuente, tipo, frecuencia, unidad y umbrales) a partir del ejemplo del primer objetivo acordado en la escena.',
    'Enumerar los requisitos que exige SEDA para validar la entrevista inicial: de tres a ocho objetivos, pesos que suman el 100 % y al menos un KPI completo por objetivo.'
  ],
  instrucciones: [
    'Pulsa “Empezar la píldora” para iniciar el audio. La píldora nunca suena sola.',
    'Puedes moverte libremente por los capítulos desde el menú del reproductor.',
    'Los subtítulos están activados. Puedes cambiar su tamaño y fondo en Ajustes, y leer la transcripción completa, con descripciones de lo que se ve, en cualquier momento.',
    'En tres momentos la escena se detiene para que decidas antes de ver la respuesta de los personajes.',
    'Todo se puede manejar con el teclado. Los atajos están en el botón de accesibilidad de la portada y en el reproductor.'
  ]
};

export const ATAJOS = [
  ['Espacio o K', 'Reproducir / pausar'],
  ['← / →', 'Retroceder / avanzar 5 segundos'],
  ['C', 'Activar o desactivar los subtítulos'],
  ['T', 'Abrir la transcripción'],
  ['M', 'Silenciar / activar el sonido'],
  ['Esc', 'Cerrar un diálogo']
];

export const NORMATIVA = [
  { t: 'Texto Refundido de la Ley del Estatuto Básico del Empleado Público', r: 'Real Decreto Legislativo 5/2015, de 30 de octubre', v: true },
  { t: 'Ley de la Función Pública de Andalucía', r: 'Ley 5/2023, de 7 de junio', v: true },
  { t: 'Decreto por el que se regulan la evaluación del desempeño y la carrera horizontal en la Administración General de la Junta de Andalucía', r: 'Decreto 91/2026, de 12 de mayo', v: true }
];

const BOTON = 'Ver cómo sigue la conversación';
export const DECISIONES = {
  d1: {
    sobre: 'Objetivo propuesto por Gonzaga',
    cita: 'Tomando como referencia las fichas pendientes al comenzar el período, reducir un 25 % esa bolsa de información pendiente. Se medirá comparando las fichas pendientes al inicio y al final.',
    pregunta: 'Ponte en el lugar de Guadalupe: ¿validarías este objetivo tal como está formulado?',
    opciones: [{ id: 'si', cod: 'a', texto: 'Sí, tal cual' }, { id: 'precision', cod: 'b', texto: 'Sí, pero con alguna precisión' }, { id: 'no', cod: 'c', texto: 'No, hay que reformularlo' }],
    correcta: 'precision',
    feedback: {
      si: 'Casi. El objetivo es bueno y depende del trabajo de Gonzaga, pero falta una precisión: si una ficha no puede actualizarse porque se esperan datos de otro órgano, eso no debería perjudicarle.',
      no: 'No hace falta reformularlo: está relacionado con su trabajo y es medible. Lo que falta es precisar qué fichas cuentan. Piensa en las que esperan datos de otros órganos.',
      precision: 'Exacto. El objetivo es válido, pero hay que excluir las fichas que esperan datos de otros órganos. Criterio: el objetivo debe depender razonablemente de la persona evaluada.'
    },
    boton: BOTON
  },
  d2: {
    sobre: 'Objetivo propuesto por Gonzaga',
    cita: 'Conseguir que el 90 % de las medidas del Plan Andaluz de Acción por el Clima que tengo asignadas alcancen este año los resultados previstos.',
    pregunta: 'Ponte en el lugar de Guadalupe: ¿validarías este objetivo tal como está formulado?',
    opciones: [{ id: 'si', cod: 'a', texto: 'Sí, tal cual' }, { id: 'precision', cod: 'b', texto: 'Sí, pero con alguna precisión' }, { id: 'no', cod: 'c', texto: 'No, hay que reformularlo' }],
    correcta: 'no',
    feedback: {
      si: 'Todavía no. Antes de validar, conviene preguntarse si el resultado depende razonablemente del trabajo de la persona evaluada. Aquí lo ejecutan otros órganos, así que validarlo tal cual no sería justo.',
      precision: 'Afinar es buena idea, pero aquí no basta una precisión: el problema de fondo es que el objetivo mide el trabajo de otros órganos. Hay que reformularlo.',
      no: 'Exacto. El objetivo depende de actuaciones y presupuestos de otros órganos, no del trabajo de Gonzaga. Guadalupe propondrá medir lo que sí es suyo: el seguimiento y los informes.'
    },
    boton: BOTON
  },
  d3: {
    sobre: 'Objetivo propuesto por Guadalupe',
    cita: 'Que el 100 % de los órganos responsables remitan la información de seguimiento dentro del plazo establecido.',
    pregunta: 'Ponte en el lugar de Gonzaga: ¿aceptarías este objetivo tal como está formulado?',
    opciones: [{ id: 'si', cod: 'a', texto: 'Sí, tal cual' }, { id: 'precision', cod: 'b', texto: 'Sí, pero con alguna precisión' }, { id: 'no', cod: 'c', texto: 'No, hay que reformularlo' }],
    correcta: 'no',
    feedback: {
      si: 'Todavía no. Es importante para la Oficina, pero que otros órganos contesten en plazo no depende de Gonzaga: aceptarlo mediría el comportamiento de un tercero.',
      precision: 'Una precisión no resuelve el problema: aunque Gonzaga reclame la información, no puede obligar a otro órgano a responder. Hay que reformularlo o no incorporarlo como objetivo individual.',
      no: 'Exacto. Fíjate en quién lo detecta: Gonzaga, la persona evaluada. La corresponsabilidad funciona en ambas direcciones. Él puede comprometerse a pedir, recordar y reclamar la información, pero no a que otros órganos respondan.'
    },
    boton: BOTON
  }
};

// ---------- Segmentos ----------
export const SEGMENTOS = [
  // 1 · ¿Por qué conversar?
  {
    id: 's1', titulo: '¿Por qué conversar?', tipo: 'mapa', voz: 'Narración',
    partes: [{ id: 's1', audio: 'media/audio/s1.mp3', vtt: 'media/vtt/s1.vtt' }],
    mapa: {
      normativa: true,
      nodos: [
        { id: 'c',   t: 'Evaluación del desempeño',          h: [15, 50], v: [50, 6], ancho: true },
        { id: 'tr',  t: 'Transformación de los servicios',   h: [38, 12], v: [27, 19] },
        { id: 'sab', t: 'Saber qué se espera',               h: [38, 30], v: [73, 19] },
        { id: 'con', t: 'La conversación',                   h: [38, 48], v: [50, 32] },
        { id: 'cA',  t: 'Qué · cómo · cuándo · para qué',    h: [66, 40], v: [27, 45] },
        { id: 'cB',  t: 'Expectativas, compromisos, logros', h: [66, 56], v: [73, 45] },
        { id: 'ini', t: 'Entrevista inicial',                h: [38, 72], v: [27, 58] },
        { id: 'fin', t: 'Entrevista final',                  h: [38, 90], v: [73, 58] },
        { id: 'vis', t: 'Visión compartida',                 h: [66, 72], v: [27, 71] },
        { id: 'cor', t: 'Corresponsabilidad',                h: [66, 90], v: [73, 71] },
        { id: 'obj', t: 'Objetivos individuales',            h: [89, 72], v: [27, 84] },
        { id: 'ind', t: 'Indicadores de logro',              h: [89, 90], v: [73, 84] }
      ],
      conectores: [['c','tr'],['c','sab'],['c','con'],['con','cA'],['con','cB'],['c','ini'],['c','fin'],['ini','vis'],['vis','cor'],['vis','obj'],['cor','ind']]
    },
    acciones: {
      's1-01': [{ a: 'mostrar', n: ['c', 'tr'] }, { a: 'foco', n: ['tr'] }],
      's1-02': [{ a: 'mostrar', n: ['sab'] }, { a: 'foco', n: ['sab'] }],
      's1-03': [{ a: 'mostrar', n: ['con', 'cA'] }, { a: 'foco', n: ['con', 'cA'] }],
      's1-04': [{ a: 'mostrar', n: ['cB'] }, { a: 'foco', n: ['cB'] }],
      's1-05': [{ a: 'mostrar', n: ['ini', 'fin'] }, { a: 'foco', n: ['ini', 'fin'] }],
      's1-06': [{ a: 'mostrar', n: ['vis'] }, { a: 'foco', n: ['vis'] }],
      's1-07': [{ a: 'foco', n: ['vis'] }],
      's1-08': [{ a: 'mostrar', n: ['cor'] }, { a: 'foco', n: ['cor'] }],
      's1-09': [{ a: 'mostrar', n: ['obj', 'ind'] }, { a: 'foco', n: ['obj', 'ind'] }],
      's1-10': [{ a: 'foco', n: [] }, { a: 'normativa' }]
    },
    descripciones: {
      's1-01': 'Aparece el nodo central “Evaluación del desempeño” y, conectado a él, “Transformación de los servicios”.',
      's1-02': 'Se añade el nodo “Saber qué se espera”.',
      's1-03': 'Aparece el nodo “La conversación” con el texto “Qué, cómo, cuándo, para qué”.',
      's1-04': 'Se añade el nodo “Expectativas, compromisos, logros”.',
      's1-05': 'Aparecen dos nodos: “Entrevista inicial” y “Entrevista final”.',
      's1-06': 'Del nodo “Entrevista inicial” surge “Visión compartida”.',
      's1-08': 'Se añade “Corresponsabilidad”.',
      's1-09': 'Aparecen “Objetivos individuales” e “Indicadores de logro”.',
      's1-10': 'Se muestra una tarjeta con las tres normas: Texto Refundido de la Ley del Estatuto Básico del Empleado Público (Real Decreto Legislativo 5/2015, de 30 de octubre); Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía; Decreto 91/2026, de 12 de mayo, de evaluación del desempeño y carrera horizontal.'
    }
  },

  // 2 · Escena 1
  {
    id: 's2', titulo: 'Escena 1 · “Yo también traigo mis objetivos”', tipo: 'dialogo', voz: 'Guadalupe y Gonzaga',
    partes: [{ id: 's2', audio: 'media/audio/s2.mp3', vtt: 'media/vtt/s2.vtt' }],
    acciones: {
      'e1-01': [{ a: 'escena', titulo: 'Escena 1 · “Yo también traigo mis objetivos”' }],
      'e1-04': [{ a: 'seda', vista: 'miequipo', foco: 'menu' }],
      'e1-04b': [{ a: 'seda', vista: 'miequipo', foco: 'lupa', pulsar: true }],
      'e1-05': [{ a: 'seda', vista: null }, { a: 'pose', p: 'gonzaga', v: 'pensativo' }],
      'e1-06': [{ a: 'pose', p: 'gonzaga', v: 'neutral' }, { a: 'pose', p: 'guadalupe', v: 'sonriendo' }],
      'e1-07': [{ a: 'pose', p: 'guadalupe', v: 'neutral' }],
      'e1-09': [{ a: 'pose', p: 'guadalupe', v: 'sonriendo' }, { a: 'pose', p: 'gonzaga', v: 'sonriendo' }]
    },
    descripciones: {
      'e1-01': 'Despacho. Guadalupe, sentada, revisa documentos. Gonzaga entra con una carpeta y se sienta frente a ella.',
      'e1-04': 'La cámara entra en la pantalla del ordenador: recreación de SEDA con datos ficticios. Se resalta el menú “Mis evaluaciones > Mi equipo”.',
      'e1-04b': 'Un cursor simulado pulsa la lupa de la ficha de Gonzaga en la tabla “Mi equipo”.',
      'e1-05': 'Vuelta al despacho. Gonzaga, sorprendido.',
      'e1-06': 'Guadalupe sonríe.',
      'e1-09': 'Ambos sonríen.'
    }
  },

  // 3 · Qué es un objetivo individual
  {
    id: 's3', titulo: 'Qué es un objetivo individual', tipo: 'mapa', voz: 'Narración',
    partes: [{ id: 's3', audio: 'media/audio/s3.mp3', vtt: 'media/vtt/s3.vtt' }],
    mapa: {
      nodos: [
        { id: 'o',  t: 'Objetivo individual: resultado esperado', h: [16, 50], v: [50, 6], ancho: true },
        { id: 'f',  t: 'Funciones del puesto',                    h: [44, 16], v: [27, 19] },
        { id: 'u',  t: 'Objetivos de la unidad',                  h: [44, 34], v: [73, 19] },
        { id: 'p',  t: 'Prioridades estratégicas de la Consejería', h: [44, 52], v: [27, 32] },
        { id: 'ci', t: 'Se define al inicio',                     h: [44, 70], v: [27, 45] },
        { id: 'cs', t: 'Orienta el seguimiento',                  h: [70, 70], v: [73, 45] },
        { id: 'cv', t: 'Referencia de la valoración final',       h: [70, 88], v: [50, 58] },
        { id: 'n',  t: 'Entre 3 y 8 objetivos',                   h: [44, 88], v: [50, 71] },
        { id: 'sm', t: 'Un buen objetivo es…',                    h: [16, 50], v: [50, 6], ancho: true, g: 'smart' },
        { id: 'sS', t: 'Específico',                              h: [46, 12], v: [27, 22], g: 'smart' },
        { id: 'sM', t: 'Medible',                                 h: [46, 31], v: [73, 22], g: 'smart' },
        { id: 'sA', t: 'Alcanzable',                              h: [46, 50], v: [27, 38], g: 'smart' },
        { id: 'sR', t: 'Relevante',                               h: [46, 69], v: [73, 38], g: 'smart' },
        { id: 'sT', t: 'Con horizonte temporal',                  h: [46, 88], v: [50, 54], g: 'smart' },
        { id: 'cu', t: 'Para profundizar: curso “Diseño y formulación de objetivos para la evaluación del desempeño”', h: [82, 50], v: [50, 76], g: 'smart', nota: true }
      ],
      conectores: [['o','f'],['o','u'],['o','p'],['o','ci'],['ci','cs'],['cs','cv'],['o','n'],['sm','sS'],['sm','sM'],['sm','sA'],['sm','sR'],['sm','sT']]
    },
    acciones: {
      's3-01': [{ a: 'mostrar', n: ['o'] }, { a: 'foco', n: ['o'] }],
      's3-02': [{ a: 'mostrar', n: ['f', 'u', 'p'] }, { a: 'foco', n: ['f', 'u', 'p'] }],
      's3-03': [{ a: 'mostrar', n: ['ci', 'cs', 'cv', 'n'] }, { a: 'foco', n: ['ci', 'cs', 'cv', 'n'] }],
      's3-04': [{ a: 'seda', vista: 'mobj', foco: 'mobj' }],
      's3-05': [{ a: 'seda', vista: 'objetivos', foco: 'kpi-grid' }],
      's3-06': [{ a: 'seda', vista: null }, { a: 'grupo', g: 'smart' }, { a: 'mostrar', n: ['sm', 'sS', 'sM', 'sA', 'sR', 'sT'] }, { a: 'foco', n: ['sS', 'sM', 'sA', 'sR', 'sT'] }],
      's3-07': [{ a: 'mostrar', n: ['cu'] }, { a: 'foco', n: ['cu'] }]
    },
    descripciones: {
      's3-01': 'Aparece el nodo “Objetivo individual: resultado esperado”.',
      's3-02': 'Se añaden tres nodos conectados: “Funciones del puesto”, “Objetivos de la unidad” y “Prioridades estratégicas de la Consejería”.',
      's3-03': 'Se añade el ciclo (“Se define al inicio”, “Orienta el seguimiento”, “Referencia de la valoración final”) y el nodo “Entre 3 y 8 objetivos”.',
      's3-04': 'Recreación de SEDA con datos ficticios: el formulario “Mantenimiento objetivos” con denominación, descripción, categoría y peso del primer objetivo.',
      's3-05': 'Recreación de SEDA: se resalta el bloque de indicadores (KPI) del objetivo seleccionado.',
      's3-06': 'Nuevo mapa “Un buen objetivo es…”: específico, medible, alcanzable, relevante y con horizonte temporal.',
      's3-07': 'Aparece la nota “Para profundizar: curso ‘Diseño y formulación de objetivos para la evaluación del desempeño’”.'
    }
  },

  // 4 · Escenas 2 y 3
  {
    id: 's4', titulo: 'Escenas 2 y 3 · “Este te lo compro” y “Eso hay que corregirlo”', tipo: 'dialogo', voz: 'Guadalupe y Gonzaga',
    partes: [
      { id: 's4-e2a', audio: 'media/audio/s4-e2a.mp3', vtt: 'media/vtt/s4-e2a.vtt', decisionAlFinal: 'd1' },
      { id: 's4-e2b', audio: 'media/audio/s4-e2b.mp3', vtt: 'media/vtt/s4-e2b.vtt' },
      { id: 's4-e3a', audio: 'media/audio/s4-e3a.mp3', vtt: 'media/vtt/s4-e3a.vtt', decisionAlFinal: 'd2' },
      { id: 's4-e3b', audio: 'media/audio/s4-e3b.mp3', vtt: 'media/vtt/s4-e3b.vtt' }
    ],
    acciones: {
      'e2-01': [{ a: 'escena', titulo: 'Escena 2 · “Este te lo compro”' }],
      'e2-03': [{ a: 'tarjeta', texto: 'Reducir un 25 % las fichas de seguimiento pendientes al inicio del período', estado: 'propuesta' }],
      'e2-06': [{ a: 'chip', texto: 'Se excluyen las fichas que esperan datos de otros órganos', tipo: 'si' }],
      'e2-08': [{ a: 'pose', p: 'guadalupe', v: 'senalando' }, { a: 'tarjeta', estado: 'ok' }],
      'e2-09': [{ a: 'pose', p: 'guadalupe', v: 'neutral' }, { a: 'pose', p: 'gonzaga', v: 'sonriendo' }],
      'e3-01': [{ a: 'escena', titulo: 'Escena 3 · “Eso hay que corregirlo”' }, { a: 'tarjeta', texto: 'Conseguir que el 90 % de las medidas del Plan alcancen los resultados previstos', estado: 'propuesta' }],
      'e3-02': [{ a: 'pose', p: 'guadalupe', v: 'pensativo' }],
      'e3-05': [{ a: 'chip', texto: '¿Ejecutas tú las medidas? → No', tipo: 'no' }],
      'e3-07': [{ a: 'chip', texto: '¿Decides los presupuestos? → No', tipo: 'no' }],
      'e3-09': [{ a: 'chip', texto: '¿Controlas a cada órgano? → No', tipo: 'no' }],
      'e3-10': [{ a: 'tarjeta', estado: 'rechazada' }, { a: 'pose', p: 'guadalupe', v: 'neutral' }],
      'e3-11': [{ a: 'pose', p: 'gonzaga', v: 'pensativo' }],
      'e3-12': [{ a: 'limpiarChips' }, { a: 'pose', p: 'gonzaga', v: 'neutral' },
                { a: 'tarjeta', texto: 'Entregar en plazo los informes de seguimiento de las medidas asignadas, poniendo de manifiesto las desviaciones relevantes', estado: 'nueva' }],
      'e3-17': [{ a: 'tarjeta', estado: 'ok' }, { a: 'pose', p: 'guadalupe', v: 'sonriendo' }, { a: 'pose', p: 'gonzaga', v: 'sonriendo' }]
    },
    descripciones: {
      'e2-01': 'Escena 2. En el despacho, Guadalupe pregunta a Gonzaga qué propone.',
      'e2-03': 'Aparece una tarjeta con el objetivo: “Reducir un 25 % las fichas de seguimiento pendientes al inicio del período”.',
      'e2-06': 'Aparece la marca: “Se excluyen las fichas que esperan datos de otros órganos”.',
      'e2-08': 'Guadalupe marca el documento con la mano; la tarjeta queda como “Objetivo acordado”.',
      'e2-09': 'Gonzaga sonríe.',
      'e3-01': 'Escena 3. Aparece la tarjeta con el segundo objetivo: “Conseguir que el 90 % de las medidas del Plan alcancen los resultados previstos”.',
      'e3-02': 'Guadalupe levanta lentamente la cabeza y adopta un gesto pensativo.',
      'e3-05': 'Aparece una marca: “¿Ejecutas tú las medidas? No”.',
      'e3-07': 'Aparece una marca: “¿Decides los presupuestos? No”.',
      'e3-09': 'Aparece una marca: “¿Controlas a cada órgano? No”.',
      'e3-10': 'La tarjeta del objetivo se marca como “Hay que reformularlo”.',
      'e3-11': 'Gonzaga mira su papel, pensativo.',
      'e3-12': 'La tarjeta se sustituye por el nuevo objetivo: “Entregar en plazo los informes de seguimiento de las medidas asignadas, poniendo de manifiesto las desviaciones relevantes”.',
      'e3-17': 'La tarjeta se marca como acordada. Ambos sonríen.'
    },
    descripcionDecision: {
      d1: 'Punto de decisión 1: la escena se detiene y se pregunta a la persona usuaria si validaría el primer objetivo (“Sí, tal cual”, “Sí, pero con alguna precisión” o “No, hay que reformularlo”). La respuesta adecuada es “Sí, pero con alguna precisión”: hay que excluir las fichas que esperan datos de otros órganos.',
      d2: 'Punto de decisión 2: la escena se detiene y se pregunta si validaría el segundo objetivo. La respuesta adecuada es “No, hay que reformularlo”, porque el objetivo mide resultados que ejecutan otros órganos.'
    }
  },

  // 5 · Escenas 4 y 5
  {
    id: 's5', titulo: 'Escenas 4 y 5 · “Ahora propongo yo” y “Este no te lo puedo validar así”', tipo: 'dialogo', voz: 'Guadalupe y Gonzaga',
    partes: [
      { id: 's5-e4', audio: 'media/audio/s5-e4.mp3', vtt: 'media/vtt/s5-e4.vtt' },
      { id: 's5-e5a', audio: 'media/audio/s5-e5a.mp3', vtt: 'media/vtt/s5-e5a.vtt', decisionAlFinal: 'd3' },
      { id: 's5-e5b', audio: 'media/audio/s5-e5b.mp3', vtt: 'media/vtt/s5-e5b.vtt' }
    ],
    acciones: {
      'e4-01': [{ a: 'escena', titulo: 'Escena 4 · “Ahora propongo yo”' }],
      'e4-04': [{ a: 'tarjeta', texto: 'Revisiones periódicas y documentadas de alertas sobre las medidas asignadas', estado: 'nueva' }],
      'e4-05': [{ a: 'pose', p: 'gonzaga', v: 'pensativo' }],
      'e4-06': [{ a: 'pose', p: 'gonzaga', v: 'neutral' }],
      'e4-07': [{ a: 'chip', texto: 'Ejecución muy inferior a la prevista', tipo: 'si' }, { a: 'chip', texto: 'Varios períodos sin actualizar', tipo: 'si' }],
      'e4-09': [{ a: 'limpiarChips' }, { a: 'tarjeta', estado: 'ok' }, { a: 'chip', texto: '3 objetivos: el mínimo', tipo: 'si' }, { a: 'chip', texto: 'Pesos: pendientes de repartir hasta el 100 %', tipo: 'info' },
                { a: 'pose', p: 'gonzaga', v: 'sonriendo' }, { a: 'pose', p: 'guadalupe', v: 'sonriendo' }],
      'e5-01': [{ a: 'escena', titulo: 'Escena 5 · “Este no te lo puedo validar así”' }, { a: 'tarjeta', texto: 'Que el 100 % de los órganos responsables remitan la información de seguimiento en plazo', estado: 'propuesta' }],
      'e5-02': [{ a: 'pose', p: 'gonzaga', v: 'pensativo' }],
      'e5-04': [{ a: 'pose', p: 'gonzaga', v: 'neutral' }, { a: 'chip', texto: 'Pedir la información', tipo: 'si' }, { a: 'chip', texto: 'Recordar los plazos', tipo: 'si' }, { a: 'chip', texto: 'Comprobar lo recibido y reclamar lo que falta', tipo: 'si' }, { a: 'chip', texto: 'Obligar a otra Consejería a contestar', tipo: 'no' }],
      'e5-06': [{ a: 'limpiarChips' }, { a: 'tarjeta', estado: 'rechazada' }, { a: 'pose', p: 'guadalupe', v: 'pensativo' }],
      'e5-08': [{ a: 'tarjeta', estado: 'descartada' }, { a: 'pose', p: 'guadalupe', v: 'neutral' }],
      'e5-10': [{ a: 'pose', p: 'guadalupe', v: 'sonriendo' }, { a: 'pose', p: 'gonzaga', v: 'sonriendo' }]
    },
    descripciones: {
      'e4-01': 'Escena 4. Guadalupe propone sus objetivos.',
      'e4-04': 'Aparece la tarjeta: “Revisiones periódicas y documentadas de alertas sobre las medidas asignadas”.',
      'e4-05': 'Gonzaga mira con desconfianza.',
      'e4-07': 'Aparecen dos ejemplos de alerta: “Ejecución muy inferior a la prevista” y “Varios períodos sin actualizar”.',
      'e4-09': 'La tarjeta queda como acordada. Aparecen “3 objetivos: el mínimo” y “Pesos: pendientes de repartir hasta el 100 %”. Ambos sonríen.',
      'e5-01': 'Escena 5. Aparece la tarjeta: “Que el 100 % de los órganos responsables remitan la información de seguimiento en plazo”.',
      'e5-02': 'Gonzaga se queda pensativo unos segundos.',
      'e5-04': 'Un diagrama separa lo que depende de Gonzaga (pedir la información, recordar plazos, comprobar y reclamar) de lo que no depende de él (obligar a otra Consejería a contestar).',
      'e5-06': 'La tarjeta se marca como “Hay que reformularlo”. Guadalupe piensa unos segundos.',
      'e5-08': 'La tarjeta queda marcada: “No se incorpora como objetivo individual”. Guadalupe asiente.',
      'e5-10': 'Ambos se ríen.'
    },
    descripcionDecision: {
      d3: 'Punto de decisión 3: la escena se detiene y se pregunta a la persona usuaria si aceptaría este objetivo, poniéndose en el lugar de Gonzaga. La respuesta adecuada es “No, hay que reformularlo”; quien lo detecta es la persona evaluada, porque la corresponsabilidad funciona en ambas direcciones.'
    }
  },

  // 6 · El documento de compromisos
  {
    id: 's6', titulo: 'El documento de compromisos', tipo: 'mapa', voz: 'Narración',
    partes: [{ id: 's6', audio: 'media/audio/s6.mp3', vtt: 'media/vtt/s6.vtt' }],
    mapa: {
      nodos: [
        { id: 'rq', t: 'SEDA exige', h: [15, 20], v: [50, 6], ancho: true },
        { id: 'r1', t: 'De 3 a 8 objetivos', h: [42, 8], v: [27, 19] },
        { id: 'r2', t: 'Pesos que suman el 100 %', h: [42, 22], v: [73, 19] },
        { id: 'r3', t: 'Al menos 1 KPI por objetivo', h: [42, 36], v: [50, 32] },
        { id: 'dc', t: 'Documento de compromisos', h: [15, 66], v: [50, 46], ancho: true },
        { id: 'd1', t: 'Objetivos y pesos', h: [42, 56], v: [27, 60] },
        { id: 'd2', t: 'Indicadores, fórmulas, fuentes y umbrales', h: [42, 74], v: [73, 60] },
        { id: 'd3', t: 'Orienta, no controla la actividad diaria', h: [42, 92], v: [50, 74] },
        { id: 'dx', t: 'Documento de compromisos: punto de unión', h: [50, 22], v: [50, 8], ancho: true, g: 'ciclo' },
        { id: 'pl', t: 'Planificación', h: [20, 72], v: [50, 30], g: 'ciclo' },
        { id: 'se', t: 'Seguimiento', h: [50, 72], v: [50, 52], g: 'ciclo' },
        { id: 'va', t: 'Valoración final', h: [80, 72], v: [50, 74], g: 'ciclo' }
      ],
      conectores: [['rq','r1'],['rq','r2'],['rq','r3'],['rq','dc'],['dc','d1'],['dc','d2'],['dc','d3'],['dx','pl'],['dx','se'],['dx','va'],['pl','se'],['se','va']]
    },
    acciones: {
      's6-01': [{ a: 'mostrar', n: ['rq', 'r1', 'r2', 'r3'] }, { a: 'foco', n: ['r1', 'r2', 'r3'] }],
      's6-02': [{ a: 'mostrar', n: ['dc', 'd1', 'd2'] }, { a: 'foco', n: ['dc', 'd1', 'd2'] }],
      's6-03': [{ a: 'mostrar', n: ['d3'] }, { a: 'foco', n: ['d3'] }],
      's6-04': [{ a: 'foco', n: ['d1', 'd2'] }],
      's6-05': [{ a: 'grupo', g: 'ciclo' }, { a: 'mostrar', n: ['dx', 'pl', 'se', 'va'] }, { a: 'foco', n: ['dx'] }]
    },
    descripciones: {
      's6-01': 'Aparece “SEDA exige” con tres requisitos: de 3 a 8 objetivos, pesos que suman el 100 % y al menos 1 KPI por objetivo.',
      's6-02': 'Aparece el nodo “Documento de compromisos” con “Objetivos y pesos” e “Indicadores, fórmulas, fuentes y umbrales”.',
      's6-03': 'Se añade “Orienta, no controla la actividad diaria”.',
      's6-05': 'Nuevo esquema: el documento de compromisos como punto de unión entre planificación, seguimiento y valoración final.'
    }
  },

  // 7 · Escena 6 + KPI
  {
    id: 's7', titulo: 'Escena 6 y KPI de ejemplo', tipo: 'dialogo', voz: 'Guadalupe y Gonzaga',
    partes: [{ id: 's7', audio: 'media/audio/s7.mp3', vtt: 'media/vtt/s7.vtt' }],
    acciones: {
      'e6-01': [{ a: 'escena', titulo: 'Escena 6 · “De los objetivos al documento de compromisos”' }, { a: 'seda', vista: 'objetivos', foco: 'tabla', filas: 3 }],
      'e6-02': [{ a: 'seda', foco: 'fila-1' }],
      'e6-04': [{ a: 'seda', foco: 'fila-2' }],
      'e6-08': [{ a: 'seda', foco: 'fila-3' }],
      'e6-10': [{ a: 'seda', foco: 'tabla', nota: 'No incorporado: que todos los órganos remitan la información en plazo' }],
      'e6-12': [{ a: 'seda', foco: 'pesos', nota: 'Los pesos suman exactamente el 100 %' }],
      'e6-13': [{ a: 'seda', vista: null }, { a: 'pose', p: 'gonzaga', v: 'sonriendo' }],
      'e6-14': [{ a: 'pose', p: 'guadalupe', v: 'sonriendo' }],
      'k-01': [{ a: 'seda', vista: 'kpi', campos: 0, foco: 'mkpi', nota: '' }],
      'k-02': [{ a: 'seda', vista: 'kpi', campos: 1, foco: 'kpi-desc' }],
      'k-03': [{ a: 'seda', vista: 'kpi', campos: 2, foco: 'kpi-formula' }],
      'k-04': [{ a: 'seda', vista: 'kpi', campos: 3, foco: 'kpi-fuente' }],
      'k-05': [{ a: 'seda', vista: 'kpi', campos: 8, foco: 'kpi-tipos', nota: 'KPI completo: tipo, frecuencia, unidad y umbrales' }],
      'k-06': [{ a: 'seda', vista: 'kpi', campos: 8, foco: 'kpi-formula', nota: 'La exclusión recoge la precisión de la escena 2' }]
    },
    descripciones: {
      'e6-01': 'Escena 6. En la pantalla de SEDA (recreación con datos ficticios) está abierta la fase 3, “Objetivos”, con los tres objetivos de Gonzaga y sus pesos de ejemplo.',
      'e6-02': 'Se resalta el primer objetivo: “Reducción de fichas pendientes”.',
      'e6-04': 'Se resalta el segundo: “Informes de seguimiento en plazo”.',
      'e6-08': 'Se resalta el tercero: “Detección temprana de desviaciones”.',
      'e6-10': 'Una nota indica el objetivo no incorporado: que todos los órganos remitan la información en plazo.',
      'e6-12': 'Se resalta la suma de pesos: 100 %.',
      'e6-13': 'Vuelta al despacho. Gonzaga sonríe.',
      'e6-14': 'Guadalupe sonríe.',
      'k-01': 'Formulario “Mantenimiento KPI” de SEDA (recreación) para el objetivo 1.',
      'k-02': 'Se rellena la descripción: “Reducción de fichas de seguimiento pendientes de actualización atribuibles a la persona evaluada”.',
      'k-03': 'Se rellena la fórmula: (fichas pendientes al inicio − fichas pendientes al final) ÷ fichas pendientes al inicio × 100; se excluyen las fichas a la espera de datos de otros órganos.',
      'k-04': 'Se rellena la fuente: registro de fichas de seguimiento del Plan Andaluz de Acción por el Clima.',
      'k-05': 'Se completan tipo (cuantitativo), frecuencia (trimestral), unidad (%), umbral mínimo (10) y umbral del objetivo (25).',
      'k-06': 'Se resalta la fórmula y su exclusión.'
    }
  },

  // 8 · Antes de validar en SEDA
  {
    id: 's8', titulo: 'Antes de validar en SEDA', tipo: 'lista', voz: 'Narración',
    partes: [{ id: 's8', audio: 'media/audio/s8.mp3', vtt: 'media/vtt/s8.vtt' }],
    acciones: {},
    descripciones: { 's8-01': 'Aparece una lista de siete requisitos con casillas de verificación. Al marcar cada una se explica para qué sirve.' },
    lista: {
      titulo: 'Antes de validar la entrevista inicial en SEDA',
      items: [
        { req: 'La ficha tiene entre 3 y 8 objetivos dados de alta.', para: 'SEDA no permite marcar la entrevista inicial con menos de 3 ni con más de 8 objetivos.' },
        { req: 'Los pesos de los objetivos suman exactamente el 100 %.', para: 'Es una condición para validar: el sistema comprueba que la suma sea igual a 100.' },
        { req: 'Cada objetivo tiene al menos un KPI.', para: 'Sin indicador no se puede valorar después el cumplimiento; ningún objetivo puede quedar sin KPI.' },
        { req: 'Cada KPI está completo: descripción, fórmula, fuente de medición, tipo, frecuencia, tipo de unidad, umbral mínimo y umbral del objetivo.', para: 'Con todos esos datos, la valoración final se hace con un criterio objetivo y compartido desde el inicio.' },
        { req: 'Está registrada la conformidad de ambas partes (o la disconformidad, con su justificación).', para: 'La fijación de objetivos exige conocimiento y concertación. Si hay disconformidad sin resolver, SEDA bloquea el documento de compromisos.' },
        { req: 'La persona evaluadora ha marcado la casilla “Entrevista inicial” y la fecha.', para: 'Solo la persona evaluadora puede hacerlo. Al marcarla se bloquean la creación y edición de objetivos y KPI, para que los compromisos no cambien.' },
        { req: 'Se ha generado el documento de compromisos en PDF.', para: 'Recoge las partes, fechas, puesto y todos los compromisos con sus indicadores y umbrales.' }
      ]
    }
  }
];

export const FINAL = {
  titulo: 'Has llegado al final',
  ideas: [
    'La entrevista inicial es una conversación para acordar qué resultados se esperan en el período.',
    'Un objetivo individual debe depender razonablemente del trabajo de la persona evaluada, no del cumplimiento de terceros.',
    'Cada objetivo necesita al menos un KPI con fórmula, fuente, tipo, frecuencia, unidad y umbrales.',
    'Para validar, SEDA exige de 3 a 8 objetivos, pesos que suman el 100 % y al menos un KPI completo por objetivo.',
    'El documento de compromisos une planificación, seguimiento y valoración final.'
  ],
  nota: '',
  curso: { texto: 'Diseño y formulación de objetivos para la evaluación del desempeño', url: null /* sin URL hasta que el IAAP la confirme (PENDIENTES-IAAP.md) */ },
  completado: 'Has completado la píldora.',
  pendiente: 'Aún te quedan capítulos por ver o escuchar para completar la píldora.'
};
