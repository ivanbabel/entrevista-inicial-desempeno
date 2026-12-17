// Lista de comprobación interactiva (checkbox nativos). Al marcar, se muestra y anuncia «para qué sirve». No puntúa.
// Solo queda abierta la explicación del último requisito marcado, para que la lista no crezca ni obligue a desplazar.
import { anunciar } from '../a11y.js';

export const lista = {
  montar(escenario, seg) {
    const L = seg.lista;
    const cont = document.createElement('div'); cont.className = 'lista';
    cont.innerHTML = `<fieldset aria-describedby="lst-instr"><legend>${L.titulo}</legend>
      <p class="lista__instr" id="lst-instr">${L.instruccion}</p>
      <ul>${L.items.map((it, i) => `<li><label class="opcion"><input type="checkbox" data-i="${i}" aria-describedby="lst-d${i}"> <span>${it.req}</span></label>
        <p class="lista__para" id="lst-d${i}" hidden><strong>¿Para qué sirve?</strong> ${it.para}</p></li>`).join('')}</ul>
      <p class="lista__cont" id="lst-cont" aria-live="polite">0 de ${L.items.length} comprobados</p></fieldset>`;
    escenario.appendChild(cont);
    cont.addEventListener('change', e => {
      const c = e.target.closest('input'); if (!c) return;
      const p = cont.querySelector('#lst-d' + c.dataset.i);
      cont.querySelectorAll('.lista__para').forEach(x => { x.hidden = true; });
      p.hidden = !c.checked;
      const n = cont.querySelectorAll('input:checked').length;
      const todos = n === L.items.length, cnt = cont.querySelector('#lst-cont');
      cnt.textContent = todos ? `${n} de ${L.items.length} comprobados. ${L.listo}` : `${n} de ${L.items.length} comprobados`;
      cnt.classList.toggle('lista__cont--ok', todos);
      if (c.checked) anunciar(p.textContent + (todos ? ' ' + L.listo : ''));
      // app.js espera este aviso para dejar continuar cuando el capítulo ya ha terminado de sonar
      escenario.dispatchEvent(new CustomEvent('lista-progreso', { bubbles: true, detail: { n, total: L.items.length } }));
    });
  },
  desmontar() {},
  inicial() { return {}; }, reducir(e) { return e; }, pintar() {}
};
