// Mapas de la pizarra de las 4 introducciones, v3 (21-dic). Estilo de las infografías de «FGA Diseño y formulación de
// objetivos» que gustaron al jefe (docs/referencia-mapas/): plantillas ordenadas (columnas y filas numeradas, proceso con
// flechas rectas, ciclo, anillo), un icono de línea por concepto (Lucide, vendor/iconos-lucide.js), título en
// mayúsculas, frase verde y barra verde de cierre con bombilla. Sin flechas inclinadas. Versiones anteriores en old/.
//
// TODO el texto es literal del Word: cada [cue, texto] y cada `cue: …, t: …` está dentro de esa frase de
// `locucion/guion_word.md` (`python -I tools/comprobar_pizarra.py`; sin distinguir mayúsculas).
//
// Lámina: { cue (empieza y borra la anterior), titulo, resumen?, grupos: [Grupo], cierre? }
// Grupo:  { plantilla: columnas | proceso | filas | ciclo | anillo | contraste | converge, cabecera?: [cue, texto],
//           items: [Item], centro?: Item (ciclo, anillo), resultado?: Item (converge), enlaces?: [[cue, texto] | null] (proceso) }
// Item:   { cue, t, d?: [cue, texto, 'antes'?] (con 'antes' va encima: es la entrada de la frase), icono, tipo?: destaca | tenue | no | si }
// Cada elemento aparece cuando empieza su frase; el sitio está reservado desde el principio (nada salta).

