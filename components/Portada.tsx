import { getImageProps } from 'next/image';
import { estudio } from '@/content/estudio';
import { Boton, BotonWhatsApp } from './Boton';
import { EstadoLocal } from './EstadoLocal';

const HORIZONTAL = '(min-aspect-ratio: 5/4) and (min-width: 40.01rem)';
const ALT = 'Quinceañera de frente con vestido rosa y ramo de flores silvestres en un jardín al atardecer';

function Capa({ sujeto = false }: { sujeto?: boolean }) {
  const comun = { alt: sujeto ? '' : ALT, sizes: '100vw', quality: sujeto ? 75 : 88 };
  const h = getImageProps({
    ...comun,
    src: sujeto ? '/portada/horizontal-sujeto.webp' : '/portada/horizontal.jpg',
    width: 3648,
    height: 2052,
  }).props;
  const v = getImageProps({
    ...comun,
    sizes: '(max-aspect-ratio: 3/4) 118vw, 100vw',
    quality: sujeto ? 75 : 80,
    src: sujeto ? '/portada/vertical-sujeto.webp' : '/portada/vertical.jpg',
    width: 2400,
    height: 2482,
    loading: 'eager',
    fetchPriority: sujeto ? 'auto' : 'high',
  }).props;
  return (
    <picture className={`portada-capa ${sujeto ? 'portada-sujeto' : 'portada-foto'}`}>
      <source media={HORIZONTAL} srcSet={h.srcSet} sizes={h.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...v} />
    </picture>
  );
}

export function Portada() {
  return (
    <section className="portada" aria-label="Presentación">
      <Capa />
      {/* El titular va entre la foto y la quinceañera: las letras pasan por detrás de ella. */}
      <h1 className="portada-titular titular">
        <span className="linea a">
          <i>La </i>
          <i>vida </i>
        </span>
        <span className="linea b">
          <i>pide </i>
          <i>fotos.</i>
        </span>
      </h1>
      <Capa sujeto />
      <div className="portada-datos">
        <div className="portada-texto">
          <p className="text-[1.0625rem] leading-snug font-medium min-[75rem]:text-xl">
            Estudio fotográfico en Tepic. XV años, parejas, titulación y fotos para trámites.
          </p>
          <p className="mt-2 text-[0.9375rem] leading-snug min-[75rem]:text-base">
            <a href={estudio.mapa.ficha} target="_blank" rel="noopener" className="enlace font-bold" data-evento="resenas_click" data-origen="portada">
              {estudio.google.calificacion} en Google con {estudio.google.resenas} reseñas
            </a>
            <EstadoLocal />
          </p>
        </div>
        <div className="portada-acciones">
          <BotonWhatsApp origen="portada" tono="cartulina">
            Pedir cotización
          </BotonWhatsApp>
          <Boton href="#servicios" tono="papel">
            Ver servicios
          </Boton>
        </div>
      </div>
    </section>
  );
}
