import { servicios } from '@/content/servicios';
import type { Solicitud } from './solicitud';

export const tiposDeProyecto = ['Personal', 'Familiar', 'Escolar', 'Empresa o institución'] as const;
export const NO_SE = 'otro';

export const nombreServicio = (slug: string) => servicios.find((s) => s.slug === slug)?.nombre ?? 'Todavía no sé';

/** Texto del mensaje que recibe el estudio, igual en WhatsApp y en correo. */
export function redactar(s: Solicitud) {
  return [
    `Hola, soy ${s.nombre} y quiero una cotización.`,
    '',
    `Servicio: ${nombreServicio(s.servicio)}`,
    s.fecha && `Fecha aproximada: ${s.fecha}`,
    s.tipo && `Tipo de proyecto: ${s.tipo}`,
    s.descripcion && `Lo que necesito: ${s.descripcion}`,
    '',
    `Mi teléfono: ${s.telefono}`,
    s.correo && `Mi correo: ${s.correo}`,
  ]
    .filter((l) => l !== undefined)
    .join('\n');
}
