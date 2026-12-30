'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { guardarOrigen, registrar } from '@/lib/analitica';

const CLAVE = 'fs-medicion';

/**
 * Medición con GA4. Carga solo si existe NEXT_PUBLIC_GA_ID y la persona acepta.
 * Los clics se registran con atributos: data-evento, data-origen y data-servicio.
 */
export function Analitica({ id }: { id?: string }) {
  const [permiso, setPermiso] = useState<string | null>('pendiente');

  useEffect(() => {
    guardarOrigen();
    try {
      setPermiso(localStorage.getItem(CLAVE));
    } catch {
      setPermiso('no');
    }
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLElement>('[data-evento]');
      if (a) registrar(a.dataset.evento!, { origen: a.dataset.origen, servicio: a.dataset.servicio });
    };
    document.addEventListener('click', clic);
    return () => document.removeEventListener('click', clic);
  }, []);

  if (!id) return null;
  const decidir = (v: 'si' | 'no') => {
    try {
      localStorage.setItem(CLAVE, v);
    } catch {}
    setPermiso(v);
  };

  return (
    <>
      {permiso === 'si' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${id}');`}
          </Script>
        </>
      )}
      {permiso === null && (
        <aside aria-label="Aviso de medición" className="fixed bottom-24 left-3 z-40 max-w-sm bg-tinta p-5 text-papel oscuro lg:bottom-5 lg:left-5">
          <p className="text-base leading-snug">
            ¿Nos dejas contar las visitas con Google Analytics? Nos sirve para saber qué fotos buscan.{' '}
            <Link href="/aviso-de-privacidad" className="enlace">
              Aviso de privacidad
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" className="boton boton-cartulina !min-h-11 !py-2" onClick={() => decidir('si')}>
              Sí, está bien
            </button>
            <button type="button" className="boton boton-papel !min-h-11 !py-2" onClick={() => decidir('no')}>
              No
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
