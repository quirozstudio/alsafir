import { site } from "./site";

export const publicSiteUrl = site.siteUrl ?? import.meta.env.PUBLIC_SITE_URL ?? null;

export const absoluteUrl = (path: string) => (publicSiteUrl ? new URL(path.replace(/^\/+/, ""), publicSiteUrl.endsWith("/") ? publicSiteUrl : `${publicSiteUrl}/`).toString() : undefined);

export const pageMeta = {
  home: {
    title: "Alsafir | Restaurante árabe en Pamplona desde 1995",
    description: "Alsafir, restaurante de cocina árabe tradicional en Pamplona desde 1995. Descubre su carta, su historia y el Solete Guía Repsol.",
    image: "/media/photos/fachada-dia.webp",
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
    description: "Cenas de empresa, grupos y celebraciones en Alsafir, con la carta habitual y disponibilidad bajo reserva.",
    image: "/media/photos/mesa.webp",
  },
  reservations: {
    title: "Reservas | Alsafir, Pamplona",
    description: "Solicita tu reserva en Alsafir por WhatsApp. Indica nombre, personas, fecha y hora para consultar disponibilidad.",
    image: "/media/photos/mesa.webp",
  },
  contact: {
    title: "Contacto y ubicación | Alsafir, Pamplona",
    description: "Encuentra Alsafir en la calle Castillo de Maya 39, Pamplona. Consulta los horarios visibles en Google Maps y reserva por WhatsApp.",
    image: "/media/photos/fachada-dia.webp",
  },
} as const;
