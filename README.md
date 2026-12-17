# Brasa Dorada Express

Sitio web de 7 páginas para una pollería **ficticia** de Comas y Los Olivos.

## Abrir el proyecto

- **Visual Studio 2022:** Archivo → Abrir → Carpeta, y elige `brasa-dorada-express`.
- **Visual Studio Code:** Archivo → Abrir carpeta.

## Ver el sitio

La carta se carga con `fetch`, así que **no funciona abriendo el HTML con doble clic**. Instala [Node.js](https://nodejs.org) y:

- Haz doble clic en `iniciar-sitio.bat`, o
- ejecuta `npm run servidor` y abre http://localhost:5500

## Comandos

| Comando | Para qué |
|---|---|
| `npm install` | Instala Tailwind y sharp (una sola vez) |
| `npm run css` | Compila Tailwind (hazlo si agregas clases nuevas) |
| `npm run imagenes` | Optimiza las imágenes de `img/originales/` |
| `npm test` | Prueba los cálculos y validaciones |
| `node scripts/dominio.js https://tu-sitio` | Pone la URL publicada en metaetiquetas, sitemap y robots |

## Estructura

| Carpeta | Contenido |
|---|---|
| `css/styles.css` | Variables de marca, Flexbox, Grid y puntos de quiebre |
| `css/src/tailwind.css` | Componentes con Tailwind (`css/tailwind.css` es el compilado) |
| `js/main.js` | Menú, acordeón, carrusel y lightbox |
| `js/catalogo.js` | Carga del JSON, filtro e interfaz del pedido |
| `js/pedido.js` | Funciones puras del armador de pedido |
| `js/validacion.js` | Validación del formulario |
| `data/` | Carta (`productos.json`) y costos de delivery (`delivery.json`) |

Para que el pedido llegue a un número concreto, escribe en `data/delivery.json` el campo `whatsapp` con el código de país (51 + 9 dígitos). Vacío, WhatsApp deja elegir el contacto.

## ¿Por qué Tailwind?

Es el framework sugerido en la ficha. Permite adaptar la navegación, los botones y las tarjetas a la paleta de la marca y solo genera el CSS que se usa.

