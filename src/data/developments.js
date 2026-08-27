/**
 * El producto que comercializa Gabriela.
 *
 * SIN AUTORIZACIÓN DE MARCA: cada ficha describe el inmueble por sus
 * características —hechos verificables en una visita— y no por el nombre
 * comercial del desarrollo ni el de la desarrolladora. Los nombres oficiales
 * quedan registrados en `officialName` pero NO se renderizan.
 *
 * Si más adelante autorizan el uso, basta mover `officialName` a `name`.
 *
 * Especificaciones tomadas de la documentación pública de cada desarrollo
 * (consultada el 2026-08-22) y verificables en sitio.
 *
 * @typedef {Object} MediaItem
 * @property {string} src      ruta en /public/properties/<slug>/
 * @property {string} alt      descripción real, no "foto 1"
 * @property {string} [poster] solo video: imagen de portada opcional; sin
 *                             ella el navegador pinta el primer fotograma
 *
 * @typedef {Object} Development
 * @property {string}   id
 * @property {?string}  officialName  nombre comercial; requiere autorización
 * @property {string}   name          descriptor genérico que sí se publica
 * @property {string}   zone
 * @property {string}   area
 * @property {string}   address
 * @property {'disponible'|'preventa'|'entrega-inmediata'|'ultimas-unidades'} status
 * @property {?number}  priceFrom     null = precio a consultar
 * @property {string}   unitType
 * @property {number}   bedrooms
 * @property {number}   bathrooms
 * @property {?number}  parking       null = dato no publicado
 * @property {?number}  built         m² de construcción; null = no publicado
 * @property {?number}  lot           null en vertical
 * @property {MediaItem[]} gallery    fotos y videos mezclados; el tipo se
 *                                    deduce por la extensión (.mp4, .webm,
 *                                    .mov). La primera es la portada de la
 *                                    tarjeta, así que conviene que sea foto.
 * @property {string[]} highlights
 * @property {string[]} interior
 * @property {string[]} credits
 * @property {('familia'|'inversionista')[]} audience
 * @property {{label:string,value:string}[]} distances
 * @property {{number:number,label:string}[]} scale
 * @property {string}   blurb
 */

/** @type {Development[]} */
export const developments = [
  {
    id: "dos-recamaras",
    officialName: "Almahá Residencial", // no publicar sin autorización
    name: "Departamentos de 2 recámaras",
    zone: "Cancún",
    area: "Av. Huayacán",
    address:
      "Av. Lagos, Supermanzana 338, Manzana 05, L 1-01, CP 77560, Cancún, Q.R.",
    status: "disponible",
    priceFrom: null,
    unitType: "Departamento",
    model: "87 m² de construcción",
    bedrooms: 2,
    bathrooms: 2,
    parking: "2 cajones en PB",
    built: 87,
    lot: null,

    /* Fotos y video en el mismo arreglo. La primera es la portada de la
       tarjeta. Añadir o quitar elementos aquí es lo único necesario: el
       carrusel, los puntos, el recuento y el visor se ajustan solos. */
    gallery: [
      {src: "/properties/departamento/portada_casa.jpeg", alt: "Fachada del conjunto" },
      { src: "/properties/departamento/imagen6_casa.jpeg", alt: "Recamara principal" },
      { src: "/properties/departamento/imagen2_casa.jpeg", alt: "Recamara secundaria" },
      { src: "/properties/departamento/imagen1_casa.jpeg", alt: "Sala y comedor" },
      { src: "/properties/departamento/imagen5_casa.jpeg", alt: "Sala con balcón y vista a las amenidades" },
      { src: "/properties/departamento/imagen3_casa.jpeg", alt: "Baño completo" },
      { src: "/properties/departamento/imagen4_casa.jpeg", alt: "Cocina" },
      { src: "/properties/departamento/mapa_casa.jpeg", alt: "Vista desde arriba de la vivienda" },
      { src: "/properties/departamento/video_casa.mp4", alt: "Recorrido en video por el departamento"},
    ],

    /* Amenidades: descriptores genéricos del inmueble, no copy publicitaria. */
    highlights: [
      "Gimnasio climatizado",
      "Alberca con chapoteadero",
      "Solárium y zona de descanso",
      "Pista de jogging y área de calistenia",
      "Zona de asadores",
      "Juegos infantiles",
      "Cancha de baby fútbol",
      "Áreas verdes",
    ],
    interior: [
      "Área de sala–comedor",
      "Cocina",
      "Área de servicio",
      "Recámara principal con baño completo y espacio para walk-in clóset",
      "Recámara secundaria",
      "Baño completo de visitas",
      "Balcón / terraza con vista a amenidades",
    ],

    /* Escala del conjunto: argumento de comunidad y de plusvalía. */
    scale: [
      { number: 33, label: "torres" },
      { number: 4, label: "niveles por edificio" },
      { number: 264, label: "departamentos" },
      { number: 2, label: "departamentos por nivel" },
    ],

    /* Distancias oficiales: el argumento más fuerte y totalmente neutral. */
    distances: [
      { label: "Aeropuerto Internacional", value: "10 km" },
      { label: "Zona hotelera", value: "12.5 km" },
      { label: "Playa Delfines / Mirador", value: "29 km" },
      { label: "Playa del Carmen", value: "65 km" },
    ],

    credits: ["infonavit", "fovissste", "bancario", "propios"],
    audience: ["familia", "inversionista"],
    blurb:
      "87 m² sobre Av. Huayacán, dentro de un conjunto con 32,000 m² de áreas verdes, senderos y pet park.",
  },
];

/** Etiquetas y color de cada estado. El esmeralda queda reservado al CTA. */
export const statusMeta = {
  disponible: { label: "Disponible", tone: "emerald" },
  "entrega-inmediata": { label: "Entrega inmediata", tone: "emerald" },
  "ultimas-unidades": { label: "Últimas unidades", tone: "gold" },
  preventa: { label: "Preventa", tone: "navy" },
};

/** Zonas derivadas de los datos: el filtro se oculta solo si hay una sola. */
export const zones = ["Todas", ...new Set(developments.map((d) => d.zone))];
