/** Datos estructurados (JSON-LD). Se escapa "<" para que ningún texto pueda cerrar la etiqueta. */
export function Datos({ json }: { json: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }} />;
}
