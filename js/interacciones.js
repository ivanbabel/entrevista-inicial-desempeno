import { DECISIONES } from '../content/contenido.js';
import { anunciar } from './a11y.js';
import { abrirSobreVideo, colocarSobreVideo } from './sobre-video.js';

// Punto de decisión: <dialog> con fieldset/legend + radios nativos, feedback en aria-live="polite".
export function crearDecisiones(dlg, { alResponder }) {
  const form = dlg.querySelector('form');
  const cuerpo = dlg.querySelector('[data-dec-cuerpo]');
  const fb = dlg.querySelector('[data-dec-fb]');
  const comprobar = dlg.querySelector('[data-dec-comprobar]');
  const seguir = dlg.querySelector('[data-dec-seguir]');
  let actual = null, resolver = null, respondida = false;

  // Esc: sin responder no se cierra; ya respondida equivale a «Ver cómo sigue la conversación» (la escena continúa)
  dlg.addEventListener('cancel', e => { e.preventDefault(); if (respondida) seguir.click(); });

  const colocar = () => colocarSobreVideo(dlg);   // encima del vídeo, centrada (js/sobre-video.js)

  form.addEventListener('submit', e => {
    e.preventDefault();
    const sel = form.querySelector('input[name="opcion"]:checked');
    if (!sel) { fb.className = 'dec__fb dec__fb--no'; fb.innerHTML = '<strong>Elige una opción</strong>Selecciona una respuesta para continuar.'; return; }
    const d = DECISIONES[actual], acierto = sel.value === d.correcta;
    respondida = true;
    fb.className = 'dec__fb ' + (acierto ? 'dec__fb--ok' : 'dec__fb--no');
    fb.innerHTML = `<strong>${acierto ? '✓ Correcto' : '✗ No exactamente'}</strong>${d.feedback[sel.value]}`;
    form.querySelectorAll('input').forEach(i => { i.disabled = true; });
    comprobar.hidden = true; seguir.hidden = false; seguir.textContent = d.boton;
    seguir.setAttribute('aria-describedby', 'dec-fb');
    seguir.focus();
    dlg.classList.add('respondida');   // ya leída la cita, se oculta para que la respuesta quepa sin desplazar
    colocar();   // la retroalimentación cambia el alto: se vuelve a centrar
    alResponder(actual, sel.value, acierto);
  });

  seguir.addEventListener('click', () => { dlg.close(); if (resolver) resolver(); });

  return {
    // Muestra la decisión; la promesa se resuelve al pulsar «Ver cómo sigue…»
    mostrar(id, respuestaPrevia) {
      actual = id; const d = DECISIONES[id]; respondida = false;
      cuerpo.innerHTML = `
        <p class="dec__sobre">${d.sobre}</p>
        <blockquote class="dec__cita">${d.cita}</blockquote>
        <fieldset><legend>${d.pregunta}</legend>
          ${d.opciones.map(o => `<label class="opcion"><input type="radio" name="opcion" value="${o.id}"> <span>${o.texto}</span></label>`).join('')}
        </fieldset>`;
      fb.className = 'dec__fb'; fb.textContent = '';
      comprobar.hidden = false; seguir.hidden = true;
      dlg.classList.remove('respondida'); abrirSobreVideo(dlg);
      cuerpo.querySelector('input').focus();
      anunciar('Punto de decisión. La escena está en pausa.');
      return new Promise(r => { resolver = r; });
    }
  };
}
