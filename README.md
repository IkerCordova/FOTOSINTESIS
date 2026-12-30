# Fotosíntesis

Sitio web del estudio fotográfico Fotosíntesis, en Tepic, Nayarit.

## Ejecutar en tu computadora

Necesitas Node 20.9 o más reciente.

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:3000. Para verlo como quedará publicado:

```bash
npm run build && npm run start
```

La entrada se muestra una vez cada 7 días. Para verla de nuevo, abre una ventana de incógnito.

## Publicar en Vercel

1. Ten el código en un repositorio de GitHub.
2. En vercel.com elige **Add New > Project** e importa el repositorio. No cambies ninguna opción de compilación.
3. En **Settings > Environment Variables** agrega las variables de la tabla de abajo.
4. Presiona **Deploy**.
5. En **Settings > Domains** conecta el dominio y vuelve a publicar con `NEXT_PUBLIC_SITE_URL` ya puesta.

También funciona en cualquier servidor con Node: `npm ci`, `npm run build` y `npm run start`.

## Variables

Todas son opcionales para probar. Copia `.env.example` como `.env.local` y llena lo que necesites. **Después de cambiar cualquiera hay que volver a compilar.**

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Dirección final del sitio, por ejemplo `https://fotosintesis.mx`. Necesaria para SEO y para compartir |
| `NEXT_PUBLIC_WHATSAPP` | Cambia el WhatsApp de todo el sitio. Sin ella usa 523114569006 |
| `RESEND_API_KEY`, `CORREO_DESTINO`, `CORREO_REMITENTE` | Recibir el formulario por correo |
| `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRETO` | Recibir el formulario en un CRM, Make, Zapier, n8n o Google Sheets |
| `NEXT_PUBLIC_GA_ID` | Activa Google Analytics 4 y su aviso de consentimiento |

## Cambios de todos los días

| Quiero cambiar | Archivo |
|---|---|
| Teléfono, horario, dirección, calificación de Google | `content/estudio.ts` |
| Días cerrados | `cierres`, en `content/estudio.ts` |
| Servicios, textos, medidas y mensajes de WhatsApp | `content/servicios.ts` |
| Preguntas frecuentes | `content/preguntas.ts` |
| Opiniones | `content/opiniones.ts` |

### Avisar un cierre

```ts
cierres: [{ desde: '2027-12-14', hasta: '2028-01-03', motivo: 'vacaciones de Navidad' }],
```

### Agregar una foto

1. Copia el original en `fotos/originales/`, con nombre en minúsculas y sin espacios: `xv-rio.jpg`.
2. Ejecuta el comando de abajo. Ajusta el tamaño y borra la ubicación GPS de la foto.
3. Agrega una línea en `content/fotos.ts` con ese nombre, una descripción y la categoría.

```bash
npm run fotos
```

Usa fotos de 2000 píxeles o más en el lado largo. El comando avisa si alguna es muy chica.

## Documentos

- [Arquitectura](docs/03-arquitectura.md)
- [Resultados de pruebas](docs/05-pruebas.md)

La investigación, la estrategia comercial y la lista de pendientes son internas. No se suben a este repositorio, que es público.
