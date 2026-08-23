/**
 * Selector de créditos.
 *
 * NOTA IMPORTANTE — verificar con Gabriela: la documentación pública del
 * desarrollo lista Infonavit, Fovissste, Fonacot y crédito personal, y NO
 * menciona crédito bancario. Aquí se publican los cuatro esquemas que pediste;
 * si bancario no aplica para este producto hay que quitar esa pestaña, y si
 * Fonacot sí aplica conviene añadirla (queda preparada abajo, desactivada).
 *
 * Los requisitos son condiciones generales y estables de cada institución.
 * Montos, puntajes y tasas cambian: por eso el CTA lleva a revisar el caso
 * concreto por WhatsApp en lugar de prometer cifras en la página.
 */
export const credits = [
  {
    id: "infonavit",
    enabled: true,
    label: "Infonavit / Cofinavit",
    tagline: "Si cotizas en el IMSS",
    body:
      "El más usado para una primera vivienda. Cofinavit combina tu crédito " +
      "Infonavit con uno bancario cuando quieres alcanzar un monto mayor sin " +
      "agotar tu subcuenta de vivienda.",
    requirements: [
      "Relación laboral vigente y cotizando ante el IMSS",
      "Alcanzar los puntos que pide Infonavit (los consultas en Mi Cuenta Infonavit)",
      "Saldo en tu subcuenta de vivienda",
      "Identificación oficial y CURP",
    ],
    note: "Si tu pareja también cotiza, pueden unir créditos y subir el monto.",
  },
  {
    id: "fovissste",
    enabled: true,
    label: "Fovissste",
    tagline: "Si trabajas para el Estado",
    body:
      "Para trabajadores al servicio del Estado. La asignación depende del " +
      "esquema vigente y de tu antigüedad cotizando ante el ISSSTE.",
    requirements: [
      "Cotizar ante el ISSSTE con la antigüedad mínima vigente",
      "No tener un crédito Fovissste activo",
      "Hoja de asignación o registro en el esquema en curso",
      "Identificación oficial y CURP",
    ],
    note: "También existe el esquema conyugal con Infonavit si tu pareja cotiza al IMSS.",
  },
  {
    id: "bancario",
    enabled: true,
    label: "Bancario",
    tagline: "Si compruebas ingresos",
    body:
      "Da más flexibilidad de monto y de plazo, y no depende de que cotices. " +
      "A cambio pide enganche y un historial crediticio sano.",
    requirements: [
      "Comprobación de ingresos (nómina, estados de cuenta o declaraciones)",
      "Historial crediticio sin atrasos relevantes",
      "Enganche disponible",
      "Identificación oficial, CURP y comprobante de domicilio",
    ],
    note: "Comparamos condiciones entre bancos antes de que te decidas por uno.",
  },
  {
    id: "propios",
    enabled: true,
    label: "Recursos propios",
    tagline: "Contado o pago diferido",
    body:
      "Pago de contado o en parcialidades durante la construcción. Es la vía más " +
      "rápida y normalmente la que abre mejores condiciones comerciales.",
    requirements: [
      "Identificación oficial y CURP",
      "Comprobante de domicilio",
      "Origen de los recursos documentado",
      "Nada más: sin buró, sin trámite ante institución",
    ],
    note: "Pregúntame qué condiciones aplican hoy para pago de contado.",
  },
  {
    id: "fonacot",
    enabled: false, // activar si aplica para este producto
    label: "Fonacot",
    tagline: "Complemento de enganche",
    body:
      "No financia la vivienda completa, pero sirve para completar el enganche " +
      "o los gastos de escrituración.",
    requirements: [
      "Relación laboral vigente en empresa afiliada a Fonacot",
      "Antigüedad mínima según tu tipo de contrato",
      "Identificación oficial y CURP",
    ],
    note: "Se combina con Infonavit o con crédito bancario.",
  },
];

/** Solo lo que se renderiza. Activar o desactivar es cambiar un booleano. */
export const activeCredits = credits.filter((c) => c.enabled);
