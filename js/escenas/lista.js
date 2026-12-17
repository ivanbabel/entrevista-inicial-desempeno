// Lista de comprobación interactiva (checkbox nativos). Al marcar, se muestra y anuncia «para qué sirve». No puntúa.
import { anunciar } from '../a11y.js';

export const lista = {
  montar(escenario, seg) {
    const L = seg.lista;
    const cont = document.createElement('div'); cont.className = 'lista';
    cont.innerHTML = `<fieldset><legend>${L.titulo}</legend>
      <ul>${L.items.map((it, i) => `<li><label class="opcion"><input type="checkbox" data-i="${i}" aria-describedby="lst-d${i}"> <span>${it.req}</span></label>
        <p class="lista__para" id="lst-d${i}" hidden><strong>¿Para qué sirve?</strong> ${it.para}</p></li>`).join('')}</ul>
      <p class="lista__cont" id="lst-cont" aria-live="polite">0 de ${L.items.length} comprobados</p></fieldset>`;
    escenario.appendChild(cont);
    cont.addEventListener('change', e => {
      const c = e.target.closest('input'); if (!c) return;
      const p = cont.querySelector('#lst-d' + c.dataset.i); p.hidden = !c.checked;
      const n = cont.querySelectorAll('input:checked').length;
      cont.querySelector('#lst-cont').textContent = `${n} de ${L.items.length} comprobados`;
      if (c.checked) anunciar(p.textContent);
    });
  },
  desmontar() {},
  inicial() { return {}; }, reducir(e) { return e; }, pintar() {}
};
