import generadas from './fotos.generadas.json';

/**
 * Portafolio. Para agregar una foto:
 *  1. Copia el original en fotos/originales/ (nombre-en-minusculas.jpg).
 *  2. Ejecuta: npm run fotos
 *  3. Agrega una línea aquí con ese nombre, su descripción y su categoría.
 * El orden de esta lista es el orden en la galería.
 */
export type Categoria = 'xv' | 'parejas';

export const categorias: Record<Categoria, string> = {
  xv: 'XV años',
  parejas: 'Parejas',
};

type Entrada = { id: string; alt: string; categoria: Categoria };

const lista: Entrada[] = [
  {
    id: 'pareja-caballo',
    categoria: 'parejas',
    alt: 'Pareja montada en un caballo bayo, ella abraza a él por la espalda, en un campo verde frente a un bosque de pinos',
  },
  {
    id: 'xv-bosque',
    categoria: 'xv',
    alt: 'Quinceañera con vestido rosa de tul y ramo de flores en un bosque de pinos, con el sol de la tarde a contraluz',
  },
  {
    id: 'xv-corona',
    categoria: 'xv',
    alt: 'Quinceañera con corona, vestido de lentejuela rosa y ramo de rosas, bajo los árboles y con la luz de frente',
  },
  {
    id: 'pareja-arcos',
    categoria: 'parejas',
    alt: 'Pareja abrazada en la entrada de una nave de piedra en ruinas con arcos abiertos al cielo',
  },
  {
    id: 'xv-jardin',
    categoria: 'xv',
    alt: 'Quinceañera de frente con vestido rosa y ramo de flores silvestres en un jardín al atardecer',
  },
];

/** Fotos que se usan en otras secciones y no aparecen en la galería. */
const otras: Record<string, string> = {
  'pareja-cerca': 'Pareja abrazada, ella con vestido estampado y él con camisa blanca, frente a un muro de piedra con vegetación',
  'xv-ramo': 'Detalle de una quinceañera con ramo de flores rosas y vestido de tul bordado, a contraluz',
  'restauracion-antes': 'Fotografía impresa de una pareja mayor, manchada, decolorada y con el papel roto sobre el sombrero de él',
  'restauracion-despues': 'La misma pareja con el retrato restaurado: rostros, ropa y sombrero completos y el paisaje de montaña reconstruido',
  fachada: 'Fachada del estudio Fotosíntesis, con su logotipo sobre la puerta y las medidas de foto anunciadas al lado',
};

export type Foto = Entrada & { src: string; ancho: number; alto: number; borrosa: string };
type Medidas = Record<string, { src: string; ancho: number; alto: number; borrosa: string }>;

export const fotos: Foto[] = lista.map((f) => ({ ...f, ...(generadas as Medidas)[f.id] }));

export function foto(id: string) {
  const medidas = (generadas as Medidas)[id];
  if (!medidas) throw new Error(`Falta la foto "${id}". Copia el original en fotos/originales y ejecuta npm run fotos.`);
  return { id, alt: lista.find((f) => f.id === id)?.alt ?? otras[id] ?? '', ...medidas };
}
