import { preguntas } from '@/content/preguntas';

export function Preguntas() {
  return (
    <section id="preguntas" aria-labelledby="t-preguntas" className="margen pb-[clamp(5rem,11vw,11rem)]">
      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <h2 id="t-preguntas" className="titular t-2 lg:col-span-5">
          Lo que más nos preguntan
        </h2>
        <div className="border-b-2 border-tinta lg:col-span-7">
          {preguntas.map((q) => (
            <details key={q.p} className="group border-t-2 border-tinta" name="preguntas">
              <summary className="flex items-center justify-between gap-6 py-5 text-[clamp(1.25rem,1.6vw,1.5rem)] leading-tight font-bold">
                {q.p}
                <svg viewBox="0 0 24 24" className="size-7 shrink-0" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M3 12h18" />
                  <path d="M12 3v18" className="origin-center transition-transform duration-300 ease-salida group-open:scale-y-0" />
                </svg>
              </summary>
              <p className="max-w-[60ch] pr-10 pb-7">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
