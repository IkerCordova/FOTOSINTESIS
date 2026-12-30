import { estudio, sitioUrl } from '@/content/estudio';
import { servicios, type Servicio } from '@/content/servicios';

const id = `${sitioUrl}/#estudio`;
const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hora = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/**
 * Ficha del negocio para buscadores. No incluye la calificación de Google: marcar como propias
 * las reseñas de otro sitio va contra las reglas de Google.
 */
export function datosDelEstudio() {
  const d = estudio.direccion;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': id,
        name: estudio.nombreLargo,
        alternateName: estudio.nombre,
        url: sitioUrl,
        logo: `${sitioUrl}/logo.svg`,
        image: [`${sitioUrl}/fotos/pareja-caballo.jpg`, `${sitioUrl}/fotos/xv-bosque.jpg`, `${sitioUrl}/fotos/pareja-arcos.jpg`, `${sitioUrl}/fotos/xv-jardin.jpg`],
        telephone: estudio.telefono.enlace,
        email: estudio.correo,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${d.calle}, Col. ${d.colonia}`,
          addressLocality: d.ciudad,
          addressRegion: d.estado,
          postalCode: d.cp,
          addressCountry: 'MX',
        },
        geo: { '@type': 'GeoCoordinates', latitude: estudio.mapa.lat, longitude: estudio.mapa.lng },
        hasMap: estudio.mapa.ficha,
        openingHoursSpecification: estudio.horario
          .filter((h) => h.abre !== null)
          .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dias.map((x) => DIAS[x]), opens: hora(h.abre!), closes: hora(h.cierra!) })),
        areaServed: { '@type': 'City', name: 'Tepic' },
        sameAs: [estudio.facebook],
        makesOffer: servicios.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nombre, description: s.descripcion } })),
      },
      { '@type': 'WebSite', '@id': `${sitioUrl}/#sitio`, url: sitioUrl, name: estudio.nombre, inLanguage: 'es-MX', publisher: { '@id': id } },
    ],
  };
}

export function datosDeServicio(s: Servicio) {
  const url = `${sitioUrl}/servicios/${s.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.pagina?.titulo ?? s.nombre,
        serviceType: s.nombre,
        description: s.pagina?.meta ?? s.descripcion,
        url,
        areaServed: { '@type': 'City', name: 'Tepic' },
        provider: { '@type': 'LocalBusiness', '@id': id, name: estudio.nombreLargo },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: sitioUrl },
          { '@type': 'ListItem', position: 2, name: s.nombre, item: url },
        ],
      },
    ],
  };
}
