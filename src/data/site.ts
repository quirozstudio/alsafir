export type PendingValue<T> = {
  value: T;
  status: "confirmed" | "pending";
  note?: string;
};

export const site = {
  name: "Cafetería Restaurante Alsafir",
  descriptor: "Restaurante Árabe",
  positioning: "Restaurante de cocina árabe tradicional",
  taxId: "72819065-F",
  city: "Pamplona",
  siteUrl: null as string | null,
  address: {
    street: "Calle Castillo de Maya, 39",
    postalCode: "31004",
    region: "Navarra",
    status: "confirmed" as const,
    note: "Datos confirmados por el titular del establecimiento.",
  },
  phone: {
    value: "948 244 584",
    status: "confirmed" as const,
    note: "Número contrastado el 1 de diciembre de 2026 en Guía Repsol, la web antigua del restaurante y varios directorios públicos.",
  },
  email: {
    value: "souadalsafir@hotmail.com",
    status: "confirmed" as const,
  },
  reservation: {
    primaryChannel: "whatsapp" as const,
    number: "680 604 263",
    status: "confirmed" as const,
    note: "Las solicitudes de reserva se envían por WhatsApp con un mensaje previamente rellenado.",
  },
  social: {
    instagram: "https://www.instagram.com/restaurantealsafirpamplona/",
  },
  hours: {
    checkedAt: "2026-12-01",
    note: "Horario contrastado con fuentes públicas actualizadas; los festivos pueden variar y conviene confirmarlos antes de venir.",
    week: [
      { day: "Lunes", hours: "11:30–17:00 · 19:30–01:00" },
      { day: "Martes", hours: "11:30–17:00 · 19:00–01:00" },
      { day: "Miércoles", hours: "11:30–17:00 · 19:00–01:00" },
      { day: "Jueves", hours: "11:30–17:00 · 19:00–01:30" },
      { day: "Viernes", hours: "11:30–17:00 · 19:00–02:00" },
      { day: "Sábado", hours: "11:30–17:00 · 19:00–02:00" },
      { day: "Domingo", hours: "11:30–17:00 · 19:00–01:00" },
    ],
  },
  reviews: {
    url: "https://www.google.com/maps/place/Alsafir/@42.8103803,-1.636764,17z/data=!3m1!5s0xd5093ab2ec5ae7d:0x58365d3ee2e4f0f7!4m8!3m7!1s0xd5093ab279798e9:0x7e672a3159924cbf!8m2!3d42.8103803!4d-1.636764!9m1!1b1!16s%2Fg%2F1tqcmjqb?hl=es&entry=ttu",
    rating: "4,3",
    count: 813,
    checkedAt: "2026-11-29",
  },
  recognition: {
    label: "Solete Guía Repsol",
    status: "publicly-documented" as const,
    note: "El uso gráfico del distintivo queda autorizado por el restaurante; debe utilizarse el recurso oficial correspondiente.",
  },
  logo: {
    source: "/media/logotipo.jpg",
    status: "confirmed" as const,
    note: "Logotipo confirmado por el titular del establecimiento.",
  },
} as const;

export const reservationTimeWindows = [
  { start: "12:30", end: "15:30" },
  { start: "19:30", end: "22:45" },
] as const;

export const whatsappUrl = `https://wa.me/${site.reservation.number.replace(/\s/g, "")}`;
