export const dancePasses = [
  {
    key: "danza-vientre-19",
    label: "Sábado 19 de diciembre · 15:00",
    detail: "Comidas",
    startsAt: "2026-12-19T15:00:00+01:00",
    notes: "Actuación de danza del vientre · sábado 19 de diciembre a las 15:00.",
  },
  {
    key: "danza-vientre-26",
    label: "Sábado 26 de diciembre · 22:00",
    detail: "Cenas",
    startsAt: "2026-12-26T22:00:00+01:00",
    notes: "Actuación de danza del vientre · sábado 26 de diciembre a las 22:00.",
  },
] as const;

export const isDancePassOpen = (startsAt: string, now = Date.now()) =>
  now < Date.parse(startsAt);
