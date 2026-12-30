/** Citas literales de reseñas públicas, consultadas el 30 de diciembre de 2026. No editar el texto. */
export type Opinion = { autor: string; texto: string; fuente: 'Google' | 'Facebook'; ano: number };

export const opiniones: Opinion[] = [
  {
    autor: 'Mark Valentine',
    fuente: 'Google',
    ano: 2026,
    texto:
      'Eficiente y rápido, conoce de tamaños de fotografías de pasaportes, maneja paquetes de titulación, tiene cobertura de eventos y muy buena restauración de imágenes, recomendable.',
  },
  {
    autor: 'Melissa M.R.',
    fuente: 'Google',
    ano: 2024,
    texto:
      'Super recomendado, atención amable, entregas rápidas, todo bien hecho, excelente precio y calidad de trabajos.',
  },
  {
    autor: 'Lourdes Lopez',
    fuente: 'Facebook',
    ano: 2021,
    texto:
      'Es un estudio que maneja muy buenos precios y garantiza la calidad de sus trabajos. Siempre han sido muy responsable con las entregas.',
  },
  {
    autor: 'Karla Garcia',
    fuente: 'Google',
    ano: 2020,
    texto:
      'Se los recomiendo. Super excelentes trabajos profesionales, de gran calidad. Un servicio rápido y muy buenos precios.',
  },
];
