import { site } from "./site";

export const publicSiteUrl = site.siteUrl ?? import.meta.env.PUBLIC_SITE_URL ?? null;

export const absoluteUrl = (path: string) => (publicSiteUrl ? new URL(path.replace(/^\/+/, ""), publicSiteUrl.endsWith("/") ? publicSiteUrl : `${publicSiteUrl}/`).toString() : undefined);

export const pageMeta = {
  home: {
    title: "Alsafir | Restaurante árabe en Pamplona desde 1995",
    description: "Alsafir, restaurante de cocina árabe tradicional en Pamplona desde 1995. Descubre su carta, su historia y el Solete Guía Repsol.",
    image: "/media/photos/hero-tajin.webp",
  },
  menu: {
    title: "La carta | Cocina árabe tradicional en Pamplona | Alsafir",
    description: "Consulta la carta interior, exterior y de postres de Alsafir, restaurante de cocina árabe tradicional en Pamplona.",
    image: "/media/photos/hummus.webp",
  },
  history: {
    title: "Nuestra historia | Alsafir, Pamplona",
    description: "La historia familiar de Alsafir y su trayectoria desde 1995 como restaurante de cocina árabe tradicional en Pamplona.",
    image: "/media/photos/patrimonio.webp",
  },
  restaurant: {
    title: "El restaurante | Alsafir, Pamplona",
    description: "Conoce el comedor, la terraza, la fachada y los detalles que forman la experiencia de Alsafir en Pamplona.",
    image: "/media/photos/comedor-alsafir.webp",
  },
  recognition: {
    title: "Reconocimientos y prensa | Alsafir",
    description: "Solete Guía Repsol y referencias periodísticas sobre la trayectoria de Alsafir en Pamplona.",
    image: "/media/photos/premios.webp",
  },
  celebrations: {
    title: "Celebraciones y grupos | Alsafir, Pamplona",
    description: "Una página permanente para consultar celebraciones y reuniones en Alsafir. Condiciones pendientes de confirmación.",
    image: "/media/photos/mesa.webp",
  },
  reservations: {
    title: "Reservas | Alsafir, Pamplona",
    description: "Consulta cómo contactar con Alsafir para reservar mesa. El teléfono está pendiente de validación comercial final.",
    image: "/media/photos/mesa.webp",
  },
  contact: {
    title: "Contacto y ubicación | Alsafir, Pamplona",
    description: "Encuentra Alsafir en la calle Castillo de Maya 39, Pamplona. Horarios y datos comerciales pendientes de confirmación.",
    image: "/media/photos/fachada-dia.webp",
  },
} as const;
