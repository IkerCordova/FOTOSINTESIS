# Fotosíntesis: arquitectura del sitio

## Páginas

| Dirección | Para qué sirve |
|---|---|
| `/` | Presenta el estudio, su trabajo y todos los servicios. Termina en cotización |
| `/servicios/xv-anos` | Quien busca "fotógrafo de XV años en Tepic" |
| `/servicios/parejas` | Quien busca "sesión de fotos en pareja en Tepic" |
| `/servicios/titulacion` | Quien busca "fotos para título en Tepic", cerca de la UAN |
| `/servicios/tramites` | Quien busca "fotos para pasaporte, visa y trámites en Tepic" |
| `/servicios/restauracion` | Quien busca "restauración de fotografías en Tepic" |
| `/aviso-de-privacidad` | Obligatorio por pedir datos personales. Es un borrador: necesita revisión legal |
| Cualquier otra | Página de error con salida a servicios y WhatsApp |

Eventos y diseño no tienen página propia: no hay fotos ni detalles públicos suficientes para llenarla sin inventar.

## Orden de la portada

| # | Sección | Qué resuelve | Acción |
|---|---|---|---|
| 01 | Portada | Qué es y dónde está, en una foto suya | Pedir cotización, ver servicios |
| 02 | Qué te pidieron | Una frase que lleva a cada servicio | 9 enlaces directos |
| 03 | Trabajos | Portafolio con filtros y visor | WhatsApp desde cada foto |
| 04 | Servicios | XV años, parejas, titulación, trámites, restauración, eventos y diseño | Un mensaje de WhatsApp distinto para cada uno |
| 05 | Estudio | La luz sobre el logo y cómo llegar | Cómo llegar |
| 06 | Trabajo destacado | El cambio de foco sobre la pareja en los arcos | "Queremos una así" |
| 07 | Opiniones | 4.9 en Google y cuatro reseñas reales | Leerlas en Google |
| 08 | Proceso | Los cinco pasos | Empezar por WhatsApp |
| 09 | Preguntas | Siete dudas que frenan la compra | |
| 10 | Contacto | Formulario, teléfono, horario con estado en vivo, dirección y mapa | Formulario, WhatsApp, llamada, ruta |
| 11 | Pie | Logo, datos y enlaces | WhatsApp |

## Dónde está cada cosa

```
content/      Lo que se edita: datos, servicios, fotos, opiniones y preguntas
fotos/        Originales de las fotos
app/          Páginas, estilos, SEO y la ruta que recibe el formulario
components/   Las secciones. components/servicios tiene una por servicio
lib/          Lógica: 3D del logo, cambio de foco, horario, WhatsApp, validación, envío y medición
scripts/      Preparación de fotos
docs/         Estos documentos
```

## Tecnología

Next.js 16, React 19, TypeScript y Tailwind 4. Las páginas se generan al compilar y solo la ruta del formulario corre en servidor.

| Pieza | Dónde se usa | Cuándo se descarga |
|---|---|---|
| Three.js | Logo en relieve de la entrada y de Estudio | Solo si el equipo tiene tarjeta gráfica y se necesita |
| WebGL2 propio | Cambio de foco | Al acercarse a la sección |
| GSAP | Entrada | Junto con la portada |
| Lenis | Desplazamiento suave | Solo con ratón |
| Zod | Validación del formulario | Al empezar a llenarlo |

No usamos React Three Fiber ni Framer Motion. Hay un solo objeto 3D y pocas animaciones, y cada librería pesa en el celular del cliente.

## Qué pasa en cada equipo

| Situación | Qué ve la persona |
|---|---|
| Equipo con tarjeta gráfica | Entrada 3D, luz sobre el logo y cambio de foco |
| Equipo sin aceleración o con 2 GB de memoria o menos | Entrada con el logo plano, logo fijo y la foto original |
| Equipo que se traba a medio efecto | El efecto se retira solo y queda la foto original |
| Movimiento reducido activado | Sin entrada, sin desplazamiento suave y sin efectos |
| Sin JavaScript | Todo el contenido, y el formulario funciona |
