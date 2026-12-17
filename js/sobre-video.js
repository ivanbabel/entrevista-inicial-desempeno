// Coloca un <dialog> modal encima del vídeo (la escena del reproductor), centrado y ajustado a su tamaño.
// Si no hay reproductor visible o es muy estrecho (móvil), el diálogo usa su posición normal (centrado en pantalla).
const abiertos = new Set();

export function colocarSobreVideo(dlg) {
  const esc = document.querySelector('#pantalla-player:not([hidden]) .pantalla');
  const r = esc && esc.getBoundingClientRect();
  if (!r || r.width < 560) { dlg.classList.remove('dlg--sobre'); dlg.style.cssText = ''; return; }
  dlg.classList.add('dlg--sobre');
  // Centrado sobre el vídeo, pero puede crecer hasta el alto de la ventana: solo se desplaza si de verdad no cabe
  const base = dlg.id === 'dlg-ajustes' ? 720 : (dlg.classList.contains('dlg-dec') || dlg.id === 'dlg-transcripcion') ? 640 : 560;
  const vw = window.innerWidth, vh = window.innerHeight;
  const ancho = Math.min(base, vw - 32), maxAlto = vh - 24;
  const left = Math.min(Math.max(16, r.left + (r.width - ancho) / 2), vw - ancho - 16);
  Object.assign(dlg.style, { left: `${left}px`, width: `${ancho}px`, maxHeight: `${maxAlto}px` });
  const alto = Math.min(dlg.offsetHeight, maxAlto);
  dlg.style.top = `${Math.min(Math.max(12, r.top + (r.height - alto) / 2), vh - alto - 12)}px`;
}

// Abre el diálogo encima del vídeo y lo mantiene colocado mientras esté abierto
export function abrirSobreVideo(dlg) {
  dlg.showModal(); colocarSobreVideo(dlg); abiertos.add(dlg);
  dlg.addEventListener('close', () => abiertos.delete(dlg), { once: true });
}

const recolocar = () => abiertos.forEach(d => d.open && colocarSobreVideo(d));
window.addEventListener('resize', recolocar);
window.addEventListener('scroll', recolocar, { passive: true });
