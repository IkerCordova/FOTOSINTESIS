export type Slug = 'xv-anos' | 'parejas' | 'titulacion' | 'tramites' | 'eventos' | 'restauracion' | 'diseno';

export type Servicio = {
  slug: Slug;
  nombre: string;
  /** Frase que abre la sección. */
  entrada: string;
  descripcion: string;
  beneficio: string;
  /** Qué debe mandar el cliente para recibir respuesta útil. */
  pedir: string;
  boton: string;
  mensaje: string;
  /** Página propia: solo para los servicios con información suficiente. */
  pagina?: { titulo: string; meta: string; foto?: string; pasos: string[] };
};

export const servicios: Servicio[] = [
  {
    slug: 'xv-anos',
    nombre: 'XV años',
    entrada: 'Cumples quince una sola vez.',
    descripcion:
      'Sesión en exterior con tu vestido completo y la luz de la tarde. Ya hemos hecho entre pinos, en un jardín y junto al agua.',
    beneficio: 'Es la foto que se queda en la sala cuando ya pasó la fiesta.',
    pedir: 'Dinos la fecha de tu fiesta y si ya tienes el vestido.',
    boton: 'Preguntar por mi sesión de XV',
    mensaje: 'Hola, quiero información sobre la sesión de fotos de XV años. La fecha de la fiesta es: ',
    pagina: {
      titulo: 'Fotógrafo de XV años en Tepic',
      meta: 'Sesiones de fotos de XV años en exterior en Tepic, Nayarit. Mira nuestro trabajo y pide tu cotización por WhatsApp.',
      foto: 'xv-bosque',
      pasos: [
        'Escríbenos con la fecha de la fiesta y el color del vestido.',
        'Te decimos qué fechas hay libres y cuánto cuesta.',
        'Acordamos el lugar y la hora.',
        'Hacemos la sesión.',
      ],
    },
  },
  {
    slug: 'parejas',
    nombre: 'Parejas',
    entrada: 'Los dos en la misma foto, por fin.',
    descripcion:
      'Sesión en exterior para parejas. A caballo en el campo, entre ruinas o en el lugar que ya signifique algo para ustedes.',
    beneficio: 'Una foto de los dos que no tomó el brazo de uno.',
    pedir: 'Dinos para cuándo la quieren y si ya tienen un lugar en mente.',
    boton: 'Preguntar por una sesión de pareja',
    mensaje: 'Hola, queremos información sobre una sesión de fotos en pareja. La quisiéramos para: ',
    pagina: {
      titulo: 'Sesión de fotos en pareja en Tepic',
      meta: 'Sesiones de fotos para parejas en exterior en Tepic, Nayarit. Pide tu cotización por WhatsApp al estudio Fotosíntesis.',
      foto: 'pareja-arcos',
      pasos: [
        'Escríbannos con la fecha aproximada y el lugar, si ya lo tienen.',
        'Les decimos disponibilidad y costo.',
        'Acordamos el punto y la hora.',
        'Hacemos la sesión.',
      ],
    },
  },
  {
    slug: 'titulacion',
    nombre: 'Titulación y graduación',
    entrada: 'Tu título lleva tu cara. Que salga bien.',
    descripcion:
      'El paquete de graduación reúne los cinco formatos más pedidos en una sola visita: 22 fotos. Estamos a menos de 500 metros de varias facultades de la UAN.',
    beneficio: 'Una visita y sales con todos los tamaños, sin regresar por el que faltó.',
    pedir: 'Mándanos la hoja de requisitos de tu escuela y revisamos la medida, el fondo y el papel.',
    boton: 'Preguntar por el paquete',
    mensaje: 'Hola, quiero información sobre el paquete de fotos para titulación. Mi escuela es: ',
    pagina: {
      titulo: 'Fotos para título en Tepic, cerca de la UAN',
      meta: 'Paquete de fotos de titulación y graduación en Tepic: título, diploma, infantil y credencial. A unas cuadras de la UAN.',
      pasos: [
        'Mándanos por WhatsApp los requisitos de tu escuela.',
        'Confirmamos precio, medidas y papel.',
        'Vienes al estudio y te tomamos la foto.',
        'Recoges tu paquete.',
      ],
    },
  },
  {
    slug: 'tramites',
    nombre: 'Fotos para trámites',
    entrada: 'Te la piden hoy. Te la llevas hoy.',
    descripcion:
      'Fotos instantáneas en papel mate para documentos oficiales. El servicio exprés se entrega en unos 20 minutos, sin cargo extra. Para la cartilla, si no traes camisa blanca la editamos.',
    beneficio: 'La medida correcta desde la primera vez, para que no te regresen de la ventanilla.',
    pedir: 'Dinos para qué trámite es y cuántas necesitas.',
    boton: 'Preguntar por mi trámite',
    mensaje: 'Hola, necesito fotos para un trámite: ',
    pagina: {
      titulo: 'Fotos para pasaporte, visa y trámites en Tepic',
      meta: 'Fotos infantil, credencial, pasaporte, visa y cartilla en Tepic. En papel mate y con entrega exprés en unos 20 minutos.',
      pasos: [
        'Revisa qué medida te piden.',
        'Ven al estudio en horario, o escribe antes si tienes duda.',
        'Te tomamos la foto.',
        'Te la llevas impresa en papel mate.',
      ],
    },
  },
  {
    slug: 'eventos',
    nombre: 'Eventos',
    entrada: 'Que alguien más traiga la cámara.',
    descripcion: 'Cubrimos eventos sociales en Tepic.',
    beneficio: 'Tú sales en las fotos en lugar de tomarlas.',
    pedir: 'Fecha, lugar y cuántas horas dura. Con eso te decimos disponibilidad.',
    boton: 'Apartar una fecha',
    mensaje: 'Hola, quiero cotizar la cobertura de un evento. Fecha, lugar y duración: ',
  },
  {
    slug: 'restauracion',
    nombre: 'Restauración',
    entrada: 'Trae la foto vieja, aunque esté rota.',
    descripcion:
      'Recuperamos fotografías manchadas, decoloradas o con pedazos perdidos. A esta le faltaban parte del cielo y del sombrero.',
    beneficio: 'Es para esa foto de la que ya no hay otra copia.',
    pedir: 'Tómale una foto con el celular y mándala. Te decimos qué se puede salvar.',
    boton: 'Mandar mi foto',
    mensaje: 'Hola, tengo una fotografía dañada que quiero restaurar. Se las mando para que la revisen.',
    pagina: {
      titulo: 'Restauración de fotografías en Tepic',
      meta: 'Restauramos fotografías viejas, manchadas o rotas en Tepic, Nayarit. Mira un antes y después, y manda la tuya por WhatsApp para revisarla.',
      foto: 'restauracion-despues',
      pasos: [
        'Tómale una foto con el celular y mándala por WhatsApp.',
        'Te decimos qué se puede recuperar y cuánto cuesta.',
        'Si te convence, traes la original al estudio.',
        'Recoges tu foto restaurada.',
      ],
    },
  },
  {
    slug: 'diseno',
    nombre: 'Diseño',
    entrada: 'También diseñamos.',
    descripcion: 'El estudio ofrece diseño además de fotografía.',
    beneficio: 'La foto y la pieza final salen del mismo lugar.',
    pedir: 'Qué necesitas, en qué tamaño y para cuándo.',
    boton: 'Contar mi proyecto',
    mensaje: 'Hola, necesito un trabajo de diseño. Se trata de: ',
  },
];

