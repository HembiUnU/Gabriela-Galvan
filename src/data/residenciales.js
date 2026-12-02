/**
 * Catálogo: residenciales → modelos de departamento.
 *
 * La jerarquía separa lo que pertenece al CONJUNTO de lo que pertenece a la
 * UNIDAD, porque son cosas que se compran distinto:
 *
 *   residencial → dónde vives: ubicación, amenidades, escala, seguridad.
 *                 Lo comparten todos los modelos y no cambia entre ellos.
 *   modelo      → qué compras: recámaras, baños, m², distribución, precio.
 *                 Varía dentro del mismo residencial.
 *
 * `published` controla qué llega a la página. Un residencial sin fotos ni
 * ficha técnica se ve peor que no estar: déjalo en false hasta tenerlo
 * completo y cámbialo a true cuando lo esté. Lo mismo por modelo.
 *
 * Precios: la desarrolladora no publica lista, por eso `priceFrom` es null
 * y la ficha dice "a consultar". Los precios que aparecen en portales de
 * terceros NO se copian aquí: no son fuente válida.
 *
 * @typedef {Object} MediaItem
 * @property {string} src      ruta en /public/properties/<residencial>/<carpeta>/
 * @property {string} alt      descripción real, no "foto 1"
 * @property {string} [poster] solo video: portada opcional
 *
 * @typedef {Object} Model
 * @property {string}   id
 * @property {boolean}  published
 * @property {string}   name        nombre del modelo (p. ej. "Aliso")
 * @property {string}   unitType    "Departamento", "Casa"...
 * @property {?number}  priceFrom   null = precio a consultar
 * @property {?(number|string)} bedrooms   null = dato por confirmar
 * @property {?(number|string)} bathrooms
 * @property {?(number|string)} parking
 * @property {?number}  built       m² de construcción
 * @property {?number}  lot         null en vertical
 * @property {string[]} interior    distribución de la unidad
 * @property {MediaItem[]} gallery  fotos del interior; la 1ª es la portada
 * @property {string}   blurb       una frase, no un párrafo
 *
 * @typedef {Object} Residencial
 * @property {string}   id
 * @property {boolean}  published
 * @property {string}   name
 * @property {string}   zone
 * @property {string}   area
 * @property {string}   address
 * @property {'disponible'|'preventa'|'entrega-inmediata'|'ultimas-unidades'} status
 * @property {string}   blurb
 * @property {string[]} amenities   del conjunto, compartidas por los modelos
 * @property {{label:string,value:string}[]} distances
 * @property {{number:number,label:string}[]} scale
 * @property {string[]} credits
 * @property {MediaItem[]} gallery  fotos del conjunto; la 1ª es la portada
 * @property {Model[]}  models
 */

