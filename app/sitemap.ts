import type { MetadataRoute } from 'next';
import { sitioUrl } from '@/content/estudio';
import { fotos } from '@/content/fotos';
import { serviciosConPagina } from '@/content/servicios';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: sitioUrl, images: fotos.map((f) => `${sitioUrl}${f.src}`) },
    ...serviciosConPagina.map((s) => ({ url: `${sitioUrl}/servicios/${s.slug}` })),
    { url: `${sitioUrl}/aviso-de-privacidad` },
  ];
}
