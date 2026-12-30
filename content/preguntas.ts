import { estudio } from './estudio';
import type { Slug } from './servicios';

const d = estudio.direccion;

type Pregunta = { p: string; r: string; /** Páginas de servicio donde también aparece. */ servicios?: Slug[] };

export const preguntas: Pregunta[] = [
  {
    servicios: ['tramites', 'titulacion'],
    p: '¿Cuánto tardan las fotos para trámite?',
    r: 'El servicio exprés se entrega en unos 20 minutos y no tiene cargo extra. Aplica para infantil, credencial, título y diploma, entre otras.',
  },
  {
    servicios: ['tramites', 'titulacion'],
    p: '¿Sirven para documentos oficiales?',
    r: 'Sí. Se imprimen en papel mate para documentos oficiales. Si tu institución pide algo particular, como fondo de color o blanco y negro, mándanos el requisito antes de venir.',
  },
  {
    servicios: ['titulacion'],
    p: '¿Qué trae el paquete de graduación?',
    r: 'Son 22 fotos: 4 tamaño título, 4 tamaño diploma, 6 infantiles, 4 credencial cuadrada y 4 credencial óvalo. Escríbenos para confirmar el precio vigente.',
  },
  {
    servicios: ['xv-anos', 'parejas'],
    p: '¿Cuánto cuesta una sesión de XV años o de pareja?',
    r: 'Depende de la fecha y del lugar. Mándanos esos dos datos y te respondemos con el costo y la disponibilidad.',
  },
  {
    servicios: ['tramites', 'titulacion'],
    p: '¿Dónde están y dónde me estaciono?',
    r: `En ${d.calle}, colonia ${d.colonia}, a un costado de Tortas El Parián. Hay estacionamiento para clientes.`,
  },
  {
    servicios: ['tramites', 'titulacion', 'xv-anos', 'parejas'],
    p: '¿A qué hora puedo ir?',
    r: 'De lunes a viernes de 10 de la mañana a 6 de la tarde, sin cerrar a mediodía. Los sábados de 11 a 2. Los domingos no abrimos.',
  },
  {
    servicios: ['restauracion'],
    p: '¿Arreglan fotos viejas?',
    r: 'Sí. Restauramos fotografías manchadas, decoloradas o rotas. Mándanos una foto de la foto por WhatsApp y te decimos qué se puede recuperar.',
  },
];
