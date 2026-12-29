/**
 * Proceso de compra en 4 pasos.
 * Su función es quitar la incertidumbre: ver el camino completo antes de
 * dar el primer paso.
 */
export const process = [
  {
    id: "eleccion",
    step: 1,
    title: "Elige tu auto",
    duration: "Hoy",
    body:
      "Revisa el inventario o cuéntame qué buscas y cuánto quieres invertir. " +
      "Te digo qué opciones encajan contigo.",
    deliverable: "Una lista corta de autos que sí te convienen",
  },
  {
    id: "precalificacion",
    step: 2,
    title: "Precalificación",
    duration: "15 minutos",
    body:
      "Con tu INE, teléfono, correo y comprobante de domicilio reviso tus " +
      "opciones con bancos y financieras. El comprobante de ingresos puede ser opcional.",
    deliverable: "Enganche, plazo y mensualidad aproximada",
  },
  {
    id: "visita",
    step: 3,
    title: "Visita y prueba de manejo",
    duration: "Cuando tú puedas",
    body:
      "Te espero en IM Motors Cobá para que veas el auto en persona, lo " +
      "revises con calma y lo manejes.",
    deliverable: "La seguridad de que es el auto que quieres",
  },
  {
    id: "entrega",
    step: 4,
    title: "Firma y entrega",
    duration: "Cierre",
    body:
      "Revisamos juntos contrato, factura y garantía antes de firmar. " +
      "Te vas manejando tu auto.",
    deliverable: "Tu auto, sus papeles y las llaves en tu mano",
  },
];
