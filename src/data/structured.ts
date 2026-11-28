import { menuSections } from "./menu";
import { absoluteUrl, publicSiteUrl } from "./seo";
import { site } from "./site";

export const restaurantSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description: site.positioning,
  servesCuisine: "Cocina árabe tradicional",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.city,
    addressCountry: "ES",
  },
  ...(publicSiteUrl ? { url: publicSiteUrl, hasMenu: absoluteUrl("/carta/") } : {}),
});

export const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    ...(absoluteUrl(item.path) ? { item: absoluteUrl(item.path) } : {}),
  })),
});

export const menuSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Carta de Alsafir",
  inLanguage: "es",
  hasMenuSection: menuSections.map((section) => ({
    "@type": "MenuSection",
    name: section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
      ...(item.price !== undefined ? { offers: { "@type": "Offer", price: item.price, priceCurrency: "EUR" } } : {}),
    })),
  })),
});
