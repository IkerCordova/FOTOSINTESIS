import { estudio } from '@/content/estudio';
import { hayEntrega } from '@/lib/entrega';
import { Boton, BotonWhatsApp } from './Boton';
import { EstadoLocal } from './EstadoLocal';
import { Formulario } from './Formulario';
import { IconoTelefono } from './Iconos';

export function Contacto({ servicio, titulo = '¿Qué foto necesitas?', mensaje }: { servicio?: string; titulo?: string; mensaje?: string }) {
  const d = estudio.direccion;
  return (
    <section id="contacto" aria-labelledby="t-contacto">
      <div className="margen pb-[clamp(4rem,8vw,8rem)]">
        <h2 id="t-contacto" className="titular t-1">
          {titulo}
        </h2>
        <div className="mt-[clamp(2rem,4vw,4rem)] grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <Formulario directo={hayEntrega()} servicio={servicio} />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="entradilla">¿Tienes prisa? Escríbenos o llama.</p>
            <div className="mt-5 grid gap-3">
              <BotonWhatsApp origen="contacto" servicio={servicio} mensaje={mensaje} tono="cartulina" />
              <Boton href={`tel:${estudio.telefono.enlace}`} data-evento="tel_click" data-origen="contacto">
                <IconoTelefono /> {estudio.telefono.visible}
              </Boton>
            </div>
            <h3 className="mt-10 text-xl font-bold">Horario</h3>
            <EstadoLocal />
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6">
              {estudio.horario.map((h) => (
                <div key={h.texto} className="contents">
                  <dt>{h.texto}</dt>
                  <dd className="tabular-nums">{h.visible}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 text-xl font-bold">Dirección</h3>
            <address className="mt-1 not-italic">
              {d.calle}, col. {d.colonia}, {d.cp} {d.ciudad}, {d.estado}. {d.referencia}.
            </address>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a href={estudio.mapa.ruta} target="_blank" rel="noopener" className="enlace py-2 font-semibold" data-evento="ruta_click" data-origen="contacto">
                Cómo llegar
              </a>
              <a href={estudio.facebook} target="_blank" rel="noopener" className="enlace py-2 font-semibold" data-evento="facebook_click" data-origen="contacto">
                Facebook
              </a>
              <a href={`mailto:${estudio.correo}`} className="enlace py-2 font-semibold" data-evento="correo_click" data-origen="contacto">
                Correo
              </a>
            </p>
          </div>
        </div>
      </div>
      <iframe
        src={estudio.mapa.incrustado}
        title={`Mapa: ${estudio.nombreLargo}, ${d.calle}, ${d.ciudad}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[clamp(20rem,60svh,38rem)] w-full border-0 bg-[#e8e8e4]"
      />
    </section>
  );
}
