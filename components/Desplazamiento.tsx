'use client';

import { useEffect } from 'react';

/** Desplazamiento suave solo con ratón. En celular y con movimiento reducido manda el navegador. */
export function Desplazamiento() {
  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let lenis: { destroy(): void } | undefined;
    let vivo = true;
    const iniciar = async () => {
      if (!mq.matches || lenis) return;
      const { default: Lenis } = await import('lenis');
      if (vivo && mq.matches) lenis = new Lenis({ autoRaf: true, lerp: 0.14, anchors: true });
    };
    const cambio = () => {
      if (mq.matches) iniciar();
      else {
        lenis?.destroy();
        lenis = undefined;
      }
    };
    iniciar();
    mq.addEventListener('change', cambio);
    return () => {
      vivo = false;
      mq.removeEventListener('change', cambio);
      lenis?.destroy();
    };
  }, []);
  return null;
}
