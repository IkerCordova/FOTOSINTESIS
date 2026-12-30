'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { categorias, type Categoria, type Foto } from '@/content/fotos';
import { registrar } from '@/lib/analitica';
import { enlaceWhatsApp } from '@/lib/whatsapp';
import { Boton } from './Boton';
import { IconoCerrar, IconoFlecha, IconoWhatsApp } from './Iconos';

const CTA: Record<Categoria, { texto: string; mensaje: string }> = {
  xv: { texto: 'Quiero una así', mensaje: 'Hola, vi en su página una foto de XV años y quiero información para una sesión así. La fecha de la fiesta es: ' },
  parejas: { texto: 'Queremos una así', mensaje: 'Hola, vimos en su página una foto de pareja y queremos información para una sesión así. La quisiéramos para: ' },
};

/** Filas de aire bajo cada foto (sesentavos de columna). */
const SEPARACION = 3;

type ConTransicion = Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } };

/** Pasa la foto de la galería al visor como una sola imagen, donde el navegador lo permite. */
function transicion(cambio: () => void) {
  const doc = document as ConTransicion;
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return cambio();
  doc.startViewTransition(() => flushSync(cambio));
}

export function Trabajos({ fotos }: { fotos: Foto[] }) {
  const [filtro, setFiltro] = useState<Categoria | null>(null);
  const [abierta, setAbierta] = useState<number | null>(null);
  const [activa, setActiva] = useState<string | null>(null);
  const [completa, setCompleta] = useState(false);
  const visor = useRef<HTMLDialogElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const dedo = useRef<{ x: number; y: number } | null>(null);

  const lista = filtro ? fotos.filter((f) => f.categoria === filtro) : fotos;
  const presentes = (Object.keys(categorias) as Categoria[]).filter((c) => fotos.some((f) => f.categoria === c));
  const actual = abierta === null ? null : lista[abierta];

  const abrir = (i: number) => {
    registrar('foto_abrir', { foto: lista[i].id });
    flushSync(() => setActiva(lista[i].id));
    transicion(() => {
      setAbierta(i);
      visor.current?.showModal();
    });
  };

  const cerrar = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    transicion(() => {
      visor.current?.close();
      setAbierta(null);
    });
  }, []);

  const mover = useCallback(
    (paso: number) => {
      setAbierta((i) => {
        if (i === null) return i;
        const n = (i + paso + lista.length) % lista.length;
        setActiva(lista[n].id);
        return n;
      });
    },
    [lista],
  );

  useEffect(() => {
    if (abierta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') mover(1);
      if (e.key === 'ArrowLeft') mover(-1);
    };
    const cambio = () => setCompleta(!!document.fullscreenElement);
    addEventListener('keydown', tecla);
    document.addEventListener('fullscreenchange', cambio);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', tecla);
      document.removeEventListener('fullscreenchange', cambio);
      document.documentElement.style.overflow = '';
    };
  }, [abierta, mover]);

  const alternarPantalla = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    // El navegador no permite pantalla completa en <dialog>; se pide para su contenido.
    else caja.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <section id="trabajos" aria-labelledby="t-trabajos" className="margen pb-[clamp(5rem,11vw,11rem)]">
      <div className="mb-[clamp(2rem,4vw,4rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 id="t-trabajos" className="titular t-2">
          Estas las hicimos nosotros
        </h2>
        {presentes.length > 1 && (
          <div role="group" aria-label="Filtrar por tipo de sesión" className="flex flex-wrap gap-x-1">
            {[null, ...presentes].map((c) => (
              <button
                key={c ?? 'todas'}
                type="button"
                aria-pressed={filtro === c}
                onClick={() => transicion(() => setFiltro(c))}
                className="min-h-12 px-4 text-lg font-semibold underline-offset-[6px] hover:underline aria-pressed:bg-tinta aria-pressed:text-papel aria-pressed:no-underline"
              >
                {c ? categorias[c] : 'Todas'}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="galeria-caja">
      <ul className="galeria">
        {lista.map((f, i) => (
          <li
            key={f.id}
            className={f.ancho > f.alto ? 'ancha' : undefined}
            style={
              {
                '--filas': Math.ceil((60 * f.alto) / f.ancho) + SEPARACION,
                '--filas-ancha': Math.ceil((122 * f.alto) / f.ancho) + SEPARACION,
              } as React.CSSProperties
            }
          >
            <button type="button" onClick={() => abrir(i)} className="block w-full cursor-zoom-in" aria-label={`Ampliar foto: ${f.alt}`}>
              <Image
                src={f.src}
                alt=""
                width={f.ancho}
                height={f.alto}
                quality={88}
                sizes={f.ancho > f.alto ? '(min-width: 62rem) 62vw, 94vw' : '(min-width: 62rem) 31vw, (min-width: 40rem) 46vw, 94vw'}
                placeholder="blur"
                blurDataURL={f.borrosa}
                className="h-auto w-full"
                style={activa === f.id && abierta === null ? { viewTransitionName: 'foto-activa' } : undefined}
              />
            </button>
          </li>
        ))}
      </ul>
      </div>

      <dialog
        ref={visor}
        className="visor oscuro"
        aria-label="Foto ampliada"
        data-lenis-prevent
        onCancel={(e) => {
          e.preventDefault();
          cerrar();
        }}
        onPointerDown={(e) => (dedo.current = { x: e.clientX, y: e.clientY })}
        onPointerUp={(e) => {
          const d = dedo.current;
          dedo.current = null;
          if (!d || e.pointerType === 'mouse') return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) mover(dx < 0 ? 1 : -1);
          else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.4) cerrar();
        }}
      >
        {actual && (
          <div ref={caja} className="visor-caja">
            <div className="flex items-center justify-between gap-3 p-3 lg:px-6">
              <p className="text-base tabular-nums" aria-live="polite">
                <span className="sr-only">Foto </span>
                {abierta! + 1} de {lista.length}
              </p>
              <div className="flex gap-1">
                <button type="button" onClick={alternarPantalla} className="hidden min-h-12 px-4 font-semibold underline-offset-4 hover:underline sm:block">
                  {completa ? 'Salir de pantalla completa' : 'Pantalla completa'}
                </button>
                <button type="button" autoFocus onClick={cerrar} className="flex min-h-12 items-center gap-2 px-4 font-semibold underline-offset-4 hover:underline">
                  Cerrar <IconoCerrar className="size-5" />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 touch-pinch-zoom">
              <Image
                key={actual.id}
                src={actual.src}
                alt={actual.alt}
                fill
                quality={88}
                sizes={`min(100vw, calc(82vh * ${(actual.ancho / actual.alto).toFixed(3)}))`}
                placeholder="blur"
                blurDataURL={actual.borrosa}
                className="object-contain"
                style={{ viewTransitionName: 'foto-activa' }}
              />
              {lista.length > 1 && (
                <>
                  <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="absolute top-1/2 left-2 hidden size-14 -translate-y-1/2 place-items-center bg-papel text-tinta sm:grid lg:left-6">
                    <IconoFlecha izquierda />
                  </button>
                  <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className="absolute top-1/2 right-2 hidden size-14 -translate-y-1/2 place-items-center bg-papel text-tinta sm:grid lg:right-6">
                    <IconoFlecha />
                  </button>
                </>
              )}
            </div>
            <div className="flex items-center justify-between gap-4 p-3 lg:px-6 lg:py-4">
              <p className="font-semibold">{categorias[actual.categoria]}</p>
              <Boton
                href={enlaceWhatsApp(CTA[actual.categoria].mensaje)}
                target="_blank"
                rel="noopener"
                tono="cartulina"
                className="!min-h-12"
                data-evento="whatsapp_click"
                data-origen="visor"
                data-servicio={actual.categoria}
              >
                <IconoWhatsApp /> {CTA[actual.categoria].texto}
              </Boton>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
