/**
 * Proceso de compra en 4 pasos.
 * Su función no es informar sino desactivar la ansiedad del comprador
 * primerizo: ver el camino completo antes de dar el primer paso.
 */
export const process = [
  {
    id: "perfilamiento",
    step: 1,
    title: "Perfilamiento financiero",
    duration: "Día 1",
    body:
      "Revisamos tu crédito, tus ingresos y tu enganche disponible. Sales de " +
      "aquí sabiendo con cuánto cuentas de verdad, antes de ilusionarte con algo " +
      "que no te alcanza.",
    deliverable: "Monto máximo de compra y esquema de crédito recomendado",
  },
  {
    id: "visita",
    step: 2,
    title: "Visita al departamento muestra",
    duration: "Misma semana",
    body:
      "Recorremos el conjunto y el departamento muestra. Ves las amenidades, los " +
      "acabados y la ubicación real: a qué hora pega el sol, cómo se llega, qué " +
      "hay alrededor.",
    deliverable: "Distribución, orientación y disponibilidad de unidades",
  },
  {
    id: "tramite",
    step: 3,
    title: "Trámite de crédito y apartado",
    duration: "4 a 8 semanas",
    body:
      "Armamos el expediente y damos seguimiento al crédito. Yo me encargo de " +
      "los tiempos con la institución y te aviso de cada avance sin que tengas " +
      "que estar preguntando.",
    deliverable: "Crédito autorizado y unidad apartada a tu nombre",
  },
  {
    id: "firma",
    step: 4,
    title: "Firma y entrega de llaves",
    duration: "Cierre",
    body:
      "Revisamos la escritura antes de firmar para que sepas qué estás firmando. " +
      "Te acompaño a la notaría y a la entrega, con lista de revisión en mano.",
    deliverable: "Escrituras firmadas y llaves en tu mano",
  },
];
