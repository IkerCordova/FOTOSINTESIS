import { servicio } from '@/content/servicios';
import { Foto } from '../Foto';
import { Acciones } from './Acciones';

/** Trabajo real publicado por el estudio. Van lado a lado, sin encimar: la restauración recompuso la escena. */
export function AntesDespues({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-[5fr_7fr] items-end gap-[clamp(0.6rem,1.2vw,1.25rem)] ${className}`}>
      <figure>
        <Foto id="restauracion-antes" sizes="(min-width: 62rem) 24vw, 40vw" />
        <figcaption className="mt-3 font-semibold">Así llegó</figcaption>
      </figure>
      <figure>
        <Foto id="restauracion-despues" sizes="(min-width: 62rem) 34vw, 55vw" />
        <figcaption className="mt-3 font-semibold">Así quedó</figcaption>
      </figure>
    </div>
  );
}

export function Restauracion() {
  const s = servicio('restauracion')!;
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`} className="oscuro margen aire bg-magenta text-papel">
      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-end">
        <h2 id={`t-${s.slug}`} className="titular t-1 lg:col-span-12 lg:text-[clamp(6rem,14.500vw,17rem)]">
          Restauración
        </h2>
        <div className="max-lg:order-last lg:col-span-4 lg:pb-10">
          <p className="entradilla max-w-[18ch]">{s.entrada}</p>
          <p className="mt-4 max-w-[42ch]">{s.descripcion}</p>
          <p className="mt-4 mb-8 max-w-[42ch]">{s.beneficio}</p>
          <Acciones s={s} tono="cartulina" />
        </div>
        <AntesDespues className="lg:col-span-7 lg:col-start-6" />
      </div>
    </section>
  );
}
