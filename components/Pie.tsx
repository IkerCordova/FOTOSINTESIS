import Link from 'next/link';
import { estudio } from '@/content/estudio';
import { serviciosConPagina } from '@/content/servicios';
import { BotonWhatsApp } from './Boton';
import { Logo } from './Logo';

export function Pie() {
  const d = estudio.direccion;
  return (
    <footer className="margen relative overflow-hidden bg-cartulina pt-[clamp(4rem,9vw,9rem)] pb-8 max-lg:pb-24">
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <Logo disco={false} titulo="Logotipo de Fotosíntesis" className="-ml-[17%] -mt-[14%] h-auto w-[118%] max-w-none lg:col-span-6 lg:-mb-[10%]" />
        <div className="grid content-end gap-10 sm:grid-cols-2 lg:col-span-6">
          <div className="sm:col-span-2">
            <p className="titular t-3 max-w-[16ch]">¿Ya sabes qué foto necesitas?</p>
            <BotonWhatsApp origen="pie" className="mt-6" />
          </div>
          <address className="not-italic leading-relaxed">
            {d.calle}
            <br />
            Col. {d.colonia}, {d.cp}
            <br />
            {d.ciudad}, {d.estado}
            <br />
            <a href={estudio.mapa.ruta} target="_blank" rel="noopener" className="enlace font-semibold" data-evento="ruta_click" data-origen="pie">
              Cómo llegar
            </a>
          </address>
          <ul className="leading-relaxed">
            <li>
              <a href={`tel:${estudio.telefono.enlace}`} className="enlace" data-evento="tel_click" data-origen="pie">
                {estudio.telefono.visible}
              </a>
            </li>
            <li>
              <a href={`mailto:${estudio.correo}`} className="enlace break-all" data-evento="correo_click" data-origen="pie">
                {estudio.correo}
              </a>
            </li>
            <li>
              <a href={estudio.facebook} target="_blank" rel="noopener" className="enlace" data-evento="facebook_click" data-origen="pie">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-x-10 gap-y-4 border-t-2 border-tinta pt-5 text-base">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {serviciosConPagina.map((s) => (
            <li key={s.slug}>
              <Link href={`/servicios/${s.slug}`} className="block py-1.5 underline-offset-4 hover:underline">
                {s.nombre}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/aviso-de-privacidad" className="block py-1.5 underline-offset-4 hover:underline">
              Aviso de privacidad
            </Link>
          </li>
        </ul>
        <p className="py-1.5">© Fotosíntesis, Tepic, Nayarit</p>
      </div>
    </footer>
  );
}
