import Image from 'next/image';
import { foto } from '@/content/fotos';

/** Fotografía del portafolio. Siempre completa, en su proporción y sin efectos encima. */
export function Foto({ id, sizes, className = '', prioridad = false }: { id: string; sizes: string; className?: string; prioridad?: boolean }) {
  const f = foto(id);
  return (
    <Image
      src={f.src}
      alt={f.alt}
      width={f.ancho}
      height={f.alto}
      sizes={sizes}
      quality={prioridad ? 75 : 88}
      preload={prioridad}
      fetchPriority={prioridad ? 'high' : undefined}
      placeholder="blur"
      blurDataURL={f.borrosa}
      className={`h-auto w-full ${className}`}
    />
  );
}
