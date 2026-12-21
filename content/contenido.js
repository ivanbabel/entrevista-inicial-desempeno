// Todo el contenido textual de la píldora vive aquí (no en la lógica). v2 (H3, revisión 2, 21-dic).
// Orden del Word (`26.11.19 Guion pildora entrevista inicial.docx`) y observaciones del jefe (PLAN-REVISION-2.md):
// la locución, los subtítulos y sus ids son los de locucion/guion_word.md (cues i1-01…, e1-01…; no se cambian);
// los cambios respecto al Word, en locucion/CAMBIOS-CLIENTE.md. La v1 (s1…s9, Piper) está en old/v1-21dic/.
// La pizarra de las introducciones (texto literal del Word) está en js/escenas-v3/pizarra.js (copia de la galería).
import { laminasDe, describirLamina } from '../js/escenas/intro.js';

export const CURSO = {
  titulo: 'La entrevista inicial de desempeño',   // el del Word sin el rótulo «Píldora formativa:»; sin subtítulo (obs. 1)
  duracion: '≈ 19 minutos'
};

export const ATAJOS = [
  ['Espacio o K', 'Reproducir / pausar'],
  ['← / →', 'Retroceder / avanzar 5 segundos'],
  ['C', 'Activar o desactivar los subtítulos'],
  ['T', 'Abrir la transcripción'],
  ['M', 'Silenciar / activar el sonido'],
  ['Esc', 'Cerrar un diálogo']
];

// Los cuatro objetivos con la redacción de la revisora (C-09 a C-14), idéntica en voz, rótulos, decisiones y SEDA
const OBJ = {
  primero: 'Reducir un 25 % el número de fichas de seguimiento de las medidas del Plan Andaluz de Acción por el Clima que estén pendientes de revisión y actualización al inicio del periodo.',
  segundo: 'Conseguir que el 90 % de las medidas del Plan Andaluz de Acción por el Clima que tengo asignadas alcancen este año los resultados previstos.',
  segundoNuevo: 'Entregar en plazo los informes de seguimiento de las medidas asignadas, poniendo de manifiesto las desviaciones relevantes.',
  tercero: 'Mejorar la detección temprana de desviaciones mediante revisiones periódicas y documentadas de alertas sobre las medidas asignadas, para poder plantear las actuaciones que correspondan.',
  cuartoPosible: 'Que el 100 % de los órganos responsables remitan la información de seguimiento en plazo.',
  cuarto: 'Detectar las faltas de información y reclamar en el 100 % de las veces su subsanación a los órganos competentes.'
};

