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

export const homeGallery = [
  { src: "/media/photos/terraza.webp", alt: "Terraza exterior de Alsafir bajo los árboles", label: "La terraza" },
  { src: "/media/photos/samosas.webp", alt: "Samosas doradas servidas con salsa", label: "Para compartir" },
  { src: "/media/photos/dips.webp", alt: "Dips árabes servidos en vajilla decorada", label: "Sabores de la mesa" },
  { src: "/media/photos/pastel-datiles.webp", alt: "Pastel de dátiles con caramelo y sésamo", label: "El dulce final" },
  { src: "/media/photos/vinos.webp", alt: "Vinos marroquíes junto al menú de Alsafir", label: "La sobremesa" },
] as const;
