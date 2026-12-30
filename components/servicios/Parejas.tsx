import { servicio } from '@/content/servicios';
import { Foto } from '../Foto';
import { Acciones } from './Acciones';

export function Parejas() {
  const s = servicio('parejas')!;
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`}>
      {/* El título ocupa la parte oscura del bosque; la pareja y el caballo quedan libres. */}
      <div className="relative">
        <Foto id="pareja-caballo" sizes="100vw" />
        <h2
          id={`t-${s.slug}`}
          className="titular margen text-[clamp(4rem,14.500vw,17rem)] max-lg:pt-10 lg:absolute lg:top-[7vw] lg:left-0 lg:text-papel"
        >
          Parejas
        </h2>
      </div>
      <div className="margen grid gap-8 pt-6 pb-[clamp(5rem,11vw,11rem)] lg:grid-cols-12 lg:pt-14">
        <p className="entradilla max-w-[18ch] lg:col-span-4">{s.entrada}</p>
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
