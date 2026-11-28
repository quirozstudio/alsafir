export const homeValues = [
  { label: "Cocina casera", detail: "y tradicional", icon: "leaf" },
  { label: "Recetas", detail: "de nuestra tierra", icon: "bowl" },
  { label: "Trato cercano", detail: "y familiar", icon: "people" },
] as const;

export const homeSpecialties = [
  {
    name: "Cuscús y tajines",
    description: "Sémolas, guisos y especias de nuestra carta.",
    image: "/media/photos/cuscus.webp",
    alt: "Cuscús servido en un tajín en Alsafir",
  },
  {
    name: "Sabores que reúnen",
    description: "Una mesa pensada para compartir sin prisa.",
    image: "/media/photos/comedor-alsafir.webp",
    alt: "Comedor de Alsafir preparado con mesas y flores",
  },
  {
    name: "Dulce final",
    description: "Postres árabes y sobremesas con carácter.",
    image: "/media/photos/postre-datiles.webp",
    alt: "Postre de dátiles con caramelo y sésamo",
  },
] as const;
