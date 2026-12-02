import { menuSections, type MenuSource } from "./menu";
import { localizedMenuItems, localizedSectionTitles, type SiteLocale } from "./locales";
import { absoluteUrl, publicSiteUrl } from "./seo";
import { site } from "./site";
import { siteBase } from "./urls";

const schemaUrl = (path: string) => absoluteUrl(siteBase && path.startsWith(`${siteBase}/`) ? path.slice(siteBase.length) : path);

export const restaurantSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  taxID: site.taxId,
  description: site.positioning,
  servesCuisine: "Cocina árabe tradicional",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.city,
    addressRegion: site.address.region,
    addressCountry: "ES",
  },
  telephone: site.phone.value,
  email: site.email.value,
  sameAs: [site.social.instagram],
  ...(publicSiteUrl ? { url: publicSiteUrl, hasMenu: absoluteUrl("/carta/") } : {}),
});

export const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    ...(schemaUrl(item.path) ? { item: schemaUrl(item.path) } : {}),
  })),
});

export const menuSchema = (locale: "es" | SiteLocale = "es", source?: MenuSource) => ({
  "@context": "https://schema.org",
  "@type": "Menu",
  name: locale === "en" ? "Alsafir menu" : locale === "fr" ? "Carte d'Alsafir" : "Carta de Alsafir",
  inLanguage: locale,
  hasMenuSection: menuSections.filter((section) => !source || section.source === source).map((section) => ({
    "@type": "MenuSection",
    name: locale === "es" ? section.title : localizedSectionTitles[locale][section.id as keyof typeof localizedSectionTitles[SiteLocale]] ?? section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: locale === "es" ? item.name : (localizedMenuItems[locale] as Record<string, readonly [string, string?]>)[item.id]?.[0] ?? item.name,
      ...((locale === "es" ? item.description : (localizedMenuItems[locale] as Record<string, readonly [string, string?]>)[item.id]?.[1] ?? item.description) ? { description: locale === "es" ? item.description : (localizedMenuItems[locale] as Record<string, readonly [string, string?]>)[item.id]?.[1] ?? item.description } : {}),
      ...(item.price !== undefined ? { offers: { "@type": "Offer", price: item.price, priceCurrency: "EUR" } } : {}),
    })),
  })),
});
