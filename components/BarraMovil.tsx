'use client';

import { useEffect, useState } from 'react';
import { estudio } from '@/content/estudio';
import { BotonWhatsApp } from './Boton';
import { IconoTelefono } from './Iconos';

/** Contacto siempre a la mano en celular. Se esconde donde la sección ya trae sus botones. */
export function BarraMovil() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const zonas = [...document.querySelectorAll('.portada, .enfoque, #contacto, footer')];
    const dentro = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) dentro.add(e.target); else dentro.delete(e.target);
        setVisible(dentro.size === 0);
      },
      { rootMargin: '0px 0px -35% 0px' },
    );
    zonas.forEach((z) => io.observe(z));
    if (!zonas.length) setVisible(true);
    return () => io.disconnect();
  }, []);

  return (
    <aside
      aria-label="Contacto rápido"
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex flex-wrap gap-2 bg-papel px-3 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-salida lg:hidden ${visible ? '' : 'translate-y-full'}`}
    >
      <BotonWhatsApp origen="barra_movil" tono="cartulina" className="!min-h-13 grow-[3]">
        WhatsApp
      </BotonWhatsApp>
      <a href={`tel:${estudio.telefono.enlace}`} data-evento="tel_click" data-origen="barra_movil" className="boton boton-tinta !min-h-13 grow">
        <IconoTelefono /> Llamar
      </a>
    </aside>
  );
}
