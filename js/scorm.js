// Capa SCORM: único punto de contacto con window.Scorm (vendor/scorm.global.js, sin CDN).
// SCORM 1.2 (versión de las exportaciones Rise): suspend_data <= 4096 caracteres, interacciones de solo escritura.
const LIMITE = 4000;
let session = null, api = null, inicio = Date.now(), esMock = true, memoria = null;
const CLAVE_DEV = 'iaap-entrevista-dev';   // solo para pruebas en modo mock (el mock no persiste entre cargas)

const ok = r => !!(r && r.ok);

export const lms = {
  get esMock() { return esMock; },
  iniciar() {
    try {
      const S = window.Scorm;
      // ¿Hay LMS? Sin él, sesión 1.2 simulada (la detección 'auto' crearía un mock 2004 con apiFound=true)
      const det = S.detectScormApi ? S.detectScormApi() : null;
      const hayLms = !!(det && det.api);
      session = S.createScormSession(hayLms ? 'auto' : '1.2', { noLmsBehavior: 'mock' });
      session.initialize();
      api = session.api || null;
      esMock = !hayLms;
      // Moodle convierte «not attempted» en «completed» al cerrar: se marca «incomplete» en cuanto se entra
      if (api && !esMock) {
        const st = api.getCompletionStatus();
        if (!ok(st) || !st.value || st.value === 'not attempted') { api.setIncomplete(); session.commit(); }
      }
      S.autoTerminate(session);
      S.autoCommit(session, 30000);
    } catch (e) { console.warn('[SCORM] no disponible; se continúa sin LMS', e); }
    return this.leer();
  },
  leer() {
    let datos = null, loc = '';
    if (api) {
      const sd = api.getSuspendData(); if (ok(sd) && sd.value) { try { datos = JSON.parse(sd.value); } catch { /* corrupto */ } }
      const l = api.getLocation(); if (ok(l)) loc = l.value;
    }
    if (!datos && esMock) { try { datos = JSON.parse(localStorage.getItem(CLAVE_DEV) || 'null'); } catch { /* sin storage */ } }
    return datos && datos.v === 1 ? { ...datos, loc: loc || datos.loc } : null;
  },
  guardar(estado, completo) {
    const s = JSON.stringify(estado);
    if (s.length > LIMITE) console.warn('[SCORM] suspend_data demasiado largo', s.length);
    if (api) {
      api.setSuspendData(s.slice(0, LIMITE));
      if (estado.loc) api.setLocation(estado.loc);
      api.setSessionTime(Date.now() - inicio);
      api.setExit(completo ? '' : 'suspend');
    }
    if (esMock) { try { localStorage.setItem(CLAVE_DEV, s); } catch { /* sin storage */ } }
  },
  completar() { if (api) { const r = api.setComplete(); if (!ok(r)) console.warn('[SCORM] setComplete', r); } },
  // Las interacciones se escriben en el siguiente índice libre (SCORM 1.2 no admite huecos)
  interaccion(rec, propio = 0) {   // propio: contador guardado en suspend_data (por si el LMS no informa _count)
    if (!api) return;
    const n = api.getInteractionCount(), indice = Math.max(ok(n) ? n.value : 0, propio);
    const r = api.recordInteraction(indice, rec); if (!ok(r)) console.warn('[SCORM] interacción', r);
  },
  confirmar() { if (session) session.commit(); },
  reiniciarDev() { try { localStorage.removeItem(CLAVE_DEV); } catch { /* */ } }
};
