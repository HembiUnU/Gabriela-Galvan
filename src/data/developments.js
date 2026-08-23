/**
 * Los dos productos que comercializa Gabriela.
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
 * @typedef {Object} Photo
 * @property {string} src   ruta en /public/properties/<slug>/
 * @property {string} alt   descripción real, no "foto 1"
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
 * @property {Photo[]}  gallery       la primera es la portada de la tarjeta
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
    parking: 1,
    built: 87,
    lot: null,

    /* La primera imagen es la portada de la tarjeta. Añadir o quitar fotos
       aquí es lo único necesario: el carrusel y el visor se ajustan solos. */
    gallery: [
      { src: "/properties/dos-recamaras/1.jpg", alt: "Fachada del conjunto" },
      { src: "/properties/dos-recamaras/2.jpg", alt: "Sala y comedor del departamento" },
      { src: "/properties/dos-recamaras/3.jpg", alt: "Cocina integral" },
      { src: "/properties/dos-recamaras/4.jpg", alt: "Recámara principal" },
      { src: "/properties/dos-recamaras/5.jpg", alt: "Balcón con vista a las amenidades" },
      { src: "/properties/dos-recamaras/6.jpg", alt: "Alberca y áreas comunes" },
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

    credits: ["infonavit", "fovissste", "fonacot", "personal"],
    audience: ["familia", "inversionista"],
    blurb:
      "87 m² sobre Av. Huayacán, dentro de un conjunto con 32,000 m² de áreas verdes, senderos y pet park.",
  },

  {
    id: "tres-recamaras",
    officialName: "Vassari Residencial", // no publicar sin autorización
    name: "Departamentos de 3 recámaras",
    zone: "Cancún",
    area: "Av. 127 · corredor Huayacán",
    address: "Av. 127 #23, CP 77536, Cancún, Q.R.",
    status: "preventa",
    priceFrom: null,
    unitType: "Departamento",
    model: "Superficie por confirmar",
    bedrooms: 3,
    bathrooms: 2,
    parking: null, // no publicado; confirmar con Gabriela
    built: null, // no publicado; confirmar con Gabriela
    lot: null,

    gallery: [
      { src: "/properties/tres-recamaras/1.jpg", alt: "Fachada del conjunto" },
      { src: "/properties/tres-recamaras/2.jpg", alt: "Sala y comedor del departamento" },
      { src: "/properties/tres-recamaras/3.jpg", alt: "Cocina integral" },
      { src: "/properties/tres-recamaras/4.jpg", alt: "Recámara principal con baño" },
      { src: "/properties/tres-recamaras/5.jpg", alt: "Alberca y family zone" },
      { src: "/properties/tres-recamaras/6.jpg", alt: "Multicancha y área de calistenia" },
    ],

    highlights: [
      "Alberca",
      "Gimnasio al aire libre y calistenia",
      "Multicancha deportiva",
      "Pista de jogging",
      "Pet park",
      "Juegos infantiles",
      "Zona de relajación",
      "Jardín de convivencia",
      "Zona familiar",
      "Acceso con pórtico controlado",
    ],
    interior: [
      "Área de sala–comedor",
      "Cocina",
      "Área de servicio",
      "Recámara principal con baño",
      "Dos recámaras secundarias",
      "Segundo baño completo",
    ],

    scale: [],

    distances: [
      { label: "Centro comercial", value: "4.1 km" },
      { label: "Supermercado", value: "4.9 km" },
      { label: "Playa Langosta", value: "19.2 km" },
      { label: "Playa Delfines / Mirador", value: "21.5 km" },
    ],

    credits: ["infonavit", "fovissste", "fonacot", "personal"],
    audience: ["familia", "inversionista"],
    blurb:
      "Tres recámaras en preventa sobre el corredor de Huayacán, con más de diez amenidades y precio de etapa inicial.",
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
