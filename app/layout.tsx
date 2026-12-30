import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Analitica } from '@/components/Analitica';
import { BarraMovil } from '@/components/BarraMovil';
import { Cabecera } from '@/components/Cabecera';
import { Desplazamiento } from '@/components/Desplazamiento';
import { TrazosDelLogo } from '@/components/Logo';
import { Pie } from '@/components/Pie';
import { estudio, sitioUrl } from '@/content/estudio';
import './globals.css';

const archivo = localFont({
  src: './archivo.woff2',
  variable: '--fuente',
  weight: '400 800',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 100%' }],
  adjustFontFallback: 'Arial',
});

const titulo = 'Fotosíntesis | Estudio fotográfico en Tepic, Nayarit';
const descripcion =
  'Sesiones de XV años y parejas, paquetes de titulación y fotos para trámites con entrega exprés. Niños Héroes 244, Tepic, cerca de la UAN.';

export const metadata: Metadata = {
  metadataBase: new URL(sitioUrl),
  title: { default: titulo, template: '%s | Fotosíntesis' },
  description: descripcion,
  applicationName: estudio.nombre,
  openGraph: { type: 'website', locale: 'es_MX', siteName: estudio.nombre, title: titulo, description: descripcion },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#D0D344', colorScheme: 'light' };

/**
 * Decide antes del primer pintado si se muestra la entrada: solo en la portada, sin ancla,
 * una vez cada 7 días, y nunca con movimiento reducido o ahorro de datos.
 */
const decidirEntrada = `(function(){try{var h=document.documentElement,t=+localStorage.getItem('fs-entrada')||0,c=navigator.connection;if(location.pathname==='/'&&!location.hash&&Date.now()-t>6048e5&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(c&&c.saveData))h.dataset.entrada='si'}catch(e){}})()`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: decidirEntrada }} />
        <TrazosDelLogo />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-papel focus:p-3">
          Saltar al contenido
        </a>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        <BarraMovil />
        <Desplazamiento />
        <Analitica id={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
