/**
 * Inventario de autos.
 *
 * Fuente: D:\Tabla Motors\catalogo_motors.xlsx (dic-2026). Las descripciones
 * de Facebook se pasaron a campos estructurados; lo que el catálogo no dice
 * queda en null y la página lo omite (no se inventa nada).
 *
 * IMPORTANTE: esto es solo el inventario INICIAL. Desde que existe el panel
 * (/admin), Gabriela edita los autos ahí y se guardan en Vercel Blob; la
 * página lee esos datos de /api/autos. Esta lista solo se usa si el panel
 * todavía no tiene datos guardados o si la API falla.
 *
 * @typedef {Object} Auto
 * @property {string}  id           carpeta de fotos en public/autos/
 * @property {string}  brand
 * @property {string}  model
 * @property {string}  version
 * @property {number}  year
 * @property {number}  price        MXN, precio fijo
 * @property {number|null} km
 * @property {"Automática"|"Manual"} transmission
 * @property {string}  type         id de `types`
 * @property {number|null} passengers
 * @property {string|null} engine
 * @property {string|null} invoice  tipo de factura
 * @property {string|null} owners
 * @property {string[]} highlights  lo que destaca, en frases cortas
 * @property {string}  blurb        2–3 líneas, en voz de Gabriela
 * @property {number}  photos       cuántas fotos hay en la carpeta (en seedAutos: lista de rutas)
 * @property {"disponible"|"apartado"|"vendido"} status
 */

import { types, statusMeta } from "./autoTypes.js";

export { types, statusMeta };

