# GEPIX · sitio comercial

Landing comercial de **GEPIX — Cartelería Digital Inteligente**, producto de la Cooperativa GENEOS.
Dominio previsto: **a definir**. Todavía **no está publicada**.

Sitio estático e independiente, con el mismo HTML, CSS y JS compartidos que web-gema, web-gerp, web-geagro, web-gemedical y web-geclub. Las rutas son relativas.

## Estructura

- `index.html`: la landing (hero, problema que resolvemos, beneficios, cómo funciona, gamificación, para quién es, sobre GENEOS, preguntas frecuentes, brochure y formulario de demo).
- `assets/css/`: `styles.css`, `site.css`, `product.css` (compartidos) y `gepix.css` (tema violeta #472769 / fucsia #E44190 del brochure, hero claro y sección de gamificación).
- `assets/js/`: `main.js`, `product.js` (formulario de demo por WhatsApp y preguntas frecuentes) y `site.js`.
- `assets/img/gepix/`: imágenes tomadas del brochure. `assets/img/recursos/`: logotipo GEPIX en color y en blanco (SVG vectorial sacado del brochure).
- `assets/descargas/brochure-gepix.pdf`: brochure comprimido (1,5 MB).
- `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `.github/workflows/pages.yml`.

## Pendiente

- Planes y precios: el brochure no los tiene, así que la página no muestra planes (la pregunta «¿Cuánto cuesta?» deriva al formulario).
- Al definir el dominio: actualizar `canonical`, `og:url`, `robots.txt` y `sitemap.xml`.

## Ver localmente

```bash
python3 -m http.server 8000
```
