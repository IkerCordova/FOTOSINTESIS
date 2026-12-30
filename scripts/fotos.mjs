// Prepara el portafolio: lee fotos/originales, escribe public/fotos y content/fotos.generadas.json.
// No recorta ni cambia color. Solo limita el lado mayor y quita los metadatos (incluida la ubicación GPS).
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEN = 'fotos/originales';
const DESTINO = 'public/fotos';
const LADO_MAYOR = 3840;

await mkdir(DESTINO, { recursive: true });
const archivos = (await readdir(ORIGEN)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).sort();

const filas = await Promise.all(
  archivos.map(async (archivo) => {
    const id = path.parse(archivo).name.toLowerCase();
    const base = sharp(path.join(ORIGEN, archivo)).rotate();
    const { data, info } = await base
      .clone()
      .resize({ width: LADO_MAYOR, height: LADO_MAYOR, fit: 'inside', withoutEnlargement: true })
      .toColourspace('srgb')
      .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toBuffer({ resolveWithObject: true });
    await writeFile(path.join(DESTINO, `${id}.jpg`), data);
    const mini = await base.clone().resize(16, 16, { fit: 'inside' }).webp({ quality: 50 }).toBuffer();
    const lado = Math.max(info.width, info.height);
    console.log(`${id}: ${info.width}x${info.height}${lado < 1600 ? '  (baja resolución: úsala en tamaño chico)' : ''}`);
    return [id, { src: `/fotos/${id}.jpg`, ancho: info.width, alto: info.height, borrosa: `data:image/webp;base64,${mini.toString('base64')}` }];
  }),
);
await writeFile('content/fotos.generadas.json', JSON.stringify(Object.fromEntries(filas), null, 2) + '\n');
