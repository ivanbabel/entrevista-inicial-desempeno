// Fondos de despacho (detrás del retrato) y primer plano (mesa, objetos y antebrazos), en trazo de tinta
// como los retratos. Sin ids ni <defs> (pueden coexistir varias copias en la página). Dibujo propio.
const T = 'stroke="#2e2925" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';

// Zócalo de azulejo sevillano (solo en el despacho de Guadalupe, guiño sutil): estrella de lazo de 8 puntas,
// cuartos de círculo en las esquinas y cenefa; colores apagados para que no compita con los personajes
function azulejo(y, desde, hasta) {
  const L = 22, az = '#3f6f9a', oc = '#d4a64a', ve = '#5f8f62';
  let s = `<rect x="${desde}" y="${y - 8}" width="${hasta - desde}" height="${2 * L + 16}" fill="#f6f0e2"/>`;
  for (let x = desde; x < hasta; x += 11) s += `<path d="M${x} ${y - 4} l5.5 -3 5.5 3" fill="none" stroke="${az}" stroke-width="1.4" opacity=".7"/>`;
  for (let fila = 0; fila < 2; fila++) for (let x = desde; x < hasta; x += L) {
    const cx = x + L / 2, cy = y + fila * L + L / 2, r = L * 0.36, k = r * 0.42;
    s += `<rect x="${x}" y="${y + fila * L}" width="${L}" height="${L}" fill="none" stroke="#d6cbb2" stroke-width="1"/>`
      + `<path d="M${cx} ${cy - r} L${cx + k} ${cy - k} L${cx + r} ${cy} L${cx + k} ${cy + k} L${cx} ${cy + r} L${cx - k} ${cy + k} L${cx - r} ${cy} L${cx - k} ${cy - k}Z" fill="${fila ? ve : az}" opacity=".78"/>`
      + `<rect x="${cx - k * .9}" y="${cy - k * .9}" width="${k * 1.8}" height="${k * 1.8}" fill="none" stroke="${oc}" stroke-width="1.6" transform="rotate(45 ${cx} ${cy})"/>`
      + `<circle cx="${cx}" cy="${cy}" r="1.8" fill="${oc}"/>`
      + [[x, y + fila * L], [x + L, y + fila * L], [x, y + fila * L + L], [x + L, y + fila * L + L]].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="3.4" fill="${oc}" opacity=".7"/>`).join('');
  }
  for (let x = desde; x < hasta; x += 11) s += `<path d="M${x} ${y + 2 * L + 4} l5.5 3 5.5 -3" fill="none" stroke="${az}" stroke-width="1.4" opacity=".7"/>`;
  return s + `<path d="M${desde} ${y - 8} H${hasta} M${desde} ${y + 2 * L + 8} H${hasta}" ${T}/>`;
}

// Panel de azulejos enmarcado (3 × 3), guiño andaluz en la pared de Guadalupe
function panelAzulejo(x, y) {
  const L = 20, az = '#3f6f9a', oc = '#d4a64a', ve = '#5f8f62';
  let s = `<rect x="${x - 6}" y="${y - 6}" width="${3 * L + 12}" height="${3 * L + 12}" rx="2" fill="#b98a5e" ${T}/>`;
  for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) {
    const px = x + c * L, py = y + f * L, cx = px + L / 2, cy = py + L / 2, r = 7.4, k = 3.2;
    s += `<rect x="${px}" y="${py}" width="${L}" height="${L}" fill="#f6f0e2" stroke="#cdbf9f" stroke-width=".8"/>`
      + `<path d="M${cx} ${cy - r} L${cx + k} ${cy - k} L${cx + r} ${cy} L${cx + k} ${cy + k} L${cx} ${cy + r} L${cx - k} ${cy + k} L${cx - r} ${cy} L${cx - k} ${cy - k}Z" fill="${(f + c) % 2 ? ve : az}" opacity=".85"/>`
      + `<circle cx="${cx}" cy="${cy}" r="1.8" fill="${oc}"/>`
      + [[px, py], [px + L, py], [px, py + L], [px + L, py + L]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="${oc}" opacity=".75"/>`).join('');
  }
  return s + `<rect x="${x}" y="${y}" width="${3 * L}" height="${3 * L}" fill="none" ${T} stroke-width="1.8"/>`;
}

