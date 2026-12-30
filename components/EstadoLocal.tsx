'use client';

import { useEffect, useState } from 'react';
import { estadoDelLocal } from '@/lib/horario';

/** Abierto o cerrado en este momento, en hora de Tepic. Se calcula en el navegador. */
export function EstadoLocal({ className = 'block' }: { className?: string }) {
  const [texto, setTexto] = useState('');
  useEffect(() => {
    const leer = () => setTexto(estadoDelLocal().texto);
    leer();
    const reloj = setInterval(leer, 60_000);
    return () => clearInterval(reloj);
  }, []);
  // El espacio fijo evita que la página salte cuando aparece el texto.
  return <span className={`${className} min-h-[1.4em]`}>{texto || '\u00a0'}</span>;
}
