import type { APIRoute } from "astro";
import { absoluteUrl, publicSiteUrl } from "../data/seo";

export const GET: APIRoute = () => {
  const body = publicSiteUrl ? `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n` : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
