// Cuatro propuestas de fondo (A línea con volumen, B acuarela, C profundidad de campo, D editorial sin contornos)
// para elegir en docs/opciones-fondo.html. Mismos elementos en todas; cambia el nivel y la técnica de ilustración.
// Cada llamada recibe un sufijo para que los id de degradados y filtros no se repitan en la página.
const tinta = (w = 2.4, c = '#2e2925') => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const sombra = (d, o = .12) => `<path d="${d}" fill="#2e2925" opacity="${o}" transform="translate(4 5)"/>`;

function azulejos(x, y, L, n, conTrazo = true) {
  const az = '#3f6f9a', oc = '#d4a64a', ve = '#5f8f62';
  let s = '';
  for (let f = 0; f < n; f++) for (let c = 0; c < n; c++) {
    const px = x + c * L, py = y + f * L, cx = px + L / 2, cy = py + L / 2, r = L * .37, k = L * .16;
    s += `<rect x="${px}" y="${py}" width="${L}" height="${L}" fill="#f6f0e2" ${conTrazo ? 'stroke="#cdbf9f" stroke-width=".8"' : ''}/>`
      + `<path d="M${cx} ${cy - r} L${cx + k} ${cy - k} L${cx + r} ${cy} L${cx + k} ${cy + k} L${cx} ${cy + r} L${cx - k} ${cy + k} L${cx - r} ${cy} L${cx - k} ${cy - k}Z" fill="${(f + c) % 2 ? ve : az}" opacity=".85"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${L * .09}" fill="${oc}"/>`
      + [[px, py], [px + L, py], [px, py + L], [px + L, py + L]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${L * .15}" fill="${oc}" opacity=".75"/>`).join('');
  }
  return s;
}

function lomos(x, y, lista, trazo) {   // [ancho, alto, color]
  let s = '', cx = x;
  for (const [w, h, c] of lista) {
    s += `<rect x="${cx}" y="${y - h}" width="${w}" height="${h}" rx="1.2" fill="${c}" ${trazo || ''}/>`
      + `<rect x="${cx + 1.5}" y="${y - h + 6}" width="${w - 3}" height="3" fill="#fff" opacity=".45"/><rect x="${cx + 1.5}" y="${y - 10}" width="${w - 3}" height="2.5" fill="#fff" opacity=".35"/>`
      + `<rect x="${cx + w - 3}" y="${y - h}" width="3" height="${h}" fill="#000" opacity=".12"/>`;
    cx += w + 1.2;
  }
  return s;
}
const LIBROS_G = [[12, 40, '#1f7a45'], [10, 34, '#7fae86'], [14, 44, '#2f5d40'], [9, 30, '#e1c68f'], [12, 38, '#3e8f54']];
const LIBROS_X1 = [[11, 50, '#1f7a45'], [13, 58, '#3e8f54'], [10, 44, '#2f5d40'], [16, 54, '#e1c68f'], [12, 48, '#7fae86'], [14, 52, '#c9a77a']];
const LIBROS_X2 = [[12, 46, '#3e8f54'], [14, 52, '#e1c68f'], [11, 40, '#1f7a45'], [13, 48, '#7fae86'], [12, 50, '#2f5d40'], [15, 44, '#d6c3a5']];

// ---------- Vida ambiental (CSS en css/escenas.css: .amb-*) ----------
const segundero = (cx, cy, r) => `<path class="amb-seg" d="M${cx} ${cy} V${cy - r}" stroke="#c0392b" stroke-width="1.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="#c0392b"/>`;
const nubePajaro = (clip, y = 70) => `<g clip-path="url(#${clip})">
    <g class="amb-nube"><g transform="translate(0 ${y})" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="22" ry="9"/><ellipse cx="14" cy="-6" rx="14" ry="9"/><ellipse cx="-12" cy="-3" rx="11" ry="7"/></g></g>
    <g class="amb-pajaro"><g transform="translate(0 ${y + 22})" fill="none" stroke="#3b3530" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path class="amb-ala-arriba" d="M-7 -1 Q-3.5 -5 0 0 Q3.5 -5 7 -1"/><path class="amb-ala-abajo" d="M-7 2 Q-3.5 -1 0 0 Q3.5 -1 7 2"/></g></g></g>`;

// ---------- A · Línea con volumen ----------
function A_guadalupe(s) {
  const T = tinta();
  return `<defs>
    <linearGradient id="pa${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4ef"/><stop offset="1" stop-color="#dbe6dd"/></linearGradient>
    <linearGradient id="cielo${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe1f2"/><stop offset="1" stop-color="#f1f8fb"/></linearGradient>
    <radialGradient id="luz${s}" cx=".2" cy=".35" r=".7"><stop offset="0" stop-color="#fff8dc" stop-opacity=".9"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>
    <linearGradient id="col${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2b8"/><stop offset="1" stop-color="#9fc48a"/></linearGradient>
    <clipPath id="cv${s}"><rect x="32" y="72" width="146" height="90"/></clipPath></defs>
  <rect width="400" height="400" fill="url(#pa${s})"/><rect width="400" height="400" fill="url(#luz${s})"/>
  <path d="M0 22 H400" stroke="#c9d6cc" stroke-width="2"/>
  ${sombra('M20 36 h170 v198 h-170z')}
  <rect x="20" y="36" width="170" height="198" rx="3" fill="#f7f7f2" ${T}/>
  <rect x="32" y="48" width="146" height="172" fill="url(#cielo${s})"/>${nubePajaro(`cv${s}`, 92)}
  <path d="M32 150 q24 -22 52 -14 q30 -24 64 -10 q18 -6 30 0 v94 h-146z" fill="#d9e8c6"/>
  <path d="M32 172 q36 -18 74 -6 q36 -14 72 -4 v58 h-146z" fill="url(#col${s})"/>
  <g ${tinta(1.6)}>
    <path d="M52 182 v-18 h22 v18z" fill="#fff"/><path d="M50 165 l13 -10 13 10z" fill="#d98c5f"/><rect x="60" y="170" width="5" height="7" fill="#9cc4dc"/>
    <path d="M84 186 v-14 h30 v14z" fill="#fff"/><path d="M82 173 h34 l-5 -8 h-24z" fill="#d98c5f"/><rect x="90" y="176" width="5" height="6" fill="#9cc4dc"/><rect x="102" y="176" width="5" height="6" fill="#9cc4dc"/>
    <path d="M122 180 v-24 h18 v24z" fill="#fff"/><path d="M120 157 l11 -9 11 9z" fill="#d98c5f"/><path d="M134 149 v-14 h6 v14" fill="#fff"/><path d="M134 135 l3 -5 3 5" fill="#d98c5f"/>
  </g>
  <g><ellipse cx="44" cy="202" rx="13" ry="8" fill="#6f8f4e"/><ellipse cx="160" cy="198" rx="15" ry="9" fill="#6f8f4e"/><ellipse cx="160" cy="195" rx="9" ry="5" fill="#86a660"/>
    <path d="M44 210 v8 M160 207 v9" stroke="#5b4a3a" stroke-width="2"/><path d="M150 196 q-2 -24 4 -40 q6 16 4 40z" fill="#3f6b3c"/></g>
  <path d="M32 48 h146 v24 h-146z" fill="#ece3d1"/><path d="M32 56 h146 M32 64 h146" stroke="#d8ccb3" stroke-width="1.4"/><path d="M32 72 h146" stroke="#c9bb9f" stroke-width="2"/>
  <path d="M105 48 v172 M32 134 h146" stroke="#f7f7f2" stroke-width="6"/><path d="M32 48 h146 v172 h-146z" fill="none" ${T}/>
  <path d="M32 48 l-8 -8 M178 48 l8 -8" stroke="#c9c9bf" stroke-width="2"/>
  ${sombra('M12 230 h186 v12 h-186z', .1)}<rect x="12" y="230" width="186" height="12" rx="2" fill="#f7f7f2" ${T}/>
  ${sombra('M226 34 h76 v76 h-76z')}<rect x="226" y="34" width="76" height="76" rx="2" fill="#b98a5e" ${T}/>${azulejos(232, 40, 21.3, 3)}<rect x="232" y="40" width="64" height="64" fill="none" ${tinta(1.6)}/>
  ${sombra('M318 62 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0', .1)}<circle cx="344" cy="62" r="26" fill="#fff" ${T}/><circle cx="344" cy="62" r="21" fill="none" stroke="#e3e3dc" stroke-width="2"/>
  <path d="M344 62 v-15 M344 62 l11 6" ${T}/>${segundero(344, 62, 19)}<circle cx="344" cy="62" r="2.4" fill="#2e2925"/>
  <g transform="translate(0 34)">
  ${sombra('M232 158 h150 v6 h-150z', .1)}<rect x="232" y="156" width="150" height="7" rx="2" fill="#d9c3a3" ${T}/>
  ${lomos(242, 156, LIBROS_G, tinta(1.8))}
  <path d="M322 156 l4 -16 h22 l4 16z" fill="#d98c5f" ${tinta(1.8)}/><path d="M337 140 q-14 -18 -2 -34 q10 16 2 34" fill="#5c9b5a" ${tinta(1.6)}/><path class="amb-hoja" d="M337 140 q12 -22 28 -22 q-6 18 -28 22" fill="#5c9b5a" ${tinta(1.6)}/>
  </g>
  <rect x="0" y="300" width="400" height="100" fill="#cfdccf"/><path d="M0 300 H400" ${T}/>`;
}
function A_gonzaga(s) {
  const T = tinta();
  return `<defs>
    <linearGradient id="pb${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f1e8"/><stop offset="1" stop-color="#e8dfd0"/></linearGradient>
    <radialGradient id="luzb${s}" cx="0" cy=".3" r=".8"><stop offset="0" stop-color="#fff8dc" stop-opacity=".8"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>
    <linearGradient id="mad${s}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3cfb1"/><stop offset="1" stop-color="#d2bb97"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#pb${s})"/><rect width="400" height="400" fill="url(#luzb${s})"/><path d="M0 22 H400" stroke="#ddd2c0" stroke-width="2"/>
  ${sombra('M24 40 h120 v88 h-120z')}<rect x="24" y="40" width="120" height="88" rx="3" fill="#b98a5e" ${T}/><rect x="31" y="47" width="106" height="74" fill="#cfa575"/>
  <g ${tinta(1.5)}>${sombra('M38 56 h34 v28 h-34z', .15)}<rect x="38" y="56" width="34" height="28" fill="#fff6b8" transform="rotate(-4 55 70)"/>
    ${sombra('M80 52 h46 v34 h-46z', .15)}<rect x="80" y="52" width="46" height="34" fill="#fff"/>
    <rect x="46" y="90" width="40" height="24" fill="#d5ebd9" transform="rotate(3 66 102)"/><rect x="94" y="92" width="30" height="22" fill="#fff6b8"/></g>
  <path d="M86 62 h30 M86 70 h24 M86 78 h28" stroke="#9a8f80" stroke-width="2"/><g fill="#c0392b"><circle cx="55" cy="58" r="2.6"/><circle cx="103" cy="55" r="2.6"/><circle cx="66" cy="92" r="2.6"/><circle cx="109" cy="95" r="2.6"/></g>
  ${sombra('M152 46 h56 v42 h-56z')}<rect x="152" y="46" width="56" height="42" fill="#fff" ${tinta(2)}/><rect x="158" y="52" width="44" height="30" fill="none" stroke="#d4a64a" stroke-width="2"/><path d="M166 62 h28 M170 70 h20" stroke="#9a8f80" stroke-width="1.6"/>
  ${sombra('M216 26 h170 v274 h-170z', .1)}<rect x="216" y="26" width="170" height="274" fill="url(#mad${s})" ${T}/><rect x="224" y="34" width="154" height="258" fill="#f3e8d8"/><rect x="224" y="34" width="154" height="258" fill="#000" opacity=".04"/>
  <path d="M224 106 h154 M224 186 h154" ${tinta(4)}/>${lomos(230, 104, LIBROS_X1, tinta(1.8))}${lomos(230, 184, LIBROS_X2, tinta(1.8))}
  <g transform="translate(-112 22)"><path d="M150 278 l10 -50 h40 l10 50z" fill="#d98c5f" ${T}/><path d="M156 242 h48" stroke="#b56f45" stroke-width="3"/>
    <g ${tinta(1.8)}><path d="M180 228 q-44 -40 -20 -106 q30 50 20 106z" fill="#4f8f52"/><path d="M178 222 q-22 -40 -16 -92" fill="none" stroke="#2f5d32" stroke-width="1.4"/><g class="amb-hoja amb-hoja--lenta"><path d="M180 228 q30 -66 74 -72 q-18 58 -74 72z" fill="#5f9f5f"/><path d="M184 222 q24 -38 64 -62" fill="none" stroke="#3d6e3f" stroke-width="1.4"/></g>
    <path d="M180 228 q-54 -12 -74 -56 q48 2 74 56z" fill="#4f8f52"/><path d="M174 224 q-34 -16 -62 -48" fill="none" stroke="#2f5d32" stroke-width="1.4"/><path d="M180 228 C166 192 166 146 179 104 C194 146 194 192 180 228z" fill="#6fae6c"/><path d="M180 222 C178 186 178 150 179 114" fill="none" stroke="#3d6e3f" stroke-width="1.6"/></g></g>
  <rect x="0" y="300" width="400" height="100" fill="#e2d3bd"/><path d="M0 300 H400" ${T}/>`;
}

// ---------- B · Acuarela ----------
function filtroAcuarela(s) {
  return `<filter id="aq${s}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="r"/>
      <feDisplacementMap in="SourceGraphic" in2="r" scale="5"/></filter>
    <filter id="papel${s}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .3  0 0 0 .09 0"/></filter>`;
}
function B_guadalupe(s) {
  const L = tinta(1.4, '#6b5844');
  return `<defs>${filtroAcuarela(s)}</defs>
  <rect width="400" height="400" fill="#f1f3ec"/>
  <g filter="url(#aq${s})" opacity=".92">
    <rect x="0" y="0" width="400" height="300" fill="#dfeadf"/><ellipse cx="90" cy="150" rx="150" ry="120" fill="#fbf3d6" opacity=".7"/>
    <rect x="22" y="38" width="166" height="194" fill="#f4f2ea"/><rect x="32" y="48" width="146" height="172" fill="#c7e3f1"/>
    <path d="M32 160 q30 -26 66 -14 q36 -24 80 -6 v80 h-146z" fill="#c9dcae"/><path d="M32 180 q40 -16 80 -4 q40 -12 66 -2 v46 h-146z" fill="#a3c486"/>
    <path d="M52 182 v-18 h22 v18z M84 186 v-14 h30 v14z M122 180 v-24 h18 v24z" fill="#fffdf6"/><path d="M50 165 l13 -10 13 10z M82 173 h34 l-5 -8 h-24z M120 157 l11 -9 11 9z" fill="#df9a6c"/>
    <ellipse cx="44" cy="202" rx="13" ry="8" fill="#7d9b5a"/><ellipse cx="160" cy="198" rx="15" ry="9" fill="#7d9b5a"/>
    <rect x="226" y="34" width="76" height="76" fill="#c49a6c"/><circle cx="344" cy="62" r="26" fill="#fffdf6"/>
    <rect x="232" y="156" width="150" height="7" fill="#d9c3a3"/><path d="M322 156 l4 -16 h22 l4 16z" fill="#df9a6c"/><path d="M337 140 q-14 -18 -2 -34 q10 16 2 34 M337 140 q12 -22 28 -22 q-6 18 -28 22" fill="#6aa868"/>
    <rect x="0" y="300" width="400" height="100" fill="#d4dfd2"/>
  </g>
  ${azulejos(232, 40, 21.3, 3, false)}
  <defs><clipPath id="cvb${s}"><rect x="32" y="48" width="146" height="110"/></clipPath></defs>${nubePajaro(`cvb${s}`, 80)}
  <g ${L} fill="none"><rect x="22" y="38" width="166" height="194"/><path d="M105 48 v172 M32 134 h146"/><rect x="226" y="34" width="76" height="76"/><circle cx="344" cy="62" r="26"/><path d="M344 62 v-15 M344 62 l11 6"/>
    <path d="M232 156 h150"/></g>${segundero(344, 62, 19)}
  ${lomos(242, 156, LIBROS_G.map(([w, h, c]) => [w, h, c + 'cc']), tinta(1.2, '#6b5844'))}
  <rect width="400" height="400" filter="url(#papel${s})"/>`;
}
function B_gonzaga(s) {
  const L = tinta(1.4, '#6b5844');
  return `<defs>${filtroAcuarela(s)}</defs>
  <rect width="400" height="400" fill="#f5f1e8"/>
  <g filter="url(#aq${s})" opacity=".92">
    <rect width="400" height="300" fill="#efe5d6"/><ellipse cx="20" cy="140" rx="140" ry="110" fill="#fbf3d6" opacity=".7"/>
    <rect x="24" y="40" width="120" height="88" fill="#c99f6b"/><rect x="38" y="56" width="34" height="28" fill="#fff4a8"/><rect x="80" y="52" width="46" height="34" fill="#fffdf6"/><rect x="46" y="90" width="40" height="24" fill="#cfe7d3"/>
    <rect x="152" y="46" width="56" height="42" fill="#fffdf6"/><rect x="216" y="26" width="170" height="274" fill="#dcc7a8"/><rect x="224" y="34" width="154" height="258" fill="#f3e8d8"/>
    <path d="M38 300 l10 -50 h40 l10 50z" fill="#df9a6c"/><path d="M68 250 q-44 -40 -20 -106 q30 50 20 106z M68 250 q-54 -12 -74 -56 q48 2 74 56z" fill="#5f9f5f"/><path class="amb-hoja amb-hoja--lenta" d="M68 250 q30 -66 74 -72 q-18 58 -74 72z" fill="#5f9f5f"/>
    <rect x="0" y="300" width="400" height="100" fill="#e2d3bd"/>
  </g>
  <g ${L} fill="none"><rect x="24" y="40" width="120" height="88"/><rect x="152" y="46" width="56" height="42"/><rect x="216" y="26" width="170" height="274"/><path d="M224 106 h154 M224 186 h154"/></g>
  ${lomos(230, 104, LIBROS_X1.map(([w, h, c]) => [w, h, c + 'cc']), tinta(1.2, '#6b5844'))}${lomos(230, 184, LIBROS_X2.map(([w, h, c]) => [w, h, c + 'cc']), tinta(1.2, '#6b5844'))}
  <rect width="400" height="400" filter="url(#papel${s})"/>`;
}

// ---------- D · Editorial sin contornos ----------
function D_guadalupe(s) {
  return `<defs>
    <linearGradient id="dp${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7efe8"/><stop offset="1" stop-color="#d3e1d6"/></linearGradient>
    <linearGradient id="dpat${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ea"/><stop offset="1" stop-color="#efe3c9"/></linearGradient>
    <radialGradient id="dn${s}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3f7d45"/><stop offset="1" stop-color="#2f6236"/></radialGradient></defs>
  <rect width="400" height="400" fill="url(#dp${s})"/>
  <!-- arco andaluz que da a un patio con naranjo y macetas -->
  <path d="M18 240 V112 a86 86 0 0 1 172 0 V240z" fill="#c9d8cc"/>
  <path d="M30 240 V114 a74 74 0 0 1 148 0 V240z" fill="url(#dpat${s})"/>
  <clipPath id="ca${s}"><path d="M30 120 V114 a74 74 0 0 1 148 0 V120z"/></clipPath><path d="M30 120 V114 a74 74 0 0 1 148 0 V120z" fill="#cfe7f2"/>${nubePajaro(`ca${s}`, 66)}
  <path d="M30 196 h148 v44 h-148z" fill="#e6d3ad"/><path d="M30 196 h148" stroke="#d8c095" stroke-width="2"/>
  <rect x="96" y="150" width="10" height="48" fill="#8a6a4f"/><circle cx="101" cy="132" r="36" fill="url(#dn${s})"/>
  <g fill="#f0a23b"><circle cx="86" cy="124" r="4.5"/><circle cx="112" cy="118" r="4.5"/><circle cx="98" cy="146" r="4.5"/><circle cx="120" cy="140" r="4"/><circle cx="80" cy="144" r="4"/></g>
  <g><rect x="40" y="96" width="14" height="11" rx="2" fill="#2f6d8c"/><path d="M40 96 q7 -12 14 0z" fill="#d9536a"/>
     <rect x="150" y="86" width="14" height="11" rx="2" fill="#2f6d8c"/><path d="M150 86 q7 -12 14 0z" fill="#d9536a"/>
     <rect x="44" y="176" width="20" height="20" rx="3" fill="#c96f45"/><path d="M42 176 q12 -20 24 0z" fill="#4f8a4f"/>
     <rect x="146" y="178" width="18" height="18" rx="3" fill="#c96f45"/><path d="M144 178 q11 -18 22 0z" fill="#d9536a"/></g>
  <path d="M18 240 h172 v10 h-172z" fill="#bccbbf"/>
  <rect x="226" y="34" width="76" height="76" rx="3" fill="#b98a5e"/>${azulejos(232, 40, 21.3, 3, false)}
  <circle cx="344" cy="62" r="26" fill="#f7f7f2"/><path d="M344 62 v-15 M344 62 l11 6" stroke="#2e2925" stroke-width="3" stroke-linecap="round"/>${segundero(344, 62, 19)}
  <rect x="232" y="156" width="150" height="7" rx="2" fill="#c9b08c"/>${lomos(242, 156, LIBROS_G)}
  <path d="M322 156 l4 -16 h22 l4 16z" fill="#c96f45"/><path d="M337 140 q-14 -18 -2 -34 q10 16 2 34" fill="#4f8a4f"/><path class="amb-hoja" d="M337 140 q12 -22 28 -22 q-6 18 -28 22" fill="#4f8a4f"/>
  <rect x="0" y="300" width="400" height="100" fill="#c3d3c6"/>`;
}
function D_gonzaga(s) {
  return `<defs><linearGradient id="dq${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eee4"/><stop offset="1" stop-color="#e6dccb"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#dq${s})"/>
  <circle cx="60" cy="96" r="80" fill="#efe4d2"/>
  <rect x="24" y="40" width="120" height="88" rx="6" fill="#cfa575"/>
  <rect x="38" y="56" width="34" height="28" fill="#fff4a8" transform="rotate(-4 55 70)"/><rect x="80" y="52" width="46" height="34" fill="#fffdf6"/><rect x="46" y="90" width="40" height="24" fill="#d5ebd9" transform="rotate(3 66 102)"/><rect x="94" y="92" width="30" height="22" fill="#fff4a8"/>
  <rect x="152" y="46" width="56" height="42" rx="2" fill="#fffdf6"/><rect x="158" y="52" width="44" height="30" fill="#f3e6c4"/>
  <rect x="216" y="26" width="170" height="274" rx="4" fill="#d8c3a2"/><rect x="224" y="34" width="154" height="258" fill="#efe3d0"/>
  <rect x="224" y="104" width="154" height="5" fill="#c4ab86"/><rect x="224" y="184" width="154" height="5" fill="#c4ab86"/>${lomos(230, 104, LIBROS_X1)}${lomos(230, 184, LIBROS_X2)}
  <path d="M38 300 l10 -50 h40 l10 50z" fill="#c96f45"/><path d="M68 250 q-44 -40 -20 -106 q30 50 20 106z" fill="#3f7d45"/><path class="amb-hoja amb-hoja--lenta" d="M68 250 q30 -66 74 -72 q-18 58 -74 72z" fill="#4f8a4f"/><path d="M68 250 q-54 -12 -74 -56 q48 2 74 56z" fill="#3f7d45"/><path d="M68 250 q6 -76 -2 -120 q22 36 2 120z" fill="#62a062"/>
  <rect x="0" y="300" width="400" height="100" fill="#ddcdb4"/>`;
}

const envolver = (cuerpo, clase = '') => `<svg class="pnl__fondo ${clase}" viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${cuerpo}</svg>`;

// Luz y sombra del fondo A: sombras difuminadas, luz de ventana proyectada y penumbra en esquinas
function iluminar(svg, pj, s) {
  const defs = `<defs><filter id="bl${s}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
    <filter id="blf${s}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
    <radialGradient id="vig${s}" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#1e2a20" stop-opacity="0"/><stop offset="1" stop-color="#1e2a20" stop-opacity=".2"/></radialGradient>
    <linearGradient id="sue${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient></defs>`;
  // sombras con borde duro -> difuminadas
  svg = svg.replaceAll('transform="translate(4 5)"', `transform="translate(5 7)" filter="url(#bl${s})"`);
  const luz = pj === 'guadalupe'
    ? `<path d="M196 70 L312 108 L312 262 L196 234z" fill="#fff6d8" opacity=".55" filter="url(#blf${s})"/>
       <path d="M206 92 L300 122 M206 160 L300 186" stroke="#f3e7c4" stroke-width="5" opacity=".5" filter="url(#bl${s})"/>`
    : `<g fill="#fff6d8" opacity=".42" filter="url(#blf${s})"><path d="M0 60 L120 92 L120 108 L0 76z"/><path d="M0 92 L120 124 L120 140 L0 108z"/><path d="M0 124 L120 156 L120 172 L0 140z"/><path d="M0 156 L120 188 L120 204 L0 172z"/></g>`;
  const sombraEstante = pj === 'guadalupe'
    ? `<ellipse cx="307" cy="204" rx="80" ry="7" fill="#1e2a20" opacity=".16" filter="url(#blf${s})"/>`
    : `<ellipse cx="301" cy="114" rx="78" ry="6" fill="#2a2018" opacity=".14" filter="url(#blf${s})"/><ellipse cx="301" cy="194" rx="78" ry="6" fill="#2a2018" opacity=".14" filter="url(#blf${s})"/>`;
  // la luz va sobre la pared (antes del primer objeto), la penumbra y el suelo encima de todo
  const i = svg.indexOf('<path d="M0 22 H400"');
  svg = svg.slice(0, i) + luz + svg.slice(i);
  return defs + svg + sombraEstante + `<rect y="300" width="400" height="100" fill="url(#sue${s})"/><rect width="400" height="400" fill="url(#vig${s})"/>`;
}

export const PROPUESTAS = {
  A: (pj, s) => envolver(iluminar(pj === 'guadalupe' ? A_guadalupe(s) : A_gonzaga(s), pj, s)),
  B: (pj, s) => envolver(pj === 'guadalupe' ? B_guadalupe(s) : B_gonzaga(s)),
  C: (pj, s) => envolver(pj === 'guadalupe' ? A_guadalupe(s) : A_gonzaga(s), 'fondo--desenfoque'),
  D: (pj, s) => envolver(pj === 'guadalupe' ? D_guadalupe(s) : D_gonzaga(s))
};