/** Catálogo completo, publicado o no. @type {Residencial[]} */
export const catalogo = [
  // ───────────────────────────────────────────────────────────── ALMAHÁ ──
  {
    id: "almaha",
    published: true,
    name: "Almahá",
    zone: "Cancún",
    area: "Av. Huayacán",
    address:
      "Av. Lagos, Supermanzana 338, Manzana 05, L 1-01, CP 77560, Cancún, Q.R.",
    status: "disponible",
    blurb:
      "Conjunto sobre Av. Huayacán con 32,000 m² de áreas verdes, senderos y pet park, a 10 minutos del aeropuerto.",

    amenities: [
      "Gimnasio climatizado",
      "Alberca con chapoteadero",
      "Solárium y zona de descanso",
      "Pista de jogging y área de calistenia",
      "Zona de asadores",
      "Juegos infantiles",
      "Cancha de baby fútbol",
      "Áreas verdes",
    ],

    distances: [
      { label: "Aeropuerto Internacional", value: "10 km" },
      { label: "Zona hotelera", value: "12.5 km" },
      { label: "Playa Delfines / Mirador", value: "29 km" },
      { label: "Playa del Carmen", value: "65 km" },
    ],

    scale: [
      { number: 33, label: "torres" },
      { number: 4, label: "niveles por edificio" },
      { number: 264, label: "departamentos" },
      { number: 2, label: "departamentos por nivel" },
    ],

    credits: ["infonavit", "fovissste", "bancario", "propios"],

    gallery: [
      {
        src: "/properties/almaha/conjunto/1-fachada.jpg",
        alt: "Fachada del conjunto",
      },
      {
        src: "/properties/almaha/conjunto/2-vista-aerea.jpg",
        alt: "Vista aérea del residencial",
      },
    ],

    models: [
      {
        id: "aliso",
        published: true,
        name: "Aliso",
        unitType: "Departamento",
        priceFrom: null,
        bedrooms: 2,
        bathrooms: 2,
        parking: "2 cajones en PB",
        built: 87,
        lot: null,

        interior: [
          "Área de sala–comedor",
          "Cocina",
          "Área de servicio",
          "Recámara principal con baño completo y espacio para walk-in clóset",
          "Recámara secundaria",
          "Baño completo de visitas",
          "Balcón / terraza con vista a amenidades",
        ],

        gallery: [
          {
            src: "/properties/almaha/aliso/1-sala.jpg",
            alt: "Sala y comedor",
          },
          {
            src: "/properties/almaha/aliso/2-sala-balcon.jpg",
            alt: "Sala con balcón y vista a las amenidades",
          },
          {
            src: "/properties/almaha/aliso/3-recamara-principal.jpg",
            alt: "Recámara principal",
          },
          {
            src: "/properties/almaha/aliso/4-recamara-2.jpg",
            alt: "Recámara secundaria",
          },
          { src: "/properties/almaha/aliso/5-cocina.jpg", alt: "Cocina" },
          {
            src: "/properties/almaha/aliso/6-bano.jpg",
            alt: "Baño completo",
          },
          {
            src: "/properties/almaha/aliso/video_casa.mp4",
            alt: "Recorrido en video por el departamento",
          },
        ],

        blurb:
          "87 m² en dos recámaras, con balcón orientado a las amenidades del conjunto.",
      },
    ],
  },

  // ---------------------------------------------------------- VASSARI ---
  {
    id: "vassari",
    published: true,
    name: "Vassari",
    zone: "Cancún",
    area: "Av. 127 · corredor Huayacán",
    address: "Av. 127 #23, CP 77536, Cancún, Q.R.",
    status: "disponible",
    blurb:
      "Departamentos sobre el corredor de Huayacán, con alberca y más de diez amenidades en el conjunto.",

    amenities: [
      "Alberca",
      "Salón con zona de asadores",
      "Gimnasio al aire libre y calistenia",
      "Multicancha deportiva",
      "Pista de jogging y senderos",
      "Pet park con circuito de agilidad",
      "Juegos infantiles",
      "Jardín de convivencia",
      "Acceso con pórtico controlado",
    ],

    distances: [
      { label: "Centro comercial", value: "4.1 km" },
      { label: "Supermercado", value: "4.9 km" },
      { label: "Playa Langosta", value: "19.2 km" },
      { label: "Playa Delfines / Mirador", value: "21.5 km" },
    ],

    scale: [], // TODO: torres / niveles / número de departamentos

    credits: ["infonavit", "fovissste", "bancario", "propios"],

    gallery: [
      { src: "/properties/vassari/conjunto/1-fachada-alberca.jpg", alt: "Fachada del conjunto frente a la alberca" },
      { src: "/properties/vassari/conjunto/2-alberca-area-comun.jpg", alt: "Alberca y área común" },
      { src: "/properties/vassari/conjunto/3-alberca.jpg", alt: "Alberca con camastros" },
      { src: "/properties/vassari/conjunto/4-acceso.jpg", alt: "Acceso principal al residencial" },
      { src: "/properties/vassari/conjunto/5-salon-asadores.jpg", alt: "Salón con zona de asadores" },
      { src: "/properties/vassari/conjunto/6-juegos-calistenia.jpg", alt: "Juegos infantiles y área de calistenia" },
      { src: "/properties/vassari/conjunto/7-pet-park.jpg", alt: "Pet park con circuito de agilidad" },
      { src: "/properties/vassari/conjunto/8-sendero.jpg", alt: "Sendero y pista de jogging" },
    ],

    models: [
      {
        id: "arezzo",
        published: true,
        name: "Arezzo",
        unitType: "Departamento",
        priceFrom: null,
        bedrooms: 3,
        bathrooms: 2,
        parking: null, // TODO: único dato que falta de Arezzo
        built: 80.93, // folleto oficial del modelo
        lot: null,

        /* Distribución del folleto oficial del modelo Arezzo. */
        interior: [
          "Sala – comedor",
          "Cocina",
          "Área de servicio",
          "Recámara principal con baño",
          "Dos recámaras secundarias",
          "Segundo baño completo",
        ],

        gallery: [
          { src: "/properties/vassari/arezzo/1-sala.jpg", alt: "Sala y comedor" },
          { src: "/properties/vassari/arezzo/2-sala-jardin.jpg", alt: "Sala con vista al jardín" },
          { src: "/properties/vassari/arezzo/3-cocina.jpg", alt: "Cocina integral" },
          { src: "/properties/vassari/arezzo/4-recamara-principal.jpg", alt: "Recámara principal con clóset" },
          { src: "/properties/vassari/arezzo/5-recamara-2.jpg", alt: "Segunda recámara" },
          { src: "/properties/vassari/arezzo/6-recamara-3.jpg", alt: "Tercera recámara" },
          { src: "/properties/vassari/arezzo/7-estudio.jpg", alt: "Área de estudio" },
          { src: "/properties/vassari/arezzo/8-estancia.jpg", alt: "Estancia con escritorio" },
        ],

        blurb:
          "80.93 m² en tres recámaras, con la principal en baño propio.",
      },
    ],
  },

  // ---------------------------------------------------------- ZIVALAM ---
  /* Son CASAS de dos y tres niveles, no departamentos: las fotos muestran
     escaleras, terraza en el último piso y patio privado.
     Especificaciones de Fericit y Liniste tomadas de las fichas de precio
     que envió Gabriela (octubre 2026). Las de Dorinta siguen pendientes.
     TODO: dirección exacta, amenidades del conjunto y distancias. */
  {
    id: "zivalam",
    published: true,
    name: "Zivalam",
    zone: "Cancún",
    area: "", // TODO: zona o avenida
    address: "", // TODO
    status: "disponible", // TODO: ¿disponible o preventa?
    blurb:
      "Casas de dos y tres niveles con patio privado y terraza, en una privada de acceso controlado.",

    amenities: ["Casa club"], // TODO: completar amenidades del conjunto

    distances: [], // TODO: aeropuerto, zona hotelera, playas, plazas

    scale: [], // TODO

    credits: ["infonavit", "fovissste", "bancario", "propios"], // TODO: confirmar

    gallery: [
      { src: "/properties/zivalam/conjunto/1-fachada.jpg", alt: "Fachada de las casas" },
      { src: "/properties/zivalam/conjunto/2-calle.jpg", alt: "Vista de calle del residencial" },
    ],

    models: [
      {
        id: "dorinta",
        published: true,
        name: "Dorinta",
        unitType: "Casa",
        priceFrom: null,
        bedrooms: 3,
        bathrooms: 2.5,
        parking: null, // la ficha de Dorinta no lo indica; confirmar
        built: 166,
        lot: null,
        /* Distribución de la ficha que envió Gabriela. */
        interior: [
          "Sala – comedor",
          "Cocina",
          "Área de TV",
          "Cuarto de lavado",
          "Dos recámaras en el segundo nivel",
          "Recámara principal con vestidor en el tercer nivel",
          "Medio baño de visitas",
        ],
        gallery: [
          { src: "/properties/zivalam/dorinta/1-sala.jpg", alt: "Sala" },
          { src: "/properties/zivalam/dorinta/2-cocina.jpg", alt: "Cocina" },
          { src: "/properties/zivalam/dorinta/3-cocina-barra.jpg", alt: "Cocina con barra" },
          { src: "/properties/zivalam/dorinta/4-recamara-principal.jpg", alt: "Recámara principal" },
          { src: "/properties/zivalam/dorinta/5-recamara-2.jpg", alt: "Segunda recámara" },
          { src: "/properties/zivalam/dorinta/6-recamara-3.jpg", alt: "Tercera recámara" },
          { src: "/properties/zivalam/dorinta/7-bano.jpg", alt: "Baño completo" },
          { src: "/properties/zivalam/dorinta/8-escalera.jpg", alt: "Escalera al segundo nivel" },
          { src: "/properties/zivalam/dorinta/9-terraza.jpg", alt: "Terraza" },
          { src: "/properties/zivalam/dorinta/10-patio.jpg", alt: "Patio privado" },
          { src: "/properties/zivalam/dorinta/11-lavado.jpg", alt: "Cuarto de lavado" },
        ],
        blurb:
          "166 m² en tres niveles, con la recámara principal y su vestidor en el último piso.",
      },
      {
        id: "fericit",
        published: true,
        name: "Fericit",
        unitType: "Casa",
        priceFrom: null, // hay ficha promocional; decidir si se publica el precio
        bedrooms: 3,
        bathrooms: 2.5,
        parking: "2 autos",
        built: 140.06,
        lot: null,
        interior: [
          "Sala–comedor a doble altura",
          "Cocina integral con barra",
          "Recámara principal",
          "Dos recámaras secundarias",
          "Medio baño de visitas",
          "Cisterna independiente",
        ],
        gallery: [
          { src: "/properties/zivalam/fericit/1-sala.jpg", alt: "Sala con escalera" },
          { src: "/properties/zivalam/fericit/2-sala-barra.jpg", alt: "Sala y barra" },
          { src: "/properties/zivalam/fericit/3-cocina.jpg", alt: "Cocina y comedor" },
          { src: "/properties/zivalam/fericit/4-recamara-principal.jpg", alt: "Recámara principal" },
          { src: "/properties/zivalam/fericit/5-recamara-2.jpg", alt: "Segunda recámara" },
          { src: "/properties/zivalam/fericit/6-recamara-3.jpg", alt: "Tercera recámara" },
          { src: "/properties/zivalam/fericit/7-recamara-4.jpg", alt: "Recámara con clóset" },
          { src: "/properties/zivalam/fericit/8-bano.jpg", alt: "Baño completo" },
          { src: "/properties/zivalam/fericit/9-fachada.jpg", alt: "Fachada de la casa" },
        ],
        blurb:
          "140 m² en tres habitaciones, con cisterna independiente y cochera para dos autos.",
      },
      {
        id: "liniste",
        published: true,
        name: "Liniste",
        unitType: "Casa",
        priceFrom: null, // hay ficha promocional; decidir si se publica el precio
        bedrooms: 3,
        bathrooms: 2.5,
        parking: "2 autos",
        built: 153.6,
        lot: null,
        interior: [
          "Sala–comedor a doble altura",
          "Cocina integral con barra",
          "Recámara principal con vestidor",
          "Dos recámaras secundarias",
          "Medio baño de visitas",
          "Cisterna independiente",
        ],
        gallery: [
          { src: "/properties/zivalam/liniste/1-sala.jpg", alt: "Sala con escalera" },
          { src: "/properties/zivalam/liniste/2-cocina.jpg", alt: "Cocina y comedor" },
          { src: "/properties/zivalam/liniste/3-estancia.jpg", alt: "Estancia con TV" },
          { src: "/properties/zivalam/liniste/4-recamara-principal.jpg", alt: "Recámara principal" },
          { src: "/properties/zivalam/liniste/5-recamara-2.jpg", alt: "Segunda recámara" },
          { src: "/properties/zivalam/liniste/6-bano-vestidor.jpg", alt: "Baño y vestidor" },
          { src: "/properties/zivalam/liniste/7-fachada.jpg", alt: "Fachada de la casa" },
        ],
        blurb:
          "153 m² en tres habitaciones, con cisterna independiente y cochera para dos autos.",
      },
    ],
  },
];