export const PIZARRA = {
  i1: [
    { cue: 'i1-01', titulo: ['i1-02', 'el modelo de la evaluación del desempeño'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i1-01', 'un proceso de transformación que busca seguir mejorando la forma en la que presta sus servicios a la ciudadanía'],
          items: [
            { cue: 'i1-03', t: 'conocen qué se espera de ellas', d: ['i1-03', 'la mejora ocurre, entre otras cosas, cuando las personas', 'antes'], icono: 'target' },
            { cue: 'i1-04', t: 'cuentan con momentos y espacios para reflexionar sobre su propio desempeño', icono: 'brain' },
          ] },
      ] },
    { cue: 'i1-05', titulo: ['i1-05', 'la conversación ocupa un lugar esencial durante todo el proceso'],
      grupos: [
        { plantilla: 'anillo', centro: { cue: 'i1-05', t: 'la conversación', icono: 'messages-square' },
          items: [
            { cue: 'i1-06', t: 'ayuda a conocer', d: ['i1-06', 'el qué, el cómo, el cuándo y el para qué de mi trabajo'], icono: 'compass' },
            { cue: 'i1-07', t: 'compartir expectativas', icono: 'eye' },
            { cue: 'i1-07', t: 'construir compromisos de desarrollo', icono: 'handshake' },
            { cue: 'i1-07', t: 'reconocer los logros alcanzados', icono: 'award' },
            { cue: 'i1-07', t: 'identificar oportunidades de mejora', icono: 'trending-up' },
          ] },
      ] },
    { cue: 'i1-08', titulo: ['i1-11', 'un diálogo abierto y constructivo sobre el trabajo'],
      grupos: [
        { plantilla: 'proceso',
          items: [
            { cue: 'i1-09', t: 'una cultura basada en la mejora continua', icono: 'sprout' },
            { cue: 'i1-10', t: 'momentos específicos', d: ['i1-10', 'para que la persona evaluadora y la persona evaluada'], icono: 'users' },
            { cue: 'i1-12', t: 'ENTREVISTA INICIAL DE EVALUACIÓN DEL DESEMPEÑO', d: ['i1-12', 'al inicio del período'], icono: 'flag', tipo: 'destaca' },
          ],
          enlaces: [['i1-10', 'Por ello'], ['i1-12', 'El primero de ellos']] },
      ] },
    { cue: 'i1-13', titulo: ['i1-13', 'El marco normativo'],
      resumen: ['i1-13', 'ofrece seguridad jurídica y garantiza que la evaluación del desempeño se desarrolle con objetividad y transparencia'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i1-14', 'tres referencias fundamentales'],
          items: [
            { cue: 'i1-15', t: 'Texto Refundido de la Ley del Estatuto Básico del Empleado Público (EBEP)', d: ['i1-15', 'aprobado por el Real Decreto Legislativo 5/2015, de 30 de octubre'], icono: 'scale' },
            { cue: 'i1-16', t: 'Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía', icono: 'book-open' },
            // obs. 3: el decreto completo, «y la carrera horizontal» incluida
            { cue: 'i1-17', t: 'Decreto 91/2026, de 12 de mayo', d: ['i1-18', 'por el que se regulan la evaluación del desempeño y la carrera horizontal en la Administración General de la Junta de Andalucía'], icono: 'file-text' },
          ] },
      ] },
  ],
  i2: [
    { cue: 'i2-01', titulo: ['i2-01', 'La planificación'], resumen: ['i2-01', 'es la primera fase del proceso de evaluación del desempeño'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i2-02', 'definir de forma compartida entre la persona evaluadora y la persona evaluada'],
          items: [
            { cue: 'i2-03', t: 'las prioridades', icono: 'list-ordered' },
            { cue: 'i2-03', t: 'los objetivos', icono: 'target' },
            { cue: 'i2-03', t: 'los criterios', icono: 'ruler' },
          ] },
      ],
      cierre: ['i2-04', 'Los objetivos individuales de desempeño son los resultados que se espera que alcance cada persona durante el período de evaluación'] },
    { cue: 'i2-06', titulo: ['i2-06', 'Los objetivos no se establecen de manera aislada'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i2-07', 'Deben guardar coherencia con'],
          items: [
            { cue: 'i2-07', t: 'las funciones del puesto de trabajo', icono: 'briefcase' },
            { cue: 'i2-07', t: 'los objetivos colectivos de la unidad administrativa', icono: 'users' },
            // obs. 5: el IPE con su nombre completo
            { cue: 'i2-08', t: 'las prioridades definidas en el Instrumento de Planificación Estratégica (IPE)', d: ['i2-08', 'de la Consejería, Agencia o entidad instrumental correspondiente'], icono: 'landmark' },
          ] },
      ] },
    { cue: 'i2-09', titulo: ['i2-09', 'Los objetivos acompañan todo el ciclo de evaluación'],
      grupos: [
        { plantilla: 'ciclo', centro: { cue: 'i2-09', t: 'Los objetivos', icono: 'target' },
          items: [
            { cue: 'i2-10', t: 'Se definen al inicio del periodo de evaluación', icono: 'calendar-check' },
            { cue: 'i2-10', t: 'orientan el seguimiento continuado del desempeño', icono: 'compass' },
            { cue: 'i2-11', t: 'uno de los principales referentes para realizar la valoración final', icono: 'award' },
          ] },
      ] },
    { cue: 'i2-12', titulo: ['i2-13', 'SEDA'], resumen: ['i2-13', 'para la gestión de los objetivos'],
      grupos: [
        { plantilla: 'filas',
          items: [
            { cue: 'i2-12', t: 'entre tres y ocho objetivos', d: ['i2-12', 'El número de objetivos a definir en el área de tareas de la dimensión individual', 'antes'], icono: 'hash' },
            { cue: 'i2-14', t: 'una denominación, una descripción, una categoría funcional y un peso porcentual', d: ['i2-14', 'cada objetivo se registra con', 'antes'], icono: 'clipboard-list' },
            { cue: 'i2-15', t: 'como mínimo, un indicador (KPI)', d: ['i2-15', 'que se describe en la plataforma'], icono: 'chart-column' },
          ] },
      ] },
    { cue: 'i2-16', titulo: ['i2-17', 'formulados de manera clara y comprensible'],
      grupos: [
        { plantilla: 'columnas',
          items: [
            { cue: 'i2-18', t: 'específicos', icono: 'crosshair' },
            { cue: 'i2-18', t: 'medibles', icono: 'ruler' },
            { cue: 'i2-18', t: 'alcanzables', icono: 'mountain' },
            { cue: 'i2-18', t: 'relevantes', icono: 'star' },
            { cue: 'i2-18', t: 'con un horizonte temporal', icono: 'calendar-clock' },
          ] },
      ],
      cierre: ['i2-19', 'Tienes a tu disposición el curso Diseño y formulación de objetivos para la evaluación del desempeño'] },
  ],
  i3: [
    { cue: 'i3-01', titulo: ['i3-02', 'dos entrevistas principales'], resumen: ['i3-01', 'La evaluación del desempeño es un proceso continuo, pero necesita un punto de partida claro'],
      grupos: [
        { plantilla: 'proceso',
          items: [
            { cue: 'i3-03', t: 'la entrevista inicial o de planificación', icono: 'flag', tipo: 'destaca' },
            { cue: 'i3-03', t: 'la entrevista final de evaluación', icono: 'award', tipo: 'tenue' },
          ],
          enlaces: [null] },
      ],
      cierre: ['i3-04', 'La finalidad de la entrevista inicial es establecer una visión compartida sobre lo que se espera alcanzar durante el período de evaluación'] },
    { cue: 'i3-05', titulo: ['i3-05', 'la persona evaluada y la persona evaluadora'],
      grupos: [
        { plantilla: 'proceso',
          items: [
            { cue: 'i3-05', t: 'analizan el contexto de trabajo', icono: 'search' },
            { cue: 'i3-05', t: 'revisan las prioridades de la unidad', icono: 'list-ordered' },
            { cue: 'i3-06', t: 'concretan los objetivos', d: ['i3-06', 'que orientarán el período de evaluación'], icono: 'target' },
            { cue: 'i3-07', t: 'acuerdan los compromisos', d: ['i3-07', 'que servirán de referencia para el seguimiento del desempeño'], icono: 'handshake' },
          ],
          enlaces: [null, null, null] },
      ] },
    { cue: 'i3-08', titulo: ['i3-08', 'mediante el diálogo'],
      resumen: ['i3-09', 'buscando el mayor acuerdo posible entre la persona evaluadora y la evaluada para reforzar la corresponsabilidad'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i3-10', 'Este primer encuentro también permite'],
          items: [
            { cue: 'i3-10', t: 'aclarar expectativas', icono: 'eye' },
            { cue: 'i3-10', t: 'resolver dudas', icono: 'circle-question-mark' },
            { cue: 'i3-11', t: 'asegurar que ambas partes conocen los criterios', d: ['i3-11', 'con los que posteriormente se valorará el desempeño'], icono: 'check-check' },
          ] },
      ] },
    { cue: 'i3-12', titulo: ['i3-12', 'De la entrevista inicial de desempeño han de salir:'],
      grupos: [
        { plantilla: 'columnas',
          items: [
            { cue: 'i3-13', t: 'Los objetivos individuales', d: ['i3-13', 'que orientarán el desempeño durante el período de evaluación'], icono: 'target', tipo: 'destaca' },
            { cue: 'i3-14', t: 'Los indicadores de logro y criterios de calidad', d: ['i3-14', 'que permitirán valorar el grado de cumplimiento de los objetivos'], icono: 'chart-column', tipo: 'destaca' },
          ] },
        { plantilla: 'columnas', cabecera: ['i3-15', 'Y siempre teniendo presente:'],
          items: [
            { cue: 'i3-16', t: 'La relación entre los objetivos individuales y las prioridades y objetivos definidos para la unidad administrativa', icono: 'link' },
            { cue: 'i3-17', t: 'Los compromisos de mejora', d: ['i3-17', 'que se consideren necesarios para el período de evaluación'], icono: 'trending-up' },
          ] },
      ] },
  ],
  i4: [
    { cue: 'i4-01', titulo: ['i4-01', 'para registrar la entrevista inicial'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i4-01', 'SEDA exige'],
          items: [
            { cue: 'i4-01', t: 'entre tres y ocho objetivos', icono: 'hash' },
            { cue: 'i4-01', t: 'pesos que sumen el 100 %', icono: 'percent' },
            { cue: 'i4-01', t: 'al menos un KPI por objetivo', icono: 'chart-column' },
          ] },
      ],
      cierre: ['i4-02', 'para generar después el Documento de Compromisos'] },
    { cue: 'i4-03', titulo: ['i4-03', 'El documento de compromisos'],
      resumen: ['i4-03', 'es el instrumento mediante el cual se formalizan los objetivos y sus indicadores tras la entrevista inicial'],
      grupos: [
        { plantilla: 'anillo', cabecera: ['i4-04', 'En él se recogen'], centro: { cue: 'i4-03', t: 'El documento de compromisos', icono: 'file-check' },
          items: [
            { cue: 'i4-04', t: 'los objetivos individuales', d: ['i4-04', 'que deberán alcanzarse durante el período de evaluación'], icono: 'target' },
            { cue: 'i4-04', t: 'sus pesos porcentuales', icono: 'percent' },
            { cue: 'i4-05', t: 'los indicadores de logro', icono: 'chart-column' },
            { cue: 'i4-05', t: 'sus fórmulas, fuentes y umbrales', d: ['i4-05', 'que permitirán valorar posteriormente su grado de cumplimiento'], icono: 'ruler' },
          ] },
      ] },
    { cue: 'i4-06', titulo: ['i4-06', 'el principal referente'],
      grupos: [
        { plantilla: 'columnas', cabecera: ['i4-06', 'El documento de compromisos es el principal referente para'],
          items: [
            { cue: 'i4-06', t: 'el seguimiento del desempeño', icono: 'eye' },
            { cue: 'i4-06', t: 'la valoración final', icono: 'award' },
            { cue: 'i4-07', t: 'el desarrollo de las conversaciones', icono: 'messages-square' },
          ] },
        { plantilla: 'contraste',
          items: [
            { cue: 'i4-08', t: 'No tiene como finalidad controlar la actividad diaria de la persona evaluada', icono: 'ban', tipo: 'no' },
            { cue: 'i4-09', t: 'Su propósito es orientar el desempeño', d: ['i4-09', 'hacia aquellos resultados y comportamientos que aportan mayor valor a la organización'], icono: 'compass', tipo: 'si' },
          ] },
      ] },
    { cue: 'i4-11', titulo: ['i4-11', 'la base para una evaluación objetiva'],
      grupos: [
        { plantilla: 'converge',
          items: [
            { cue: 'i4-11', t: 'los objetivos están claramente definidos', icono: 'target' },
            { cue: 'i4-12', t: 'los indicadores son comprensibles', icono: 'chart-column' },
            { cue: 'i4-12', t: 'ambas personas comparten las expectativas desde el inicio', icono: 'users' },
          ],
          resultado: { cue: 'i4-13', t: 'una valoración objetiva y fundamentada', d: ['i4-13', 'resulta mucho más sencillo realizar'], icono: 'scale', tipo: 'destaca' } },
      ],
      cierre: ['i4-14', 'el documento de compromisos es el punto de unión entre la planificación, el seguimiento y la valoración final del desempeño'] },
  ],
};
