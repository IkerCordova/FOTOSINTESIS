/**
 * Datos del negocio. Este es el único lugar donde se editan.
 * La fuente de cada dato está en la investigación, un documento interno que no se sube al repositorio.
 */
export const estudio = {
  nombre: 'Fotosíntesis',
  nombreLargo: 'Estudio Fotográfico Fotosíntesis',
  desde: 2013,
  telefono: { visible: '311 456 9006', enlace: '+523114569006' },
  // Número elegido para el sitio.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '523114569006',
  correo: 'yotomofotos@hotmail.com',
  facebook: 'https://www.facebook.com/fotosintesistepic',
  direccion: {
    calle: 'Niños Héroes 244, Interior 4',
    colonia: 'Moctezuma',
    cp: '63180',
    ciudad: 'Tepic',
    estado: 'Nayarit',
    referencia: 'A un costado de Tortas El Parián',
  },
  mapa: {
    lat: 21.4888051,
    lng: -104.8950279,
    ficha:
      'https://www.google.com/maps/search/?api=1&query=Estudio+fotogr%C3%A1fico+Fotos%C3%ADntesis+Tepic&query_place_id=ChIJZUeXst82J4QRF6G2Uk5B1Kg',
    ruta:
      'https://www.google.com/maps/dir/?api=1&destination=Estudio+fotogr%C3%A1fico+Fotos%C3%ADntesis+Tepic&destination_place_id=ChIJZUeXst82J4QRF6G2Uk5B1Kg',
    incrustado: 'https://www.google.com/maps?q=21.4888051,-104.8950279(Fotos%C3%ADntesis)&z=17&hl=es-419&output=embed',
  },
  /** 0 = domingo. Horas en minutos desde medianoche. */
  zona: 'America/Mazatlan',
  horario: [
    { dias: [1, 2, 3, 4, 5], texto: 'Lunes a viernes', abre: 600, cierra: 1080, visible: '10:00 a 18:00' },
    { dias: [6], texto: 'Sábado', abre: 660, cierra: 840, visible: '11:00 a 14:00' },
    { dias: [0], texto: 'Domingo', abre: null, cierra: null, visible: 'Cerrado' },
  ],
  /**
   * Días que no se abre (vacaciones, puentes), en formato AAAA-MM-DD. Mientras dure el cierre, el sitio lo avisa.
   * En un diciembre anterior el estudio cerró del 14 de diciembre al 3 de enero. Ejemplo:
   * { desde: '2027-12-14', hasta: '2028-01-03', motivo: 'vacaciones de Navidad' }
   */
  cierres: [] as { desde: string; hasta: string; motivo: string }[],
  google: { calificacion: '4.9', resenas: 40, consulta: 'diciembre de 2026' },
} as const;

/** Dirección pública del sitio. En Vercel se toma sola del proyecto si no se define la variable. */
export const sitioUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'http://localhost:3000'
).replace(/\/$/, '');
