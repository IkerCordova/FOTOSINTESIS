import type { Metadata } from 'next';
import { Contacto } from '@/components/Contacto';
import { Datos } from '@/components/Datos';
import { Enfoque } from '@/components/Enfoque';
import { Entrada } from '@/components/Entrada';
import { Estudio } from '@/components/Estudio';
import { Opiniones } from '@/components/Opiniones';
import { Pide } from '@/components/Pide';
import { Portada } from '@/components/Portada';
import { Preguntas } from '@/components/Preguntas';
import { Proceso } from '@/components/Proceso';
import { Trabajos } from '@/components/Trabajos';
import { Otros } from '@/components/servicios/Otros';
import { Parejas } from '@/components/servicios/Parejas';
import { Restauracion } from '@/components/servicios/Restauracion';
import { Titulacion } from '@/components/servicios/Titulacion';
import { Tramites } from '@/components/servicios/Tramites';
import { XvAnos } from '@/components/servicios/XvAnos';
import { fotos } from '@/content/fotos';
import { datosDelEstudio } from '@/lib/datos';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Inicio() {
  return (
    <>
      <Datos json={datosDelEstudio()} />
      <Entrada />
      <Portada />
      <Pide />
      <Trabajos fotos={fotos} />
      <XvAnos />
      <Parejas />
      <Titulacion />
      <Tramites />
      <Restauracion />
      <Otros />
      <Estudio />
      <Enfoque />
      <Opiniones />
      <Proceso />
      <Preguntas />
      <Contacto />
    </>
  );
}
