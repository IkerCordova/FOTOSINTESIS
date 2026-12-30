'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { estudio } from '@/content/estudio';
import { BotonWhatsApp } from './Boton';
import { IconoCerrar, IconoTelefono } from './Iconos';
import { Logo } from './Logo';

const enlaces = [
  ['Trabajos', '/#trabajos'],
  ['Servicios', '/#servicios'],
  ['Estudio', '/#estudio'],
  ['Opiniones', '/#opiniones'],
  ['Contacto', '/#contacto'],
] as const;

/** Solo queda fijo lo que trae su propio fondo: el disco del logo y la barra de papel. */
export function Cabecera() {
  const menu = useRef<HTMLDialogElement>(null);
  const cerrar = () => menu.current?.close();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-3 lg:px-[clamp(1.125rem,4vw,4rem)] lg:py-5">
      <Link href="/" className="cabecera-logo pointer-events-auto rounded-full" data-logo-menu aria-label="Fotosíntesis, ir al inicio">
        <Logo className="block h-auto w-full" />
      </Link>

      <nav aria-label="Principal" className="pointer-events-auto hidden items-stretch bg-papel lg:flex">
        <ul className="flex items-center px-3 text-[1.0625rem] font-semibold" style={{ fontStretch: '88%' }}>
          {enlaces.map(([t, h]) => (
            <li key={h}>
              <Link href={h} className="block px-3 py-4 decoration-cartulina decoration-[3px] underline-offset-[6px] hover:underline">
                {t}
              </Link>
            </li>
          ))}
        </ul>
        <BotonWhatsApp origen="menu" className="!min-h-0">
          WhatsApp
        </BotonWhatsApp>
      </nav>

      <button
        type="button"
        className="pointer-events-auto min-h-12 bg-tinta px-5 text-[1.0625rem] font-bold text-papel lg:hidden"
        onClick={() => menu.current?.showModal()}
      >
        Menú
      </button>

      <dialog
        ref={menu}
        aria-label="Menú"
        className="pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none bg-cartulina p-3 open:flex open:flex-col"
        data-lenis-prevent
      >
        <div className="flex justify-end">
          <button type="button" onClick={cerrar} className="flex min-h-12 items-center gap-2 bg-papel px-4 font-bold">
            Cerrar <IconoCerrar className="size-5" />
          </button>
        </div>
        <ul className="mt-6 grow px-2">
          {enlaces.map(([t, h]) => (
            <li key={h}>
              <Link href={h} onClick={cerrar} className="titular block py-1.5 text-[clamp(3rem,16vw,5rem)]">
                {t}
              </Link>
            </li>
          ))}
        </ul>
        <div className="grid gap-3">
          <BotonWhatsApp origen="menu_movil" />
          <a href={`tel:${estudio.telefono.enlace}`} data-evento="tel_click" data-origen="menu_movil" className="boton boton-papel">
            <IconoTelefono /> {estudio.telefono.visible}
          </a>
        </div>
      </dialog>
    </header>
  );
}
