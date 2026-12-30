import { servicio } from '@/content/servicios';
import { Foto } from '../Foto';
import { Acciones } from './Acciones';

export function XvAnos() {
  const s = servicio('xv-anos')!;
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`} className="grid scroll-mt-0 lg:grid-cols-12">
      <Foto id="xv-bosque" sizes="(min-width: 62rem) 58vw, 100vw" className="lg:col-span-7" />
      <div className="margen lg:col-span-5 lg:pl-[clamp(2rem,5vw,6rem)]">
        <div className="flex flex-col justify-center py-12 lg:sticky lg:top-0 lg:min-h-svh lg:py-24">
          <h2 id={`t-${s.slug}`} className="titular">
            <span className="block text-[clamp(9rem,min(23vw,36svh),26rem)] !leading-[0.76] tracking-[-0.03em]">XV</span>
            <span className="t-1 block">años</span>
          </h2>
          <p className="entradilla mt-8">{s.entrada}</p>
          <p className="mt-4 max-w-[38ch]">{s.descripcion}</p>
          <p className="mt-4 mb-8 max-w-[38ch]">{s.beneficio}</p>
          <Acciones s={s} />
        </div>
      </div>
    </section>
  );
}
