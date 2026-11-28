# Alsafir — desarrollo integral local

Proyecto web multipágina de Alsafir desarrollado localmente a partir de la estrategia aprobada para la fase integral. La portada, las páginas editoriales, la carta estructurada, los legales y la base técnica SEO están implementados; la publicación queda fuera de alcance.

## Comandos

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

La portada usa una fotografía gastronómica propia seleccionada para reconstruir la composición aprobada de `img/PRIMERA.OPCION.PNG.jpeg`. El vídeo máster del ritual del té se conserva intacto y no se utiliza en el hero ni en otra zona de esta versión. La campaña de celebraciones permanece en preview no publicable hasta confirmación comercial. No hay publicación, commit ni push asociados a esta fase.

## Rutas implementadas

`/`, `/carta/`, `/nuestra-historia/`, `/restaurante/`, `/reconocimientos/`, `/celebraciones/`, `/reservas/`, `/contacto/`, `/aviso-legal/`, `/privacidad/`, `/cookies/` y `404`.

## Estado SEO

En local se sirven `robots.txt` y `sitemap.xml` en modo no indexable porque todavía no existe un dominio público confirmado. Al definir `PUBLIC_SITE_URL` se activan canonical, Open Graph absoluto, sitemap y `robots.txt` rastreable.
