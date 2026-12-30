type Parametros = Record<string, string | number | undefined>;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...a: unknown[]) => void;
  }
}

/** Manda un evento a GA4. Si no hay medición configurada, no hace nada. */
export function registrar(evento: string, parametros: Parametros = {}) {
  window.gtag?.('event', evento, parametros);
}

const CLAVE = 'fs-origen';
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

/** Guarda de dónde llegó el visitante, para adjuntarlo a su solicitud. */
export function guardarOrigen() {
  try {
    if (sessionStorage.getItem(CLAVE)) return;
    const q = new URLSearchParams(location.search);
    const origen: Record<string, string> = {};
    for (const k of UTM) if (q.get(k)) origen[k] = q.get(k)!;
    if (document.referrer && new URL(document.referrer).host !== location.host) origen.referencia = document.referrer;
    sessionStorage.setItem(CLAVE, JSON.stringify(origen));
  } catch {}
}

export function leerOrigen(): Record<string, string> {
  try {
    return { ...JSON.parse(sessionStorage.getItem(CLAVE) || '{}'), pagina: location.pathname };
  } catch {
    return { pagina: location.pathname };
  }
}