/** Lo que de verdad llega a la página. */
export const residenciales = catalogo
  .filter((r) => r.published)
  .map((r) => ({ ...r, models: r.models.filter((m) => m.published) }))
  .filter((r) => r.models.length > 0);

/** Etiquetas y color de cada estado. El esmeralda queda reservado al CTA. */
export const statusMeta = {
  disponible: { label: "Disponible", tone: "emerald" },
  "entrega-inmediata": { label: "Entrega inmediata", tone: "emerald" },
  "ultimas-unidades": { label: "Últimas unidades", tone: "gold" },
  preventa: { label: "Preventa", tone: "navy" },
};

/** Zonas derivadas de los datos: el filtro se oculta solo si hay una sola. */
export const zones = ["Todas", ...new Set(residenciales.map((r) => r.zone))];

/** Total de modelos publicados, para encabezados y recuentos. */
export const totalModels = residenciales.reduce(
  (n, r) => n + r.models.length,
  0
);

/** "Cancún · Av. Huayacán", o solo "Cancún" mientras no haya zona cargada. */
export function locationLabel(residencial) {
  return [residencial.zone, residencial.area].filter(Boolean).join(" · ");
}

/**
 * La ficha muestra primero el interior del modelo y después el conjunto:
 * quien abre una unidad quiere ver la unidad, no el portón.
 */
export function modelGallery(residencial, model) {
  return [...model.gallery, ...residencial.gallery];
}
