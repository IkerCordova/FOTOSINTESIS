import 'server-only';
import { createHmac } from 'node:crypto';
import { nombreServicio, redactar } from './cotizacion';
import type { Solicitud } from './solicitud';

export type Contexto = Record<string, string>;
export type Prospecto = Solicitud & { id: string; recibido: string; contexto: Contexto };

const env = (k: string) => process.env[k]?.trim() || '';

export const hayCorreo = () => Boolean(env('RESEND_API_KEY') && env('CORREO_DESTINO') && env('CORREO_REMITENTE'));
export const hayCrm = () => Boolean(env('CRM_WEBHOOK_URL'));
/** Sin canales, el sitio no recibe solicitudes: el formulario las manda por WhatsApp. */
export const hayEntrega = () => hayCorreo() || hayCrm();

async function porCorreo(p: Prospecto) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env('RESEND_API_KEY')}`, 'Content-Type': 'application/json', 'Idempotency-Key': p.id },
    body: JSON.stringify({
      from: env('CORREO_REMITENTE'),
      to: env('CORREO_DESTINO').split(',').map((c) => c.trim()),
      reply_to: p.correo,
      subject: `Cotización: ${nombreServicio(p.servicio)}, ${p.nombre}`,
      text: `${redactar(p)}\n\nResponder por WhatsApp: https://wa.me/52${p.telefono}\n\n${Object.entries(p.contexto)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n')}\nFolio: ${p.id}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`Resend respondió ${r.status}`);
}

async function porCrm(p: Prospecto) {
  const cuerpo = JSON.stringify({ evento: 'cotizacion', ...p, servicioNombre: nombreServicio(p.servicio) });
  const secreto = env('CRM_WEBHOOK_SECRETO');
  const r = await fetch(env('CRM_WEBHOOK_URL'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secreto && { 'x-fotosintesis-firma': createHmac('sha256', secreto).update(cuerpo).digest('hex') }),
    },
    body: cuerpo,
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`El CRM respondió ${r.status}`);
}

/** Entrega por todos los canales. Cuenta como recibida si al menos uno la aceptó. */
export async function entregar(p: Prospecto) {
  const canales = [hayCorreo() && porCorreo(p), hayCrm() && porCrm(p)].filter(Boolean) as Promise<void>[];
  const resultados = await Promise.allSettled(canales);
  for (const r of resultados) if (r.status === 'rejected') console.error(`[cotizacion ${p.id}]`, String(r.reason));
  return resultados.some((r) => r.status === 'fulfilled');
}
