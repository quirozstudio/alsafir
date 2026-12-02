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

## Datos confirmados de cliente

El titular ha confirmado el nombre comercial `Cafetería Restaurante Alsafir`, la dirección `Castillo de Maya, 39`, el código postal `31004`, Pamplona (Navarra), el NIF `72819065-F`, el teléfono `948 244 584`, el correo `souadalsafir@hotmail.com`, los horarios, precios, alérgenos y el logotipo. Las políticas legales están implementadas en español, inglés y francés. Las versiones en inglés y francés incluyen navegación, páginas editoriales, reservas, contacto, celebraciones, legales y carta con categorías, platos principales, descripciones visibles y alérgenos traducidos; los nombres culturales o propios de algunos platos se conservan cuando es lo más claro para el cliente.