// Decisiones: la cita es el objetivo completo (obs. 6: «en el test que aparece, el objetivo debe de estar redactado
// completo»), con la misma redacción que el rótulo de la escena (C-09, C-10, C-13)
const BOTON = 'Ver cómo sigue la conversación';
const OPCIONES = [{ id: 'si', cod: 'a', texto: 'Sí, tal cual' }, { id: 'precision', cod: 'b', texto: 'Sí, pero con alguna precisión' }, { id: 'no', cod: 'c', texto: 'No, hay que reformularlo' }];
export const DECISIONES = {
  d1: {
    sobre: 'Primer objetivo, propuesto por Gonzaga',
    cita: `${OBJ.primero}<br><br>Cómo se medirá, según Gonzaga: “Miramos las fichas pendientes que tengo al comenzar el período y comprobamos cuántas quedan al final.”`,
    pregunta: 'Ponte en el lugar de Guadalupe: ¿validarías este objetivo tal como está formulado?',
    opciones: OPCIONES,
    correcta: 'precision',
    feedback: {
      si: 'Casi. El objetivo es bueno y depende del trabajo de Gonzaga, pero falta una precisión: si una ficha no puede actualizarse porque se esperan datos de otra Consejería o de otro centro directivo, eso no debería perjudicarle.',
      no: 'No hace falta reformularlo: está relacionado con su trabajo y es medible. Lo que falta es precisar qué fichas cuentan. Piensa en las que esperan datos de otra Consejería o de otro centro directivo.',
      precision: 'Exacto. El objetivo es válido, pero hay que dejar fuera las fichas que esperan datos de otra Consejería o de otro centro directivo. Criterio: el objetivo debe depender razonablemente de la persona evaluada.'
    },
    boton: BOTON
  },
  d2: {
    sobre: 'Segundo objetivo, propuesto por Gonzaga',
    cita: OBJ.segundo,
    pregunta: 'Ponte en el lugar de Guadalupe: ¿validarías este objetivo tal como está formulado?',
    opciones: OPCIONES,
    correcta: 'no',
    feedback: {
      si: 'Todavía no. Antes de validar, conviene preguntarse si el resultado depende razonablemente del trabajo de la persona evaluada. Aquí lo ejecutan otros órganos, así que validarlo tal cual no sería justo.',
      precision: 'Afinar es buena idea, pero aquí no basta una precisión: el problema de fondo es que el objetivo mide el trabajo de otros órganos. Hay que reformularlo.',
      no: 'Exacto. El objetivo depende de actuaciones y presupuestos de otros órganos, no del trabajo de Gonzaga. Guadalupe propondrá medir lo que sí es suyo: el seguimiento y los informes.'
    },
    boton: BOTON
  },
  d3: {
    sobre: 'Posible cuarto objetivo, propuesto por Guadalupe',
    cita: OBJ.cuartoPosible,
    pregunta: 'Ponte en el lugar de Gonzaga: ¿aceptarías este objetivo tal como está formulado?',
    opciones: OPCIONES,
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
const A = (id) => ({ id, audio: `media/audio/${id}.mp3`, vtt: `media/vtt/${id}.vtt`, palabras: `media/vtt/${id}.palabras.json` });
const LUGAR = 'Oficina Andaluza de Cambio Climático';
const ROT = {   // rótulos de escena del Word (con comillas curvas, C76)
  1: 'Escena 1. “Yo también traigo mis objetivos”', 2: 'Escena 2. “Este te lo compro”', 3: 'Escena 3. “Eso hay que corregirlo”',
  4: 'Escena 4. “Ahora propongo yo”', 5: 'Escena 5. “Este no te lo puedo validar así”', 6: 'Escena 6. “De los objetivos al documento de compromisos”'
};
const parte = (id, escena, extra = {}) => ({ ...A(id), escena, rotulo: ROT[escena], ...extra });

// Introducciones: Guadalupe narra delante de la pizarra (P-01); la transcripción describe cada lámina
const intro = (n, titulo) => {
  const id = 'i' + n;
  return {
    id, titulo, tipo: 'intro',
    partes: [{ ...A(id), rotulo: titulo }],
    descripcionInicio: 'Guadalupe, la jefa de la Oficina, cuenta la introducción de pie, junto a una pizarra en la que se van escribiendo las ideas.',
    descripciones: Object.fromEntries(laminasDe(id).map(L => [L.cue, describirLamina(L)]))
  };
};

const R = (n, txt) => `Rótulo en pantalla: “${n}: ${txt}”`;
export const SEGMENTOS = [
  intro(1, 'Introducción 1: El modelo de la evaluación del desempeño en la Junta de Andalucía'),
  intro(2, 'Introducción 2: Los objetivos individuales de desempeño'),
  intro(3, 'Introducción 3: La entrevista inicial de desempeño'),

  // 4 · Ejemplo, primera parte: escena 1 (ficha de personajes antes de empezar, obs. 4)
  {
    id: 'c4', titulo: 'Ejemplo, primera parte. Escena 1. “Yo también traigo mis objetivos”', tipo: 'escena',
    ficha: {
      titulo: 'Personajes',
      lugar: LUGAR,
      personas: [
        { nombre: 'Guadalupe', texto: 'Jefa de la Oficina Andaluza de Cambio Climático que en SEDA consta como persona evaluadora de Gonzaga.' },
        { nombre: 'Gonzaga', texto: 'Asesor Técnico de la Oficina. Entre sus tareas habituales están el seguimiento de medidas del Plan Andaluz de Acción por el Clima, la recopilación y revisión de información procedente de distintos órganos de la Junta, el análisis de datos, la elaboración de informes técnicos y la detección de incidencias o desviaciones en las actuaciones de mitigación y adaptación al cambio climático.' }
      ],
      boton: 'Ver la escena'
    },
    partes: [parte('e1', 1, {
      lugar: LUGAR,
      placas: [   // rótulo con nombre y cargo cuando cada uno habla por primera vez (obs. 4)
        { desde: 'e1-01', hasta: 'e1-02', lado: 'izq', nombre: 'Guadalupe', cargo: 'Jefa de la Oficina Andaluza de Cambio Climático' },
        { desde: 'e1-03', hasta: 'e1-04', lado: 'der', nombre: 'Gonzaga', cargo: 'Asesor Técnico de la Oficina' }
      ]
    })],
    descripcionInicio: 'Despacho de la Oficina Andaluza de Cambio Climático: una mesa, dos sillas, papeles, bolígrafos y un portátil. Guadalupe, sentada, revisa unos documentos. Llaman a la puerta tres veces.',
    descripciones: {
      'e1-01': 'Gonzaga aparece en la puerta, con una mano apoyada en el marco. Rótulo: “Guadalupe · Jefa de la Oficina Andaluza de Cambio Climático”.',
      'e1-02': 'Gonzaga se sienta frente a Guadalupe.',
      'e1-03': 'Rótulo: “Gonzaga · Asesor Técnico de la Oficina”.',
      'e1-06': 'Primer plano del portátil: recreación de SEDA con datos ficticios. Se resalta el menú “Mis evaluaciones › Mi equipo”.',
      'e1-07': 'El cursor pulsa la lupa de la fila de Gonzaga y se abre su ficha, en la fase “Objetivos”.',
      'e1-08': 'Vuelta al despacho.',
      'e1-09': 'Guadalupe sonríe.'
    },
    descripcionesFinParte: { e1: 'Gonzaga se ríe y Guadalupe sonríe.' }
  },

  // 5 · Escenas 2 y 3, con las decisiones 1 y 2
  {
    id: 'c5', titulo: 'Escenas 2 y 3. “Este te lo compro” y “Eso hay que corregirlo”', tipo: 'escena',
    partes: [parte('e2a', 2, { decisionAlFinal: 'd1' }), parte('e2b', 2), parte('e3a', 3, { decisionAlFinal: 'd2' }), parte('e3b', 3)],
    descripciones: {
      'e2-04': R('Primer objetivo', OBJ.primero),
      'e2-15': 'Guadalupe marca el objetivo en su hoja con una señal verde.',
      'e3-02': R('Segundo objetivo', OBJ.segundo),
      'e3-03': 'Guadalupe, que estaba mirando su hoja, levanta lentamente la cabeza.',
      'e3-14': 'Gonzaga cruza los brazos y mira su papel.',
      'e3-18': R('Nueva formulación del segundo objetivo', OBJ.segundoNuevo)
    },
    descripcionDecision: {
      d1: 'Punto de decisión 1: la escena se detiene y se pregunta si validarías el primer objetivo (“Sí, tal cual”, “Sí, pero con alguna precisión” o “No, hay que reformularlo”). La respuesta adecuada es “Sí, pero con alguna precisión”: las fichas que esperan datos de otra Consejería o de otro centro directivo no deben perjudicar a Gonzaga.',
      d2: 'Punto de decisión 2: la escena se detiene y se pregunta si validarías el segundo objetivo. La respuesta adecuada es “No, hay que reformularlo”, porque mide resultados de actuaciones que ejecutan otros órganos.'
    }
  },

  // 6 · Escenas 4 y 5, con la decisión 3
  {
    id: 'c6', titulo: 'Escenas 4 y 5. “Ahora propongo yo” y “Este no te lo puedo validar así”', tipo: 'escena',
    partes: [parte('e4', 4), parte('e5a', 5, { decisionAlFinal: 'd3' }), parte('e5b', 5)],
    descripciones: {
      'e4-10': R('Tercer objetivo', OBJ.tercero),
      'e4-12': 'Gonzaga, con cierta desconfianza, cruza los brazos y se echa hacia atrás.',
      'e5-03': R('Posible cuarto objetivo', OBJ.cuartoPosible),
      'e5-04': 'Gonzaga se queda pensativo unos segundos, con los brazos cruzados.',
      'e5-21': 'Guadalupe piensa unos segundos.',
      'e5-29': 'Guadalupe asiente.',
      'e5-32': R('Cuarto objetivo', OBJ.cuarto)
    },
    descripcionesFinParte: { e5b: 'Ambos se ríen.' },
    descripcionDecision: {
      d3: 'Punto de decisión 3: la escena se detiene y se pregunta si aceptarías este objetivo, poniéndote en el lugar de Gonzaga. La respuesta adecuada es “No, hay que reformularlo”: quien lo detecta es la persona evaluada, porque la corresponsabilidad funciona en ambas direcciones.'
    }
  },

  intro(4, 'Introducción 4: El documento de compromisos'),

  // 8 · Ejemplo, segunda parte: escena 6 (SEDA con los cuatro objetivos, obs. 9)
  {
    id: 'c8', titulo: 'Ejemplo, segunda parte. Escena 6. “De los objetivos al documento de compromisos”', tipo: 'escena',
    partes: [parte('e6', 6, { lugar: LUGAR })],
    descripcionInicio: 'Guadalupe mira la pantalla del portátil: recreación de SEDA con datos ficticios, abierta en la fase 3, “Objetivos”, de la ficha de Gonzaga, con los cuatro objetivos y un peso ficticio del 25 % cada uno.',
    descripciones: {
      'e6-03': `En SEDA se resalta el primer objetivo: “${OBJ.primero}”`,
      'e6-06': `Se resalta el segundo objetivo: “${OBJ.segundoNuevo}”`,
      'e6-10': `Se resalta el tercer objetivo: “${OBJ.tercero}”`,
      'e6-14': `Se resalta el cuarto objetivo: “${OBJ.cuarto}”`,
      'e6-22': 'Vuelve a verse la tabla de objetivos de SEDA.',
      'e6-23': 'Se resalta el bloque de indicadores (KPI) del objetivo.',
      'e6-24': 'Se resalta la suma de los pesos: 100 %.'
    },
    descripcionesFinParte: { e6: 'Ambos sonríen y vuelven a mirar la fase “Objetivos” de SEDA.' }
  },

  // 9 · Antes de validar en SEDA (se queda, obs. 10; sin locución: no está en el Word)
  {
    id: 'lista', titulo: 'Antes de validar en SEDA', tipo: 'lista',
    partes: [],
    descripcionLista: 'Lista de siete requisitos con casillas de verificación; al marcar cada una se explica para qué sirve.',
    lista: {
      titulo: 'Antes de validar la entrevista inicial en SEDA',
      instruccion: 'Marca cada requisito a medida que lo compruebes: verás para qué sirve. Para continuar, tienes que marcarlos todos.',
      listo: 'Todo comprobado. Ya puedes continuar.',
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
  curso: { texto: 'Diseño y formulación de objetivos para la evaluación del desempeño', url: null /* sin URL hasta que el IAAP la confirme (PENDIENTES-IAAP.md) */ },
  completado: 'Has completado la píldora.',
  pendiente: 'Aún te quedan capítulos por ver o escuchar para completar la píldora.'
};
