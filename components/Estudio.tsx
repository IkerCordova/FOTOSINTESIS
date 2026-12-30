import { estudio } from '@/content/estudio';
import { Boton } from './Boton';
import { Foto } from './Foto';
import { Lampara } from './Lampara';

export function Estudio() {
  const d = estudio.direccion;
  return (
    <section id="estudio" aria-labelledby="t-estudio" className="oscuro bg-pizarra text-papel">
      <Lampara />
      <div className="margen grid gap-x-8 gap-y-12 pt-[clamp(3rem,6vw,6rem)] pb-[clamp(5rem,11vw,11rem)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="t-estudio" className="titular t-1 lg:text-[clamp(6rem,11vw,11.5rem)]">
            Foto es luz. Síntesis es juntar.
          </h2>
          <p className="entradilla mt-8 max-w-[30ch]">
            Así, en griego. Es lo que hacemos en Tepic desde {estudio.desde}: juntar luz y gente en una foto que se pueda guardar.
          </p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <Foto id="fachada" sizes="323px" className="max-w-[323px]" />
          <p className="mt-4 max-w-[34ch]">
            Busca esta puerta en {d.calle}, colonia {d.colonia}. Está {d.referencia.toLowerCase().replace('el parián', 'El Parián').replace('tortas', 'Tortas')}, con
            estacionamiento para clientes.
          </p>
          <Boton href={estudio.mapa.ruta} target="_blank" rel="noopener" tono="cartulina" className="mt-6" data-evento="ruta_click" data-origen="estudio">
            Cómo llegar
          </Boton>
        </div>
      </div>
    </section>
  );
}
