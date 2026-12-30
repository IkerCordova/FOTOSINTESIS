import { paqueteGraduacion, servicio } from '@/content/servicios';
import { Acciones } from './Acciones';
import { Copia } from './Silueta';

export function PaqueteAEscala() {
  const total = paqueteGraduacion.reduce((n, f) => n + f.cantidad, 0);
  return (
    <figure>
      <ul className="flex flex-wrap items-end gap-x-[calc(var(--u)*0.9)] gap-y-8 [--u:3.35vw] lg:gap-y-[calc(var(--u)*0.9)] lg:[--u:1.73vw]">
        {paqueteGraduacion.map((f) => (
          <li key={f.formato}>
            <div className="flex items-end gap-[calc(var(--u)*0.3)]" aria-hidden="true">
              {Array.from({ length: f.cantidad }, (_, i) => (
                <Copia key={i} ancho={f.ancho} alto={f.alto} ovalo={f.ovalo} />
              ))}
            </div>
            <p className="mt-3 text-base leading-tight">
              <strong>
                {f.cantidad} {f.formato.toLowerCase()}
              </strong>
              , {f.ancho} × {f.alto} cm
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-8 text-base">
        Las {total} fotos del paquete, dibujadas a escala entre sí. Medidas usuales: tu escuela tiene la última palabra.
      </figcaption>
    </figure>
  );
}

export function Titulacion() {
  const s = servicio('titulacion')!;
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`} className="margen aire bg-cartulina">
      <h2 id={`t-${s.slug}`} className="titular t-1">
        Titulación y graduación
      </h2>
      <div className="mt-[clamp(2.5rem,5vw,5rem)]">
        <PaqueteAEscala />
      </div>
      <div className="mt-[clamp(2.5rem,5vw,5rem)] grid gap-8 lg:grid-cols-12">
        <p className="entradilla max-w-[20ch] lg:col-span-4">{s.entrada}</p>
        <div className="lg:col-span-4">
          <p className="max-w-[42ch]">{s.descripcion}</p>
          <p className="mt-4 max-w-[42ch]">{s.beneficio}</p>
        </div>
        <div className="lg:col-span-4">
          <Acciones s={s} />
        </div>
      </div>
    </section>
  );
}
