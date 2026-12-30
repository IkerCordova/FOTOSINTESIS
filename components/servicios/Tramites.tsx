import { servicio } from '@/content/servicios';
import { Acciones } from './Acciones';
import { Medidas } from './Medidas';

export function Tramites() {
  const s = servicio('tramites')!;
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`} className="margen aire">
      <div className="mb-[clamp(2.5rem,5vw,5rem)] grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 id={`t-${s.slug}`} className="titular t-1 lg:col-span-7">
          Fotos para trámites
        </h2>
        <div className="lg:col-span-5">
          <p className="entradilla max-w-[20ch]">{s.entrada}</p>
          <p className="mt-4 max-w-[44ch]">{s.descripcion}</p>
          <p className="mt-4 mb-6 max-w-[44ch]">{s.beneficio}</p>
          <Acciones s={s} />
        </div>
      </div>
      <Medidas />
    </section>
  );
}
