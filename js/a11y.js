let regionAnuncios = null;

export function iniciarA11y() { regionAnuncios = document.getElementById('anuncios'); }

// Anuncia mensajes cortos a lectores de pantalla (región role=status aria-live=polite)
export function anunciar(msg) {
  if (!regionAnuncios) return;
  regionAnuncios.textContent = '';
  setTimeout(() => { regionAnuncios.textContent = msg; }, 60);
}

// Mueve el foco al h1 de la nueva pantalla y anuncia el cambio
export function enfocarTitulo(h1, mensaje) {
  if (!h1) return;
  h1.setAttribute('tabindex', '-1');
  h1.focus({ preventScroll: false });
  if (mensaje) anunciar(mensaje);
}

export function abrirDialogo(dlg) { if (!dlg.open) dlg.showModal(); }
export function cerrarDialogo(dlg) { if (dlg.open) dlg.close(); }
export function enlazarCierre(dlg) {
  dlg.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', () => dlg.close()));
  // clic en el fondo (backdrop) cierra, salvo diálogos obligatorios
  dlg.addEventListener('click', e => { if (e.target === dlg && !dlg.hasAttribute('data-obligatorio')) dlg.close(); });
}