/** @type {Auto[]} */
const catalogo = [
  {
    id: "jeep-renegade-limited-2025",
    brand: "Jeep",
    model: "Renegade",
    version: "Limited",
    year: 2025,
    price: 478000,
    km: 16904,
    transmission: "Automática",
    type: "suv",
    passengers: null,
    engine: null,
    invoice: "Factura original",
    owners: null,
    highlights: ["Prácticamente nueva: 16,904 km", "Todo pagado", "Versión Limited"],
    blurb:
      "Modelo 2025 con muy poco uso. Diseño premium, tecnología y el espíritu " +
      "aventurero de Jeep, con factura original y todo pagado.",
    photos: 9,
    status: "disponible",
  },
  {
    id: "gmc-acadia-denali-2019",
    brand: "GMC",
    model: "Acadia",
    version: "Denali",
    year: 2019,
    price: 428000,
    km: 118003,
    transmission: "Automática",
    type: "suv",
    passengers: 7,
    engine: null,
    invoice: "Factura original",
    owners: "Único dueño",
    highlights: ["Versión Denali, la más equipada", "7 pasajeros", "Único dueño"],
    blurb:
      "Lujo, espacio y presencia para toda la familia. La Denali es la versión " +
      "más equipada de la Acadia, con factura original y un solo dueño.",
    photos: 8,
    status: "disponible",
  },
  {
    id: "ford-expedition-limited-2018",
    brand: "Ford",
    model: "Expedition",
    version: "Limited 4x2",
    year: 2018,
    price: 568000,
    km: 121000,
    transmission: "Automática",
    type: "suv",
    passengers: 7,
    engine: "V6 3.5 L biturbo",
    invoice: "Papeles en regla",
    owners: "Único dueño, 100% particular",
    highlights: [
      "Servicios realizados en agencia",
      "Llantas nuevas",
      "2 llaves",
      "Pagos 2026 al corriente",
    ],
    blurb:
      "Potencia, espacio y comodidad premium. Motor V6 biturbo, versión Limited " +
      "y servicios de agencia: ideal para familias que viajan.",
    photos: 9,
    status: "disponible",
  },
  {
    id: "toyota-rav4-2018",
    brand: "Toyota",
    model: "RAV4",
    version: null,
    year: 2018,
    price: 318000,
    km: 145000,
    transmission: "Automática",
    type: "suv",
    passengers: null,
    engine: null,
    invoice: "Factura de seminuevos",
    owners: null,
    highlights: ["La confiabilidad de Toyota", "Ideal para familia y carretera"],
    blurb:
      "Una SUV cómoda, segura y con el respaldo de una de las marcas más " +
      "confiables. Lista para la ciudad y para salir a carretera.",
    photos: 4,
    status: "disponible",
  },
  {
    id: "kia-soul-lx-2018",
    brand: "Kia",
    model: "Soul",
    version: "LX",
    year: 2018,
    price: 218000,
    km: null,
    transmission: "Automática",
    type: "suv",
    passengers: null,
    engine: null,
    invoice: "Factura original",
    owners: "Único dueño",
    highlights: ["Posición de manejo elevada", "Mucho espacio interior", "Único dueño"],
    blurb:
      "Diseño diferente y juvenil, con posición de manejo alta y un interior " +
      "amplio. Práctica para el día a día en Cancún.",
    photos: 7,
    status: "disponible",
  },
  {
    id: "mazda-3-hatchback-gt-2018",
    brand: "Mazda",
    model: "3 Hatchback",
    version: "GT",
    year: 2018,
    price: 259000,
    km: null,
    transmission: "Automática",
    type: "hatchback",
    passengers: null,
    engine: null,
    invoice: "Factura original",
    owners: "Único dueño",
    highlights: ["Versión GT", "Interior con acabados de calidad", "Pagos al corriente"],
    blurb:
      "Deportivo y elegante, con manejo dinámico y un interior de gran calidad. " +
      "Factura original, único dueño y pagos al corriente.",
    photos: 10,
    status: "disponible",
  },
  {
    id: "suzuki-swift-boosterjet-2019",
    brand: "Suzuki",
    model: "Swift",
    version: "Boosterjet",
    year: 2019,
    price: 230000,
    km: null,
    transmission: "Manual",
    type: "hatchback",
    passengers: null,
    engine: "Turbo Boosterjet",
    invoice: "Factura original",
    owners: "Único dueño",
    highlights: ["Motor turbo", "Diseño deportivo", "Pagos al corriente"],
    blurb:
      "Ágil, turbo y con mucho estilo. Transmisión manual para quien disfruta " +
      "manejar, con factura original y un solo dueño.",
    photos: 10,
    status: "disponible",
  },
  {
    id: "ford-focus-trend-2014",
    brand: "Ford",
    model: "Focus",
    version: "Trend",
    year: 2014,
    price: 168000,
    km: 115000,
    transmission: "Automática",
    type: "sedan",
    passengers: null,
    engine: "2.0 L, 4 cilindros",
    invoice: "Factura original",
    owners: "2 dueños",
    highlights: ["Aire acondicionado", "Pagos 2026 al corriente", "Excelente precio"],
    blurb:
      "Automático, cómodo y con excelente relación precio-beneficio. La opción " +
      "más accesible del inventario para moverte sin gastar de más.",
    photos: 6,
    status: "disponible",
  },
  {
    id: "suzuki-ertiga-gls-2020",
    brand: "Suzuki",
    model: "Ertiga",
    version: "GLS",
    year: 2020,
    price: 268000,
    km: null,
    transmission: "Automática",
    type: "familiar",
    passengers: null,
    engine: null,
    invoice: "Factura de seminuevos",
    owners: "2 dueños",
    highlights: ["Amplio espacio interior", "Ideal para la familia", "Pagos al corriente"],
    blurb:
      "Espacio, comodidad y eficiencia en una camioneta práctica para la " +
      "familia, los viajes y el día a día.",
    photos: 10,
    status: "disponible",
  },
  {
    id: "nissan-urvan-2022",
    brand: "Nissan",
    model: "Urvan",
    version: "15 pasajeros",
    year: 2022,
    price: 528000,
    km: null,
    transmission: "Manual",
    type: "familiar",
    passengers: 15,
    engine: null,
    invoice: null,
    owners: null,
    highlights: ["15 pasajeros", "Ideal para turismo y transporte de personal"],
    blurb:
      "La unidad para hacer crecer tu negocio: turismo, transporte de personal " +
      "o traslados empresariales, con capacidad para 15 pasajeros.",
    photos: 5,
    status: "disponible",
  },
];

/** Nombre completo: "Jeep Renegade Limited". */
export function autoTitle(a) {
  return [a.brand, a.model, a.version].filter(Boolean).join(" ");
}

/**
 * Inventario inicial, en el formato que guarda el panel de admin: `photos`
 * pasa de número a lista de rutas. Se usa mientras el panel no tenga datos
 * guardados, o si la API no responde.
 */
export const seedAutos = catalogo.map((a) => ({
  ...a,
  photos: Array.from({ length: a.photos }, (_, i) => `/autos/${a.id}/${String(i + 1).padStart(2, "0")}.jpg`),
  cover: `/autos/${a.id}/portada.jpg`,
}));

/** Agrega lo que la página necesita para pintar un auto guardado. */
export function normalizeAuto(a) {
  const title = autoTitle(a);
  return {
    ...a,
    title,
    cover: a.cover || a.photos[0] || null,
    gallery: a.photos.map((src, i) => ({ src, alt: `${title} ${a.year}, foto ${i + 1}` })),
  };
}

/** Solo las categorías que tienen al menos un auto. */
export function activeTypesOf(autos) {
  return types.filter((t) => autos.some((a) => a.type === t.id));
}
