# Suelos del Norte

Sitio institucional de **Suelos del Norte**, empresa de mantenimiento de espacios verdes para barrios privados, countries y empresas en la zona norte de Buenos Aires.

## Stack

- HTML5 + CSS3 + JavaScript vanilla
- Tipografías: Playfair Display + Inter (Google Fonts)
- Sin dependencias ni build step

## Estructura

```
.
├── index.html        # Página única con todas las secciones
├── css/
│   └── styles.css    # Estilos
├── js/
│   └── main.js       # Carrusel, menú mobile, reveal, formulario
└── assets/           # Imágenes propias (cuando se carguen)
```

## Secciones

1. **Hero** con carrusel automático (5 imágenes) y CTA principal
2. **Servicios** (6 tarjetas)
3. **Clientes** (Rapanui, SC Johnson, Santa Bárbara, Altamira, San Gabriel, etc.)
4. **Nosotros** con propuestas de valor
5. **Galería** masonry de trabajos realizados
6. **CTA banner** intermedio
7. **Contacto** con formulario (mailto) e información
8. **Footer** completo
9. **WhatsApp FAB** flotante

## Cómo correrlo localmente

No requiere build. Cualquiera de estas funciona:

```bash
# Opción 1 — abrir el archivo directo
open index.html

# Opción 2 — servidor local con Python
python3 -m http.server 8000
# luego abrir http://localhost:8000

# Opción 3 — con Node
npx serve .
```

## Personalización

### Imágenes
Las imágenes del carrusel y la galería se cargan desde Unsplash CDN (URLs en `index.html`).
Para reemplazarlas por fotos propias:

1. Subir las imágenes a `assets/`
2. Reemplazar las URLs `https://images.unsplash.com/...` en `index.html`

### Datos de contacto
Editar en `index.html`:

- Teléfono: buscar `+54 11 0000-0000`
- Email: buscar `contacto@suelosdelnorte.com.ar`
- WhatsApp: buscar `wa.me/541100000000`

### Clientes
La grilla de clientes está en la sección `<section id="clientes">` — para agregar o sacar clientes editar las tarjetas `.cliente-card`.

### Colores
Toda la paleta está en `:root` al principio de `css/styles.css`.

## Despliegue

Cualquier hosting estático sirve. Recomendados:

- **GitHub Pages**: activar en `Settings → Pages → Deploy from branch (main)`
- **Netlify** / **Vercel**: drag & drop o conectar el repo
- **Cloudflare Pages**: idem

## Licencia

© Suelos del Norte. Todos los derechos reservados.
