/**
 * Selector de formas de pago.
 *
 * Condiciones confirmadas por Gabriela (29-dic-2026): enganche desde 20%,
 * plazos de 12 a 60 meses y precalificación en 15 minutos con INE,
 * teléfono, correo y comprobante de domicilio; el comprobante de ingresos
 * puede ser opcional.
 *
 * Tasas y mensualidades cambian según la institución y el perfil: por eso
 * el CTA lleva a revisar el caso por WhatsApp en lugar de prometer cifras.
 */
export const credits = [
  {
    id: "bancario",
    enabled: true,
    label: "Crédito bancario",
    tagline: "Banorte · Scotiabank · Santander · BBVA · Afirme",
    body:
      "Financia tu auto con uno de los bancos con los que trabaja la agencia. " +
      "Enganche desde 20% y plazos de 12 a 60 meses. Comparo las opciones " +
      "para que elijas la que mejor te queda.",
    requirements: [
      "INE vigente",
      "Número de teléfono y correo electrónico",
      "Comprobante de domicilio",
      "Comprobante de ingresos (en algunos casos es opcional)",
    ],
    note: "La precalificación toma unos 15 minutos y te dice con qué opciones cuentas.",
    waAsk:
      "quiero comprar un auto con crédito bancario. ¿Me ayudas a precalificarme?",
  },
  {
    id: "financiera",
    enabled: true,
    label: "Financieras",
    tagline: "Atria · CreditoGo · Rapidauto · Kuna",
    body:
      "Una alternativa al banco, con requisitos más flexibles. También desde " +
      "20% de enganche y con plazos de 12 a 60 meses.",
    requirements: [
      "INE vigente",
      "Número de teléfono y correo electrónico",
      "Comprobante de domicilio",
      "Comprobante de ingresos opcional",
    ],
    note: "Si el banco no es opción para ti, aquí suele haber camino.",
    waAsk:
      "quiero comprar un auto con financiera. ¿Me ayudas a precalificarme?",
  },
  {
    id: "contado",
    enabled: true,
    label: "Contado",
    tagline: "Sin trámite de crédito",
    body:
      "La vía más rápida: eliges tu auto, revisamos papeles y te lo llevas. " +
      "Los precios son fijos, así que sabes desde el principio cuánto pagas.",
    requirements: [
      "INE vigente",
      "Comprobante de domicilio",
      "Nada más: sin buró y sin trámite ante una institución",
    ],
    note: "Pregúntame por la disponibilidad del auto que te interesa antes de venir.",
    /* Aquí no hay crédito: preguntar "cuánto me prestan" delata la plantilla. */
    waAsk:
      "quiero comprar un auto de contado. ¿Qué autos tienes disponibles y cuándo puedo ir a verlos?",
  },
];

/** Solo lo que se renderiza. Activar o desactivar es cambiar un booleano. */
export const activeCredits = credits.filter((c) => c.enabled);
