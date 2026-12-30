import logo from '@/content/logo.json';

const TINTA = '#1D1D1B';

/**
 * Logo original del estudio, vectorizado y comparado contra su archivo de perfil de Facebook.
 * Los trazos se escriben una sola vez en la página (app/layout.tsx) y cada <Logo> los reutiliza.
 * Para cambiarlo, reemplaza content/logo.json.
 */
export function TrazosDelLogo() {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <symbol id="logo" viewBox="0 0 1000 1000">
        <g stroke={TINTA} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path fill="#fff" d={logo.facetas.join('')} />
          <path fill="#fff" d={logo.blanco.join('')} />
          <path fill="none" d={logo.lineas} />
        </g>
        <path fill={TINTA} fillRule="evenodd" d={logo.texto} />
      </symbol>
    </svg>
  );
}

export function Logo({ disco = true, titulo, className }: { disco?: boolean; titulo?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" className={className} role={titulo ? 'img' : undefined} aria-label={titulo} aria-hidden={titulo ? undefined : true}>
      {disco && <circle cx="500" cy="500" r="500" fill="#D0D344" />}
      <use href="#logo" />
    </svg>
  );
}
