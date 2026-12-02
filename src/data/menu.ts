export type MenuSource = "interior" | "exterior" | "postres";
export type Allergen =
  | "lupin"
  | "dairy"
  | "celery"
  | "molluscs"
  | "gluten"
  | "mustard"
  | "nuts"
  | "fish"
  | "sesame"
  | "peanuts"
  | "crustaceans"
  | "soy"
  | "eggs"
  | "sulfites";

export type AllergenEvidence = "icons-in-source-mapped" | "none-in-source" | "not-shown";

export const allergenCatalog: readonly { id: Allergen; label: string; short: string }[] = [
  { id: "lupin", label: "Altramuces", short: "Alt" },
  { id: "dairy", label: "Lácteos", short: "Lác" },
  { id: "celery", label: "Apio", short: "Api" },
  { id: "molluscs", label: "Moluscos", short: "Mol" },
  { id: "gluten", label: "Gluten", short: "Glu" },
  { id: "mustard", label: "Mostaza", short: "Mos" },
  { id: "nuts", label: "Frutos de cáscara", short: "FrC" },
  { id: "fish", label: "Pescados", short: "Pes" },
  { id: "sesame", label: "Granos de sésamo", short: "Sés" },
  { id: "peanuts", label: "Cacahuetes", short: "Cac" },
  { id: "crustaceans", label: "Crustáceos", short: "Cru" },
  { id: "soy", label: "Soja", short: "Soj" },
  { id: "eggs", label: "Huevos", short: "Hue" },
  { id: "sulfites", label: "Sulfitos, dióxido de azufre", short: "Sul" },
] as const;

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price?: number;
  priceLabel?: string;
  source: MenuSource;
  sourcePage: number;
  allergenEvidence: AllergenEvidence;
  allergens: readonly Allergen[];
  allergenStatus: "confirmed-in-source";
};

export type MenuSection = {
  id: string;
  title: string;
  source: MenuSource;
  sourcePages: readonly number[];
  items: readonly MenuItem[];
};

const food = (
  id: string,
  name: string,
  source: MenuSource,
  sourcePage: number,
  price: number | undefined,
  description?: string,
  allergenEvidence: AllergenEvidence = "none-in-source",
): MenuItem => ({
  id,
  name,
  description,
  price,
  source,
  sourcePage,
  allergenEvidence,
  allergens: [],
  allergenStatus: "confirmed-in-source",
});

const madeToOrder = (
  id: string,
  name: string,
  sourcePage: number,
  description: string,
): MenuItem => ({
  ...food(id, name, "interior", sourcePage, undefined, description),
  priceLabel: "S/M",
});

export const menuSources = {
  interior: {
    file: "cartas/Carta dentro.pdf",
    pages: 16,
    note: "Carta de sala: cocina, degustación y vinos.",
  },
  exterior: {
    file: "cartas/Carta fuera.pdf",
    pages: 4,
    note: "Carta breve para exterior, picoteo, brochetas, bocadillos y bebidas.",
  },
  postres: {
    file: "cartas/Carta postres.pdf",
    pages: 4,
    note: "Carta específica de postres y cafés.",
  },
} as const;

export type MenuGroupId =
  | "share"
  | "kitchen"
  | "grill"
  | "experiences"
  | "drinks"
  | "outdoor-share"
  | "outdoor-grill"
  | "sandwiches"
  | "desserts";

export type MenuGroup = {
  id: MenuGroupId;
  source: MenuSource;
  sectionIds: readonly string[];
};

/**
 * A second layer of navigation keeps the source menus faithful to the PDFs
 * while giving visitors a shorter, more useful way to scan the offer.
 */
export const menuGroups: Readonly<Record<MenuSource, readonly MenuGroup[]>> = {
  interior: [
    { id: "share", source: "interior", sectionIds: ["entremeses", "ensaladas-sopas", "aperitivos"] },
    { id: "kitchen", source: "interior", sectionIds: ["platos-vapor", "tajines"] },
    { id: "grill", source: "interior", sectionIds: ["brasa"] },
    { id: "experiences", source: "interior", sectionIds: ["por-encargo", "menus-degustacion"] },
    { id: "drinks", source: "interior", sectionIds: ["vinos-y-bebidas"] },
  ],
  exterior: [
    { id: "outdoor-share", source: "exterior", sectionIds: ["fritos-exterior", "para-picar-exterior"] },
    { id: "outdoor-grill", source: "exterior", sectionIds: ["brochetas-exterior"] },
    { id: "sandwiches", source: "exterior", sectionIds: ["bocadillos-exterior"] },
  ],
  postres: [{ id: "desserts", source: "postres", sectionIds: ["postres"] }],
};

