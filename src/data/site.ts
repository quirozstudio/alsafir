export type PendingValue<T> = {
  value: T;
  status: "confirmed" | "pending";
  note?: string;
};

export const site = {
  name: "Alsafir",
  descriptor: "Restaurante Árabe",
  positioning: "Restaurante de cocina árabe tradicional",
  city: "Pamplona",
  siteUrl: null as string | null,
  address: {
    street: "Calle Castillo de Maya, 39",
    postalCode: null as string | null,
    status: "pending" as const,
    note: "Las fuentes públicas muestran códigos postales distintos; validar antes de publicar.",
  },
  phone: {
    value: "948 244 584",
    status: "pending" as const,
    note: "Número repetido en las fuentes, pendiente de confirmación comercial.",
  },
  email: {
    value: null as string | null,
    status: "pending" as const,
  },
  reservation: {
    primaryChannel: "phone" as const,
    status: "pending" as const,
    note: "No se integrará WhatsApp ni una reserva automática sin confirmación.",
  },
  recognition: {
    label: "Solete Guía Repsol",
    status: "publicly-documented" as const,
    note: "La vigencia y el recurso gráfico final se validarán antes de la publicación.",
  },
  logo: {
    source: "/media/logotipo.jpg",
    status: "pending-variant-confirmation" as const,
    note: "Se muestra provisionalmente la marca circular original aportada; el wordmark de producción sigue pendiente de confirmación.",
  },
} as const;