export const servicio = (slug: string) => servicios.find((s) => s.slug === slug);
export const serviciosConPagina = servicios.filter((s) => s.pagina);

/** Contenido del paquete de graduación, según la lona de la fachada. */
export const paqueteGraduacion = [
  { formato: 'Título', cantidad: 4, ancho: 6, alto: 9, ovalo: true },
  { formato: 'Diploma', cantidad: 4, ancho: 5, alto: 7, ovalo: true },
  { formato: 'Credencial óvalo', cantidad: 4, ancho: 3.5, alto: 5, ovalo: true },
  { formato: 'Credencial cuadrada', cantidad: 4, ancho: 3.5, alto: 5, ovalo: false },
  { formato: 'Infantil', cantidad: 6, ancho: 2.5, alto: 3, ovalo: false },
];

export type Formato = {
  id: string;
  nombre: string;
  uso: string;
  ancho: number;
  alto: number;
  ovalo?: boolean;
  nota?: string;
  /** La medida depende de quien la pide. */
  variable?: boolean;
};

/** Formatos que anuncia el estudio, con la medida usual en México. */
export const formatos: Formato[] = [
  { id: 'infantil', nombre: 'Infantil', uso: 'Escuela, empleo, expedientes', ancho: 2.5, alto: 3 },
  { id: 'credencial', nombre: 'Credencial', uso: 'Credenciales y actas', ancho: 3.5, alto: 5 },
  { id: 'credencial-ovalo', nombre: 'Credencial óvalo', uso: 'Certificados', ancho: 3.5, alto: 5, ovalo: true },
  { id: 'cartilla', nombre: 'Cartilla', uso: 'Servicio militar', nota: 'Si no traes camisa blanca, la editamos.', ancho: 3.5, alto: 4.5 },
  { id: 'pasaporte', nombre: 'Pasaporte', uso: 'Pasaporte mexicano', ancho: 3.5, alto: 4.5 },
  { id: 'visa', nombre: 'Visa', uso: 'Visa estadounidense', ancho: 5, alto: 5 },
  { id: 'diploma', nombre: 'Diploma', uso: 'Diplomas y título electrónico', ancho: 5, alto: 7, ovalo: true },
  { id: 'titulo', nombre: 'Título', uso: 'Título profesional', ancho: 6, alto: 9, ovalo: true },
  { id: 'antecedentes', nombre: 'Antecedentes no penales', uso: 'Carta de no antecedentes', ancho: 3.5, alto: 4.5, variable: true },
];
