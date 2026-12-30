import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Fotosíntesis, estudio fotográfico',
    short_name: 'Fotosíntesis',
    lang: 'es-MX',
    start_url: '/',
    display: 'browser',
    background_color: '#D0D344',
    theme_color: '#D0D344',
    icons: [{ src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }],
  };
}
