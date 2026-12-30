import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { entregar, hayEntrega } from '@/lib/entrega';
import { redactar } from '@/lib/cotizacion';
import { errores, Solicitud } from '@/lib/solicitud';
import { enlaceWhatsApp } from '@/lib/whatsapp';

const VENTANA = 10 * 60_000;
const MAXIMO = 5;
const intentos = new Map<string, number[]>();

/** Freno básico por IP. En varias instancias conviene moverlo a Redis o al firewall del hosting. */
function excedido(ip: string) {
  const ahora = Date.now();
  const previos = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA);
  previos.push(ahora);
  intentos.set(ip, previos);
  if (intentos.size > 5000) intentos.delete(intentos.keys().next().value!);
  return previos.length > MAXIMO;
}

const CONTEXTO = ['pagina', 'referencia', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export async function POST(req: Request) {
  const esJson = req.headers.get('content-type')?.includes('application/json');
  let datos: Record<string, unknown>;
  try {
    datos = esJson ? await req.json() : Object.fromEntries(await req.formData());
    if (typeof datos !== 'object' || datos === null) throw new Error();
  } catch {
    return NextResponse.json({ codigo: 'formato' }, { status: 400 });
  }

  const r = Solicitud.safeParse(datos);

  // Sin JavaScript el formulario llega como POST normal y se responde con una página.
  if (!esJson) {
    if (!r.success) return new NextResponse(paginaDeError(Object.values(errores(r.error))), { status: 422, headers: HTML });
    if (!hayEntrega()) return NextResponse.redirect(enlaceWhatsApp(redactar(r.data)), 303);
  }

  if (!r.success) return NextResponse.json({ codigo: 'campos', errores: errores(r.error) }, { status: 422 });
  if (!hayEntrega()) return NextResponse.json({ codigo: 'sin_canal' }, { status: 503 });

  // Trampa para robots: campo oculto lleno. Se rechaza sin fingir que se recibió.
  if (typeof datos.sitio_web === 'string' && datos.sitio_web) return NextResponse.json({ codigo: 'rechazada' }, { status: 400 });
  if (excedido(req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'))
    return NextResponse.json({ codigo: 'limite' }, { status: 429 });

  const origen = (typeof datos.contexto === 'object' && datos.contexto ? datos.contexto : {}) as Record<string, unknown>;
  const contexto = Object.fromEntries(
    CONTEXTO.filter((k) => typeof origen[k] === 'string' && origen[k]).map((k) => [k, String(origen[k]).slice(0, 200)]),
  );

  const id = randomUUID();
  const recibida = await entregar({ ...r.data, id, recibido: new Date().toISOString(), contexto });
  if (!esJson)
    return recibida
      ? NextResponse.redirect(new URL('/#recibida', req.url), 303)
      : NextResponse.redirect(enlaceWhatsApp(redactar(r.data)), 303);
  return recibida ? NextResponse.json({ codigo: 'recibida', id }) : NextResponse.json({ codigo: 'entrega' }, { status: 502 });
}

const HTML = { 'Content-Type': 'text/html; charset=utf-8' };
const paginaDeError = (lista: (string | undefined)[]) =>
  `<!doctype html><html lang="es-MX"><meta name="viewport" content="width=device-width"><title>Revisa tu solicitud</title><body style="font:18px/1.5 system-ui;max-width:32rem;margin:15vh auto;padding:0 1.5rem"><h1>Falta un dato</h1><ul>${lista
    .map((e) => `<li>${e}</li>`)
    .join('')}</ul><p><a href="/#cotizar">Volver al formulario</a></p></body></html>`;
