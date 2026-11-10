/**
 * Fuente única de verdad para datos de marca y contacto.
 * TODO: sustituir el WhatsApp placeholder antes de publicar.
 */
export const site = {
  name: "Gabriela Galván",
  fullName: "Gabriela Galván Rodríguez",
  role: "Asesora Inmobiliaria",

  /**
   * Afiliación laboral. Sin autorización de uso de marca, la empresa se
   * menciona UNA vez y como dato de respaldo —"dónde trabaja"—, nunca como
   * argumento de venta: sin logotipo, sin cifras corporativas y sin copiar
   * su publicidad. Decir dónde trabajas es un hecho; apoyarte en el
   * prestigio de su marca es usarla.
   */
  employer: "Ruba",
  employerUrl: "https://ruba.mx",
  affiliation: "Asesora de ventas en Ruba",

  zone: "Av. Huayacán, Cancún",
  zoneLong: "Av. Huayacán, Cancún, Quintana Roo",

  /* Se guarda legible; el helper de wa.me lo normaliza a dígitos. */
  whatsapp: "+52 998 657 2720",
  phone: "+52 998 657 2720",
  /* null hasta tener un correo profesional válido. Mientras lo sea, el
     aviso de privacidad ofrece solo WhatsApp como canal de derechos ARCO. */
  email: null,

  hours: "Lun–Dom · 24 horas",

  social: {
    facebook:
      "https://www.facebook.com/people/Gabriela-Galvan-Asesora-Inmobiliaria/61588739624956/",
    instagram: null,
    tiktok: null,
  },
};

/** Promesa central. Se reutiliza en hero, meta description y mensajes de WhatsApp. */
export const valueProp = {
  short: "Acompañamiento integral y asesoría gratuita en créditos",
  full:
    "Te acompaño de principio a fin en la compra de tu departamento en Av. Huayacán: " +
    "reviso tu crédito sin costo, te muestro el proyecto y te llevo hasta la escrituración.",
};

/**
 * Esquemas de crédito que gestiona Gabriela.
 * Los ids son los mismos que usa data/credits.js: un solo vocabulario para
 * las insignias de la ficha y para las pestañas del selector.
 */
export const creditSchemes = [
  { id: "infonavit", label: "Infonavit", note: "Individual y Cofinavit" },
  { id: "fovissste", label: "Fovissste", note: "Trabajadores del Estado" },
  { id: "bancario", label: "Bancario", note: "Comparativa entre bancos" },
  { id: "propios", label: "Recursos propios", note: "Contado o pago diferido" },
];

/** Navegación por anclas. El orden refleja el recorrido de compra. */
export const nav = [
  { label: "Residenciales", href: "#residenciales" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Asesoría", href: "#asesoria" },
  { label: "Contacto", href: "#contacto" },
];

/**
 * Prueba social sin trayectoria y sin marca prestada.
 * Todo lo de esta lista es una promesa de servicio que Gabriela controla y
 * puede cumplir desde su primer cliente. No depende de antigüedad ni del
 * prestigio de nadie más, y por eso no hay nada que un comprador pueda
 * desmentir.
 */
export const trustStats = [
  { value: "Trato directo", label: "con la desarrolladora, sin intermediarios" },
  { value: "4 esquemas", label: "de crédito que gestiono sin costo" },
  { value: "Rapidez", label: "de respuesta a tu mensaje" },
];
