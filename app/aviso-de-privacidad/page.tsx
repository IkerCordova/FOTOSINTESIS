import type { Metadata } from 'next';
import { estudio } from '@/content/estudio';

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: 'Qué datos pide el sitio de Fotosíntesis, para qué los usa y cómo pedir que los borren.',
  alternates: { canonical: '/aviso-de-privacidad' },
};

/** Borrador basado en lo que hace el sitio. Debe revisarlo el estudio, de preferencia con un abogado, antes de publicar. */
export default function Aviso() {
  const d = estudio.direccion;
  const domicilio = `${d.calle}, col. ${d.colonia}, C.P. ${d.cp}, ${d.ciudad}, ${d.estado}`;
  const medicion = Boolean(process.env.NEXT_PUBLIC_GA_ID);
  return (
    <article className="margen pt-36 pb-[clamp(5rem,11vw,11rem)] lg:pt-48">
      <h1 className="titular t-1">Aviso de privacidad</h1>
      <div className="mt-12 max-w-[62ch] [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-6">
        <p>
          {estudio.nombreLargo}, con domicilio en {domicilio}, es responsable del uso y la protección de tus datos personales.
        </p>
        <h2>Qué datos pedimos</h2>
        <p>
          En el formulario de cotización: tu nombre, tu teléfono y el servicio que buscas. Si quieres, también tu correo, la fecha aproximada, el tipo de proyecto y una descripción. No pedimos datos
          sensibles.
        </p>
        <h2>Para qué los usamos</h2>
        <ul>
          <li>Responder tu solicitud y darte una cotización.</li>
          <li>Acordar la fecha y los detalles del servicio.</li>
        </ul>
        <p className="mt-3">No los vendemos ni los usamos para mandarte publicidad.</p>
        <h2>Con quién se comparten</h2>
        <p>
          Con nadie más que los servicios que hacen llegar tu mensaje. Si nos escribes por WhatsApp, aplica también la política de privacidad de WhatsApp. El mapa de la página lo muestra Google Maps.
        </p>
        <h2>Tus fotografías</h2>
        <p>Las fotos de tu sesión se publican en esta página o en redes solo con tu autorización. En el caso de menores de edad, la autorización la da su madre, padre o tutor.</p>
        <h2>Tus derechos</h2>
        <p>
          Puedes pedir en cualquier momento acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso. También puedes pedir que retiremos una foto tuya. Escribe a{' '}
          <a className="enlace" href={`mailto:${estudio.correo}`}>
            {estudio.correo}
          </a>{' '}
          o llama al{' '}
          <a className="enlace" href={`tel:${estudio.telefono.enlace}`}>
            {estudio.telefono.visible}
          </a>
          .
        </p>
        <h2>Cookies y medición</h2>
        <p>
          {medicion
            ? 'Si lo aceptas, usamos Google Analytics para contar visitas. Si dices que no, no se carga.'
            : 'Este sitio no usa cookies de publicidad ni de medición.'}{' '}
          Guardamos en tu navegador un dato para no repetirte la animación de entrada.
        </p>
        <h2>Cambios</h2>
        <p>Si este aviso cambia, la nueva versión se publica en esta misma página.</p>
      </div>
    </article>
  );
}
