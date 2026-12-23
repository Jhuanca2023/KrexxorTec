# KREXXOR TECH — Sitio web corporativo (v2 · editorial)

Sitio bilingüe ES/EN, responsive (1440 / 768 / 390), en HTML + CSS + JS sin dependencias ni build. La dirección visual es premium corporativa y editorial: fondos claros, fotografía a gran formato, tipografía protagonista (Geist + Manrope), morado #2B0859 para contraste y coral #FF2E54 para la acción. No usa iconos decorativos, 3D ni emojis.

## Ver el sitio
```
node serve.js        # desde D:\KrexxorTec  →  http://127.0.0.1:5173
```
- Inglés: añade `?lang=en` o usa el selector ES/EN (se guarda en localStorage).

## Mapa del sitio y composición de cada página
| Página | Archivo | Composición |
|---|---|---|
| Inicio | `index.html` | Slider fotográfico + tarjeta de cotización. Quiénes somos ( collage orgánico y sello giratorio), servicios editoriales (3 destacados con mockups de navegador/móvil y elementos 3D + 6 en lista con miniaturas circulares), por qué elegirnos, soluciones en tira horizontal, casos, proceso, sectores, tecnologías (marquee) y clientes demostrativos, banda CTA |
| Servicios | `servicios.html#<slug>` | Título gigante + tira de 3 fotos escalonadas, y acordeón índice con foto y detalle |
| Detalle de servicio | `servicio.html?s=<slug>` | 3 composiciones que alternan por servicio (split, blob orgánico, panorámica) y orden de bloques distinto: propuesta de valor, descripción, beneficios, problemas que resuelve, tecnologías, proceso, ejemplos visuales, FAQ y CTA de cotización. Contenido en `KX.svcDetail` (data.js) |
| Soluciones | `soluciones.html#<slug>` | Hero fotográfico, scrollytelling con imagen fija que cambia, antes/después e industrias |
| Casos | `casos.html?cat=<cat>` | Hero con collage orgánico, filtros fijos, caso destacado con mockups y grilla con 4 tipos de tarjeta (blob, panel con móvil, arco, navegador) |
| Detalle de caso | `caso.html?c=<slug>` | Hero a sangre, ficha, reto/solución, tecnologías, galería orgánica con mockup móvil, cifras de ejemplo y CTA |
| Contacto | `contacto.html?servicio=<slug>` · `?tipo=diagnostico` | Lateral fijo (sticky del alto de la pantalla, sin saltos) + formulario con validación, chips, presupuesto, progreso y éxito |
| Compañía | `compania.html#<sección>` (sobre-nosotros, mision, vision, valores, metodologia, equipo) | Menú desplegable "Compañía" en el header. Sobre nosotros, misión y visión, valores, metodología con línea de tiempo y equipo (fotos referenciales) |
| Cotizador inteligente | `cotizador.html` | Solo enlazado desde el footer. Asistente en 4 pasos con transiciones de entrada y salida: 1) qué crear (landing, web corporativa, tienda virtual, CRM, sistema, app), 2) hosting (ya tiene: −S/ 60; necesita: +S/ 60 por año), 3) extras filtrados según el producto elegido, 4) datos con validación. Resumen fijo con total animado, WhatsApp y reinicio. Productos, hosting y extras se editan en el objeto `COT` al inicio del script (`for` indica en qué productos aparece cada extra) |
| Legal | `terminos.html` · `privacidad.html` | Páginas completas con índice lateral; enlazadas desde el footer |
| Sistema de diseño | `design-system.html` | Color, tipografía, botones, formularios, composiciones y clases de movimiento |

## Estructura
```
web/
  assets/css/styles.css   tokens (:root) + componentes + páginas + responsive
  assets/js/data.js       contenido bilingüe: servicios, soluciones, casos, contacto  ← editar aquí
  assets/js/main.js       header y desplegables, menú móvil, footer, i18n, scroll, reveals, transiciones
  assets/img/favicon.svg
```
- **Textos estáticos:** el español va en el HTML y el inglés en `data-en` (`data-en-ph` para placeholders).
- **Textos dinámicos:** objetos `{ es, en }` en `data.js`. Cada servicio, solución y caso tiene su foto (`img`).
- **Movimiento:** `.rv` (aparición), `[data-lines]` (titulares línea a línea, separadas con `<br>`), `.mask` (revelado de foto), `[data-px]` (parallax), `[data-count]` (contadores), `.hscroll` (tira horizontal) y transición de página. Todo se desactiva con `prefers-reduced-motion`.

## Contenido ficticio
Los clientes (AgroNorte, Clínica Moche, etc.) y las cifras de los casos son **demostrativos**. La interfaz los marca como "Casos demostrativos · clientes ficticios" y "Cifras de ejemplo con fines ilustrativos". Sustitúyelos por casos reales antes de publicar. También hay que reemplazar:
- el teléfono, el correo y las URLs de redes en `data.js` y `main.js`;
- las fotos de Unsplash (servidas desde su CDN) por fotografía propia o con licencia confirmada.

## Pendiente para producción
- Conectar los dos formularios (banner y contacto) a un backend. Hoy simulan el envío.
- Políticas de privacidad, términos y libro de reclamaciones.
- Alojar las fotos en el propio servidor (formato WebP/AVIF) en vez de usar el CDN.