// Zócalo de madera pintada (despacho de Gonzaga)
function zocaloMadera(y, desde, hasta) {
  let s = `<rect x="${desde}" y="${y}" width="${hasta - desde}" height="60" fill="#e2d3bd"/>`;
  for (let x = desde + 10; x < hasta; x += 64) s += `<rect x="${x}" y="${y + 10}" width="52" height="40" rx="2" fill="none" stroke="#c7b394" stroke-width="2"/>`;
  return s + `<path d="M${desde} ${y} H${hasta}" ${T} stroke-width="4"/>`;
}

function libros(x, y, lista) {   // lista: [ancho, alto, color]
  let s = '', cx = x;
  for (const [w, h, c] of lista) { s += `<rect x="${cx}" y="${y - h}" width="${w}" height="${h}" rx="1.5" fill="${c}" ${T}/><path d="M${cx + 3} ${y - h + 8} h${w - 6}" stroke="#fff" stroke-width="1.6" opacity=".7"/>`; cx += w + 1.5; }
  return s;
}

// Los fondos están en fondos-propuestas.js (se eligió la A el 2026-12-14). La versión plana anterior está en old/js/.

// Primer plano: mesa, objetos y antebrazos apoyados (las mangas toman el color de la ropa del retrato)
const brazos = (ropa) => `<g class="pnl__brazos">
    <g class="pnl__brazo-izq"><path d="M118 66 q16 -16 40 -12 l38 8 q8 6 2 14 l-40 4 q-26 4 -40 -14z" fill="${ropa}" ${T}/><path d="M192 62 q14 -4 18 6 q2 10 -12 10 q-8 0 -8 -8" fill="#fff" ${T}/></g>
    <g class="pnl__brazo-der"><path d="M282 66 q-16 -16 -40 -12 l-38 8 q-8 6 -2 14 l40 4 q26 4 40 -14z" fill="${ropa}" ${T}/><path d="M208 62 q-14 -4 -18 6 q-2 10 12 10 q8 0 8 -8" fill="#fff" ${T}/></g></g>`;

export const PRIMER_PLANO = {
  guadalupe: `<svg class="pnl__frente" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
    <rect x="-40" y="70" width="480" height="70" fill="#a97f5a"/><rect x="-40" y="96" width="480" height="44" fill="#6e4f36" opacity=".22"/><rect x="-40" y="116" width="480" height="24" fill="#4e3624" opacity=".22"/><rect x="-40" y="62" width="480" height="12" fill="#c99d73" ${T}/><path d="M-40 64.5 H440" stroke="#ead0ac" stroke-width="2" opacity=".8"/><path d="M-40 75 H440" stroke="#5e4330" stroke-width="3" opacity=".35"/><path d="M-40 84 H440" stroke="#8e6a4a" stroke-width="2" opacity=".5"/>
    <ellipse cx="344" cy="67" rx="52" ry="4" fill="#3a2a1c" opacity=".28"/><g ${T}><path d="M300 66 l8 -48 h72 l8 48z" fill="#e4e4e4"/><path d="M312 60 l6 -36 h52" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/><path d="M296 66 h96" stroke-width="4"/></g>
    <ellipse cx="110" cy="70" rx="44" ry="3.5" fill="#3a2a1c" opacity=".22"/><g ${T}><path d="M68 66 l26 -6 56 10 -26 6z" fill="#fff"/><path d="M84 66 l40 6" stroke="#9a8f80" stroke-width="1.6"/></g>
  </svg>`,
  gonzaga: `<svg class="pnl__frente" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
    <rect x="-40" y="70" width="480" height="70" fill="#a97f5a"/><rect x="-40" y="96" width="480" height="44" fill="#6e4f36" opacity=".22"/><rect x="-40" y="116" width="480" height="24" fill="#4e3624" opacity=".22"/><rect x="-40" y="62" width="480" height="12" fill="#c99d73" ${T}/><path d="M-40 64.5 H440" stroke="#ead0ac" stroke-width="2" opacity=".8"/><path d="M-40 75 H440" stroke="#5e4330" stroke-width="3" opacity=".35"/><path d="M-40 84 H440" stroke="#8e6a4a" stroke-width="2" opacity=".5"/>
    <ellipse cx="62" cy="67" rx="42" ry="3.5" fill="#3a2a1c" opacity=".22"/><g ${T}><rect x="26" y="40" width="70" height="24" rx="2" fill="#fff" transform="rotate(-4 61 52)"/><rect x="34" y="34" width="62" height="24" rx="2" fill="#f6f6f6" transform="rotate(3 65 46)"/></g>
  </svg>`
};
