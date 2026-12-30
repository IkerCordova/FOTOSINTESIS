import { BotonWhatsApp } from './Boton';

const pasos = [
  ['Elige tu servicio', 'Aquí en la página, o con nosotros si todavía no estás seguro.'],
  ['Pide información', 'Por WhatsApp, por teléfono o con el formulario de abajo.'],
  ['Nos llega tu solicitud', 'Leemos qué necesitas y para cuándo.'],
  ['Te contactamos', 'Resolvemos tus dudas y te damos el costo.'],
  ['Confirmamos', 'Servicio, fecha y disponibilidad. Ya solo falta la foto.'],
];

export function Proceso() {
  return (
    <section id="proceso" aria-labelledby="t-proceso" className="margen aire">
      <h2 id="t-proceso" className="titular t-2 max-w-[14ch]">
        Así se contrata
      </h2>
      <ol className="mt-[clamp(2.5rem,5vw,5rem)] grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-5 lg:gap-y-0">
        {pasos.map(([t, d], i) => (
          <li key={t} className="paso max-lg:grid max-lg:grid-cols-[min(4.5rem,20vw)_minmax(0,1fr)]" style={{ '--i': i } as React.CSSProperties}>
            <span className="titular block text-[clamp(4.5rem,9vw,9rem)] !leading-[0.8]" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl leading-tight font-bold lg:mt-6">{t}</h3>
              <p className="mt-1.5 max-w-[26ch]">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <BotonWhatsApp origen="proceso" className="mt-12 lg:-mt-14">
        Empezar por WhatsApp
      </BotonWhatsApp>
    </section>
  );
}
