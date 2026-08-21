/**
 * Fuente única de verdad para datos de marca y contacto.
 * TODO: reemplazar los valores marcados antes de publicar.
 */
export const site = {
  name: "Gabriela Galván",
  role: "Asesora Inmobiliaria",
  tagline: "Casas en privadas y desarrollos residenciales",
  city: "TODO_CIUDAD, TODO_ESTADO",
  license: "TODO_CÉDULA / AMPI TODO_FOLIO", // prueba social regulatoria
  email: "TODO@dominio.com",
  phone: "+52TODO_10_DIGITOS",
  whatsapp: "52TODO_10_DIGITOS", // sin '+', formato wa.me
  calendar: "https://TODO-agenda",
  social: {
    instagram: "https://instagram.com/TODO",
    facebook: "https://facebook.com/TODO",
    tiktok: null,
  },
  hours: "Lun–Sáb · 9:00–19:00",
};

/** Mensaje precargado del CTA de WhatsApp. Cambiarlo mueve la tasa de respuesta. */
export const waDefaultMessage =
  "Hola Gabriela, vi tu página y me interesa recibir información sobre casas en privadas.";

/** Navegación principal. El orden refleja el recorrido de compra. */
export const nav = [
  { label: "Desarrollos", href: "#desarrollos" },
  { label: "Cómo trabajo", href: "#proceso" },
  { label: "Crédito", href: "#credito" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Preguntas", href: "#faq" },
];

/** Dos audiencias, dos promesas: la landing se bifurca en el hero. */
export const audiences = {
  familia: {
    label: "Quiero vivir en ella",
    promise: "Encuentra la casa correcta para tu familia, sin perder fines de semana en visitas que no encajan.",
  },
  inversionista: {
    label: "Quiero invertir",
    promise: "Preventa y plusvalía documentada: números claros antes de firmar.",
  },
};
