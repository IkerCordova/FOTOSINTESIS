'use client';

import { getImageProps } from 'next/image';
import { useEffect, useRef } from 'react';
import { hayGpu } from '@/lib/gpu';
import type { Enfoque as Motor } from '@/lib/enfoque';
import { BotonWhatsApp } from './Boton';

const FONDO = 0.11;
const PAREJA = 0.576;
/** Con esta cantidad de cuadros seguidos de más de 120 ms, el equipo no puede con el efecto y se queda la foto original. */
const CUADROS_LENTOS = 8;
const suave = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const foto = getImageProps({
  src: '/enfoque/arcos.jpg',
  alt: 'Pareja abrazada al pie de una nave de piedra en ruinas; detrás, una fila de arcos abiertos al cielo',
  width: 2160,
  height: 2700,
  quality: 88,
  sizes: '(min-width: 62rem) 80vh, 100vw',
}).props;

/**
 * Trabajo destacado. Al bajar, el foco pasa de los arcos a la pareja, como al girar el anillo del lente.
 * Al terminar se retira el efecto y queda la fotografía original.
 */
export function Enfoque() {
  const seccion = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = seccion.current!;
    const cv = lienzo.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !hayGpu()) return;

    let motor: Motor | null = null;
    let vivo = true;
    let visible = false;
    let cuadro = 0;
    let p = 0;
    let ultimo = 0;
    let lentos = 0;
    const pasos = [...sec.querySelectorAll<HTMLElement>('[data-paso]')];
    sec.dataset.activo = '1';

    const avance = () => {
      const r = sec.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    };
    const retirar = () => {
      motor?.destruir();
      motor = null;
      cv.style.visibility = 'hidden';
    };
    const pintar = (ahora: number) => {
      cuadro = 0;
      if (motor && ultimo) {
        lentos = ahora - ultimo > 120 ? lentos + 1 : 0;
        if (lentos >= CUADROS_LENTOS) retirar();
      }
      const meta = avance();
      p += (meta - p) * 0.22;
      if (Math.abs(meta - p) < 0.0008) p = meta;
      const n = p < 0.36 ? 0 : p < 0.74 ? 1 : 2;
      pasos.forEach((el, i) => el.toggleAttribute('data-visible', i <= n));
      if (motor) {
        motor.pintar(FONDO + (PAREJA - FONDO) * suave(0.18, 0.52, p), 1 - suave(0.68, 0.86, p));
        cv.style.opacity = String(1 - suave(0.86, 0.9, p));
      }
      ultimo = visible && p !== meta ? ahora : 0;
      if (ultimo) pedir();
    };
    const pedir = () => {
      cuadro ||= requestAnimationFrame(pintar);
    };
    const medir = () => {
      const r = cv.getBoundingClientRect();
      if (!r.width) return;
      motor?.medir(r.width, r.height);
      pedir();
    };

    const preparar = async () => {
      const prof = new Image();
      prof.src = '/enfoque/profundidad.webp';
      img.current!.loading = 'eager';
      const [{ crearEnfoque }] = await Promise.all([import('@/lib/enfoque'), prof.decode(), img.current!.decode()]);
      if (!vivo) return;
      motor = crearEnfoque(cv, img.current!, prof);
      if (motor) {
        medir();
        cv.style.visibility = 'visible';
      }
    };

    let preparado = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !preparado) {
          preparado = true;
          preparar().catch(() => {});
        }
        if (visible) pedir();
      },
      { rootMargin: '60% 0px' },
    );
    io.observe(sec);
    const alMover = () => visible && pedir();
    addEventListener('scroll', alMover, { passive: true });
    addEventListener('resize', medir);
    cv.addEventListener('webglcontextlost', retirar);
    return () => {
      vivo = false;
      cancelAnimationFrame(cuadro);
      io.disconnect();
      removeEventListener('scroll', alMover);
      removeEventListener('resize', medir);
      motor?.destruir();
    };
  }, []);

  return (
    <section ref={seccion} className="enfoque" aria-labelledby="t-enfoque">
      <h2 id="t-enfoque" className="sr-only">
        Trabajo destacado: una pareja y sus arcos
      </h2>
      <div className="enfoque-marco flex flex-col overflow-hidden lg:flex-row-reverse">
        <div className="relative aspect-4/5 max-h-[46svh] shrink-0 max-lg:w-full max-lg:overflow-hidden lg:h-svh lg:max-h-none">
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img ref={img} {...foto} className="absolute inset-0 size-full object-cover max-lg:h-auto max-lg:aspect-4/5 max-lg:object-bottom max-lg:-top-[26vw]" />
          <canvas
            ref={lienzo}
            aria-hidden="true"
            className="invisible absolute inset-0 size-full max-lg:h-auto max-lg:aspect-4/5 max-lg:-top-[26vw]"
          />
        </div>
        <div className="margen flex grow flex-col gap-[clamp(0.75rem,2.4vw,2.5rem)] py-7 lg:justify-center lg:pr-8">
          <p data-paso data-visible className="titular t-2">
            Primero, el lugar.
          </p>
          <p data-paso className="titular t-2">
            Después, ustedes.
          </p>
          <div data-paso>
            <p className="titular t-2">No se muevan.</p>
            <p className="mt-4 max-w-[44ch] text-base leading-snug">
              El cambio de foco es un efecto de esta página. Al final queda la foto original, tal como la publicó el estudio.
            </p>
            <BotonWhatsApp
              origen="destacado"
              servicio="parejas"
              className="mt-4"
              mensaje="Hola, vimos la foto de los arcos en su página y queremos información para una sesión de pareja. La quisiéramos para: "
            >
              Queremos una así
            </BotonWhatsApp>
          </div>
        </div>
      </div>
    </section>
  );
}
