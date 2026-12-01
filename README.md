# Alsafir — desarrollo integral local

Proyecto web multipágina de Alsafir desarrollado a partir de la estrategia aprobada para la fase integral. La portada, las páginas editoriales, la carta estructurada, el formulario de reservas, los legales y la base técnica SEO están implementados y preparados para GitHub Pages.

## Comandos

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

La portada usa una fotografía gastronómica propia seleccionada para reconstruir la composición aprobada de `img/PRIMERA.OPCION.PNG.jpeg`. El vídeo máster del ritual del té se conserva intacto y se presenta en la zona de postres de la carta. La página de celebraciones está publicada como información de cenas de empresa y grupos bajo reserva; no se anuncian menús especiales.

## Rutas implementadas

`/`, `/carta/`, `/nuestra-historia/`, `/restaurante/`, `/reconocimientos/`, `/celebraciones/`, `/reservas/`, `/contacto/`, `/aviso-legal/`, `/privacidad/`, `/cookies/`, además de las versiones equivalentes en `/en/` y `/fr/`.

## Estado SEO

En local se sirven `robots.txt` y `sitemap.xml` en modo no indexable. El despliegue de GitHub Pages define `PUBLIC_SITE_URL=https://quirozstudio.github.io/alsafir/`, activando canonical, Open Graph absoluto, sitemap y `robots.txt` rastreable.

## Datos pendientes de cliente

El teléfono general `948 244 584` y el canal de reservas por WhatsApp `680 604 263` están confirmados para esta versión. El código postal aparece con valores distintos en fuentes públicas y el correo antiguo no se ha podido validar como canal actual; ambos permanecen sin publicar. También queda pendiente completar la titularidad jurídica, NIF, domicilio legal y contacto para una versión legal definitiva. Las versiones en inglés y francés incluyen navegación, páginas editoriales, reservas, contacto, celebraciones, legales y carta con categorías, platos principales, descripciones visibles y alérgenos traducidos; los nombres culturales o propios de algunos platos se conservan cuando es lo más claro para el cliente.
