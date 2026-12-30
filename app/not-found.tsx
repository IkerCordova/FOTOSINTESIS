import type { Metadata } from 'next';
import Link from 'next/link';
import { Boton, BotonWhatsApp } from '@/components/Boton';

export const metadata: Metadata = { title: 'Página no encontrada' };

export default function NoEncontrada() {
  return (
    <section className="margen flex min-h-svh flex-col justify-end bg-cartulina pt-32 pb-16">
      <h1 className="titular t-1 max-w-[12ch] lg:text-[clamp(7rem,14vw,14rem)]">Esta foto salió movida.</h1>
      <p className="entradilla mt-8 max-w-[34ch]">La página que buscas no existe o cambió de lugar.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="boton boton-tinta">
          Ir al inicio
        </Link>
        <Boton href="/#servicios" tono="papel">
          Ver servicios
        </Boton>
        <BotonWhatsApp origen="404" tono="papel">
          Preguntar por WhatsApp
        </BotonWhatsApp>
      </div>
    </section>
  );
}
