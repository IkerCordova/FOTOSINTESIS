/** Busto dibujado, para mostrar encuadre y tamaño sin inventar fotos de clientes. */
export function Silueta({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 size-full ${className}`} aria-hidden="true">
      <rect width="100" height="130" fill="#d9dce1" />
      <path
        fill="#3f4452"
        d="M50 22c-13.500 0-20.500 9.500-20 23 .4 11.500 4.500 20 10 25.500v8.500c-1 5-6 7-14 9.500C13.500 92.500 7 98 5 111v19h90v-19c-2-13-8.500-18.500-21-22.500-8-2.500-13-4.500-14-9.500v-8.500c5.500-5.500 9.600-14 10-25.500.5-13.500-6.500-23-20-23Z"
      />
    </svg>
  );
}

/** Una copia en papel, a escala. `--u` es el tamaño de un centímetro. */
export function Copia({ ancho, alto, ovalo = false }: { ancho: number; alto: number; ovalo?: boolean }) {
  return (
    <span className="copia" style={{ '--an': ancho, '--al': alto, borderRadius: ovalo ? '50%' : undefined } as React.CSSProperties}>
      <span className="absolute inset-[4%] overflow-hidden" style={{ borderRadius: ovalo ? '50%' : undefined }}>
        <Silueta />
      </span>
    </span>
  );
}
