/**
 * Fuente única de verdad para datos de marca y contacto.
 * Datos confirmados por Gabriela el 29-dic-2026.
 */
export const site = {
  name: "Gabriela Galván",
  fullName: "Gabriela Galván Rodríguez",
  role: "Asesora automotriz",

  /**
   * Agencia. Gabriela confirmó que puede usar el nombre y el logotipo de
   * IM Motors en su página.
   */
  employer: "IM Motors",
  employerLogo: "/marca/im-motors.png",
  employerLogoOnDark: "/marca/im-motors-blanco.png",
  affiliation: "Asesora automotriz en IM Motors",

  zone: "Cancún",
  zoneLong: "Cancún, Quintana Roo",

  /** Sucursal donde atiende (dato del enlace de Google Maps que mandó). */
  location: {
    name: "IM Motors Cobá",
    street: "Plaza Las Avenidas, Av. Cobá, SM 35, Mz 02, Lt 01",
    city: "Cancún, Q. R.",
    zip: "77505",
    mapsUrl: "https://maps.app.goo.gl/2iKVtx2mbdiStd2s9",
  },

  /* Se guarda legible; el helper de wa.me lo normaliza a dígitos. */
  whatsapp: "+52 998 618 0213",
  phone: "+52 998 618 0213",
  /* null hasta tener un correo profesional válido. Mientras lo sea, el
     aviso de privacidad ofrece solo WhatsApp como canal de derechos ARCO. */
  email: null,

  /** Horario de la agencia. `hours` es la versión corta para pies de página. */
  hours: "Lun–Vie 9:00–20:00 · Sáb 9:00–18:30 · Dom 10:00–17:00",
  schedule: [
    { days: "Lunes a viernes", time: "9:00 – 20:00" },
    { days: "Sábado", time: "9:00 – 18:30" },
    { days: "Domingo", time: "10:00 – 17:00" },
  ],

  /**
   * Pixel de Meta ("ID del conjunto de datos" en el Administrador de eventos).
   * TODO: es un ID DE EJEMPLO. Sustituirlo por el real de Gabriela antes de
   * publicar. Con null el pixel no se carga.
   */
  metaPixelId: "123456789012345",

  social: {
    /* TODO: Gabriela va a abrir un Facebook nuevo para los autos. Mientras
       no exista, el ícono no se muestra (el anterior era de inmobiliaria). */
    facebook: null,
    instagram: null,
    tiktok: null,
  },
};

/** Promesa central. Se reutiliza en hero, meta description y mensajes de WhatsApp. */
export const valueProp = {
  short: "Seminuevos con financiamiento y garantía",
  full:
    "Autos seminuevos con precio fijo, financiamiento desde 20% de enganche y " +
    "garantía de hasta 2 años según el auto. Te precalifico en 15 minutos y te " +
    "acompaño hasta que te llevas las llaves.",
};

/**
 * Formas de pago. Los ids son los mismos que usa data/credits.js: un solo
 * vocabulario para las insignias, las pestañas y el formulario.
 */
export const creditSchemes = [
  { id: "bancario", label: "Crédito bancario", note: "Banorte, Scotiabank, Santander, BBVA, Afirme" },
  { id: "financiera", label: "Financieras", note: "Atria, CreditoGo, Rapidauto, Kuna" },
  { id: "contado", label: "Contado", note: "Sin trámite de crédito" },
];

/** Instituciones con las que trabaja la agencia (para la marquesina). */
export const lenders = [
  "Banorte",
  "Scotiabank",
  "Santander",
  "BBVA",
  "Afirme",
  "Atria",
  "CreditoGo",
  "Rapidauto",
  "Kuna",
];

/** Condiciones generales de financiamiento que dio Gabriela. */
export const financing = {
  minDownPayment: 0.2, // enganche desde 20%
  termMonths: { min: 12, max: 60 },
  prequalMinutes: 15,
  warrantyYearsMax: 2,
};

/** Navegación por anclas. El orden refleja el recorrido de compra. */
export const nav = [
  { label: "Autos", href: "#autos" },
  { label: "Financiamiento", href: "#financiamiento" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

/**
 * Cifras de confianza. Todas salen de lo que Gabriela confirmó; ninguna
 * depende de antigüedad ni de reseñas que todavía no existen.
 */
export const trustStats = [
  { value: "15 min", label: "para precalificarte con tu INE y comprobante de domicilio" },
  { value: "20%", label: "de enganche mínimo para financiar" },
  { value: "12 a 60", label: "meses de plazo para pagar" },
  { value: "Hasta 2 años", label: "de garantía, según el auto" },
];
