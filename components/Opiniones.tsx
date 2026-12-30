import { estudio } from '@/content/estudio';
import { opiniones } from '@/content/opiniones';

export function Opiniones() {
  const g = estudio.google;
  return (
    <section id="opiniones" aria-labelledby="t-opiniones" className="margen aire bg-cartulina">
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <h2 id="t-opiniones" className="titular">
              <span className="block text-[clamp(9rem,29vw,30rem)] !leading-[0.74] tabular-nums">{g.calificacion}</span>
              <span className="t-3 mt-[0.9em] block">de 5 en Google, con {g.resenas} reseñas</span>
            </h2>
            <a href={estudio.mapa.ficha} target="_blank" rel="noopener" className="enlace mt-4 inline-block py-2 font-semibold" data-evento="resenas_click" data-origen="opiniones">
              Leerlas todas en Google
            </a>
          </div>
        </div>
        <div className="grid gap-[clamp(2.5rem,4.5vw,4.5rem)] lg:col-span-6">
          {opiniones.map((o) => (
            <figure key={o.autor}>
              <blockquote className="text-[clamp(1.5rem,2.35vw,2.375rem)] leading-[1.16] font-semibold tracking-[-0.012em] text-pretty" style={{ fontStretch: '78%' }}>
                “{o.texto}”
              </blockquote>
              <figcaption className="mt-4">
                {o.autor}, en {o.fuente}, {o.ano}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
