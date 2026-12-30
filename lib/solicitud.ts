import { z } from 'zod';
import { servicios } from '@/content/servicios';
import { NO_SE, tiposDeProyecto } from './cotizacion';

const vacio = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v);

/** Mismas reglas en el navegador y en el servidor. */
export const Solicitud = z.object({
  servicio: z.string('Elige un servicio.').refine((s) => s === NO_SE || servicios.some((x) => x.slug === s), 'Elige un servicio.'),
  fecha: z.preprocess(vacio, z.string().trim().max(60, 'Escríbela más corta.').optional()),
  tipo: z.preprocess(vacio, z.enum(tiposDeProyecto, 'Elige una opción de la lista.').optional()),
  descripcion: z.preprocess(vacio, z.string().trim().max(1200, 'Máximo 1,200 caracteres.').optional()),
  nombre: z
    .string('Escribe tu nombre.')
    .trim()
    .min(2, 'Escribe tu nombre.')
    .max(80, 'Escríbelo más corto, por favor.'),
  telefono: z
    .string('Escribe tu teléfono.')
    .transform((t) => t.replace(/\D/g, '').replace(/^(52|521)(?=\d{10}$)/, ''))
    .refine((t) => t.length === 10, 'Escribe los 10 dígitos, con lada. Por ejemplo: 311 123 4567.'),
  correo: z.preprocess(vacio, z.email('Revisa el correo. Debe verse como nombre@correo.com.').max(120).optional()),
});

export type Solicitud = z.infer<typeof Solicitud>;
export type Errores = Partial<Record<keyof Solicitud, string>>;

export function errores(e: z.ZodError): Errores {
  const salida: Errores = {};
  for (const i of e.issues) {
    const campo = i.path[0] as keyof Solicitud;
    salida[campo] ??= i.message;
  }
  return salida;
}