export const grillItemIds = [
  "kabab",
  "dajaj",
  "kefta",
  "kabab-variado",
  "chuleton",
  "solomillo",
  "dloo",
  "brocheta-kabab",
  "brocheta-dajaj",
  "brocheta-kefta",
] as const;

const menuSectionsBase: readonly MenuSection[] = [
  {
    id: "entremeses",
    title: "Entremeses",
    source: "interior",
    sourcePages: [3],
    items: [
      food("pan-arabe-interior", "Pan árabe", "interior", 3, 1.4, "Pan árabe tradicional"),
      food("shanclish", "Shanclish en aceite (2 und)", "interior", 3, 8, "Queso árabe con especias, aceite, tomate y perejil"),
      food("lebna", "Lebna (2 und)", "interior", 3, 8, "Queso árabe blanco en aceite y tomate"),
      food("lebna-sesamo-negro", "Lebna con sésamo negro (2 und)", "interior", 3, 8, "Queso árabe con sésamo negro y tomate"),
      food("surtido-tres-quesos", "Surtido de los 3 quesos anteriores", "interior", 3, 12, "Selección de los tres quesos anteriores"),
      food("hummus", "Hummus", "interior", 3, 11.5, "Crema fría de garbanzos y sésamo"),
      food("hummus-cordero", "Hummus con cordero", "interior", 3, 14, "Crema de garbanzos con cordero y piñones"),
      food("baba-ganush", "Baba ganush", "interior", 3, 11.5, "Crema fría de berenjena asada y sésamo"),
      food("crema-variada", "Crema variada", "interior", 3, 12, "Mitad hummus y mitad baba ganush"),
      food("mohamara", "Mohamara", "interior", 3, 13, "Crema de pimiento rojo, nueces y sirope de granadina"),
      food("variacion-tres-cremas", "Variación de las tres cremas", "interior", 3, 14, "Combinación de hummus, baba ganush y mohamara"),
    ],
  },
  {
    id: "ensaladas-sopas",
    title: "Ensaladas y sopas",
    source: "interior",
    sourcePages: [4],
    items: [
      food("ensalada-machuia", "Ensalada Machuía", "interior", 4, 12.8, "Lechuga, tomate, pimiento y cebolla asada"),
      food("ensalada-tuma", "Ensalada Tuma", "interior", 4, 12.8, "Lechuga, pimientos asados"),
      food("ensalada-albadia", "Ensalada Albadia", "interior", 4, 12.8, "Lechuga, remolacha y zanahoria"),
      food("ensalada-lebna", "Ensalada de Lebna", "interior", 4, 13, "Lechuga, queso, pepino y tomate"),
      food("ensalada-alsafir", "Ensalada Alsafir", "interior", 4, 15, "Mezcla de las ensaladas anteriores"),
      food("tabule", "Tabulé", "interior", 4, 13, "Lechuga, sémola, limón, perejil, tomate y hierbabuena"),
      food("ensalada-naranja", "Ensalada de naranja", "interior", 4, 13, "Lechuga, remolacha y naranjas"),
      food("ensalada-fatuch", "Ensalada Fatuch", "interior", 4, 15, "Lechuga, pepino, sumak, rábanos, tomate, cebolla y pan árabe frito"),
      food("ensalada-mixta", "Ensalada mixta", "interior", 4, 12, "Selección de ensalada con verduras variadas"),
      food("sopa-harira", "Sopa Harira", "interior", 4, 12, "Sopa marroquí con cordero y huevo"),
      food("sopa-tripolina", "Sopa Tripolina", "interior", 4, 12, "Sopa de cordero y hierbabuena"),
      food("sopa-garbanzos-pollo", "Sopa de garbanzos y pollo", "interior", 4, 10, "Sopa de garbanzos con pollo"),
    ],
  },
  {
    id: "aperitivos",
    title: "Aperitivos",
    source: "interior",
    sourcePages: [5],
    items: [
      food("falafel-interior", "Falafel (4 und)", "interior", 5, 11, "Fritos de verdura y garbanzos"),
      food("kebba", "Kebba (3 und)", "interior", 5, 12, "Fritos de sémola, rellenos de carne picada y piñones"),
      food("warak-dawali-interior", "Warak Dawali (4 und)", "interior", 5, 11, "Hoja de uva rellena de arroz"),
      food("buruk-interior", "Buruk (3 und)", "interior", 5, 12, "Brick rellenos de pollo"),
      food("briwat-queso", "Briwat rellenos de queso (2 und)", "interior", 5, 12, "Brick rellenos de queso"),
      food("kananet-interior", "Kananet (2 und)", "interior", 5, 12, "Brick relleno de carne, piñones y arroz"),
      food("brick-pescado", "Brick relleno de pescado (2 und)", "interior", 5, 12, "Brick relleno de pescado blanco, gamba, mejillón y calamar al horno"),
      food("dybinjal", "Dybinjal (2 und)", "interior", 5, 12.5, "Berenjena rellena con queso, mejillones y aceitunas"),
      food("asdaf", "Asdaf (3 brochetas)", "interior", 5, 12, "Mejillones rebozados"),
      food("embaten", "Embaten (2 und)", "interior", 5, 12, "Patatas rellenas de carne picada"),
      food("full-mudamas", "Full Mudamas", "interior", 5, 12, "Habas al estilo egipcio"),
    ],
  },
  {
    id: "platos-vapor",
    title: "Platos al vapor",
    source: "interior",
    sourcePages: [6],
    items: [
      food("cus-cus-bidajaj", "Cus-cus Bidajaj", "interior", 6, 18.5, "Sémola de trigo con pollo, pasas y almendra"),
      food("cus-cus-zabibe", "Cus-cus Zabibe", "interior", 6, 19.5, "Sémola de trigo con ternera, pasas y almendras"),
      food("cus-cus-vegetal", "Cus-cus Vegetal", "interior", 6, 18.5, "Sémola de trigo con verduras"),
      food("cus-cus-alsafir", "Cus-cus Alsafir", "interior", 6, 21, "Sémola de trigo con cordero y verduras"),
      food("cus-cus-royal", "Cus-cus Royal", "interior", 6, 24, "Sémola de trigo, brocheta de cordero, kefta, pollo, verduras y almendras"),
      food("cus-cus-agadir", "Cus-cus Agadir", "interior", 6, 20.5, "Sémola de trigo con verduras y pescados"),
      food("arroz-embajar", "Arroz Embajar", "interior", 6, 16.5, "Arroz con pollo, pasas y almendras"),
      food("fideos-embajar", "Fideos Embajar", "interior", 6, 17.5, "Fideos con cordero, piñones y almendras"),
    ],
  },
  {
    id: "brasa",
    title: "Platos a la brasa",
    source: "interior",
    sourcePages: [7],
    items: [
      food("kabab", "Kabab (3 und)", "interior", 7, 19.5, "Brocheta de cordero a la brasa con verdura y arroz"),
      food("dajaj", "Dajaj (3 und)", "interior", 7, 18, "Brocheta de pollo a la brasa con verdura y arroz"),
      food("kefta", "Kefta (3 und)", "interior", 7, 16.5, "Brocheta de carne picada a la brasa con arroz"),
      food("kabab-variado", "Kabab variado", "interior", 7, 18.5, "Brocheta de cordero, ternera y pollo a la brasa con arroz"),
      food("chuleton", "Chuletón (600 gr. aprox.)", "interior", 7, 29, "Chuletón de buey a la brasa con o sin especias"),
      food("solomillo", "Solomillo", "interior", 7, 26, "Ternera a la brasa con o sin especias"),
      food("dloo", "Dloo", "interior", 7, 23, "Costillas de cordero a la brasa, con o sin especias"),
    ],
  },
  {
    id: "tajines",
    title: "Tajines",
    source: "interior",
    sourcePages: [8],
    items: [
      food("tajin-cordero-almendras", "Tajín de cordero con almendras", "interior", 8, 21, "Guiso típico con salsa de almendras y huevo"),
      food("tajin-cordero-limon", "Tajín de cordero al limón", "interior", 8, 21, "Guiso típico con salsa de tomate y limón"),
      food("tajin-cordero-ciruela-pinones", "Tajín de cordero con ciruela y piñones", "interior", 8, 21.8, "Guiso típico con salsa de ciruelas"),
      food("tajin-cordero-datiles-nueces", "Tajín de cordero con dátiles y nueces", "interior", 8, 21.8, "Guiso típico con carne picada, tomate y huevos"),
      food("tajin-kefta", "Tajín de kefta", "interior", 8, 17, "Guiso típico con carne picada, tomate y huevos"),
      food("tajin-ternera-ciruelas", "Tajín de ternera y ciruelas", "interior", 8, 18.5, "Guiso típico con salsa de ciruelas"),
      food("tajin-pollo-limon-pasas", "Tajín de pollo al limón y pasas", "interior", 8, 17, "Guiso típico con salsa de limón al horno"),
      food("tajin-pollo-mecharmel", "Tajín de pollo Mecharmel", "interior", 8, 17, "Guiso típico con salsa de perejil y cebolla"),
      food("pastela-individual", "Pastela individual", "interior", 8, 16, "Hojaldre relleno de pollo con almendras y canela al horno"),
      food("langostinos-harisa", "Langostinos en salsa de harisa (8 und)", "interior", 8, 20, "Salsa de tomate y limón, con o sin picante"),
      food("langostinos-plancha", "Langostinos a la plancha (8 und)", "interior", 8, 19, "Langostinos cocinados a la plancha"),
    ],
  },
  {
    id: "por-encargo",
    title: "Platos por encargo",
    source: "interior",
    sourcePages: [9],
    items: [
      madeToOrder("cordero-asado-arabe", "Cordero asado al estilo árabe", 9, "Los pedidos se deben hacer con dos días de antelación."),
      madeToOrder("cordero-asado-relleno", "Cordero asado relleno", 9, "Relleno de carne picada y piñones. Los pedidos se deben hacer con dos días de antelación."),
      madeToOrder("musaka", "Musaka", 9, "Berenjena con queso, bechamel y carne de ternera o cordero, o vegetales. Los pedidos se deben hacer con dos días de antelación."),
    ],
  },
  {
    id: "menus-degustacion",
    title: "Menú degustación",
    source: "interior",
    sourcePages: [10, 11],
    items: [
      food("menu-degustacion-1", "Menú 1", "interior", 10, 46, "Ensalada Alsafir, fritos variados, kebab variado y brocheta de cordero y pollo. Para 2 personas."),
      food("menu-degustacion-2", "Menú 2", "interior", 10, 47, "1/2 cremas variadas, 1/2 ensalada Alsafir, cus-cus Zabibe y kebab variado. Para 2 personas."),
      food("menu-degustacion-3", "Menú 3", "interior", 10, 47, "Shanclish y lebna, 1/2 cremas variadas, 1/2 ensalada Alsafir, 2 falafel, 2 hojas de uva y cus-cus vegetal. Para 2 personas."),
      food("menu-degustacion-4", "Menú 4", "interior", 11, 51, "Ensalada tabulé o ensalada Alsafir, Kananet y tajín de cordero con ciruela y piñones. Para 2 personas."),
      food("menu-degustacion-5", "Menú 5", "interior", 11, 53, "1/2 cremas variadas, 1/2 ensalada Alsafir, fritos variados, 2 falafel, 2 buruk y cus-cus Royal. Para 2 personas."),
    ],
  },
  {
    id: "vinos-y-bebidas",
    title: "Vinos y bebidas",
    source: "interior",
    sourcePages: [12, 13, 14, 15],
    items: [
      food("vino-arabe-tinto", "Vino árabe", "interior", 13, 19, undefined, "not-shown"),
      food("nekeas-la-fuente", "Nekeas La Fuente", "interior", 13, 16, "D.O. Navarra", "not-shown"),
      food("gran-feudo-tinto", "Gran Feudo", "interior", 13, 16, "D.O. Navarra", "not-shown"),
      food("principe-viana", "Príncipe de Viana Vendimia Seleccionada", "interior", 13, 17, "D.O. Navarra", "not-shown"),
      food("ochoa-origen", "Ochoa Origen", "interior", 13, 18.5, "D.O. Navarra", "not-shown"),
      food("inurrieta-400", "Inurrieta 400", "interior", 13, 18.5, "D.O. Navarra", "not-shown"),
      food("pago-cirsus", "Pago de Cirsus Vendimia Seleccionada", "interior", 13, 21, "D.O. Navarra", "not-shown"),
      food("albret-balcon", "Albret El Balcón", "interior", 13, 21, "D.O. Navarra", "not-shown"),
      food("nekeas-olivos", "Nekeas Los Olivos", "interior", 13, 18, "D.O. Navarra Reserva", "not-shown"),
      food("gran-feudo-reserva", "Gran Feudo", "interior", 13, 20, "D.O. Navarra Reserva", "not-shown"),
      food("finca-san-martin", "Finca San Martín", "interior", 13, 16.5, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("el-coto", "El Coto", "interior", 13, 18, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("el-coto-media", "El Coto 0,375 l", "interior", 13, 11, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("cune", "Cune", "interior", 13, 18.5, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("ramon-bilbao", "Ramón Bilbao", "interior", 13, 20, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("marques-caceres", "Marqués de Cáceres", "interior", 13, 20, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("vina-alberdi", "Viña Alberdi", "interior", 13, 24.5, "D.O.Ca. Rioja Crianza", "not-shown"),
      food("lopez-cristobal", "López Cristóbal La Linde Roble", "interior", 13, 19, "D.O. Ribera del Duero", "not-shown"),
      food("aster-crianza", "Aster Crianza", "interior", 13, 25.5, "D.O. Ribera del Duero", "not-shown"),
      food("vino-arabe-rosado", "Vino árabe", "interior", 14, 19, "Rosado", "not-shown"),
      food("nekeas-rincon", "Nekeas El Rincón, Barrica", "interior", 14, 14, "Rosado", "not-shown"),
      food("castillo-monjardin", "Castillo de Monjardín", "interior", 14, 18, "Rosado", "not-shown"),
      food("inurrieta-orchidea", "Inurrieta Orchidea", "interior", 14, 18, "Rosado", "not-shown"),
      food("nekeas-blanco", "Nekeas", "interior", 14, 13, "Blanco, D.O. Navarra", "not-shown"),
      food("inurrieta-mediodia", "Inurrieta Mediodía", "interior", 14, 18, "Blanco, D.O. Navarra", "not-shown"),
      food("lambrusco", "Lambrusco Borgo Fulvia", "interior", 14, 12, "Emilia I.G.T.", "not-shown"),
      food("cuarenta-vendimias", "Cuarenta Vendimias Verdejo", "interior", 14, 15.5, "D.O. Rueda", "not-shown"),
      food("albariño-martin-codax", "Albariño Martín Códax", "interior", 14, 19.5, "D.O. Rías Baixas", "not-shown"),
      food("moet-chandon", "Champagne Moët & Chandon Imperial", "interior", 15, 59, "Champagne y cava", "not-shown"),
      food("cava-lacrima", "Cava Lácrima Baccus Heretat Brut Reserva", "interior", 15, 20, "Champagne y cava", "not-shown"),
      food("sidra-petritegi", "Sidra Petritegi", "interior", 15, 10, "Sidra y sangría", "not-shown"),
      food("sangria", "Sangría", "interior", 15, 16, "Sidra y sangría", "not-shown"),
      food("bornos-frizzante", "Bornos Frizzante", "interior", 15, 17, "Otros", "not-shown"),
    ],
  },
  {
    id: "fritos-exterior",
    title: "Fritos",
    source: "exterior",
    sourcePages: [2],
    items: [
      food("kebba-exterior", "Kebba", "exterior", 2, 2.8, "Sémola, ternera y piñones"),
      food("falafel-exterior", "Falafel", "exterior", 2, 2.5, "De verduras"),
      food("langostino-exterior", "Langostino", "exterior", 2, 2.5, "Langostino frito"),
      food("croqueta-bacalao", "Croqueta de bacalao", "exterior", 2, 2.6, "Croqueta rellena de bacalao"),
      food("croqueta-queso", "Croqueta de queso", "exterior", 2, 2.6, "Croqueta rellena de queso"),
      food("berenjena-rellena-exterior", "Berenjena rellena", "exterior", 2, 4.5, "Queso y mejillón"),
      food("patata-rellena-exterior", "Patata rellena de carne picada", "exterior", 2, 4.8, "Patata rellena de carne picada"),
      food("patatas-brava", "Patatas a la brava", "exterior", 2, 7.2, "Patatas fritas con salsa brava"),
      food("bravas-arabe", "Bravas estilo árabe", "exterior", 2, 7.4, "Con salsa de sésamo picante"),
      food("rabas", "Rabas", "exterior", 2, 11.5, "Rabas de calamar fritas"),
      food("kananet-exterior", "Kananet", "exterior", 2, 5, "Brik relleno de carne, piñones y arroz con salsa de yogurt y almendras"),
      food("brik-queso-exterior", "Brik relleno de queso", "exterior", 2, 5, "Brik relleno de queso"),
      food("buruk-exterior", "Buruk", "exterior", 2, 4, "Brik relleno de pollo con salsa de yogurt y almendras"),
    ],
  },
  {
    id: "brochetas-exterior",
    title: "Brochetas",
    source: "exterior",
    sourcePages: [3],
    items: [
      food("brocheta-asdaf", "Brocheta Asdaf", "exterior", 3, 4, "Mejillones fritos con arroz"),
      food("brocheta-kabab", "Brocheta Kabab", "exterior", 3, 6.5, "Cordero a la brasa con verduras y arroz"),
      food("brocheta-dajaj", "Brocheta Dajaj", "exterior", 3, 6, "Pollo a la brasa con verduras y arroz"),
      food("brocheta-kefta", "Brocheta Kefta", "exterior", 3, 5.5, "Ternera picada a la brasa con arroz"),
    ],
  },
  {
    id: "bocadillos-exterior",
    title: "Bocadillos árabes",
    source: "exterior",
    sourcePages: [3],
    items: [
      food("bocadillo-falafel", "Bocadillo de falafel", "exterior", 3, 5.8, "Pan árabe, lechuga, tomate y salsa de sésamo"),
      food("bocadillo-chawarma", "Bocadillo de chawarma de cordero", "exterior", 3, 7.5, "Pan árabe, lechuga, tomate y salsa de sésamo"),
      food("bocadillo-kefta", "Bocadillo de kefta de ternera picada", "exterior", 3, 6.5, "Pan árabe, lechuga, tomate y salsa de sésamo"),
      food("bocadillo-dajaj", "Bocadillo de dajaj de pollo", "exterior", 3, 6.8, "Pan árabe, lechuga, tomate y salsa de sésamo"),
    ],
  },
  {
    id: "para-picar-exterior",
    title: "Para picar",
    source: "exterior",
    sourcePages: [4],
    items: [
      food("ensalada-patatas-exterior", "Ensalada de patatas", "exterior", 4, 3.8, "Ensalada de patata"),
      food("ensalada-mixta-exterior", "Ensalada mixta", "exterior", 4, 12, "Selección de ensalada con verduras variadas"),
      food("queso-arabe-exterior", "Queso árabe", "exterior", 4, 7, "Con sésamo negro y rodajas de tomate, 2 und."),
      food("shanklish-exterior", "Shanklish", "exterior", 4, 7, "Queso con especias y rodajas de tomate, 2 und."),
      food("lebna-exterior", "Lebna", "exterior", 4, 7, "Queso blanco con rodajas de tomate, 2 und."),
      food("warak-dawali-exterior", "Warak Dawali", "exterior", 4, 2.8, "Hojas de uva rellenas de arroz"),
      food("hummus-exterior", "Hummus", "exterior", 4, 11.5, "Crema fría de garbanzos y sésamo"),
      food("hummus-cordero-exterior", "Hummus con cordero", "exterior", 4, 14, "Crema de garbanzos con cordero"),
      food("baba-ganush-exterior", "Baba Ganush", "exterior", 4, 11.5, "Crema fría de berenjena asada y sésamo"),
      food("mohamara-exterior", "Mohamara", "exterior", 4, 13, "Crema de pimiento rojo, nueces y sirope de granadina"),
      food("variacion-dos-cremas-exterior", "Variación de 2 cremas", "exterior", 4, 12, "Combinación de dos cremas de la carta"),
      food("variacion-tres-cremas-exterior", "Variación de 3 cremas", "exterior", 4, 14, "Combinación de tres cremas de la carta"),
      food("pan-arabe-exterior", "Pan árabe", "exterior", 4, 1.4, "Pan árabe tradicional"),
      food("te-arabe-exterior", "Té árabe", "exterior", 4, 2, "Infusión de té árabe"),
      food("cafe-exterior", "Café", "exterior", 4, 1.8, "Café preparado al estilo tradicional"),
      food("cafe-arabe-exterior", "Café árabe", "exterior", 4, 2.2, "Café preparado al estilo árabe"),
      food("helados-variados", "Helados variados (3 bolas)", "exterior", 4, 6.8),
      food("pastel-arabe-exterior", "Pastel árabe", "exterior", 4, 2, "Hojaldre con frutos secos, 1 unidad"),
      food("tarta-datiles-exterior", "Tarta dátiles", "exterior", 4, 6, "Tarta elaborada con dátiles"),
    ],
  },
  {
    id: "postres",
    title: "Postres",
    source: "postres",
    sourcePages: [2, 3],
    items: [
      food("lemon-pie", "Tarta Lemon Pie con helado", "postres", 2, 6, "Crema de limón recubierta de merengue flambeado y base de pasta brisa con helado", "not-shown"),
      food("tarta-whisky", "Tarta Gourmet al Whisky", "postres", 2, 6, "Helado de mantecado y de whisky con bizcocho al whisky, yema y crocanti", "not-shown"),
      food("tarta-queso", "Tarta de queso Gourmet con helado", "postres", 2, 6, "Cremosa tarta de queso, con nata, huevos y queso fresco horneado con helado", "not-shown"),
      food("fondant", "Fondant de chocolate belga con helado", "postres", 2, 6, "Fondant de chocolate belga con corazón líquido con helado", "not-shown"),
      food("trufas", "Trufas", "postres", 2, 6, "Trufas aromatizadas con brandy y recubiertas de fideos de chocolate", "not-shown"),
      food("copa-tricolor", "Copa tricolor", "postres", 2, 6.8, "Brioche de leche y canela, tostada con azúcar y yema, acompañado de helado", "not-shown"),
      food("torrija", "Torrija caramelizada con helado", "postres", 2, 6, "Brioche de leche y canela, tostada con azúcar y yema, acompañado de helado", "not-shown"),
      food("cafe-postres", "Café", "postres", 3, 1.8, "Café preparado al estilo tradicional", "not-shown"),
      food("te-arabe-postres", "Té árabe", "postres", 3, 2, "Infusión de té árabe", "not-shown"),
      food("cafe-arabe-postres", "Café árabe", "postres", 3, 2, "Café preparado al estilo árabe", "not-shown"),
      food("cafe-escoces", "Escocés", "postres", 3, 6.6, "Café, whisky y helado de vainilla", "not-shown"),
      food("cafe-irlandes", "Irlandés", "postres", 3, 6, "Café, whisky y helado de nata", "not-shown"),
      food("cafe-valenciano", "Valenciano", "postres", 3, 6.5, "Zumo de naranja, helado de vainilla y licor", "not-shown"),
      food("tarta-datiles-postres", "Tarta de dátiles", "postres", 3, 6, "Bizcocho con almendra y dátiles", "not-shown"),
      food("pasteles-arabes", "Pasteles árabes variados", "postres", 3, 6.8, "Hojaldres rellenos de frutos secos y miel", "not-shown"),
      food("datiles-rellenos", "Dátiles rellenos (3 piezas)", "postres", 3, 6, "Dátil relleno de almendra y canela molida", "not-shown"),
      food("nueces-rellenas", "Nueces rellenas de almendras (3 piezas)", "postres", 3, 6, "Nueces rellenas de almendras", "not-shown"),
      food("layali-lubnan", "Layali Lubnan (3 piezas)", "postres", 3, 6, "Noches de Líbano", "not-shown"),
      food("mahalabia", "Mahalabia", "postres", 3, 6, "Crema de arroz con leche y gelatina de limón", "not-shown"),
      food("crema-arroz-menta", "Crema de arroz con menta", "postres", 3, 6, "Crema de arroz, menta y gelatina de naranja", "not-shown"),
      food("crema-yogur-almendras", "Crema de yogur con almendras y caramelo", "postres", 3, 6, undefined, "not-shown"),
      food("naranja-canela", "Naranja con canela", "postres", 3, 6, "Naranja aromatizada con canela", "not-shown"),
      food("sorbete-frutas", "Sorbete de limón / mango / mandarina", "postres", 3, 6, "Sorbete a elegir entre limón, mango o mandarina", "not-shown"),
      food("sorbete-mojito", "Sorbete de mojito", "postres", 3, 6.8, "Sorbete con sabor a mojito", "not-shown"),
    ],
  },
] as const;

const allergensByItem: Readonly<Record<string, readonly Allergen[]>> = {
  "pan-arabe-interior": ["gluten"],
  shanclish: ["dairy", "sesame"],
  lebna: ["dairy"],
  "lebna-sesamo-negro": ["dairy", "sesame"],
  "surtido-tres-quesos": ["dairy", "sesame"],
  hummus: ["dairy", "sesame"],
  "hummus-cordero": ["dairy", "nuts"],
  "baba-ganush": ["sesame"],
  "crema-variada": ["dairy", "sesame"],
  mohamara: ["nuts"],
  "variacion-tres-cremas": ["dairy", "sesame", "nuts"],
  "ensalada-lebna": ["dairy"],
  "ensalada-alsafir": ["dairy", "eggs"],
  tabule: ["gluten"],
  "ensalada-fatuch": ["gluten"],
  "ensalada-mixta": ["eggs", "fish"],
  "sopa-harira": ["celery", "gluten"],
  "sopa-tripolina": ["celery"],
  "falafel-interior": ["gluten", "sesame"],
  kebba: ["gluten", "sesame", "nuts"],
  "buruk-interior": ["gluten", "eggs", "nuts"],
  "briwat-queso": ["gluten", "eggs", "dairy"],
  "kananet-interior": ["gluten", "eggs", "nuts"],
  "brick-pescado": ["gluten", "fish", "molluscs"],
  dybinjal: ["dairy", "molluscs"],
  asdaf: ["gluten", "molluscs"],
  embaten: ["gluten", "eggs"],
  "full-mudamas": ["lupin"],
  "cus-cus-bidajaj": ["gluten", "nuts"],
  "cus-cus-zabibe": ["gluten", "nuts"],
  "cus-cus-vegetal": ["gluten", "nuts"],
  "cus-cus-alsafir": ["gluten", "nuts"],
  "cus-cus-royal": ["gluten", "nuts"],
  "cus-cus-agadir": ["gluten", "fish", "molluscs", "crustaceans"],
  "arroz-embajar": ["nuts"],
  "fideos-embajar": ["gluten", "nuts"],
  kabab: ["gluten", "nuts"],
  dajaj: ["gluten", "nuts"],
  kefta: ["gluten", "nuts"],
  "kabab-variado": ["gluten", "nuts"],
  "tajin-cordero-almendras": ["mustard", "nuts"],
  "tajin-cordero-ciruela-pinones": ["nuts", "sesame"],
  "tajin-cordero-datiles-nueces": ["nuts"],
  "tajin-ternera-ciruelas": ["nuts", "sesame"],
  "tajin-pollo-mecharmel": ["eggs"],
  "pastela-individual": ["eggs", "nuts", "gluten"],
  "langostinos-harisa": ["crustaceans"],
  "langostinos-plancha": ["crustaceans"],
  "cordero-asado-arabe": ["sesame"],
  "cordero-asado-relleno": ["sesame", "nuts"],
  musaka: ["dairy", "nuts"],
  "kebba-exterior": ["gluten"],
  "falafel-exterior": ["gluten"],
  "langostino-exterior": ["gluten", "fish"],
  "croqueta-bacalao": ["gluten", "fish", "eggs"],
  "croqueta-queso": ["gluten"],
  "berenjena-rellena-exterior": ["gluten", "fish", "eggs"],
  "patata-rellena-exterior": ["gluten"],
  rabas: ["gluten", "fish", "eggs"],
  "kananet-exterior": ["gluten"],
  "brik-queso-exterior": ["gluten"],
  "buruk-exterior": ["gluten"],
  "bocadillo-falafel": ["gluten"],
  "bocadillo-chawarma": ["gluten"],
  "bocadillo-kefta": ["gluten"],
  "bocadillo-dajaj": ["gluten"],
  "ensalada-mixta-exterior": ["eggs", "fish"],
  "queso-arabe-exterior": ["dairy", "sesame"],
  "shanklish-exterior": ["dairy"],
  "lebna-exterior": ["dairy"],
  "hummus-exterior": ["dairy"],
  "hummus-cordero-exterior": ["dairy"],
  "variacion-dos-cremas-exterior": ["dairy"],
  "variacion-tres-cremas-exterior": ["dairy"],
  "pan-arabe-exterior": ["gluten"],
} as const;

export const menuSections: readonly MenuSection[] = menuSectionsBase.map((section) => ({
  ...section,
  items: section.items.map((item) => {
    const allergens = allergensByItem[item.id] ?? [];
    return {
      ...item,
      allergens,
      allergenEvidence: allergens.length > 0 ? "icons-in-source-mapped" : "none-in-source",
    };
  }),
}));

export const menuNotes = [
  "Los precios corresponden a las tres cartas actuales confirmadas por el restaurante.",
  "Los alérgenos son los indicados mediante iconos en las cartas originales y se muestran plato a plato en la carta digital.",
  "Todos los elementos mantienen la fuente y la página de origen para conservar las diferencias entre cartas.",
  "La carta exterior no es una versión abreviada idéntica de la carta interior: incluye fritos, brochetas, bocadillos y consumiciones con precios propios.",
] as const;
