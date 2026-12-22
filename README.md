# GEPIX · landing comercial

Landing de **GEPIX — software de cartelería digital**, producto de la Cooperativa GENEOS.
Versión de desarrollo en GitHub Pages: https://sorensenclara.github.io/web-gepix/ (marcada `noindex` hasta definir el dominio comercial oficial).

Sitio estático, sin dependencias: HTML + CSS + JS. Las rutas son relativas.

## Estructura (dic 2026)

1. Hero (H1 único)
2. El problema que resolvemos
3. Beneficios
4. Cómo funciona + interfaz real (pestañas con capturas reales del panel, ampliables)
5. Gamificación y fidelización
6. Soluciones por rubro
7. Planes y precios (Básico $20.000 · Plus $40.000 · PlusGame $60.000, por mes)
8. Preguntas frecuentes
9. Contacto + brochure + respaldo de GENEOS (formulario de demo por WhatsApp)
10. Footer

## Archivos

- `index.html`: la landing.
- `assets/css/`: `styles.css`, `site.css`, `product.css` (compartidos con las otras webs de GENEOS) y `gepix.css` (todo lo propio de GEPIX).
- `assets/js/`: `main.js`, `site.js`, `product.js` (formulario y preguntas, compartidos) y `gepix.js` (pestañas del visor, ampliación de capturas, botón de WhatsApp).
- `assets/img/gepix/`: imágenes con nombres descriptivos (`gepix-software-carteleria-digital.webp`, `gepix-dashboard.webp`, `gepix-publicidades.webp`, `gepix-gamificacion-qr.webp`, etc.).

## Pendiente

- Fotos reales para los rubros **Comercios y locales** e **Instituciones y organizaciones** (hoy muestran un espacio con ícono).
- Capturas reales de **Playlists** y **Pantallas** para sumar al visor (ver `SHOTS` en el generador).
- Validar 3 respuestas de las preguntas frecuentes (marcadas «Pendiente de validación» en la página).
- Al definir el dominio oficial: quitar `noindex`, actualizar `canonical`, `og:url`, `robots.txt`, `sitemap.xml` y los datos estructurados.

## Ver localmente

```bash
python3 -m http.server 8000
```
