import Link from 'next/link';
import type { Servicio } from '@/content/servicios';
import { BotonWhatsApp } from '../Boton';

/** Qué mandar, el botón de WhatsApp del servicio y su página, si la tiene. */
export function Acciones({ s, tono, origen = 'servicio' }: { s: Servicio; tono?: 'tinta' | 'cartulina' | 'papel'; origen?: string }) {
  return (
    <div>
      <p className="font-semibold">{s.pedir}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <BotonWhatsApp mensaje={s.mensaje} origen={origen} servicio={s.slug} tono={tono}>
          {s.boton}
        </BotonWhatsApp>
        {s.pagina && (
          <Link href={`/servicios/${s.slug}`} className="enlace py-2 font-semibold" aria-label={`Ver cómo se contrata: ${s.nombre}`}>
            Ver cómo se contrata
          </Link>
        )}
      </div>
    </div>
  );
}
