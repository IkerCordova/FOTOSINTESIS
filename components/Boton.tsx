import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { enlaceWhatsApp } from '@/lib/whatsapp';
import { IconoWhatsApp } from './Iconos';

type Tono = 'tinta' | 'cartulina' | 'papel';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { tono?: Tono; children: ReactNode };

/** Botón con la forma irregular de los bloques del logo. */
export function Boton({ tono = 'tinta', className = '', children, ...a }: Props) {
  return (
    <a className={`boton boton-${tono} ${className}`} {...a}>
      {children}
    </a>
  );
}

/** Abre WhatsApp con el mensaje ya escrito. `origen` identifica el botón en la medición. */
export function BotonWhatsApp({
  mensaje,
  origen,
  servicio,
  tono,
  className,
  children = 'Escribir por WhatsApp',
}: {
  mensaje?: string;
  origen: string;
  servicio?: string;
  tono?: Tono;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Boton
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener"
      tono={tono}
      className={className}
      data-evento="whatsapp_click"
      data-origen={origen}
      data-servicio={servicio}
    >
      <IconoWhatsApp />
      <span>{children}</span>
    </Boton>
  );
}
