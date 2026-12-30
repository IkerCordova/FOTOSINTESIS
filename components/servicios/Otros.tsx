import { servicio } from '@/content/servicios';
import { Acciones } from './Acciones';

export function Otros() {
  return (
    <div className="margen py-[clamp(3rem,6vw,6rem)]">
      {(['eventos', 'diseno'] as const).map((slug) => {
        const s = servicio(slug)!;
        return (
          <section
            key={slug}
            id={slug}
            aria-labelledby={`t-${slug}`}
            className="grid gap-x-8 gap-y-5 border-tinta py-[clamp(2.5rem,5vw,5rem)] not-first:border-t-2 lg:grid-cols-12"
          >
            <h2 id={`t-${slug}`} className="titular t-2 lg:col-span-6">
              {s.nombre}
            </h2>
            <div className="lg:col-span-6">
              <p className="entradilla">{s.entrada}</p>
              <p className="mt-3 mb-6 max-w-[52ch]">
                {s.descripcion} {s.beneficio}
              </p>
              <Acciones s={s} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
