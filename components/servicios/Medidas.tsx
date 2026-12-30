'use client';

import { useState } from 'react';
import { formatos } from '@/content/servicios';
import { registrar } from '@/lib/analitica';
import { BotonWhatsApp } from '../Boton';
import { Silueta } from './Silueta';

const n = (v: number) => String(v);

/** Selector de medidas: el papel cambia de tamaño a escala, con regla en centímetros. */
export function Medidas() {
  const [id, setId] = useState('pasaporte');
  const f = formatos.find((x) => x.id === id)!;
  const medida = `${n(f.ancho)} × ${n(f.alto)} cm`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <fieldset className="min-w-0 lg:col-span-6 lg:pr-10">
        <legend className="mb-3 text-lg font-semibold">Elige lo que te pidieron</legend>
        {formatos.map((x) => (
          <label
            key={x.id}
            className="group relative flex flex-wrap cursor-pointer items-baseline justify-between gap-x-4 gap-y-1 border-t-2 border-tinta py-2.5 pr-1 has-checked:bg-tinta has-checked:px-4 has-checked:text-papel has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-tinta"
          >
            <input
              type="radio"
              name="formato"
              value={x.id}
              checked={x.id === id}
              onChange={() => {
                setId(x.id);
                registrar('formato_elegir', { formato: x.id });
              }}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            <span className="titular min-w-0 text-[clamp(1.75rem,2.7vw,2.75rem)] !leading-none">{x.nombre}</span>
            <span className="shrink-0 text-base tabular-nums">{x.variable ? 'Varía' : `${x.ancho} × ${x.alto} cm`}</span>
          </label>
        ))}
      </fieldset>

      <div className="oscuro relative flex flex-col justify-between gap-8 bg-pizarra p-6 text-papel max-lg:mt-6 lg:col-span-6 lg:p-10">
        <div className="grid min-h-[calc(9*var(--u)+3rem)] place-items-center [--u:clamp(1.9rem,2.9vw,2.9rem)]" aria-hidden="true">
          <div className="relative">
            <span
              className="regla medida-marco absolute bottom-full left-0 mb-2 h-3 border-l-0 [--color-tinta:#fff] [--dir:90deg]"
              style={{ width: `calc(${f.ancho} * var(--u) + 1.5px)` }}
            />
            <span
              className="regla medida-marco absolute top-0 right-full mr-2 w-3 [--color-tinta:#fff] [--dir:180deg]"
              style={{ height: `calc(${f.alto} * var(--u) + 1.5px)` }}
            />
            <span
              className="medida-marco relative block bg-papel"
              style={{ width: `calc(${f.ancho} * var(--u))`, height: `calc(${f.alto} * var(--u))`, borderRadius: f.ovalo ? '50%' : 0 }}
            >
              <span className="absolute inset-[3.5%] overflow-hidden" style={{ borderRadius: f.ovalo ? '50%' : 0 }}>
                <Silueta />
              </span>
            </span>
          </div>
        </div>
        <div>
          <p className="titular t-3" aria-live="polite">
            {f.variable ? f.nombre : `${medida}${f.ovalo ? ', en óvalo' : ''}`}
          </p>
          <p className="mt-3 max-w-[46ch] text-base">
            {f.variable
              ? 'La medida cambia según la oficina. Mándanos el requisito que te dieron y lo revisamos.'
              : `${f.uso}. ${f.nota ? `${f.nota} ` : ''}Es la medida usual en México. Si tu institución pide otra, fondo de color o blanco y negro, mándanos el requisito.`}
          </p>
          <BotonWhatsApp
            tono="cartulina"
            origen="medidas"
            servicio="tramites"
            className="mt-6"
            mensaje={`Hola, necesito fotos tamaño ${f.nombre.toLowerCase()}${f.variable ? '' : ` (${medida}${f.ovalo ? ', óvalo' : ''})`}. Las quiero para: `}
          >
            Pedir fotos tamaño {f.nombre.toLowerCase()}
          </BotonWhatsApp>
        </div>
      </div>
    </div>
  );
}
