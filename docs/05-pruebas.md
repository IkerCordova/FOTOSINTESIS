# Fotosíntesis: resultados de pruebas

Fecha: 30 de diciembre de 2026. Probamos la versión de producción en Chromium. Lighthouse mide un celular de gama media con red 4G lenta simulada.

## Rendimiento y calidad

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | Imagen principal (LCP) | Bloqueo (TBT) | Saltos (CLS) |
|---|---|---|---|---|---|---|---|
| Inicio, celular | 100 | 100 | 100 | 100 | 1.4 s | 70 ms | 0 |
| Inicio, escritorio | 100 | 100 | 100 | 100 | 0.3 s | 0 ms | 0 |
| XV años | 97 | 100 | 100 | 100 | 2.4 s | 90 ms | 0 |
| Parejas | 99 | 100 | 100 | 100 | 2.0 s | 80 ms | 0 |
| Titulación | 99 | 100 | 100 | 100 | 0.9 s | 130 ms | 0 |
| Trámites | 100 | 100 | 100 | 100 | 0.9 s | 70 ms | 0 |
| Restauración | 99 | 100 | 100 | 100 | 1.7 s | 110 ms | 0 |

- Lighthouse corre sin tarjeta gráfica, así que mide la entrada plana. En equipos con gráfica se descarga también el 3D, después de la portada.
- Con el procesador 4 veces más lento, la respuesta más tardada a un toque fue de 104 ms. El límite recomendado es 200 ms.

## Qué se probó

| Prueba | Resultado |
|---|---|
| Enlaces internos y anclas en 7 páginas | 0 rotos |
| Errores de consola en 7 páginas | 0 |
| Accesibilidad automática (axe, WCAG 2.2 AA) en 7 páginas y 2 tamaños, menú y visor | 0 fallas |
| Contraste del texto de la portada medido sobre los píxeles de la foto, en 5 tamaños | Cumple en todos |
| Desborde horizontal en 6 páginas y 18 anchos, de 280 a 2560 px | Ninguno |
| Traslapes en la portada en 34 tamaños | Ninguno. En 640 × 400 hay que bajar un poco para ver los botones |
| Zoom al 400 % y texto al 200 % | Sin desborde |
| Entrada 3D y entrada plana, cuadro por cuadro | Terminan y dejan el logo en el menú |
| Omitir la entrada, y que no se repita | Funciona |
| Sin gráfica, equipo lento, movimiento reducido y sin JavaScript | El contenido y el formulario siguen disponibles |
| Portafolio: filtros, teclado, deslizar, pantalla completa y regreso del foco | Funciona |
| Mensajes de WhatsApp de cada servicio, foto y formato | Número y texto correctos |
| Horario en 11 momentos, con cierre de vacaciones | Correcto |
| Mapa de Google | Carga con el punto en la dirección |
| `npm run fotos` | Funciona |

## Formulario

| Caso | Resultado |
|---|---|
| Vacío o con datos malos | Marca cada campo y lleva al primero |
| Sin integración | Abre WhatsApp con el mensaje completo y avisa que falta enviarlo |
| Con CRM de prueba | Llegan los datos con el origen de la visita y firma válida. Confirma el envío |
| CRM caído o sin internet | Avisa que no se envió y conserva los datos |
| Robots, servicio inventado, texto enorme, datos rotos | Rechazados |
| Más de 5 envíos en 10 minutos | Bloqueados |

El CRM fue un servidor de prueba local. **El envío por Resend está programado, pero no se probó** porque requiere una cuenta.

## Qué se corrigió durante las pruebas

- El botón de pantalla completa no hacía nada, porque el navegador no la permite sobre un diálogo.
- La entrada 3D trababa equipos sin gráfica. Ahora usan la versión plana.
- El botón de enviar se movía al aparecer un error y el toque se perdía.
- El titular perdía contraste sobre el cielo en celular horizontal y tabletas.
- Una animación de las fotos no se alcanzaba a ver y las cortaba al imprimir. Se quitó.
- La página de XV años tardaba 2.9 s en mostrar la foto principal.

## Lo que no se probó

- Teléfonos físicos, Safari y Firefox. Conviene abrir el sitio en un iPhone y un Android antes de anunciarlo.
- El 3D en una tarjeta gráfica real. Aquí se dibujó con el procesador, así que revisamos cómo se ve, no qué tan fluido corre.
- Que el WhatsApp 311 456 9006 conteste. Manda un mensaje de prueba antes de publicar.
- Google Analytics con una cuenta real. Se verificó que los eventos se generan y que nada se carga sin permiso.

## Calificación de diseño

La puse yo mismo, así que tómala como provisional. El mínimo para entregar es 85.

| Criterio | Peso | Puntos | Por qué |
|---|---|---|---|
| Dirección | 12 | 11 | Todo sale del logo, los colores y las fotos del estudio |
| Originalidad | 10 | 9 | El logo en relieve, el índice escrito y el paquete a escala |
| Calidad visual | 10 | 9 | Revisada en 13 tamaños |
| Realismo 3D | 8 | 7 | Sombras y material creíbles. Falta verlo en gráfica real |
| Animación | 8 | 7 | Tres momentos con propósito |
| Tipografía | 8 | 7 | Una familia, con escala muy contrastada |
| Fotografía | 6 | 5 | Fotos excelentes, pero solo cinco en el portafolio |
| Celular | 10 | 9 | Diseño propio para vertical. Falta un teléfono físico |
| Velocidad | 8 | 8 | 97 a 100 |
| Accesibilidad | 6 | 6 | 0 fallas |
| SEO | 4 | 3 | Completo. Falta el dominio |
| Conversión | 6 | 5 | Cada foto y servicio lleva a WhatsApp. Faltan precios |
| Código | 4 | 4 | Tipos sin errores y contenido separado |
| **Total** | **100** | **90** | |
