import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contacto } from '@/components/Contacto';
import { Datos } from '@/components/Datos';
import { Foto } from '@/components/Foto';
import { Acciones } from '@/components/servicios/Acciones';
import { Medidas } from '@/components/servicios/Medidas';
import { AntesDespues } from '@/components/servicios/Restauracion';
import { PaqueteAEscala } from '@/components/servicios/Titulacion';
import { fotos, type Categoria } from '@/content/fotos';
import { preguntas } from '@/content/preguntas';
import { servicio, serviciosConPagina, type Slug } from '@/content/servicios';
import { datosDeServicio } from '@/lib/datos';

export const dynamicParams = false;
export const generateStaticParams = () => serviciosConPagina.map((s) => ({ slug: s.slug }));

const CATEGORIA: Partial<Record<Slug, Categoria>> = { 'xv-anos': 'xv', parejas: 'parejas' };

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = servicio((await params).slug);
  if (!s?.pagina) return {};
  const { titulo, meta } = s.pagina;
  return {
    title: titulo,
    description: meta,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: titulo, description: meta, url: `/servicios/${s.slug}`, type: 'website', locale: 'es_MX', siteName: 'Fotosíntesis', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }] },
  };
}

export default async function PaginaServicio({ params }: P) {
  const s = servicio((await params).slug);
  if (!s?.pagina) notFound();
  const p = s.pagina;
  const cartulina = !p.foto;
  const suyas = fotos.filter((f) => f.categoria === CATEGORIA[s.slug] && f.id !== p.foto);
  const propias = preguntas.filter((q) => q.servicios?.includes(s.slug));

  return (
    <>
      <Datos json={datosDeServicio(s)} />
      <article>
        <header className={`grid grid-cols-1 lg:min-h-svh lg:grid-cols-12 ${cartulina ? 'bg-cartulina' : ''}`}>
          <div className={`margen flex flex-col justify-end pt-28 pb-12 lg:pt-36 lg:pb-16 ${p.foto ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
            <h1 className={`titular text-balance ${p.foto ? 'text-[clamp(min(3.5rem,15vw),9.2vw,9.5rem)]' : 't-1 max-w-[13ch] lg:text-[clamp(6rem,12vw,12.5rem)]'}`}>
              {p.titulo}
            </h1>
            <p className="entradilla mt-8 max-w-[26ch]">{s.entrada}</p>
            <p className="mt-4 max-w-[48ch]">{s.descripcion}</p>
            <p className="mt-4 mb-8 max-w-[48ch]">{s.beneficio}</p>
            <Acciones s={{ ...s, pagina: undefined }} origen="pagina_servicio" />
          </div>
          {p.foto && (
            <div className="max-lg:order-first lg:col-span-5">
              <Foto id={p.foto} sizes="(min-width: 62rem) 42vw, 88vw" prioridad className="lg:h-full lg:object-cover" />
            </div>
          )}
        </header>

        {s.slug === 'titulacion' && (
          <div className="margen bg-cartulina pb-[clamp(5rem,11vw,11rem)]">
            <h2 className="titular t-2 mb-[clamp(2rem,4vw,4rem)]">Qué trae el paquete</h2>
            <PaqueteAEscala />
          </div>
        )}
        {s.slug === 'tramites' && (
          <div className="margen aire">
            <h2 className="titular t-2 mb-[clamp(2rem,4vw,4rem)]">Qué medida te piden</h2>
            <Medidas />
          </div>
        )}

        {s.slug === 'restauracion' && (
          <section className="oscuro margen aire bg-magenta text-papel" aria-labelledby="t-antes">
            <h2 id="t-antes" className="titular t-2 mb-[clamp(2rem,4vw,4rem)]">
              Antes y después
            </h2>
            <AntesDespues className="max-w-[70rem]" />
          </section>
        )}

        <section className="margen aire" aria-labelledby="t-pasos">
          <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <h2 id="t-pasos" className="titular t-2 lg:col-span-5">
              Cómo se hace
            </h2>
            <ol className="lg:col-span-7">
              {p.pasos.map((x, i) => (
                <li key={x} className="grid grid-cols-[clamp(3.5rem,7vw,7rem)_1fr] items-baseline border-t-2 border-tinta py-5 last:border-b-2">
                  <span className="titular text-[clamp(2.5rem,4.500vw,4.500rem)]" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="entradilla">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {p.foto && suyas.length > 0 && (
          <section className="margen pb-[clamp(5rem,11vw,11rem)]" aria-labelledby="t-mas">
            <h2 id="t-mas" className="titular t-2 mb-[clamp(2rem,4vw,4rem)]">
              Otras que hicimos
            </h2>
            <ul className="flex flex-col gap-[clamp(0.6rem,1.2vw,1.25rem)] sm:flex-row">
              {suyas.map((f) => (
                <li key={f.id} className="sm:max-w-[66rem]" style={{ flex: `${f.ancho / f.alto} 1 0` }}>
                  <Foto id={f.id} sizes={`(min-width: 40rem) ${suyas.length > 1 ? 47 : 72}vw, 94vw`} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {propias.length > 0 && (
          <section className="margen pb-[clamp(5rem,11vw,11rem)]" aria-labelledby="t-dudas">
            <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
              <h2 id="t-dudas" className="titular t-2 lg:col-span-5">
                Dudas
              </h2>
              <dl className="grid gap-8 lg:col-span-7">
                {propias.map((q) => (
                  <div key={q.p}>
                    <dt className="text-[clamp(1.25rem,1.6vw,1.5rem)] leading-tight font-bold">{q.p}</dt>
                    <dd className="mt-2 max-w-[60ch]">{q.r}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}
      </article>

      <Contacto servicio={s.slug} titulo="Pide tu cotización" mensaje={s.mensaje} />

      <nav aria-label="Otros servicios" className="margen py-[clamp(3rem,6vw,6rem)]">
        <ul className="flex flex-wrap gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-2">
          {serviciosConPagina
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link href={`/servicios/${x.slug}`} className="titular t-3 block py-1 decoration-cartulina decoration-[0.12em] underline-offset-[0.1em] hover:underline">
                  {x.nombre}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}
