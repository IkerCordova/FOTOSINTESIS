import type { ReactNode } from 'react';

const A = ({ a, children }: { a: string; children: ReactNode }) => (
  <a href={`#${a}`} data-evento="indice_click" data-servicio={a}>
    {children}
  </a>
);

/** Índice de servicios escrito como la gente llega: con lo que le pidieron. */
export function Pide() {
  return (
    <section id="servicios" aria-label="Encuentra tu servicio" className="margen aire">
      <p className="pide titular max-w-[31ch] text-[clamp(2.25rem,5.9vw,6.25rem)] !leading-[1.04]">
        La escuela te pide <A a="tramites">infantil</A>, <A a="tramites">credencial</A> y <A a="titulacion">título</A>. El trámite te pide{' '}
        <A a="tramites">pasaporte</A>, <A a="tramites">visa</A> o <A a="tramites">cartilla</A>. Tu mamá pide <A a="xv-anos">la de los XV</A>. Tu
        pareja, <A a="parejas">una de los dos</A>. Y tu abuela, que <A a="restauracion">le arreglen la suya</A>.
      </p>
    </section>
  );
}
