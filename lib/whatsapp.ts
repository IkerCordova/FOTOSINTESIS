import { estudio } from '@/content/estudio';

export const MENSAJE_GENERAL =
  'Hola, estoy interesado en conocer más sobre sus servicios de fotografía. ¿Podrían proporcionarme información?';

export function enlaceWhatsApp(mensaje: string = MENSAJE_GENERAL) {
  return `https://wa.me/${estudio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
