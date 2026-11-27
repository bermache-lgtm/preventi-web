# PREVENTI PERÚ – Sitio web

Sitio estático (HTML, CSS y JavaScript, sin dependencias) de PREVENTI PERÚ: consultoría HSE, inocuidad alimentaria y alquiler de equipos topográficos.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `preventi-web`), público.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (`index.html` debe quedar en la raíz).
3. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y guarda.
4. En 1–2 minutos el sitio estará en `https://TU-USUARIO.github.io/preventi-web/`.

### Dominio propio (opcional)
En **Settings → Pages → Custom domain** escribe `www.preventiperu.com` y, en tu proveedor de dominio, crea un registro **CNAME** de `www` apuntando a `TU-USUARIO.github.io`.

## Estructura
- `index.html`, `nosotros.html`, `optimizacion-iperc.html`, `inocuidad-alimentaria.html`, `alquiler-equipos-topograficos.html`, `equipo-y-experiencia.html`, `contacto.html`, `privacidad.html`, `libro-de-reclamaciones.html`
- `assets/site.css`, `assets/site.js`
- `img/` fotografías (WebP) y logotipos (PNG)

## Pendientes antes de publicar
- Completar razón social, RUC y domicilio en `privacidad.html` y `libro-de-reclamaciones.html`.
- Los formularios preparan el mensaje para WhatsApp o correo. Para recibirlos directamente en el correo, conectar un servicio de formularios (por ejemplo Formspree).
- Reemplazar las fotos de referencia por fotografías propias cuando estén disponibles.
