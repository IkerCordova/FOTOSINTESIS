'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { servicios } from '@/content/servicios';
import { estudio } from '@/content/estudio';
import { leerOrigen, registrar } from '@/lib/analitica';
import { NO_SE, redactar, tiposDeProyecto } from '@/lib/cotizacion';
import type { Errores, Solicitud } from '@/lib/solicitud';
import { enlaceWhatsApp } from '@/lib/whatsapp';
import { IconoWhatsApp } from './Iconos';

type Estado =
  | { tipo: 'listo' | 'enviando' }
  | { tipo: 'whatsapp'; enlace: string }
  | { tipo: 'recibida'; nombre: string }
  | { tipo: 'fallo'; enlace: string; motivo: string };

/** Las reglas de validación se descargan cuando alguien empieza a llenar el formulario. */
const cargarReglas = () => import('@/lib/solicitud');

const ORDEN: (keyof Solicitud)[] = ['servicio', 'fecha', 'tipo', 'descripcion', 'nombre', 'telefono', 'correo'];

/**
 * `directo`: el servidor puede entregar solicitudes (hay correo o CRM configurado).
 * Si no, el formulario arma el mensaje y abre WhatsApp, y lo dice tal cual.
 */
export function Formulario({ directo, servicio = '' }: { directo: boolean; servicio?: string }) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'listo' });
  const [fallas, setFallas] = useState<Errores>({});
  const empezado = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const aviso = useRef<HTMLDivElement>(null);
  const id = useId();

  const datos = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>;

  const revisar = async (campo: keyof Solicitud) => {
    const { Solicitud, errores } = await cargarReglas();
    if (!form.current) return;
    const r = Solicitud.safeParse(datos());
    const e = r.success ? {} : errores(r.error);
    setFallas((f) => ({ ...f, [campo]: e[campo] }));
  };

  const avisar = (e: Estado) => {
    setEstado(e);
    requestAnimationFrame(() => aviso.current?.focus());
  };

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const crudo = datos();
    const { Solicitud, errores } = await cargarReglas();
    const r = Solicitud.safeParse(crudo);
    if (!r.success) {
      const e = errores(r.error);
      setFallas(e);
      const primero = ORDEN.find((c) => e[c]);
      form.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      registrar('cotizacion_error', { campo: primero });
      return;
    }
    setFallas({});
    const enlace = enlaceWhatsApp(redactar(r.data));

    if (!directo) {
      window.open(enlace, '_blank', 'noopener');
      registrar('cotizacion_whatsapp', { servicio: r.data.servicio });
      avisar({ tipo: 'whatsapp', enlace });
      return;
    }

    setEstado({ tipo: 'enviando' });
    try {
      const res = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...crudo, contexto: leerOrigen() }),
        signal: AbortSignal.timeout(20_000),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.codigo === 'recibida') {
        registrar('generate_lead', { servicio: r.data.servicio });
        form.current?.reset();
        avisar({ tipo: 'recibida', nombre: r.data.nombre.split(' ')[0] });
      } else if (j.codigo === 'campos') {
        setFallas(j.errores);
        setEstado({ tipo: 'listo' });
      } else {
        avisar({
          tipo: 'fallo',
          enlace,
          motivo: j.codigo === 'limite' ? 'Recibimos varias solicitudes seguidas desde tu conexión.' : 'No pudimos entregar tu solicitud.',
        });
      }
    } catch {
      avisar({ tipo: 'fallo', enlace, motivo: 'Se cortó la conexión y tu solicitud no llegó.' });
    }
  };

  const campo = (n: keyof Solicitud) => ({
    id: `${id}-${n}`,
    name: n,
    'aria-invalid': fallas[n] ? true : undefined,
    'aria-describedby': fallas[n] ? `${id}-${n}-e` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => (fallas[n] || e.target.value) && revisar(n),
  });
  const etiqueta = (n: keyof Solicitud, texto: string, opcional = false) => (
    <label htmlFor={`${id}-${n}`} className="mb-1.5 block font-semibold">
      {texto}
      {opcional && <span className="font-normal"> (opcional)</span>}
    </label>
  );
  const falla = (n: keyof Solicitud) =>
    fallas[n] && (
      <p id={`${id}-${n}-e`} className="mt-1.5 text-base font-semibold text-magenta">
        {fallas[n]}
      </p>
    );

  const contenido =
    estado.tipo === 'recibida' ? (
      <>
        <p className="titular t-3">Listo, {estado.nombre}. Ya la tenemos.</p>
        <p className="mt-3 max-w-[48ch]">
          Tu solicitud llegó al estudio. Te contactamos al teléfono que dejaste, en horario de atención: lunes a viernes de 10 a 6 y sábados de 11 a 2.
        </p>
      </>
    ) : estado.tipo === 'whatsapp' ? (
      <>
        <p className="titular t-3">Falta que presiones enviar</p>
        <p className="mt-3 max-w-[48ch]">
          Tu solicitud quedó escrita en WhatsApp. Llega al estudio cuando la envías desde ahí. Si no se abrió,{' '}
          <a href={estado.enlace} target="_blank" rel="noopener" className="enlace font-semibold">
            ábrela aquí
          </a>
          .
        </p>
      </>
    ) : estado.tipo === 'fallo' ? (
      <>
        <p className="titular t-3">Tu solicitud no se envió</p>
        <p className="mt-3 max-w-[48ch]">
          {estado.motivo} Tus datos siguen en el formulario.{' '}
          <a href={estado.enlace} target="_blank" rel="noopener" className="enlace font-semibold" data-evento="whatsapp_click" data-origen="formulario_fallo">
            Mándala por WhatsApp
          </a>{' '}
          o llama al{' '}
          <a href={`tel:${estudio.telefono.enlace}`} className="enlace font-semibold">
            {estudio.telefono.visible}
          </a>
          .
        </p>
      </>
    ) : null;

  return (
    <form
      ref={form}
      id="cotizar"
      action="/api/cotizacion"
      method="post"
      noValidate
      onSubmit={enviar}
      onFocus={() => {
        if (empezado.current) return;
        empezado.current = true;
        cargarReglas();
        registrar('form_start', { formulario: 'cotizacion' });
      }}
      className="scroll-mt-28"
      aria-label="Solicitar cotización"
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {etiqueta('servicio', '¿Qué servicio necesitas?')}
          <select {...campo('servicio')} defaultValue={servicio} required className="campo">
            <option value="" disabled>
              Elige uno
            </option>
            {servicios.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.nombre}
              </option>
            ))}
            <option value={NO_SE}>Todavía no sé</option>
          </select>
          {falla('servicio')}
        </div>
        <div>
          {etiqueta('nombre', 'Tu nombre')}
          <input {...campo('nombre')} type="text" autoComplete="name" required className="campo" />
          {falla('nombre')}
        </div>
        <div>
          {etiqueta('telefono', 'Tu teléfono')}
          <input {...campo('telefono')} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="311 123 4567" required className="campo" />
          {falla('telefono')}
        </div>
        <div>
          {etiqueta('fecha', 'Fecha aproximada', true)}
          <input {...campo('fecha')} type="text" autoComplete="off" placeholder="Mediados de marzo" className="campo" />
          {falla('fecha')}
        </div>
        <div>
          {etiqueta('tipo', 'Tipo de proyecto', true)}
          <select {...campo('tipo')} defaultValue="" className="campo">
            <option value="">Sin especificar</option>
            {tiposDeProyecto.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {falla('tipo')}
        </div>
        <div className="sm:col-span-2">
          {etiqueta('descripcion', 'Cuéntanos qué necesitas', true)}
          <textarea {...campo('descripcion')} rows={4} maxLength={1200} className="campo resize-y" />
          {falla('descripcion')}
        </div>
        <div className="sm:col-span-2">
          {etiqueta('correo', 'Tu correo', true)}
          <input {...campo('correo')} type="email" inputMode="email" autoComplete="email" className="campo" />
          {falla('correo')}
        </div>
        <div className="absolute -left-[999rem]" aria-hidden="true">
          <label>
            No llenes este campo
            <input name="sitio_web" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {/* Sin esto, al presionar se valida el último campo, aparece su error y el botón se mueve bajo el dedo. */}
      <button
        type="submit"
        onMouseDown={(e) => e.preventDefault()}
        className="boton boton-tinta mt-6 w-full sm:w-auto"
        disabled={estado.tipo === 'enviando'}
      >
        {!directo && <IconoWhatsApp />}
        {estado.tipo === 'enviando' ? 'Enviando…' : directo ? 'Enviar solicitud' : 'Enviar por WhatsApp'}
      </button>
      <p className="mt-4 max-w-[56ch] text-base">
        {directo
          ? 'Usamos tus datos solo para responder esta solicitud.'
          : 'Se abre WhatsApp con tu solicitud ya escrita. Usamos tus datos solo para responderte.'}{' '}
        <Link href="/aviso-de-privacidad" className="enlace">
          Aviso de privacidad
        </Link>
      </p>

      {/* Respuesta para quien navega sin JavaScript: la API regresa a #recibida. */}
      <p id="recibida" className="mt-8 hidden border-t-2 border-tinta pt-6 font-semibold target:block">
        Tu solicitud llegó al estudio. Te contactamos al teléfono que dejaste, en horario de atención.
      </p>
      <div ref={aviso} tabIndex={-1} role="status" className={contenido ? 'mt-8 border-t-2 border-tinta pt-6 !outline-none !shadow-none' : ''}>
        {contenido}
      </div>
    </form>
  );
}
