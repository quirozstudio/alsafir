import type { APIRoute } from "astro";
import { absoluteUrl, publicSiteUrl } from "../data/seo";

const spanishRoutes = ["/", "/carta/", "/carta/interior/", "/carta/exterior/", "/carta/postres/", "/nuestra-historia/", "/restaurante/", "/reconocimientos/", "/celebraciones/", "/reservas/", "/contacto/", "/aviso-legal/", "/privacidad/", "/cookies/"];
const localizedPages = ["", "menu", "menu/interior", "menu/exterior", "menu/desserts", "story", "restaurant", "recognition", "celebrations", "reservations", "contact", "legal", "privacy", "cookies"];
const localizedRoutes = ["en", "fr"].flatMap((locale) => localizedPages.map((page) => `/${locale}/${page ? `${page}/` : ""}`));
const routes = [...spanishRoutes, ...localizedRoutes];

export const GET: APIRoute = () => {
  if (!publicSiteUrl) {
    return new Response("Sitemap no disponible en este entorno.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  const urls = routes.map((route) => `  <url><loc>${absoluteUrl(route)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
