'use client';

import { useEffect, useRef, useState } from 'react';
import { hayGpu } from '@/lib/gpu';
import type { Relieve } from '@/lib/relieve';
import { Logo } from './Logo';

const INICIO: [number, number] = [-0.62, 0.5];

/** El logo en relieve. El visitante mueve la luz con el ratón, el dedo o el control de abajo. */
export function Lampara() {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const meta = useRef<[number, number]>([...INICIO]);
  const pedir = useRef<() => void>(() => {});
  const [listo, setListo] = useState(false);
  const [valor, setValor] = useState(Math.round((INICIO[0] + 1) * 50));

  useEffect(() => {
    const el = caja.current!;
    const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let relieve: Relieve | null = null;
    let vivo = true;
    let visible = false;
    let cuadro = 0;
    const luz: [number, number] = [...INICIO];

    const pintar = () => {
      cuadro = 0;
      if (!relieve || !visible) return;
      const paso = reducido ? 1 : 0.14;
      luz[0] += (meta.current[0] - luz[0]) * paso;
      luz[1] += (meta.current[1] - luz[1]) * paso;
      relieve.pintar({ camara: 0.93, lampara: luz, brillo: 1 });
      if (Math.abs(meta.current[0] - luz[0]) + Math.abs(meta.current[1] - luz[1]) > 0.002) pedir.current();
    };
    pedir.current = () => {
      cuadro ||= requestAnimationFrame(pintar);
    };
    const medir = () => {
      const r = el.getBoundingClientRect();
      relieve?.medir(r.width, r.height, Math.min(r.height * 1.12, r.width * 1.02));
      pedir.current();
    };

    let cargado = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) pedir.current();
        if (!visible || cargado) return;
        cargado = true;
        if (!hayGpu()) return;
        import('@/lib/relieve')
          .then(({ crearRelieve }) => {
            if (!vivo || !lienzo.current) return;
            relieve = crearRelieve(lienzo.current);
            medir();
            setListo(true);
          })
          .catch(() => {});
      },
      { rootMargin: '25% 0px' },
    );
    io.observe(el);

    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = 1 - ((e.clientY - r.top) / r.height) * 2;
      meta.current = [x, y * 0.85];
      setValor(Math.round((x + 1) * 50));
      pedir.current();
    };
    el.addEventListener('pointermove', mover);
    addEventListener('resize', medir);
    return () => {
      vivo = false;
      cancelAnimationFrame(cuadro);
      io.disconnect();
      el.removeEventListener('pointermove', mover);
      removeEventListener('resize', medir);
      relieve?.destruir();
    };
  }, []);

  return (
    <div className="bg-cartulina">
      <div ref={caja} className="relative h-[min(86svh,62rem)] touch-pan-y overflow-hidden max-lg:h-[70svh]">
        <Logo
          disco={false}
          titulo="Logotipo de Fotosíntesis"
          className={`absolute top-1/2 left-1/2 h-[112%] max-w-[102%] -translate-1/2 transition-opacity duration-500 ${listo ? 'opacity-0' : ''}`}
        />
        <canvas ref={lienzo} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-500 ${listo ? '' : 'opacity-0'}`} />
      </div>
      {listo && (
        <div className="oscuro margen bg-pizarra pt-6 text-papel">
          <label className="flex max-w-md items-center gap-5 text-lg font-semibold">
            <span className="shrink-0">Mueve la luz</span>
            <input
              type="range"
              min={0}
              max={100}
              value={valor}
              className="lampara"
              onChange={(e) => {
                const v = Number(e.target.value);
                setValor(v);
                meta.current = [v / 50 - 1, 0.5];
                pedir.current();
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}
