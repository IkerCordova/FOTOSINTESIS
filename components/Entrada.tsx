'use client';

import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { hayGpu } from '@/lib/gpu';
import type { Relieve } from '@/lib/relieve';
import { Logo } from './Logo';

const CLAVE = 'fs-entrada';
/** Si el 3D no llegó en este tiempo, la entrada sigue con el logo plano. */
const ESPERA_3D = 1600;
/** Milisegundos por cuadro a partir de los cuales el equipo se considera lento. */
const LENTO = 50;

/**
 * Entrada del sitio: una lámpara revela el logo y el círculo se cierra como un obturador
 * hasta quedar en el lugar del logo del menú.
 * El script de app/layout.tsx decide antes de pintar si se muestra (data-entrada en <html>).
 */
export function Entrada() {
  const [activa, setActiva] = useState(true);
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const saltar = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.entrada !== 'si' || !caja.current) {
      setActiva(false);
      return;
    }
    const el = caja.current;
    const plano = el.querySelector<SVGElement>('.entrada-logo')!;
    const destello = el.querySelector<HTMLElement>('.entrada-destello')!;
    let relieve: Relieve | null = null;
    let terminado = false;
    let linea: gsap.core.Timeline | null = null;

    try {
      localStorage.setItem(CLAVE, String(Date.now()));
    } catch {}

    const terminar = () => {
      if (terminado) return;
      terminado = true;
      delete html.dataset.entrada;
      relieve?.destruir();
      relieve = null;
      setActiva(false);
    };

    const diametro = () => Math.min(innerWidth * 0.86, innerHeight * 0.74, 760);

    /** El círculo se cierra sobre el logo y viaja al menú. */
    const cierre = (tl: gsap.core.Timeline, en: number | string) => {
      const d = diametro();
      const destino = document.querySelector('[data-logo-menu]')?.getBoundingClientRect();
      const r = { v: Math.hypot(innerWidth, innerHeight) / 2 + 4 };
      const clip = () => (el.style.clipPath = `circle(${r.v}px at 50% 50%)`);
      tl.addLabel('cierre', en)
        .call(() => void (html.dataset.entrada = 'cierre'), [], 'cierre')
        .to(r, { v: d / 2, duration: 0.62, ease: 'power3.inOut', onUpdate: clip }, 'cierre');
      if (destino) {
        const k = destino.width / d;
        tl.to(
          el,
          {
            x: destino.left + destino.width / 2 - innerWidth / 2,
            y: destino.top + destino.height / 2 - innerHeight / 2,
            scale: k,
            duration: 0.72,
            ease: 'power4.inOut',
          },
          'cierre+=0.6',
        );
      } else tl.to(el, { autoAlpha: 0, duration: 0.3 }, 'cierre+=0.6');
    };

    const iniciar = (con3d: boolean) => {
      if (terminado) return;
      const d = diametro();
      gsap.set(plano, { width: d, height: d });
      linea = gsap.timeline({ onComplete: terminar });

      if (con3d && relieve) {
        const e = { camara: 0, lx: -1.25, ly: -0.1, brillo: 0 };
        relieve.medir(innerWidth, innerHeight, d);
        // Si los primeros cuadros salen lentos, el equipo no puede con el 3D: se pasa directo al cierre.
        let cuadros = 0;
        let desde = 0;
        const pintar = () => {
          relieve?.pintar({ camara: e.camara, lampara: [e.lx, e.ly], brillo: e.brillo });
          cuadros++;
          if (cuadros === 3) desde = performance.now();
          if (cuadros === 11 && performance.now() - desde > 8 * LENTO) saltar.current();
        };
        pintar();
        linea
          .to(lienzo.current, { opacity: 1, duration: 0.25, ease: 'none' }, 0)
          .to(e, { brillo: 1, duration: 1.75, ease: 'power1.inOut' }, 0.05)
          .to(e, { lx: -0.42, ly: 0.5, duration: 2.2, ease: 'power2.inOut' }, 0.05)
          .to(e, { camara: 1, duration: 2.1, ease: 'power3.inOut', onUpdate: pintar }, 0.1)
          .set(el, { backgroundColor: '#D0D344' }, 1.9)
          .to(plano, { opacity: 1, duration: 0.3, ease: 'none' }, 2.02)
          .to(lienzo.current, { opacity: 0, duration: 0.3, ease: 'none' }, 2.12);
        cierre(linea, 2.55);
      } else {
        linea
          .to(el, { backgroundColor: '#D0D344', duration: 0.7, ease: 'power2.out' }, 0)
          .to(plano, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.25);
        cierre(linea, 1.35);
      }
      // Un solo destello, corto y tenue, en el momento del disparo.
      linea.fromTo(destello, { opacity: 0 }, { opacity: 0.55, duration: 0.07, ease: 'none' }, 'cierre').to(destello, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 'cierre+=0.07');
    };

    saltar.current = () => {
      if (!linea) return terminar();
      const c = linea.labels.cierre;
      if (linea.time() < c) {
        gsap.set(el, { backgroundColor: '#D0D344' });
        linea.time(c, false);
        gsap.set(plano, { opacity: 1 });
        gsap.set(lienzo.current, { opacity: 0 });
      }
      linea.timeScale(1.5);
    };

    const porGesto = (ev: Event) => {
      if (ev instanceof KeyboardEvent && !['Escape', ' ', 'ArrowDown', 'PageDown', 'End'].includes(ev.key)) return;
      saltar.current();
    };
    const gestos = ['wheel', 'touchmove', 'keydown'] as const;
    gestos.forEach((g) => addEventListener(g, porGesto, { passive: true }));

    let resuelto = false;
    const una = (con3d: boolean) => {
      if (resuelto) return;
      resuelto = true;
      iniciar(con3d);
    };
    const reloj = setTimeout(() => una(false), ESPERA_3D);
    if (!hayGpu()) una(false);
    else import('@/lib/relieve')
      .then(({ crearRelieve }) => {
        if (resuelto || terminado || !lienzo.current) return;
        relieve = crearRelieve(lienzo.current);
        una(true);
      })
      .catch(() => una(false));

    return () => {
      clearTimeout(reloj);
      gestos.forEach((g) => removeEventListener(g, porGesto));
      linea?.kill();
      relieve?.destruir();
    };
  }, []);

  if (!activa) return null;
  return (
    <div ref={caja} className="entrada" role="presentation">
      <canvas ref={lienzo} className="entrada-lienzo" aria-hidden="true" />
      <Logo disco={false} className="entrada-logo" />
      <div className="entrada-destello" aria-hidden="true" />
      <button type="button" className="entrada-saltar" onClick={() => saltar.current()}>
        Omitir entrada
      </button>
    </div>
  );
}
