import { estudio } from '@/content/estudio';

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const ABREV = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const hora = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const doce = h % 12 || 12;
  return `${doce}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
};

/** Estado del local en hora de Tepic, sin importar dónde esté el visitante. */
export function estadoDelLocal(ahora = new Date()): { abierto: boolean; texto: string } {
  const fecha = new Intl.DateTimeFormat('en-CA', { timeZone: estudio.zona, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora);
  const cierre = estudio.cierres.find((c) => fecha >= c.desde && fecha <= c.hasta);
  if (cierre) {
    const ultimo = new Date(`${cierre.hasta}T12:00:00Z`).toLocaleDateString('es-MX', { timeZone: 'UTC', day: 'numeric', month: 'long' });
    return { abierto: false, texto: `Cerrado por ${cierre.motivo} hasta el ${ultimo}` };
  }

  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: estudio.zona,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(ahora);
  const v = (t: string) => partes.find((p) => p.type === t)?.value ?? '';
  const dia = ABREV.indexOf(v('weekday'));
  const min = Number(v('hour')) * 60 + Number(v('minute'));
  const turno = (d: number) => estudio.horario.find((h) => (h.dias as readonly number[]).includes(d));

  const hoy = turno(dia);
  if (hoy && hoy.abre !== null && min >= hoy.abre && min < hoy.cierra)
    return { abierto: true, texto: `Abierto ahora, hasta las ${hora(hoy.cierra)}` };
  if (hoy && hoy.abre !== null && min < hoy.abre) return { abierto: false, texto: `Abrimos hoy a las ${hora(hoy.abre)}` };
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const t = turno(d);
    if (t && t.abre !== null)
      return { abierto: false, texto: `Abrimos ${i === 1 ? 'mañana' : `el ${DIAS[d]}`} a las ${hora(t.abre)}` };
  }
  return { abierto: false, texto: 'Cerrado' };
}
